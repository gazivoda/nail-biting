// The sign-in email. Same look as the other emails in email.js (cream ground,
// white card, deep-forest button), plain and short.
//
// The link goes to /signin#t=<token>. The token is in the URL FRAGMENT, which
// browsers never send to a server, so it does not appear in access logs, and a
// mail scanner that fetches the link receives only the (inert) page. Signing in
// needs a click on the page's button, which POSTs the token.

const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function magicLinkUrl(appUrl, token) {
  return `${appUrl.replace(/\/+$/, '')}/signin#t=${token}`;
}

// The languages of the sign-in page (src/i18n). NEEDS NATIVE REVIEW (machine draft) for es, de and pt-BR. The page
// sends the language it is shown in; anything else is answered in English. The words come only from this table.
const COPY = {
  en: {
    lang: 'en',
    subject: 'Your Stop Biting sign-in link',
    title: 'Sign in to Stop Biting',
    open: 'Open this link on the device where you want to use the app, then press the sign-in button on the page:',
    expires: m => `The link works once and expires in ${m} minutes.`,
    body: m => `Open this on the device where you want to use the app, then press the button on the next page to finish signing in. The link works once and expires in ${m} minutes.`,
    button: 'Open sign-in page',
    fallback: 'If the button does not work, copy this address into your browser:',
    ignore: 'If you did not ask for this email, you can ignore it. Nothing happens unless the link is opened and confirmed.',
  },
  de: {
    lang: 'de',
    subject: 'Dein Anmeldelink für Stop Biting',
    title: 'Bei Stop Biting anmelden',
    open: 'Öffne diesen Link auf dem Gerät, auf dem du die App nutzen möchtest, und drücke dann auf der Seite die Schaltfläche zum Anmelden:',
    expires: m => `Der Link funktioniert nur einmal und läuft in ${m} Minuten ab.`,
    body: m => `Öffne den Link auf dem Gerät, auf dem du die App nutzen möchtest, und drücke dann auf der nächsten Seite die Schaltfläche, um die Anmeldung abzuschließen. Der Link funktioniert nur einmal und läuft in ${m} Minuten ab.`,
    button: 'Anmeldeseite öffnen',
    fallback: 'Wenn die Schaltfläche nicht funktioniert, kopiere diese Adresse in deinen Browser:',
    ignore: 'Wenn du diese E-Mail nicht angefordert hast, kannst du sie ignorieren. Es passiert nichts, solange der Link nicht geöffnet und bestätigt wird.',
  },
  es: {
    lang: 'es',
    subject: 'Tu enlace de acceso a Stop Biting',
    title: 'Inicia sesión en Stop Biting',
    open: 'Abre este enlace en el dispositivo donde quieras usar la aplicación y pulsa el botón de inicio de sesión de la página:',
    expires: m => `El enlace funciona una sola vez y caduca en ${m} minutos.`,
    body: m => `Abre el enlace en el dispositivo donde quieras usar la aplicación y pulsa el botón de la página siguiente para terminar de iniciar sesión. El enlace funciona una sola vez y caduca en ${m} minutos.`,
    button: 'Abrir la página de acceso',
    fallback: 'Si el botón no funciona, copia esta dirección en tu navegador:',
    ignore: 'Si no pediste este correo, puedes ignorarlo. No pasa nada a menos que se abra el enlace y se confirme.',
  },
  'pt-BR': {
    lang: 'pt-BR',
    subject: 'Seu link de acesso ao Stop Biting',
    title: 'Entre no Stop Biting',
    open: 'Abra este link no dispositivo em que você quer usar o aplicativo e toque no botão de entrar da página:',
    expires: m => `O link funciona uma única vez e expira em ${m} minutos.`,
    body: m => `Abra o link no dispositivo em que você quer usar o aplicativo e toque no botão da página seguinte para concluir a entrada. O link funciona uma única vez e expira em ${m} minutos.`,
    button: 'Abrir a página de acesso',
    fallback: 'Se o botão não funcionar, copie este endereço no seu navegador:',
    ignore: 'Se você não pediu este e-mail, pode ignorá-lo. Nada acontece a menos que o link seja aberto e confirmado.',
  },
};

/** @returns {{ subject: string, html: string, text: string }} */
export function buildMagicLinkEmail({ appUrl, token, ttlMinutes = 15, locale = 'en' }) {
  const url = magicLinkUrl(appUrl, token);
  const c = typeof locale === 'string' && Object.hasOwn(COPY, locale) ? COPY[locale] : COPY.en;
  const subject = c.subject;

  const text = [
    c.title,
    '',
    c.open,
    url,
    '',
    c.expires(ttlMinutes),
    c.ignore,
  ].join('\n');

  const html = `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>${c.title}</title>
</head>
<body style="margin:0;padding:0;background:#F7F7F1;font-family:-apple-system,BlinkMacSystemFont,Geist,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F7F1;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <tr>
            <td style="padding:32px 0 24px;text-align:center;">
              <span style="font-size:18px;font-weight:700;color:#0B2A1E;letter-spacing:-0.5px;">Stop Biting</span>
            </td>
          </tr>
          <tr>
            <td style="background:#ffffff;border-radius:28px;border:1px solid #e5e1db;padding:40px 40px 32px;">
              <h1 style="margin:0 0 12px;font-size:24px;font-weight:700;color:#0B2A1E;letter-spacing:-0.5px;">${c.title}</h1>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.7;color:#3F5249;">
                ${c.body(ttlMinutes)}
              </p>
              <div style="margin:28px 0;text-align:center;">
                <a href="${escapeHtml(url)}" style="display:inline-block;background:#0B2A1E;color:#F7F7F1;font-weight:600;font-size:15px;text-decoration:none;padding:14px 36px;border-radius:999px;">
                  ${c.button}
                </a>
              </div>
              <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#5F6F67;">
                ${c.fallback}<br>
                <span style="word-break:break-all;color:#1F2F27;">${escapeHtml(url)}</span>
              </p>
              <p style="margin:16px 0 0;font-size:13px;line-height:1.6;color:#5F6F67;">
                ${c.ignore}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 0;text-align:center;font-size:12px;color:#5F6F67;">
              <a href="https://stopbiting.today" style="color:#5F6F67;">stopbiting.today</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html, text };
}
