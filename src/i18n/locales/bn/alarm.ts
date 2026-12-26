// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale bn.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'হাত নামান',
  'overlay.hint': 'বুড়ো আঙুল দিয়ে প্রতিটি আঙুলের ডগায় চাপ দিন।',
  'alert.tabTitle': '⚠️ নখ কামড়ানো থামান! – Stop Biting',
  'alert.notification.title': 'নখ কামড়ানো থামান!',
  'alert.notification.body': 'নখ কামড়ানো ধরা পড়েছে। হাত সরিয়ে নিন।',
  'suggestion.thumbs': 'বুড়ো আঙুল দিয়ে প্রতিটি আঙুলের ডগায় চাপ দিন',
  'suggestion.fist': 'মুঠো শক্ত করুন, তারপর ছাড়ুন · 5×',
  'suggestion.exhale': 'নাক দিয়ে ধীরে ধীরে শ্বাস ছাড়ুন',
  'suggestion.water': 'মন দিয়ে এক চুমুক পানি পান করুন',
  'reminder.title': 'হাতের খোঁজ',
  'reminder.body.thumbs': 'আপনার হাত কোথায়? মুখের কাছে থাকলে এটি করে দেখুন: বুড়ো আঙুল দিয়ে প্রতিটি আঙুলের ডগায় চাপ দিন।',
  'reminder.body.fist': 'আপনার হাত কোথায়? মুখের কাছে থাকলে এটি করে দেখুন: মুঠো শক্ত করুন, তারপর ছাড়ুন · 5×।',
  'reminder.body.exhale': 'আপনার হাত কোথায়? মুখের কাছে থাকলে এটি করে দেখুন: নাক দিয়ে ধীরে ধীরে শ্বাস ছাড়ুন।',
  'reminder.body.water': 'আপনার হাত কোথায়? মুখের কাছে থাকলে এটি করে দেখুন: মন দিয়ে এক চুমুক পানি পান করুন।',
  'notABite.announce.offered': 'অ্যালার্ম। এটি ভুল অ্যালার্ম হলে “কামড়াইনি” চাপুন।',
  'notABite.announce.marked': '“কামড়াইনি” হিসেবে চিহ্নিত হয়েছে। এটি গোনা হবে না। ফিরিয়ে নিতে “পূর্বাবস্থায় ফেরান” চাপুন।',
  'notABite.toast.alarm': 'অ্যালার্ম।',
  'notABite.toast.question': 'শুধু হাত রেখেছিলেন?',
  'notABite.toast.marked': '“কামড়াইনি” হিসেবে চিহ্নিত হয়েছে। এটি গোনা হবে না।',
  'notABite.toast.calibrateOffer': 'আপনি কীভাবে থুতনি রাখেন তা শেখাতে চান? এক মিনিট লাগবে।',
  'notABite.calibrate': 'ক্যালিব্রেট করুন',
  'notABite.button': 'কামড়াইনি',
  'notABite.undo': 'পূর্বাবস্থায় ফেরান',
  'notABite.close': 'বন্ধ করুন',
};
