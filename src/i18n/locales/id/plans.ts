// NEEDS NATIVE REVIEW (machine draft). Scope "plans", locale id.
import type { messages as en } from '../../scopes/plans';

export const messages: Record<keyof typeof en, string> = {
  'extras.label': 'Cara lain untuk membeli',
  'plan.lifetime': 'Seumur hidup',
  'lifetime.badge': 'Penawaran terbaik',
  'lifetime.once': 'sekali bayar',
  'lifetime.priceAtCheckout': 'Harga ditampilkan saat pembayaran',
  'lifetime.band.body': 'Bayar sekali, bukan setiap bulan atau tahun. Mencakup semua yang ada di paket bulanan, tanpa perpanjangan, selama Stop Biting ditawarkan. Mulai uji coba gratis, lalu pilih Seumur hidup di aplikasi.',
  'lifetime.band.cta': 'Mulai uji coba gratis',
  'gift.title': 'Berikan sebagai hadiah',
  'gift.body.length': 'Beli {length} Stop Biting untuk orang lain. Kami mengirimimu tautan lewat email untuk diteruskan. Mereka masuk, membukanya, dan menukarkannya satu kali. Hadiah dimulai saat mereka tidak memiliki uji coba atau langganan.',
  'gift.body.plain': 'Beli akses Stop Biting untuk orang lain. Kami mengirimimu tautan lewat email untuk diteruskan. Mereka masuk, membukanya, dan menukarkannya satu kali. Hadiah dimulai saat mereka tidak memiliki uji coba atau langganan.',
  'gift.thanks': 'Terima kasih. Tautan hadiah sedang dikirim ke alamat email yang kamu pakai untuk membayar. Ini bisa memakan waktu beberapa menit.',
  'gift.failed': 'Halaman pembayaran tidak dapat dimuat. Jika kamu memakai pemblokir iklan, izinkan paddle.com untuk situs ini lalu muat ulang, atau kirim email ke hello@stopbiting.today.',
  'gift.buy': 'Beli hadiah',
  'length.years': '{count, plural, other {{count} tahun}}',
  'length.months': '{count, plural, other {{count} bulan}}',
  'length.days': '{count, plural, other {{count} hari}}',
};
