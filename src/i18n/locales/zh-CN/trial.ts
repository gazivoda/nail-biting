// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale zh-CN.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, other {还剩 {count} 天}}',
  'trial.left.hours': '{count, plural, other {还剩 {count} 小时}}',
  'trial.left.underHour': '还剩不到一小时',
  'trial.ended.none': '你的免费试用已结束。历史记录仍保存在此设备上。',
  'trial.ended.logged': '你的免费试用已结束。期间记录了 {count, plural, other {{count} 次提醒}}，历史记录仍保存在此设备上。',
};
