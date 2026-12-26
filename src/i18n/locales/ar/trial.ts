// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale ar.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, zero {{count} أيام متبقية} one {يوم واحد متبقٍّ} two {يومان متبقيان} few {{count} أيام متبقية} many {{count} يومًا متبقيًا} other {{count} يوم متبقٍّ}}',
  'trial.left.hours': '{count, plural, zero {{count} ساعات متبقية} one {ساعة واحدة متبقية} two {ساعتان متبقيتان} few {{count} ساعات متبقية} many {{count} ساعة متبقية} other {{count} ساعة متبقية}}',
  'trial.left.underHour': 'أقل من ساعة متبقية',
  'trial.ended.none': 'انتهت تجربتك المجانية. ما زال سجلك محفوظًا على هذا الجهاز.',
  'trial.ended.logged': 'انتهت تجربتك المجانية. {count, plural, zero {سجّلت {count} تنبيهات} one {سجّلت تنبيهًا واحدًا} two {سجّلت تنبيهين} few {سجّلت {count} تنبيهات} many {سجّلت {count} تنبيهًا} other {سجّلت {count} تنبيه}}، وما زال سجلك محفوظًا على هذا الجهاز.',
};
