// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale zh-CN.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': '语言',
  'groupLabel': '应用语言',
  'intro': '选择应用界面的语言。网站、博客和电子邮件仍为英文。',
  'draftNote': '此翻译为机器草稿，尚未经母语者检查。部分措辞可能不够准确。',
  'loadFailed': '无法加载该语言。请检查网络连接后重试。',
  'loading': '正在加载…',
};
