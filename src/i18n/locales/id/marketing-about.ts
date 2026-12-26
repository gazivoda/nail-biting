// NEEDS NATIVE REVIEW (machine draft). Scope "marketing-about", locale id.
import type { messages as en } from '../../scopes/marketing-about';

export const messages: Record<keyof typeof en, string> = {
  'bc.about': 'Tentang',
  'hero.title': 'Tentang Stop <hl>Biting</hl>',
  'hero.lede': 'Dibuat oleh penggigit kuku, untuk para penggigit kuku. Inilah alasan aplikasi ini ada.',
  'story.heading': 'Cerita pendirinya',
  'story.p1': 'Saya Igor Gazivoda, pengembang perangkat lunak. Saya menggigit kuku selama lebih dari 20 tahun. Bukan sesekali: terus-menerus, otomatis, tanpa sadar sampai kukunya sudah rusak.',
  'story.p2': 'Saya sudah mencoba semuanya: kuteks pahit, gelang pengingat, tekad semata. Semuanya gagal dengan cara yang sama. Kebiasaan ini otomatis. Terjadi di bawah ambang kesadaran. Saat saya sadar tangan saya ada di mulut, saya sudah menggigit selama 30 detik.',
  'story.p3': 'Saat membaca penelitian tentang pelatihan pembalikan kebiasaan (Habit Reversal Training, HRT), saya paham mengapa yang lain gagal. Inti HRT adalah bahwa kesadaranlah hambatannya: kamu tidak bisa menghentikan kebiasaan yang tidak kamu tahu sedang terjadi. Penanganan standar emas ini benar-benar dimulai dengan "latihan kesadaran" sebelum yang lain.',
  'story.p4': 'Saya punya webcam. Saya bisa memprogram. Saya tahu MediaPipe bisa melacak tangan langsung di perangkat. Jadi saya membuat komponen kesadarannya, bagian HRT yang paling sulit dilakukan sendirian.',
  'does.heading': 'Apa yang dilakukan Stop Biting',
  'does.p1': 'Stop Biting memakai webcam komputermu dan kerangka kerja MediaPipe dari Google (dikompilasi ke WebAssembly dan berjalan sepenuhnya di browsermu) untuk mendeteksi saat tanganmu bergerak ke mulut. Saat itu terjadi, alarm berbunyi.',
  'does.p2': 'Alarm itu adalah sinyal kesadaran dari luar yang oleh penelitian HRT disebut sebagai komponen terpenting dari penanganan ini. Alarm menangkap kejadian yang terlewat oleh pemantauan diri. Kebanyakan terjadi tanpa kamu sadari.',
  'does.p3': 'Aplikasi juga mencatat waktu setiap deteksi, sehingga kamu melihat frekuensi gigitanmu yang sebenarnya, bukan perkiraanmu. Hitungan nyata, bukan tebakan, itulah yang membuat kebiasaan ini bisa kamu tangani.',
  'privacy.heading': 'Privasi: tidak bisa ditawar',
  'privacy.p1': 'Aplikasi ini memakai webcammu. Itu butuh kepercayaan. Saya merancangnya agar kepercayaan itu bisa dibuktikan, bukan sekadar dijanjikan.',
  'privacy.p2': 'Semua pemrosesan video berjalan dalam WebAssembly di perangkatmu. Tidak ada video, bingkai, atau deteksi yang dikirim. Kamu bisa memutus koneksi internet setelah aplikasi dimuat dan aplikasi akan berfungsi sama persis. Kamu bisa membuktikannya dengan mengamati lalu lintas jaringan saat aplikasi berjalan.',
  'privacy.p3': '{sync, select, on {Catatan alarm dan gigitanmu disimpan di browsermu dan hanya disalin ke akunmu jika kamu menyalakan sinkronisasi.} other {Catatan alarm dan gigitanmu disimpan di browsermu.}} Situs ini menghitung kunjungan halaman dengan Google Analytics; itu tidak pernah mencakup apa pun dari kameramu.',
  'tech.heading': 'Teknologinya',
  'tech.p1': 'Model deteksinya dibangun di atas <link>Hand Landmarker dari Google MediaPipe</link>, yang menemukan 21 titik pada tangan. Stop Biting menjalankannya lima kali per detik. Modelnya berjalan dalam WebAssembly (format eksekusi biner terisolasi yang didukung semua browser modern), artinya tidak punya akses jaringan dan tidak bisa membaca file di luar sandbox browser.',
  'tech.p2': 'Deteksi kedekatan mulut membandingkan koordinat titik tangan dengan koordinat titik wajah di setiap bingkai. Saat sebuah titik tangan berada dalam ambang deteksi area mulut selama beberapa waktu, alarm berbunyi.',
  'site.heading': 'Bagaimana situs ini ditulis',
  'site.p1': 'Setiap artikel, panduan, dan perbandingan di sini saya tulis sendiri. Saya pengembang, bukan klinisi, dan <link>halaman kebijakan editorial dan koreksi</link> menjelaskan persis apa artinya bagi yang kamu baca: bagaimana klaim diberi sumber, bagaimana ucapan saya tentang produk pesaing diperiksa, dan cara memberi tahu saya jika ada yang salah di situs ini.',
};
