export const SITE_CONFIG = {
  appName: 'REKAJAR',
  fullName: 'Rekam Aktivitas Ajar',
  publisher: 'SolusiDigitalWeb',
  publisherUrl: 'https://solusidigitalweb.my.id',
  activePeriod: '2026/2027 — Genap • Aktif',
  // Ganti dengan URL aplikasi demo / Vercel Anda jika sudah tersedia
  liveDemoUrl: '#showcase',
  // Ganti dengan nomor WhatsApp aktif Anda (format internasional tanpa + atau spasi)
  whatsappNumber: '6285171154989',
  email: 'jokitafile2025@gmail.com',
  responseSla: 'Aktivasi akun maksimal 1×24 jam kerja setelah pembayaran terverifikasi',
};

export const PRICING_PLANS = [
  {
    id: 'mandiri',
    name: 'Guru Mandiri',
    tagline: 'Untuk guru yang ingin bebas dari tumpukan file Excel per kelas.',
    badge: null,
    highlight: false,
    price: {
      semester: 29000,
      yearly: 49000,
    },
    periodLabel: {
      semester: '/ 6 bulan',
      yearly: '/ 12 bulan',
    },
    savingNote: 'Hemat Rp 9.000 dibanding 2 semester',
    checkoutUrl: {
      semester: 'http://lynk.id/solusidigitalweb/5r43xxn15rxe/checkout',
      yearly: 'http://lynk.id/solusidigitalweb/6w7p11dxd3yn/checkout',
    },
    ctaText: 'Beli via Lynk.id',
    features: [
      '1 akun guru aktif (hingga 4 rombel/kelas)',
      'Presensi harian H/I/S/A + Tandai Semua Hadir',
      'Jurnal mengajar multi-JP & lampiran link Drive',
      'Rekap otomatis semester & Export Excel (.xlsx)',
      'Akses cloud Supabase — buka dari HP & laptop',
    ],
  },
  {
    id: 'pro',
    name: 'Guru Pro Mapel',
    tagline: 'Alur lengkap dari absen pagi hingga nilai akhir rapor siap serah.',
    badge: 'Paling Diminati',
    highlight: true,
    price: {
      semester: 59000,
      yearly: 99000,
    },
    periodLabel: {
      semester: '/ 6 bulan',
      yearly: '/ 12 bulan',
    },
    savingNote: 'Hemat Rp 19.000 dibanding 2 semester',
    checkoutUrl: {
      semester: 'http://lynk.id/solusidigitalweb/jgj0xxmd34em/checkout',
      yearly: 'http://lynk.id/solusidigitalweb/dlv8yypwwky8/checkout',
    },
    ctaText: 'Langganan Pro via Lynk.id',
    features: [
      'Semua fitur Guru Mandiri tanpa batas rombel',
      'Penilaian Harian, Sumatif & SAS terstruktur',
      'Atur bobot nilai (Sumatif / SAS) otomatis',
      'Catatan evaluasi per siswa di setiap tugas',
      'Arsip multi-periode (Ganjil / Genap) tersimpan aman',
      'Prioritas bantuan setup awal via WhatsApp',
    ],
  },
  {
    id: 'sekolah',
    name: 'Sekolah & Waka',
    tagline: 'Satu ruang pantau real-time untuk seluruh guru & Wakil Kurikulum.',
    badge: 'Terbaik untuk Tim',
    highlight: false,
    price: {
      semester: 399000,
      yearly: 699000,
    },
    periodLabel: {
      semester: '/ 6 bulan',
      yearly: '/ 12 bulan',
    },
    savingNote: 'Hemat Rp 99.000 (~Rp 2.300/guru/bulan)',
    checkoutUrl: {
      semester: 'http://lynk.id/solusidigitalweb/dyn9ww56x8k3/checkout',
      yearly: 'http://lynk.id/solusidigitalweb/lov066vq8q57/checkout',
    },
    ctaText: 'Aktifkan Paket Sekolah',
    features: [
      'Hingga 25 akun guru + 1 akun Waka Kurikulum',
      'Penilaian Harian otomatis tampil di panel Waka',
      'Status pengiriman nilai lintas kelas (Draft / Terkirim)',
      'Masking NIK otomatis untuk menjaga privasi siswa',
      'Import massal data siswa & jadwal awal dibantu tim',
      'Export rekap gabungan tingkat sekolah siap cetak',
    ],
  },
];