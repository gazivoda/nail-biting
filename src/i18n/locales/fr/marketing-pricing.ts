// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-pricing", locale fr.
import type { messages as en } from '../../scopes/marketing-pricing';

export const messages: Record<keyof typeof en, string> = {
  'bc.pricing': 'Tarifs',
  'includes.heading': 'Ce que comprend chaque formule',
  'faq.heading': 'Questions sur les tarifs',
  'faq.1.q': 'Comment fonctionne l\'essai gratuit de {trialDays, plural, one {# jour} other {# jours}} ?',
  'faq.1.a': 'Chaque compte commence par un essai gratuit de {trialDays, plural, one {# jour} other {# jours}} qui comprend toutes les fonctions de détection et de suivi, sans carte bancaire. À la fin de l\'essai, choisis la formule mensuelle ou annuelle pour continuer.',
  'faq.2.q': 'Quelle est la différence entre les formules mensuelle et annuelle ?',
  'faq.2.a': 'Les deux formules comprennent les mêmes fonctions : la détection aussi longtemps que tu la laisses tourner, la série en cours et la meilleure série, l\'historique complet avec les déclencheurs, et le son, le flash ou les deux. La formule annuelle est facturée une fois {pYearly} (environ {pMonthlyEq}/mois, soit {pSave} d\'économie par rapport à {pMonthly}/mois) et ajoute l\'assistance prioritaire.',
  'faq.3.q': 'Comment fonctionnent les paiements ?',
  'faq.3.a': 'Les paiements sont gérés par Paddle, un marchand officiel (merchant of record) sécurisé. Stop Biting ne voit ni ne stocke jamais les données de ta carte.',
  'faq.4.q': 'Puis-je annuler à tout moment ?',
  'faq.4.a': 'Oui. Annule à tout moment dans les réglages de l\'app et tu gardes l\'accès jusqu\'à la fin de la période payée. Voir la <link>politique de remboursement</link> pour les détails.',
  // the free plan (flag free_tier); {freeMinutes} and {freeDays} are shared/plans.js
  'free.lede': '{trialDays, plural, one {# jour} other {# jours}} d\'essai gratuit complet, sans carte. Ensuite, {freeMinutes} minutes par jour restent gratuites. Choisis une formule pour l\'utiliser toute la journée.',
  'free.heading': 'Formule gratuite : {freeMinutes} minutes par jour',
  'free.body': 'Après l\'essai, tu gardes {freeMinutes} minutes de détection par jour, avec ta série, toutes les alertes et les {freeDays} derniers jours d\'historique. Elle démarre toute seule et sans carte. L\'historique plus ancien reste sur ton appareil et réapparaît avec une formule payante.',
  'includes.headingPaid': 'Ce que comprend chaque formule payante',
  'faq.1.aFree': 'Chaque compte commence par un essai gratuit de {trialDays, plural, one {# jour} other {# jours}} qui comprend toutes les fonctions de détection et de suivi, sans carte bancaire. À la fin de l\'essai, tu gardes {freeMinutes} minutes de détection par jour gratuitement. Choisis une formule si tu veux qu\'elle fonctionne toute la journée.',
  'cta.heading': 'Essaie gratuitement pendant {trialDays, plural, one {# jour} other {# jours}}.',
  'cta.note': 'Sans carte pour commencer. Tu veux d\'abord en savoir plus ? Lis <how>comment fonctionne la détection</how>, ou <calc>calcule ce que te coûte cette habitude</calc>.',
};
