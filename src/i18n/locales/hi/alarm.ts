// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale hi.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'हाथ नीचे करें',
  'overlay.hint': 'अंगूठे को हर उंगली के सिरे पर दबाएं।',
  'alert.tabTitle': '⚠️ नाखून चबाना बंद करें! – Stop Biting',
  'alert.notification.title': 'नाखून चबाना बंद करें!',
  'alert.notification.body': 'नाखून चबाने का पता चला। अपने हाथ हटा लें।',
  'suggestion.thumbs': 'अंगूठे को हर उंगली के सिरे पर दबाएं',
  'suggestion.fist': 'मुट्ठी भींचें और छोड़ें · 5×',
  'suggestion.exhale': 'नाक से धीरे-धीरे सांस छोड़ें',
  'suggestion.water': 'ध्यान से एक घूंट पानी पिएं',
  'reminder.title': 'हाथों की जांच',
  'reminder.body.thumbs': 'आपके हाथ कहां हैं? अगर चेहरे के पास हैं, तो यह करें: अंगूठे को हर उंगली के सिरे पर दबाएं।',
  'reminder.body.fist': 'आपके हाथ कहां हैं? अगर चेहरे के पास हैं, तो यह करें: मुट्ठी भींचें और छोड़ें · 5×।',
  'reminder.body.exhale': 'आपके हाथ कहां हैं? अगर चेहरे के पास हैं, तो यह करें: नाक से धीरे-धीरे सांस छोड़ें।',
  'reminder.body.water': 'आपके हाथ कहां हैं? अगर चेहरे के पास हैं, तो यह करें: ध्यान से एक घूंट पानी पिएं।',
  'notABite.announce.offered': 'अलार्म। अगर यह गलत अलार्म था, तो “नहीं चबाया” दबाएं।',
  'notABite.announce.marked': '“नहीं चबाया” के रूप में दर्ज किया गया। इसे गिना नहीं जाएगा। वापस लेने के लिए “पूर्ववत करें” दबाएं।',
  'notABite.toast.alarm': 'अलार्म।',
  'notABite.toast.question': 'हाथ बस टिका हुआ था?',
  'notABite.toast.marked': '“नहीं चबाया” के रूप में दर्ज किया गया। इसे गिना नहीं जाएगा।',
  'notABite.toast.calibrateOffer': 'क्या इसे सिखाना चाहेंगे कि आप ठुड्डी कैसे टिकाते हैं? एक मिनट लगेगा।',
  'notABite.calibrate': 'कैलिब्रेट करें',
  'notABite.button': 'नहीं चबाया',
  'notABite.undo': 'पूर्ववत करें',
  'notABite.close': 'बंद करें',
};
