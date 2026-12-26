// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-demo", locale id.
import type { messages as en } from '../../scopes/marketing-demo';

export const messages: Record<keyof typeof en, string> = {
  'start': 'Coba demo langsung',
  'retry': 'Coba lagi',
  'again': 'Jalankan lagi',
  'loading': 'Mengunduh model AI (~20 MB, satu kali)…',
  'hint': 'Dekatkan ujung jari ke bibirmu untuk mendengar alarm',
  'offer': 'Gratis {trialDays} hari, tanpa kartu',
  'result': '{count, plural, =0 {Tidak ada yang tertangkap dalam 60 detik. Jalankan lagi dan sentuh bibirmu untuk mendengar alarm.} other {Kamu tertangkap # kali dalam 60 detik. Aplikasi melakukan ini sepanjang hari, selama kamu bekerja.}}',
  'catch': 'Itu alarmnya. Sejauh ini tertangkap {count, plural, other {# kali}}.',
  'failure': 'Kamu tetap bisa <trial>memulai uji coba gratis</trial> ({offer}) atau membaca <how>cara kerja deteksi</how>.',
};
