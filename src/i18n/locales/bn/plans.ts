// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale bn.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': 'কেনার অন্য উপায়',
  'plan.lifetime': 'আজীবন',
  'lifetime.badge': 'সেরা অফার',
  'lifetime.once': 'একবার',
  'lifetime.priceAtCheckout': 'পেমেন্টের সময় দাম দেখা যাবে',
  'lifetime.band.body': 'প্রতি মাস বা বছরের বদলে একবার পেমেন্ট করুন। এতে মাসিক প্ল্যানের সবকিছু আছে, কোনো নবায়ন নেই, যতদিন Stop Biting চালু থাকবে। ফ্রি ট্রায়াল শুরু করুন, তারপর অ্যাপে “আজীবন” বেছে নিন।',
  'lifetime.band.cta': 'ফ্রি ট্রায়াল শুরু করুন',
  'gift.title': 'উপহার দিন',
  'gift.body.length': 'অন্য কারও জন্য Stop Biting-এর {length} কিনুন। আমরা আপনাকে একটি লিংক ইমেইল করি, যা আপনি এগিয়ে দেবেন। তিনি সাইন ইন করে সেটি খোলেন এবং একবার রিডিম করেন। তাঁর ট্রায়াল বা সাবস্ক্রিপশন না চললে উপহার শুরু হয়।',
  'gift.body.plain': 'অন্য কারও জন্য Stop Biting-এর অ্যাক্সেস কিনুন। আমরা আপনাকে একটি লিংক ইমেইল করি, যা আপনি এগিয়ে দেবেন। তিনি সাইন ইন করে সেটি খোলেন এবং একবার রিডিম করেন। তাঁর ট্রায়াল বা সাবস্ক্রিপশন না চললে উপহার শুরু হয়।',
  'gift.thanks': 'ধন্যবাদ। যে ঠিকানা দিয়ে পেমেন্ট করেছেন সেখানে উপহারের লিংক ইমেইল করা হচ্ছে। কয়েক মিনিট লাগতে পারে।',
  'gift.failed': 'পেমেন্ট পাতা লোড হয়নি। অ্যাড ব্লকার ব্যবহার করলে এই সাইটের জন্য paddle.com-কে অনুমতি দিন এবং আবার লোড করুন, অথবা hello@stopbiting.today-এ ইমেইল করুন।',
  'gift.buy': 'উপহার কিনুন',
  'length.years': '{count, plural, one {এক বছর} other {{count} বছর}}',
  'length.months': '{count, plural, one {এক মাস} other {{count} মাস}}',
  'length.days': '{count, plural, one {এক দিন} other {{count} দিন}}',
};
