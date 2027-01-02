// POST /api/contact: sends the Contact Me form as a designed email through Resend.
// Needs two Pages secrets: RESEND_API_KEY and CONTACT_TO (the Resend account's email).
// If this fails, the page falls back to Web3Forms, then to a prefilled email.
import { renderEmail } from '../../email/template.js';

const ALLOWED = /^https:\/\/([a-z0-9-]+\.)?sauravad\.pages\.dev$|^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (status, data) => new Response(JSON.stringify(data), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
});

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED.test(origin)) return json(403, { success: false, message: 'Not allowed' });
  if (!env.RESEND_API_KEY || !env.CONTACT_TO) return json(503, { success: false, message: 'Not set up' });

  let d;
  try { d = await request.json(); } catch { return json(400, { success: false, message: 'Bad request' }); }
  const clip = (v, n) => String(v ?? '').trim().slice(0, n);
  const name = clip(d.name, 100), email = clip(d.email, 200), subject = clip(d.subject, 150), message = clip(d.message, 5000);

  // honeypot filled in: pretend it worked
  if (d.botcheck) return json(200, { success: true });
  if (!name || !EMAIL_RE.test(email) || message.length < 2) return json(400, { success: false, message: 'Missing fields' });

  const mail = renderEmail({ name, email, subject, message });
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `${name.replace(/[<>"]/g, '')} via Portfolio <onboarding@resend.dev>`,
      to: [env.CONTACT_TO],
      reply_to: email,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    }),
  });
  if (!res.ok) return json(502, { success: false, message: 'Send failed' });
  return json(200, { success: true });
}
