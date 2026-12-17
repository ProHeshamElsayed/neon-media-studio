const NTFY_BASE = 'https://ntfy.sh/';
const recentByIp = new Map();

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

export default async (request, context) => {
  if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });

  const topic = clean(Netlify.env.get('NTFY_TOPIC'), 64);
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(topic)) {
    return new Response('Push is not configured', { status: 503 });
  }

  const ip = context.ip || 'unknown';
  const now = Date.now();
  const recent = (recentByIp.get(ip) || []).filter((time) => now - time < 60000);
  if (recent.length >= 20) return new Response('Too Many Requests', { status: 429 });
  recent.push(now);
  recentByIp.set(ip, recent);

  let input;
  try { input = await request.json(); } catch { return new Response('Invalid JSON', { status: 400 }); }

  // ntfy يقرأ العنوان والإعدادات من Query String (UTF-8 آمن)،
  // والرسالة تُرسل كنص عادي في الـ body — فيظهر الإشعار منسقًا زي الرسائل.
  const title = clean(input.title || '🔔 إشعار جديد', 120);
  const message = clean(input.message, 500);
  if (!message) return new Response('Message is required', { status: 400 });

  // Realme (وغيره من skins) بيوقّع قناة Urgent (5) أحيانًا فالإشعار يوصل للتطبيق
  // بدون ظهور في الشريط. قناة High (4) ثابتة وشغالة — بنقّص أي قيمة أعلى لـ 4.
  const priority = Math.min(4, Math.max(1, Number(input.priority) || 3));
  let tags = clean(input.tags || 'bell', 80);
  if (!tags.includes('loudspeaker')) tags = tags ? tags + ',loudspeaker' : 'loudspeaker';
  const click = clean(input.click || '', 300);

  const url = new URL(NTFY_BASE + topic);
  url.searchParams.set('title', title);
  url.searchParams.set('priority', String(priority));
  url.searchParams.set('tags', tags);
  if (click) url.searchParams.set('click', click);

  // الهيدرز دي هي اللي بتخلي ntfy يطلع الإشعار في شريط الإشعارات على الجوال
  // (مش بس رسالة جوه التطبيق). القيم لاتينية فآمنة في HTTP headers.
  const headers = {
    'Content-Type': 'text/plain; charset=utf-8',
    'X-Priority': String(priority),
    'X-Tags': tags
  };
  if (click) headers['X-Click'] = click;

  const response = await fetch(url.toString(), {
    method: 'POST',
    headers,
    body: message
  });

  return new Response(response.ok ? 'sent' : 'Push provider error', {
    status: response.ok ? 200 : 502
  });
};
