// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale zh-CN.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': '其他购买方式',
  'plan.lifetime': '终身版',
  'lifetime.badge': '最优惠',
  'lifetime.once': '一次性',
  'lifetime.priceAtCheckout': '价格在结账时显示',
  'lifetime.band.body': '只需付款一次，不必每月或每年付费。它包含月付方案的全部内容，无需续费，在 Stop Biting 提供服务期间一直有效。开始免费试用，然后在应用中选择“终身版”。',
  'lifetime.band.cta': '开始免费试用',
  'gift.title': '作为礼物赠送',
  'gift.body.length': '为他人购买{length}的 Stop Biting。我们会通过邮件发给你一个可转发的链接。对方登录、打开链接并兑换一次即可。礼物会在对方没有试用或订阅时开始。',
  'gift.body.plain': '为他人购买 Stop Biting 使用权。我们会通过邮件发给你一个可转发的链接。对方登录、打开链接并兑换一次即可。礼物会在对方没有试用或订阅时开始。',
  'gift.thanks': '谢谢。礼物链接正发送到你付款时使用的邮箱，可能需要几分钟。',
  'gift.failed': '结账页面无法加载。如果你使用广告拦截器，请为此网站允许 paddle.com 并刷新页面，或发送邮件至 hello@stopbiting.today。',
  'gift.buy': '购买礼物',
  'length.years': '{count, plural, other {{count} 年}}',
  'length.months': '{count, plural, other {{count} 个月}}',
  'length.days': '{count, plural, other {{count} 天}}',
};
