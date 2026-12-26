// NEEDS NATIVE REVIEW (machine draft). Scope "language", locale id.
import type { messages as en } from '../../scopes/language';

export const messages: Record<keyof typeof en, string> = {
  'title': 'Bahasa',
  'groupLabel': 'Bahasa aplikasi',
  'intro': 'Pilih bahasa untuk layar aplikasi. Situs web, blog, dan email tetap dalam bahasa Inggris.',
  'draftNote': 'Terjemahan ini adalah draf mesin dan belum diperiksa oleh penutur asli. Beberapa kata mungkin kurang tepat.',
  'loadFailed': 'Bahasa itu tidak dapat dimuat. Periksa koneksimu lalu coba lagi.',
  'loading': 'Memuat…',
};
