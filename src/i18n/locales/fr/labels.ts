// NEEDS NATIVE REVIEW (machine draft). Scope "labels", locale fr.
import type { messages as en } from '../../scopes/labels';

export const messages: Record<keyof typeof en, string> = {
  'tag.stress': 'Stress',
  'tag.focus': 'Concentration intense',
  'tag.boredom': 'Ennui',
  'tag.unknown': 'Je ne sais pas',
  'tag.urge': 'Envie',
  'behavior.nail_biting.label': 'Se ronger les ongles',
  'behavior.nail_biting.short': 'Ongles',
  'behavior.nail_biting.description': 'Le bout d\'un doigt près de la bouche pendant environ 0,6 seconde. C\'est la vérification que l\'app utilise depuis toujours.',
  'behavior.cuticle_skin_biting.label': 'Se mordiller les cuticules et la peau',
  'behavior.cuticle_skin_biting.short': 'Cuticules',
  'behavior.cuticle_skin_biting.description': 'La même vérification de la bouche que pour les ongles, enregistrée sous ce nom. Choisis celle qui te correspond ; elles partagent une seule vérification, une seule peut donc être active.',
  'behavior.nose_picking.label': 'Se mettre les doigts dans le nez',
  'behavior.nose_picking.short': 'Nez',
  'behavior.nose_picking.description': 'Le bout de l\'index ou de l\'auriculaire au niveau du nez pendant environ 1,6 seconde.',
  'behavior.eye_area_pulling.label': 'S\'arracher les cils et les sourcils',
  'behavior.eye_area_pulling.short': 'Yeux',
  'behavior.eye_area_pulling.description': 'Le pouce et un doigt pincés au niveau de l\'œil ou du sourcil pendant environ 1,4 seconde.',
  'behavior.face_skin_picking.label': 'Se triturer la peau du visage',
  'behavior.face_skin_picking.short': 'Peau du visage',
  'behavior.face_skin_picking.description': 'Le bout d\'un doigt qui fait de petits mouvements répétés sur la joue, le menton ou le front pendant environ 3 secondes.',
  'behavior.hair_pulling.label': 'S\'arracher les cheveux',
  'behavior.hair_pulling.short': 'Cheveux',
  'behavior.hair_pulling.description': 'Un pincement au-dessus du front pendant environ 2 secondes. La caméra doit cadrer assez haut pour voir le sommet de ta tête.',
};
