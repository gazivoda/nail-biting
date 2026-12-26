// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-about", locale fr.
import type { messages as en } from '../../scopes/marketing-about';

export const messages: Record<keyof typeof en, string> = {
  'bc.about': 'À propos',
  'hero.title': 'À propos de Stop <hl>Biting</hl>',
  'hero.lede': 'Créé par quelqu\'un qui se rongeait les ongles, pour ceux qui se rongent les ongles. Voici pourquoi cette app existe.',
  'story.heading': 'L\'histoire du fondateur',
  'story.p1': 'Je suis Igor Gazivoda, développeur de logiciels. Je me suis rongé les ongles pendant plus de 20 ans. Pas de temps en temps : constamment, automatiquement, sans m\'en rendre compte avant que le mal soit fait.',
  'story.p2': 'J\'ai tout essayé : le vernis amer, les bracelets de rappel, la seule volonté. Tout a échoué de la même façon. L\'habitude est automatique. Elle se produit sous le seuil de la conscience. Quand je remarquais que ma main était dans ma bouche, je me rongeais déjà les ongles depuis 30 secondes.',
  'story.p3': 'En lisant les recherches sur l\'entraînement au renversement d\'habitude (HRT), j\'ai compris pourquoi tout le reste avait échoué. L\'idée centrale du HRT est que la prise de conscience est le point de blocage : on ne peut pas interrompre une habitude dont on ignore qu\'elle est en cours. Le traitement de référence commence littéralement par un « entraînement à la prise de conscience », avant toute autre chose.',
  'story.p4': 'J\'avais une webcam. Je savais programmer. Je savais que MediaPipe pouvait suivre les mains directement sur l\'appareil. J\'ai donc construit la partie prise de conscience, celle du HRT qui est la plus difficile à faire seul.',
  'does.heading': 'Ce que fait Stop Biting',
  'does.p1': 'Stop Biting utilise la webcam de ton ordinateur et le framework MediaPipe de Google (compilé en WebAssembly et exécuté entièrement dans ton navigateur) pour détecter quand ta main se dirige vers ta bouche. À ce moment-là, une alarme sonore se déclenche.',
  'does.p2': 'Cette alarme est le signal de prise de conscience externe que la recherche sur le HRT désigne comme la composante la plus décisive du traitement. Elle repère les épisodes que l\'auto-observation laisse passer. La plupart se produisent sans que tu les remarques.',
  'does.p3': 'L\'app enregistre aussi chaque détection avec son heure, pour que tu voies ta fréquence réelle, et non celle que tu estimes. C\'est un vrai décompte, plutôt qu\'une supposition, qui fait de l\'habitude une chose sur laquelle tu peux travailler.',
  'privacy.heading': 'Confidentialité : non négociable',
  'privacy.p1': 'L\'app utilise ta webcam. Cela demande de la confiance. Je l\'ai conçue pour que cette confiance puisse être vérifiée, et pas seulement promise.',
  'privacy.p2': 'Tout le traitement vidéo s\'exécute en WebAssembly sur ton appareil. Aucune vidéo, aucune image et aucune détection n\'est transmise. Tu peux couper ta connexion Internet une fois l\'app chargée et elle fonctionnera à l\'identique. Tu peux le vérifier en observant ton trafic réseau pendant que l\'app fonctionne.',
  'privacy.p3': '{sync, select, on {Ton journal d\'alarmes et d\'épisodes est stocké dans ton navigateur et n\'est copié sur ton compte que si tu actives la synchronisation.} other {Ton journal d\'alarmes et d\'épisodes est stocké dans ton navigateur.}} Le site compte les visites avec Google Analytics ; cela n\'inclut jamais quoi que ce soit venant de ta caméra.',
  'tech.heading': 'La technologie',
  'tech.p1': 'Le modèle de détection repose sur le <link>Hand Landmarker de Google MediaPipe</link>, qui localise 21 points de repère de la main. Stop Biting l\'exécute cinq fois par seconde. Le modèle tourne en WebAssembly (un format d\'exécution binaire isolé, pris en charge par tous les navigateurs modernes) : il n\'a donc aucun accès au réseau et ne peut pas lire de fichiers hors du bac à sable du navigateur.',
  'tech.p2': 'La détection de proximité compare, dans chaque image, les coordonnées des points de la main à celles des points du visage. Quand un point de la main reste assez longtemps dans le seuil de détection autour de la bouche, l\'alarme se déclenche.',
  'site.heading': 'Comment ce site est écrit',
  'site.p1': 'Chaque article, guide et comparatif de ce site est écrit par moi. Je suis développeur, pas clinicien, et la <link>page sur la politique éditoriale et les corrections</link> explique exactement ce que cela signifie pour ce que tu lis : comment les affirmations sont sourcées, comment ce que je dis d\'un produit concurrent est vérifié, et comment me signaler une erreur sur ce site.',
};
