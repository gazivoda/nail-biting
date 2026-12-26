// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale hi.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': 'खरीदने के दूसरे तरीके',
  'plan.lifetime': 'आजीवन',
  'lifetime.badge': 'सबसे अच्छा सौदा',
  'lifetime.once': 'एक बार',
  'lifetime.priceAtCheckout': 'कीमत भुगतान के समय दिखेगी',
  'lifetime.band.body': 'हर महीने या साल की जगह एक बार भुगतान करें। इसमें मासिक प्लान का सब कुछ है, बिना नवीनीकरण, जब तक Stop Biting उपलब्ध है। मुफ़्त ट्रायल शुरू करें, फिर ऐप में “आजीवन” चुनें।',
  'lifetime.band.cta': 'मुफ़्त ट्रायल शुरू करें',
  'gift.title': 'उपहार में दें',
  'gift.body.length': 'किसी और के लिए Stop Biting का {length} का एक्सेस खरीदें। हम आपको आगे भेजने के लिए एक लिंक ईमेल करते हैं। वे साइन इन करते हैं, उसे खोलते हैं और एक बार रिडीम करते हैं। उपहार तब शुरू होता है जब उनका ट्रायल या सदस्यता न चल रही हो।',
  'gift.body.plain': 'किसी और के लिए Stop Biting का एक्सेस खरीदें। हम आपको आगे भेजने के लिए एक लिंक ईमेल करते हैं। वे साइन इन करते हैं, उसे खोलते हैं और एक बार रिडीम करते हैं। उपहार तब शुरू होता है जब उनका ट्रायल या सदस्यता न चल रही हो।',
  'gift.thanks': 'धन्यवाद। उपहार का लिंक उस पते पर ईमेल किया जा रहा है जिससे आपने भुगतान किया। इसमें कुछ मिनट लग सकते हैं।',
  'gift.failed': 'भुगतान पेज लोड नहीं हो सका। अगर आप ऐड ब्लॉकर इस्तेमाल करते हैं, तो इस साइट के लिए paddle.com को अनुमति दें और पेज फिर लोड करें, या hello@stopbiting.today पर ईमेल करें।',
  'gift.buy': 'उपहार खरीदें',
  'length.years': '{count, plural, one {एक साल} other {{count} साल}}',
  'length.months': '{count, plural, one {एक महीना} other {{count} महीने}}',
  'length.days': '{count, plural, one {एक दिन} other {{count} दिन}}',
};
