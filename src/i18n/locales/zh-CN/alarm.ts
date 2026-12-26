// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale zh-CN.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': '把手放下',
  'overlay.hint': '用拇指依次按压每个指尖。',
  'alert.tabTitle': '⚠️ 别咬指甲！– Stop Biting',
  'alert.notification.title': '别咬指甲！',
  'alert.notification.body': '检测到咬指甲，请把手移开。',
  'suggestion.thumbs': '用拇指依次按压每个指尖',
  'suggestion.fist': '握拳再松开 · 5 次',
  'suggestion.exhale': '用鼻子慢慢呼气',
  'suggestion.water': '专心地喝一小口水',
  'reminder.title': '看看你的手',
  'reminder.body.thumbs': '你的手在哪里？如果靠近脸部，试试：用拇指依次按压每个指尖。',
  'reminder.body.fist': '你的手在哪里？如果靠近脸部，试试：握拳再松开 · 5 次。',
  'reminder.body.exhale': '你的手在哪里？如果靠近脸部，试试：用鼻子慢慢呼气。',
  'reminder.body.water': '你的手在哪里？如果靠近脸部，试试：专心地喝一小口水。',
  'notABite.announce.offered': '警报。如果是误报，请按“不是咬指甲”。',
  'notABite.announce.marked': '已标记为不是咬指甲，不计入统计。按“撤销”可恢复。',
  'notABite.toast.alarm': '警报。',
  'notABite.toast.question': '只是把手搭在那里？',
  'notABite.toast.marked': '已标记为不是咬指甲，不计入统计。',
  'notABite.toast.calibrateOffer': '想教它认识你托下巴的姿势吗？只需一分钟。',
  'notABite.calibrate': '校准',
  'notABite.button': '不是咬指甲',
  'notABite.undo': '撤销',
  'notABite.close': '关闭',
};
