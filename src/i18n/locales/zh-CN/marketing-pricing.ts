// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-pricing", locale zh-CN.
import type { messages as en } from '../../scopes/marketing-pricing';

export const messages: Record<keyof typeof en, string> = {
  'bc.pricing': '价格',
  'includes.heading': '每个方案都包含',
  'faq.heading': '价格相关问题',
  'faq.1.q': '{trialDays} 天 免费试用是怎样的？',
  'faq.1.a': '每个账户都从 {trialDays} 天 免费试用开始，包含完整的检测和追踪功能，无需信用卡。试用结束后，选择月付或年付方案即可继续使用。',
  'faq.2.q': '月付和年付有什么区别？',
  'faq.2.a': '两个方案包含相同的功能：想检测多久就检测多久、当前和最佳坚持时长、带诱因标签的完整历史记录，以及声音、闪烁或两者兼用。年付一次性收取 {pYearly}（约 {pMonthlyEq}/月，比 {pMonthly}/月的月付节省 {pSave}），并增加优先支持。',
  'faq.3.q': '付款如何进行？',
  'faq.3.a': '付款由 Paddle 处理，它是安全的登记商户（merchant of record）。Stop Biting 永远不会看到或存储你的银行卡信息。',
  'faq.4.q': '可以随时取消吗？',
  'faq.4.a': '可以。随时在应用设置中取消，使用权会保留到已付费周期结束。详情请参阅<link>退款政策</link>。',
  'cta.heading': '免费试用 {trialDays} 天。',
  'cta.note': '开始无需银行卡。想先了解一下？阅读<how>检测的工作原理</how>，或<calc>算算咬指甲让你付出多少代价</calc>。',
};
