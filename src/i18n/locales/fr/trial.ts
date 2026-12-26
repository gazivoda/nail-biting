// NEEDS NATIVE REVIEW (machine draft). Scope "trial", locale fr.
import type { messages as en } from '../../scopes/trial';

export const messages: Record<keyof typeof en, string> = {
  'trial.left.days': '{count, plural, one {{count} jour restant} other {{count} jours restants}}',
  'trial.left.hours': '{count, plural, one {{count} heure restante} other {{count} heures restantes}}',
  'trial.left.underHour': 'Moins d\'une heure restante',
  'trial.ended.none': 'Ton essai gratuit est terminé. Ton historique est toujours enregistré sur cet appareil.',
  'trial.ended.logged': 'Ton essai gratuit est terminé. Il a enregistré {count, plural, one {{count} alerte} other {{count} alertes}}, et ton historique est toujours enregistré sur cet appareil.',
};
