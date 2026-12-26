// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale hi.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': 'लाइव डेमो आज़माएं',
  'retry': 'फिर कोशिश करें',
  'again': 'फिर से चलाएं',
  'loading': 'AI मॉडल डाउनलोड हो रहे हैं (~20 MB, एक बार)…',
  'hint': 'अलार्म सुनने के लिए उंगली का सिरा होंठों तक लाएं',
  'offer': '{trialDays} दिन मुफ़्त, कार्ड नहीं चाहिए',
  'result': '{count, plural, =0 {60 सेकंड में कुछ नहीं पकड़ा गया। फिर से चलाएं और अलार्म सुनने के लिए होंठ छुएं।} one {60 सेकंड में आपको एक बार पकड़ा। ऐप यह पूरे दिन करता है, जब आप काम करते हैं।} other {60 सेकंड में आपको # बार पकड़ा। ऐप यह पूरे दिन करता है, जब आप काम करते हैं।}}',
  'catch': 'यही अलार्म है। अब तक {count, plural, one {एक बार} other {# बार}} पकड़ा।',
  'failure': 'आप अब भी <trial>मुफ़्त ट्रायल शुरू</trial> कर सकते हैं ({offer}) या पढ़ सकते हैं कि <how>पहचान कैसे काम करती है</how>।',
};
