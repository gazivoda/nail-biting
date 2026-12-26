// NEEDS NATIVE REVIEW (machine draft). Scope "labels", locale ar.
import type { messages as en } from '../../scopes/labels';

export const messages: Record<keyof typeof en, string> = {
  'tag.stress': 'التوتر',
  'tag.focus': 'التركيز العميق',
  'tag.boredom': 'الملل',
  'tag.unknown': 'غير متأكد',
  'tag.urge': 'الرغبة',
  'behavior.nail_biting.label': 'قضم الأظافر',
  'behavior.nail_biting.short': 'الأظافر',
  'behavior.nail_biting.description': 'طرف الإصبع عند الفم لنحو 0.6 ثانية. هذا هو الفحص الذي يستخدمه التطبيق منذ البداية.',
  'behavior.cuticle_skin_biting.label': 'قضم الجلد حول الأظافر',
  'behavior.cuticle_skin_biting.short': 'الجلد',
  'behavior.cuticle_skin_biting.description': 'فحص الفم نفسه المستخدم لقضم الأظافر، لكنه يُسجَّل بهذا الاسم. اختر ما ينطبق عليك؛ فهما يستخدمان فحصًا واحدًا، ولا يعمل إلا أحدهما في كل مرة.',
  'behavior.nose_picking.label': 'نكش الأنف',
  'behavior.nose_picking.short': 'الأنف',
  'behavior.nose_picking.description': 'طرف السبابة أو الخنصر عند الأنف لنحو 1.6 ثانية.',
  'behavior.eye_area_pulling.label': 'نتف الرموش والحواجب',
  'behavior.eye_area_pulling.short': 'العينان',
  'behavior.eye_area_pulling.description': 'قرصة بالإبهام والإصبع عند العين أو الحاجب لنحو 1.4 ثانية.',
  'behavior.face_skin_picking.label': 'نكش جلد الوجه',
  'behavior.face_skin_picking.short': 'جلد الوجه',
  'behavior.face_skin_picking.description': 'حركات صغيرة متكررة بطرف الإصبع على الخد أو الذقن أو الجبين لنحو 3 ثوانٍ.',
  'behavior.hair_pulling.label': 'شد الشعر',
  'behavior.hair_pulling.short': 'الشعر',
  'behavior.hair_pulling.description': 'قرصة فوق الجبين لنحو ثانيتين. يجب أن تكون الكاميرا مرتفعة بما يكفي لرؤية أعلى رأسك.',
};
