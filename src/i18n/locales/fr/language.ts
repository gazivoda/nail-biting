// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale fr.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': 'Langue',
  'groupLabel': 'Langue de l\'app',
  'intro': 'Choisis la langue des écrans de l\'app. Le site web, le blog et les e-mails restent en anglais.',
  'draftNote': 'Cette traduction est un brouillon automatique et n\'a pas encore été relue par une personne de langue maternelle. Certaines formulations peuvent être maladroites.',
  'loadFailed': 'Impossible de charger cette langue. Vérifie ta connexion et réessaie.',
  'loading': 'Chargement…',
};
