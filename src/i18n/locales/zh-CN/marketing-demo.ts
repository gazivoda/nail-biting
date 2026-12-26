// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale zh-CN.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': '试用实时演示',
  'retry': '重试',
  'again': '再运行一次',
  'loading': '正在下载 AI 模型（约 20 MB，仅一次）…',
  'hint': '将指尖靠近嘴唇，听听警报声',
  'offer': '免费 {trialDays} 天，无需银行卡',
  'result': '{count, plural, =0 {60 秒内没有捕捉到。再运行一次，触碰嘴唇来听警报声。} other {60 秒内捕捉到你 # 次。应用会在你工作时全天这样做。}}',
  'catch': '这就是警报声。目前已捕捉到 {count, plural, other {# 次}}。',
  'failure': '你仍然可以<trial>开始免费试用</trial>（{offer}），或阅读<how>检测的工作原理</how>。',
};
