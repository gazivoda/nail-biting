// NEEDS NATIVE REVIEW (machine draft). Scope "alarm", locale id.
import type { messages as en } from '../../scopes/alarm';

export const messages: Record<keyof typeof en, string> = {
  'overlay.title': 'Turunkan tangan',
  'overlay.hint': 'Tekan ibu jarimu ke setiap ujung jari.',
  'alert.tabTitle': '⚠️ Berhenti menggigit kuku! – Stop Biting',
  'alert.notification.title': 'Berhenti menggigit kuku!',
  'alert.notification.body': 'Gigitan kuku terdeteksi. Jauhkan tanganmu.',
  'suggestion.thumbs': 'Tekan ibu jari ke setiap ujung jari',
  'suggestion.fist': 'Kepal lalu lepaskan tangan · 5×',
  'suggestion.exhale': 'Buang napas perlahan lewat hidung',
  'suggestion.water': 'Minum seteguk air dengan sadar',
  'reminder.title': 'Cek tanganmu',
  'reminder.body.thumbs': 'Di mana tanganmu? Kalau dekat wajah, coba: tekan ibu jari ke setiap ujung jari.',
  'reminder.body.fist': 'Di mana tanganmu? Kalau dekat wajah, coba: kepal lalu lepaskan tangan · 5×.',
  'reminder.body.exhale': 'Di mana tanganmu? Kalau dekat wajah, coba: buang napas perlahan lewat hidung.',
  'reminder.body.water': 'Di mana tanganmu? Kalau dekat wajah, coba: minum seteguk air dengan sadar.',
  'notABite.announce.offered': 'Alarm. Jika ini alarm palsu, tekan Bukan gigitan.',
  'notABite.announce.marked': 'Ditandai sebagai bukan gigitan. Tidak dihitung. Tekan Urungkan untuk membatalkan.',
  'notABite.toast.alarm': 'Alarm.',
  'notABite.toast.question': 'Tanganmu hanya bertumpu?',
  'notABite.toast.marked': 'Ditandai sebagai bukan gigitan. Tidak dihitung.',
  'notABite.toast.calibrateOffer': 'Mau mengajarinya cara kamu bertopang dagu? Hanya perlu satu menit.',
  'notABite.calibrate': 'Kalibrasi',
  'notABite.button': 'Bukan gigitan',
  'notABite.undo': 'Urungkan',
  'notABite.close': 'Tutup',
};
