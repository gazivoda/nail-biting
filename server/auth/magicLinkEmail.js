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

// The languages of the sign-in page (src/i18n). NEEDS NATIVE REVIEW (machine draft) for every language but English. The page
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
  'zh-CN': {
    lang: 'zh-CN',
    subject: '你的 Stop Biting 登录链接',
    title: '登录 Stop Biting',
    open: '请在你想使用应用的设备上打开此链接，然后按页面上的登录按钮：',
    expires: m => `此链接只能使用一次，${m} 分钟后失效。`,
    body: m => `请在你想使用应用的设备上打开此链接，然后按下一页上的按钮完成登录。此链接只能使用一次，${m} 分钟后失效。`,
    button: '打开登录页面',
    fallback: '如果按钮无法使用，请将此地址复制到浏览器：',
    ignore: '如果你没有请求这封邮件，可以忽略它。除非有人打开链接并确认，否则不会发生任何事。',
  },
  hi: {
    lang: 'hi',
    subject: 'आपका Stop Biting साइन इन लिंक',
    title: 'Stop Biting में साइन इन करें',
    open: 'यह लिंक उस डिवाइस पर खोलें जिस पर आप ऐप इस्तेमाल करना चाहते हैं, फिर पेज पर साइन इन बटन दबाएं:',
    expires: m => `यह लिंक एक बार काम करता है और ${m} मिनट में समाप्त हो जाता है।`,
    body: m => `यह लिंक उस डिवाइस पर खोलें जिस पर आप ऐप इस्तेमाल करना चाहते हैं, फिर साइन इन पूरा करने के लिए अगले पेज पर बटन दबाएं। यह लिंक एक बार काम करता है और ${m} मिनट में समाप्त हो जाता है।`,
    button: 'साइन इन पेज खोलें',
    fallback: 'अगर बटन काम न करे, तो यह पता अपने ब्राउज़र में कॉपी करें:',
    ignore: 'अगर आपने यह ईमेल नहीं मांगा था, तो इसे अनदेखा कर सकते हैं। जब तक लिंक खोलकर पुष्टि न की जाए, कुछ नहीं होता।',
  },
  ar: {
    lang: 'ar',
    dir: 'rtl',
    subject: 'رابط تسجيل الدخول إلى Stop Biting',
    title: 'تسجيل الدخول إلى Stop Biting',
    open: 'افتح هذا الرابط على الجهاز الذي تريد استخدام التطبيق عليه، ثم اضغط زر تسجيل الدخول في الصفحة:',
    expires: m => `يعمل الرابط مرة واحدة وتنتهي صلاحيته خلال ${m} دقيقة.`,
    body: m => `افتح هذا الرابط على الجهاز الذي تريد استخدام التطبيق عليه، ثم اضغط الزر في الصفحة التالية لإكمال تسجيل الدخول. يعمل الرابط مرة واحدة وتنتهي صلاحيته خلال ${m} دقيقة.`,
    button: 'فتح صفحة تسجيل الدخول',
    fallback: 'إذا لم يعمل الزر، فانسخ هذا العنوان إلى متصفحك:',
    ignore: 'إذا لم تطلب هذه الرسالة، فيمكنك تجاهلها. لا يحدث شيء ما لم يُفتح الرابط ويُؤكَّد.',
  },
  fr: {
    lang: 'fr',
    subject: 'Ton lien de connexion à Stop Biting',
    title: 'Connecte-toi à Stop Biting',
    open: 'Ouvre ce lien sur l\'appareil où tu veux utiliser l\'app, puis appuie sur le bouton de connexion de la page :',
    expires: m => `Le lien fonctionne une seule fois et expire dans ${m} minutes.`,
    body: m => `Ouvre ce lien sur l'appareil où tu veux utiliser l'app, puis appuie sur le bouton de la page suivante pour terminer la connexion. Le lien fonctionne une seule fois et expire dans ${m} minutes.`,
    button: 'Ouvrir la page de connexion',
    fallback: 'Si le bouton ne fonctionne pas, copie cette adresse dans ton navigateur :',
    ignore: 'Si tu n\'as pas demandé cet e-mail, tu peux l\'ignorer. Rien ne se passe tant que le lien n\'est pas ouvert et confirmé.',
  },
  bn: {
    lang: 'bn',
    subject: 'আপনার Stop Biting সাইন ইন লিংক',
    title: 'Stop Biting-এ সাইন ইন করুন',
    open: 'যে ডিভাইসে অ্যাপটি ব্যবহার করতে চান সেখানে এই লিংকটি খুলুন, তারপর পৃষ্ঠার সাইন ইন বোতামটি চাপুন:',
    expires: m => `লিংকটি একবারই কাজ করে এবং ${m} মিনিটে মেয়াদ শেষ হয়।`,
    body: m => `যে ডিভাইসে অ্যাপটি ব্যবহার করতে চান সেখানে এই লিংকটি খুলুন, তারপর সাইন ইন শেষ করতে পরের পৃষ্ঠার বোতামটি চাপুন। লিংকটি একবারই কাজ করে এবং ${m} মিনিটে মেয়াদ শেষ হয়।`,
    button: 'সাইন ইন পৃষ্ঠা খুলুন',
    fallback: 'বোতামটি কাজ না করলে এই ঠিকানাটি আপনার ব্রাউজারে কপি করুন:',
    ignore: 'আপনি এই ইমেল না চেয়ে থাকলে এটি উপেক্ষা করতে পারেন। লিংকটি খুলে নিশ্চিত না করা পর্যন্ত কিছুই হয় না।',
  },
  id: {
    lang: 'id',
    subject: 'Tautan masuk Stop Biting kamu',
    title: 'Masuk ke Stop Biting',
    open: 'Buka tautan ini di perangkat tempat kamu ingin memakai aplikasi, lalu tekan tombol masuk di halaman itu:',
    expires: m => `Tautan ini hanya bisa dipakai sekali dan kedaluwarsa dalam ${m} menit.`,
    body: m => `Buka tautan ini di perangkat tempat kamu ingin memakai aplikasi, lalu tekan tombol di halaman berikutnya untuk menyelesaikan proses masuk. Tautan ini hanya bisa dipakai sekali dan kedaluwarsa dalam ${m} menit.`,
    button: 'Buka halaman masuk',
    fallback: 'Kalau tombolnya tidak berfungsi, salin alamat ini ke browser kamu:',
    ignore: 'Kalau kamu tidak meminta email ini, abaikan saja. Tidak terjadi apa-apa kecuali tautannya dibuka dan dikonfirmasi.',
  },
  ur: {
    lang: 'ur',
    dir: 'rtl',
    subject: 'آپ کا Stop Biting سائن ان لنک',
    title: 'Stop Biting میں سائن ان کریں',
    open: 'یہ لنک اس ڈیوائس پر کھولیں جس پر آپ ایپ استعمال کرنا چاہتے ہیں، پھر صفحے پر سائن ان کا بٹن دبائیں:',
    expires: m => `یہ لنک ایک بار کام کرتا ہے اور ${m} منٹ میں ختم ہو جاتا ہے۔`,
    body: m => `یہ لنک اس ڈیوائس پر کھولیں جس پر آپ ایپ استعمال کرنا چاہتے ہیں، پھر سائن ان مکمل کرنے کے لیے اگلے صفحے پر بٹن دبائیں۔ یہ لنک ایک بار کام کرتا ہے اور ${m} منٹ میں ختم ہو جاتا ہے۔`,
    button: 'سائن ان کا صفحہ کھولیں',
    fallback: 'اگر بٹن کام نہ کرے تو یہ پتہ اپنے براؤزر میں کاپی کریں:',
    ignore: 'اگر آپ نے یہ ای میل نہیں مانگی تو اسے نظر انداز کر سکتے ہیں۔ جب تک لنک کھول کر تصدیق نہ کی جائے، کچھ نہیں ہوتا۔',
  },
};

/** @returns {{ subject: string, html: string, text: string }} */
export function buildMagicLinkEmail({ appUrl, token, ttlMinutes = 15, locale = 'en' }) {
  const url = magicLinkUrl(appUrl, token);
  const c = typeof locale === 'string' && Object.hasOwn(COPY, locale) ? COPY[locale] : COPY.en;
  const subject = c.subject;
  const dir = c.dir ? ` dir="${c.dir}"` : ''; // on the text's own cell too: mail apps drop the <html> tag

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
<html lang="${c.lang}"${dir}>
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
            <td${dir} style="background:#ffffff;border-radius:28px;border:1px solid #e5e1db;padding:40px 40px 32px;">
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
