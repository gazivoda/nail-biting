// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale ur.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, one {{count} دن باقی} other {{count} دن باقی}}',
  'trial.left.hours': '{count, plural, one {{count} گھنٹہ باقی} other {{count} گھنٹے باقی}}',
  'trial.left.underHour': 'ایک گھنٹے سے کم باقی',
  'trial.ended.none': 'آپ کی مفت آزمائش ختم ہو گئی ہے۔ آپ کی سرگزشت اب بھی اس ڈیوائس پر محفوظ ہے۔',
  'trial.ended.logged': 'آپ کی مفت آزمائش ختم ہو گئی ہے۔ اس میں {count, plural, one {{count} انتباہ درج ہوا} other {{count} انتباہات درج ہوئے}}، اور آپ کی سرگزشت اب بھی اس ڈیوائس پر محفوظ ہے۔',
};
