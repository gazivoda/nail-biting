// NEEDS NATIVE REVIEW (machine draft). Scope "labels", locale hi.
import type { messages as en } from '../../scopes/labels';

export const messages: Record<keyof typeof en, string> = {
  'tag.stress': 'तनाव',
  'tag.focus': 'गहरा ध्यान',
  'tag.boredom': 'बोरियत',
  'tag.unknown': 'पक्का नहीं',
  'tag.urge': 'तलब',
  'behavior.nail_biting.label': 'नाखून चबाना',
  'behavior.nail_biting.short': 'नाखून',
  'behavior.nail_biting.description': 'उंगली का सिरा लगभग 0.6 सेकंड तक मुंह के पास। ऐप हमेशा से यही जांच करता आया है।',
  'behavior.cuticle_skin_biting.label': 'क्यूटिकल और त्वचा चबाना',
  'behavior.cuticle_skin_biting.short': 'क्यूटिकल',
  'behavior.cuticle_skin_biting.description': 'नाखून चबाने वाली ही मुंह की जांच, इस नाम से दर्ज। जो आप पर लागू हो वह चुनें; दोनों की जांच एक ही है, इसलिए एक समय में एक ही चालू हो सकती है।',
  'behavior.nose_picking.label': 'नाक में उंगली डालना',
  'behavior.nose_picking.short': 'नाक',
  'behavior.nose_picking.description': 'तर्जनी या छोटी उंगली का सिरा लगभग 1.6 सेकंड तक नाक पर।',
  'behavior.eye_area_pulling.label': 'पलकें और भौंहें खींचना',
  'behavior.eye_area_pulling.short': 'आंखें',
  'behavior.eye_area_pulling.description': 'आंख या भौंह पर अंगूठे और उंगली की चुटकी, लगभग 1.4 सेकंड तक।',
  'behavior.face_skin_picking.label': 'चेहरे की त्वचा नोचना',
  'behavior.face_skin_picking.short': 'चेहरे की त्वचा',
  'behavior.face_skin_picking.description': 'गाल, ठुड्डी या माथे पर उंगली के सिरे की बार-बार छोटी हरकतें, लगभग 3 सेकंड तक।',
  'behavior.hair_pulling.label': 'बाल खींचना',
  'behavior.hair_pulling.short': 'बाल',
  'behavior.hair_pulling.description': 'माथे के ऊपर लगभग 2 सेकंड तक चुटकी। कैमरा इतना ऊंचा होना चाहिए कि सिर का ऊपरी हिस्सा दिखे।',
};
