// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale bn.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': 'লাইভ ডেমো দেখুন',
  'retry': 'আবার চেষ্টা করুন',
  'again': 'আবার চালান',
  'loading': 'AI মডেল ডাউনলোড হচ্ছে (~20 MB, একবার)…',
  'hint': 'অ্যালার্ম শুনতে আঙুলের ডগা ঠোঁটে আনুন',
  'offer': '{trialDays} দিন ফ্রি, কার্ড লাগে না',
  'result': '{count, plural, =0 {60 সেকেন্ডে কিছুই ধরা পড়েনি। আবার চালিয়ে ঠোঁট ছুঁয়ে অ্যালার্ম শুনুন।} one {60 সেকেন্ডে আপনাকে একবার ধরেছে। আপনি কাজ করার সময় অ্যাপটি সারাদিন এটাই করে।} other {60 সেকেন্ডে আপনাকে # বার ধরেছে। আপনি কাজ করার সময় অ্যাপটি সারাদিন এটাই করে।}}',
  'catch': 'এটাই অ্যালার্ম। এখন পর্যন্ত {count, plural, one {একবার} other {# বার}} ধরা পড়েছে।',
  'failure': 'আপনি এখনও <trial>ফ্রি ট্রায়াল শুরু করতে</trial> পারেন ({offer}) অথবা পড়তে পারেন <how>শনাক্তকরণ কীভাবে কাজ করে</how>।',
};
