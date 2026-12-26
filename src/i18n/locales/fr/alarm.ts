// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale fr.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'Baisse les mains',
  'overlay.hint': 'Appuie ton pouce contre le bout de chaque doigt.',
  'alert.tabTitle': '⚠️ Arrête de te ronger les ongles ! – Stop Biting',
  'alert.notification.title': 'Arrête de te ronger les ongles !',
  'alert.notification.body': 'Ongles rongés détectés : éloigne tes mains.',
  'suggestion.thumbs': 'Appuie le pouce contre le bout de chaque doigt',
  'suggestion.fist': 'Serre puis relâche le poing · 5×',
  'suggestion.exhale': 'Expire lentement par le nez',
  'suggestion.water': 'Bois une gorgée d\'eau, en pleine conscience',
  'reminder.title': 'Où sont tes mains ?',
  'reminder.body.thumbs': 'Où sont tes mains ? Si elles sont près de ton visage, essaie ceci : appuie le pouce contre le bout de chaque doigt.',
  'reminder.body.fist': 'Où sont tes mains ? Si elles sont près de ton visage, essaie ceci : serre puis relâche le poing · 5×.',
  'reminder.body.exhale': 'Où sont tes mains ? Si elles sont près de ton visage, essaie ceci : expire lentement par le nez.',
  'reminder.body.water': 'Où sont tes mains ? Si elles sont près de ton visage, essaie ceci : bois une gorgée d\'eau, en pleine conscience.',
  'notABite.announce.offered': 'Alarme. Si c\'était une erreur, appuie sur Fausse alerte.',
  'notABite.announce.marked': 'Marquée comme fausse alerte. Elle n\'est pas comptée. Appuie sur Annuler pour revenir en arrière.',
  'notABite.toast.alarm': 'Alarme.',
  'notABite.toast.question': 'Ta main était juste posée ?',
  'notABite.toast.marked': 'Marquée comme fausse alerte. Elle n\'est pas comptée.',
  'notABite.toast.calibrateOffer': 'Tu veux lui apprendre comment tu poses ton menton ? Cela prend une minute.',
  'notABite.calibrate': 'Calibrer',
  'notABite.button': 'Fausse alerte',
  'notABite.undo': 'Annuler',
  'notABite.close': 'Fermer',
};
