/* Worker منفصل لتشغيل الحملات المجدولة.
   انشئه من Cloudflare Dashboard → Workers & Pages → Create → Worker → Paste code.
   أضف Secret باسم PUSH_CRON_SECRET بنفس القيمة الموجودة في Pages.
   أضف Cron Trigger كل 5 دقائق (خمسة حقول).
*/
const ENDPOINT = 'https://neon-media-admin.pages.dev/api/admin/push/run-due';

async function run(env) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + (env.PUSH_CRON_SECRET || '') }
  });
  const text = await response.text();
  return { status: response.status, body: text.slice(0, 2000) };
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(run(env));
  },
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response('Use POST with Authorization: Bearer <PUSH_CRON_SECRET>', { status: 405 });
    }
    const expected = env.PUSH_CRON_SECRET || '';
    const header = request.headers.get('Authorization') || '';
    if (!expected || header !== 'Bearer ' + expected) {
      return new Response('Unauthorized', { status: 401 });
    }
    const result = await run(env);
    return new Response(JSON.stringify(result), {
      status: result.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });
  }
};
