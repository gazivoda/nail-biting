// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale hi.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': 'भाषा',
  'groupLabel': 'ऐप की भाषा',
  'intro': 'ऐप की स्क्रीन की भाषा चुनें। वेबसाइट, ब्लॉग और ईमेल अंग्रेज़ी में ही रहते हैं।',
  'draftNote': 'यह अनुवाद मशीन का मसौदा है और अभी किसी मातृभाषी ने इसे नहीं जांचा है। कुछ शब्द सही न लगें, यह संभव है।',
  'loadFailed': 'वह भाषा लोड नहीं हो सकी। अपना कनेक्शन जांचें और फिर कोशिश करें।',
  'loading': 'लोड हो रहा है…',
};
