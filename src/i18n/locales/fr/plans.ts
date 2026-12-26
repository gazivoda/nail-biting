// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale fr.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': 'Autres façons d\'acheter',
  'plan.lifetime': 'À vie',
  'lifetime.badge': 'Meilleure offre',
  'lifetime.once': 'une fois',
  'lifetime.priceAtCheckout': 'Prix affiché au moment du paiement',
  'lifetime.band.body': 'Paie une seule fois au lieu de chaque mois ou chaque année. Tout le contenu de la formule mensuelle est inclus, sans renouvellement, aussi longtemps que Stop Biting est proposé. Commence l\'essai gratuit, puis choisis À vie dans l\'app.',
  'lifetime.band.cta': 'Commencer l\'essai gratuit',
  'gift.title': 'L\'offrir en cadeau',
  'gift.body.length': 'Achète {length} de Stop Biting pour quelqu\'un d\'autre. Nous t\'envoyons par e-mail un lien à transmettre. La personne se connecte, l\'ouvre et l\'active une seule fois. Le cadeau commence quand ni essai ni abonnement ne la couvre.',
  'gift.body.plain': 'Achète un accès à Stop Biting pour quelqu\'un d\'autre. Nous t\'envoyons par e-mail un lien à transmettre. La personne se connecte, l\'ouvre et l\'active une seule fois. Le cadeau commence quand ni essai ni abonnement ne la couvre.',
  'gift.thanks': 'Merci. Le lien cadeau est en cours d\'envoi à l\'adresse utilisée pour le paiement. Cela peut prendre quelques minutes.',
  'gift.failed': 'La page de paiement n\'a pas pu se charger. Si tu utilises un bloqueur de publicité, autorise paddle.com pour ce site et recharge la page, ou écris à hello@stopbiting.today.',
  'gift.buy': 'Acheter un cadeau',
  'length.years': '{count, plural, one {un an} other {{count} ans}}',
  'length.months': '{count, plural, one {un mois} other {{count} mois}}',
  'length.days': '{count, plural, one {un jour} other {{count} jours}}',
};
