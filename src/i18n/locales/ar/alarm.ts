// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale ar.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'أنزل يديك',
  'overlay.hint': 'اضغط بإبهامك على طرف كل إصبع.',
  'alert.tabTitle': '⚠️ توقف عن القضم! – Stop Biting',
  'alert.notification.title': 'توقف عن القضم!',
  'alert.notification.body': 'تم رصد قضم الأظافر. أبعد يديك.',
  'suggestion.thumbs': 'اضغط بإبهامك على طرف كل إصبع',
  'suggestion.fist': 'اقبض يدك ثم أرخها · 5×',
  'suggestion.exhale': 'أخرج الزفير ببطء من أنفك',
  'suggestion.water': 'اشرب رشفة ماء بانتباه',
  'reminder.title': 'تفقّد يديك',
  'reminder.body.thumbs': 'أين يداك؟ إذا كانتا قرب وجهك، فجرّب هذا: اضغط بإبهامك على طرف كل إصبع.',
  'reminder.body.fist': 'أين يداك؟ إذا كانتا قرب وجهك، فجرّب هذا: اقبض يدك ثم أرخها · 5×.',
  'reminder.body.exhale': 'أين يداك؟ إذا كانتا قرب وجهك، فجرّب هذا: أخرج الزفير ببطء من أنفك.',
  'reminder.body.water': 'أين يداك؟ إذا كانتا قرب وجهك، فجرّب هذا: اشرب رشفة ماء بانتباه.',
  'notABite.announce.offered': 'إنذار. إذا كان إنذارًا خاطئًا، فاضغط «ليست قضمة».',
  'notABite.announce.marked': 'سُجّل على أنه ليس قضمة، ولن يُحتسب. اضغط «تراجع» لإلغاء ذلك.',
  'notABite.toast.alarm': 'إنذار.',
  'notABite.toast.question': 'كنت تسند يدك فقط؟',
  'notABite.toast.marked': 'سُجّل على أنه ليس قضمة، ولن يُحتسب.',
  'notABite.toast.calibrateOffer': 'هل تريد أن تعلّمه كيف تسند ذقنك؟ يستغرق ذلك دقيقة.',
  'notABite.calibrate': 'معايرة',
  'notABite.button': 'ليست قضمة',
  'notABite.undo': 'تراجع',
  'notABite.close': 'إغلاق',
};
