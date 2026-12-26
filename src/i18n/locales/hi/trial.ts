// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale hi.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, one {{count} दिन बाकी} other {{count} दिन बाकी}}',
  'trial.left.hours': '{count, plural, one {{count} घंटा बाकी} other {{count} घंटे बाकी}}',
  'trial.left.underHour': 'एक घंटे से कम बाकी',
  'trial.ended.none': 'आपका मुफ़्त ट्रायल खत्म हो गया है। आपका इतिहास अब भी इस डिवाइस पर सेव है।',
  'trial.ended.logged': 'आपका मुफ़्त ट्रायल खत्म हो गया है। इसमें {count, plural, one {{count} अलर्ट दर्ज हुआ} other {{count} अलर्ट दर्ज हुए}}, और आपका इतिहास अब भी इस डिवाइस पर सेव है।',
};
