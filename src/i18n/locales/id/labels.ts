// NEEDS NATIVE REVIEW (machine draft). Scope "labels", locale id.
import type { messages as en } from '../../scopes/labels';

export const messages: Record<keyof typeof en, string> = {
  'tag.stress': 'Stres',
  'tag.focus': 'Fokus mendalam',
  'tag.boredom': 'Bosan',
  'tag.unknown': 'Tidak yakin',
  'tag.urge': 'Dorongan',
  'behavior.nail_biting.label': 'Menggigit kuku',
  'behavior.nail_biting.short': 'Kuku',
  'behavior.nail_biting.description': 'Ujung jari di dekat mulut selama sekitar 0,6 detik. Ini pemeriksaan yang selalu dipakai aplikasi.',
  'behavior.cuticle_skin_biting.label': 'Menggigit kutikula dan kulit',
  'behavior.cuticle_skin_biting.short': 'Kutikula',
  'behavior.cuticle_skin_biting.description': 'Pemeriksaan mulut yang sama dengan menggigit kuku, dicatat dengan nama ini. Pilih yang cocok untukmu; keduanya berbagi satu pemeriksaan, jadi hanya satu yang bisa menyala.',
  'behavior.nose_picking.label': 'Mengupil',
  'behavior.nose_picking.short': 'Hidung',
  'behavior.nose_picking.description': 'Ujung telunjuk atau kelingking di hidung selama sekitar 1,6 detik.',
  'behavior.eye_area_pulling.label': 'Mencabuti bulu mata dan alis',
  'behavior.eye_area_pulling.short': 'Mata',
  'behavior.eye_area_pulling.description': 'Ibu jari dan satu jari menjepit di mata atau alis selama sekitar 1,4 detik.',
  'behavior.face_skin_picking.label': 'Mengorek kulit wajah',
  'behavior.face_skin_picking.short': 'Kulit wajah',
  'behavior.face_skin_picking.description': 'Ujung jari bergerak kecil berulang-ulang di pipi, dagu, atau dahi selama sekitar 3 detik.',
  'behavior.hair_pulling.label': 'Mencabuti rambut',
  'behavior.hair_pulling.short': 'Rambut',
  'behavior.hair_pulling.description': 'Gerakan menjepit di atas dahi selama sekitar 2 detik. Kamera harus diarahkan cukup tinggi agar puncak kepalamu terlihat.',
};
