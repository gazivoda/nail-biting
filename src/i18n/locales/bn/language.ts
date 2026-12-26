// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale bn.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': 'ভাষা',
  'groupLabel': 'অ্যাপের ভাষা',
  'intro': 'অ্যাপের পর্দার ভাষা বেছে নিন। ওয়েবসাইট, ব্লগ ও ইমেইল ইংরেজিতেই থাকে।',
  'draftNote': 'এই অনুবাদ যন্ত্রের তৈরি খসড়া এবং এখনও কোনো মাতৃভাষী এটি দেখেননি। কিছু শব্দ বেমানান লাগতে পারে।',
  'loadFailed': 'ওই ভাষাটি লোড করা যায়নি। সংযোগ দেখে নিয়ে আবার চেষ্টা করুন।',
  'loading': 'লোড হচ্ছে…',
};
