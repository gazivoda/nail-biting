// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale id.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, other {{count} hari lagi}}',
  'trial.left.hours': '{count, plural, other {{count} jam lagi}}',
  'trial.left.underHour': 'Kurang dari satu jam lagi',
  'trial.ended.none': 'Uji coba gratismu sudah berakhir. Riwayatmu masih tersimpan di perangkat ini.',
  'trial.ended.logged': 'Uji coba gratismu sudah berakhir. Ada {count, plural, other {{count} peringatan}} yang dicatat, dan riwayatmu masih tersimpan di perangkat ini.',
};
