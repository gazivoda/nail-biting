// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-pricing", locale id.
import type { messages as en } from '../../scopes/marketing-pricing';

export const messages: Record<keyof typeof en, string> = {
  'bc.pricing': 'Harga',
  'includes.heading': 'Yang termasuk di setiap paket',
  'faq.heading': 'Pertanyaan tentang harga',
  'faq.1.q': 'Bagaimana cara kerja uji coba gratis {trialDays} hari?',
  'faq.1.a': 'Setiap akun dimulai dengan uji coba gratis {trialDays} hari yang mencakup semua fitur deteksi dan pelacakan, tanpa kartu kredit. Saat uji coba berakhir, pilih paket bulanan atau tahunan untuk melanjutkan.',
  'faq.2.q': 'Apa bedanya Bulanan dan Tahunan?',
  'faq.2.a': 'Kedua paket mencakup fitur yang sama: deteksi selama kamu menjalankannya, runtunan saat ini dan terbaik, riwayat lengkap dengan label pemicu, serta suara, kilatan, atau keduanya. Tahunan ditagih sekali sebesar {pYearly} (sekitar {pMonthlyEq}/bulan, hemat {pSave} dibanding tagihan {pMonthly}/bulan) dan menambahkan dukungan prioritas.',
  'faq.3.q': 'Bagaimana cara kerja pembayarannya?',
  'faq.3.a': 'Pembayaran ditangani oleh Paddle, penjual resmi (merchant of record) yang aman. Stop Biting tidak pernah melihat atau menyimpan detail kartumu.',
  'faq.4.q': 'Bisakah dibatalkan kapan saja?',
  'faq.4.a': 'Ya. Batalkan kapan saja dari setelan aplikasi dan kamu tetap punya akses sampai akhir periode yang dibayar. Lihat <link>kebijakan pengembalian dana</link> untuk detailnya.',
  'cta.heading': 'Coba gratis selama {trialDays} hari.',
  'cta.note': 'Tanpa kartu untuk memulai. Ingin tahu dulu? Baca <how>cara kerja deteksinya</how>, atau <calc>hitung berapa kerugianmu akibat menggigit kuku</calc>.',
};
