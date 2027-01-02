// The email the site owner gets when someone uses Contact Me: a desktop-style window,
// built with tables and inline styles so it holds up in Gmail, Apple Mail and Outlook.

const SITE = 'https://sauravad.pages.dev';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const when = d => new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kathmandu', weekday: 'short', month: 'short', day: 'numeric',
  hour: 'numeric', minute: '2-digit',
}).format(d) + ' (Kathmandu)';

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";

export function renderEmail({ name, email, subject, message, date = new Date() }) {
  const subj = subject || `New message from ${name}`;
  const initial = esc((name.trim()[0] || '?').toUpperCase());
  const body = esc(message).replace(/\r\n?/g, '\n').replace(/\n/g, '<br>');
  const reply = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: ' + subj)}`;
  const preheader = esc(message.replace(/\s+/g, ' ').slice(0, 110));

  const row = (label, value, last) => `
          <tr><td class="rule" style="padding:0 24px;${last ? '' : 'border-bottom:1px solid #ECEEF0;'}">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
              <td width="76" class="ink3" style="padding:13px 0;font:13px/20px ${FONT};color:#7E8184;vertical-align:middle;">${label}</td>
              <td class="ink" style="padding:13px 0;font:14.5px/20px ${FONT};color:#151618;vertical-align:middle;">${value}</td>
            </tr></table>
          </td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${esc(subj)}</title>
<style>
  a{color:#1F5FCC}
  @media (max-width:620px){ .outer{padding:16px 10px !important} .pad{padding-left:18px !important;padding-right:18px !important} }
  @media (prefers-color-scheme:dark){
    .bg{background:#0E1012 !important}
    .win{background:#1B1D1F !important;border-color:#2F3235 !important}
    .tb{background:#212326 !important;border-color:#2F3235 !important}
    .rule{border-color:#2A2D30 !important}
    .ink{color:#E8EAE6 !important}
    .ink2{color:#A6A9AD !important}
    .ink3{color:#797D81 !important}
    .chip{background:#17253B !important;color:#E8EAE6 !important}
    .foot{color:#797D81 !important}
    .lnk{color:#6AA5FF !important}
  }
</style>
</head>
<body class="bg" style="margin:0;padding:0;background:#E4E7EB;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${preheader}&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg" style="background:#E4E7EB;">
  <tr><td align="center" class="outer" style="padding:36px 16px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="win" style="width:100%;max-width:600px;background:#FFFFFF;border:1px solid #D5D9DE;border-radius:12px;border-collapse:separate;overflow:hidden;box-shadow:0 18px 48px rgba(0,0,0,.14);">

      <!-- title bar -->
      <tr><td class="tb" style="background:#F3F4F2;border-bottom:1px solid #E3E5E8;border-radius:12px 12px 0 0;padding:0 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td width="70" style="height:42px;vertical-align:middle;font-size:0;line-height:0;">
            <span style="display:inline-block;width:12px;height:12px;border-radius:6px;background:#FF5F57;"></span><span style="display:inline-block;width:8px;"></span><span style="display:inline-block;width:12px;height:12px;border-radius:6px;background:#FEBC2E;"></span><span style="display:inline-block;width:8px;"></span><span style="display:inline-block;width:12px;height:12px;border-radius:6px;background:#28C840;"></span>
          </td>
          <td align="center" class="ink2" style="font:600 13px/42px ${FONT};color:#54575A;">Contact Me</td>
          <td width="70">&nbsp;</td>
        </tr></table>
      </td></tr>

      <!-- header rows, like the form on the site -->
      ${row('From', `<span class="chip" style="display:inline-block;background:#E3EEFF;border-radius:14px;padding:3px 12px 3px 3px;font:600 13.5px/20px ${FONT};color:#151618;"><span style="display:inline-block;width:20px;height:20px;border-radius:10px;background:#408CFF;color:#FFFFFF;font:700 11px/20px ${FONT};text-align:center;vertical-align:top;margin-right:7px;">${initial}</span>${esc(name)}</span>`)}
      ${row('Email', `<a class="lnk" href="mailto:${esc(email)}" style="color:#1F5FCC;text-decoration:none;">${esc(email)}</a>`)}
      ${row('Subject', `<strong style="font-weight:600;">${esc(subj)}</strong>`)}
      ${row('Received', `<span class="ink2" style="color:#54575A;">${esc(when(date))}</span>`, true)}

      <!-- message -->
      <tr><td class="rule" style="border-top:1px solid #ECEEF0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
          <td class="ink pad" style="padding:22px 24px 26px;font:15px/24px ${FONT};color:#151618;">${body}</td>
        </tr></table>
      </td></tr>

      <!-- reply -->
      <tr><td class="pad" style="padding:0 24px 26px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="border-radius:8px;background:#408CFF;">
            <a href="${reply}" style="display:inline-block;padding:10px 20px;font:600 14px/20px ${FONT};color:#FFFFFF;text-decoration:none;border-radius:8px;">Reply to ${esc(name.split(' ')[0])}</a>
          </td>
        </tr></table>
      </td></tr>
    </table>

    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
      <tr><td align="center" class="foot" style="padding:16px 8px 0;font:12px/18px ${FONT};color:#7E8184;">
        Sent from Contact Me on <a href="${SITE}" style="color:#7E8184;">sauravad.pages.dev</a>. Replying goes straight to ${esc(email)}.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;

  const text = `New message from ${name} via Contact Me on sauravad.pages.dev

From: ${name} <${email}>
Subject: ${subj}
Received: ${when(date)}

${message}

Reply to this email to answer ${name}.`;

  return { subject: `Portfolio: ${subj}`, html, text };
}
