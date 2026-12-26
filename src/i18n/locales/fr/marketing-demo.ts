// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale fr.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': 'Essayer la démo en direct',
  'retry': 'Réessayer',
  'again': 'Relancer',
  'loading': 'Téléchargement des modèles d\'IA (environ 20 Mo, une seule fois)…',
  'hint': 'Porte le bout d\'un doigt à tes lèvres pour entendre l\'alarme',
  'offer': '{trialDays, plural, one {# jour} other {# jours}} gratuits, sans carte',
  'result': '{count, plural, =0 {Rien repéré en 60 secondes. Relance la démo et touche tes lèvres pour entendre l\'alarme.} one {Repéré une fois en 60 secondes. L\'app fait cela toute la journée, pendant que tu travailles.} other {Repéré # fois en 60 secondes. L\'app fait cela toute la journée, pendant que tu travailles.}}',
  'catch': 'C\'est l\'alarme. Repéré {count, plural, one {une fois} other {# fois}} jusqu\'ici.',
  'failure': 'Tu peux toujours <trial>commencer l\'essai gratuit</trial> ({offer}) ou lire <how>comment fonctionne la détection</how>.',
};
