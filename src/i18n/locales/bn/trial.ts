// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale bn.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, one {{count} দিন বাকি} other {{count} দিন বাকি}}',
  'trial.left.hours': '{count, plural, one {{count} ঘণ্টা বাকি} other {{count} ঘণ্টা বাকি}}',
  'trial.left.underHour': 'এক ঘণ্টার কম বাকি',
  'trial.ended.none': 'আপনার ফ্রি ট্রায়াল শেষ হয়েছে। আপনার ইতিহাস এখনও এই ডিভাইসে সেভ আছে।',
  'trial.ended.logged': 'আপনার ফ্রি ট্রায়াল শেষ হয়েছে। এতে {count, plural, one {{count}টি সতর্কতা} other {{count}টি সতর্কতা}} লেখা হয়েছে, আর আপনার ইতিহাস এখনও এই ডিভাইসে সেভ আছে।',
};
