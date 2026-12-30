export const INITIAL_STUDENTS = [
  {
    id: 1,
    nis: '2401001',
    nisn: '0099100001',
    nikMasked: '6303••••••••0001',
    name: 'Raka Pratama',
    gender: 'L',
    status: 'H',
    note: '',
    baseSemester: { H: 14, I: 0, S: 1, A: 0 },
    dailyScore: 86,
    dailyNote: 'Aktif saat diskusi teks prosedur.',
    sumatifScore: 84,
    sasScore: 88,
  },
  {
    id: 2,
    nis: '2401002',
    nisn: '0099100002',
    nikMasked: '6372••••••••0002',
    name: 'Nadia Putri Kirana',
    gender: 'P',
    status: 'H',
    note: '',
    baseSemester: { H: 15, I: 0, S: 0, A: 0 },
    dailyScore: 92,
    dailyNote: 'Rapi menyusun kerangka paragraf.',
    sumatifScore: 90,
    sasScore: 93,
  },
  {
    id: 3,
    nis: '2401003',
    nisn: '0099100003',
    nikMasked: '6303••••••••0003',
    name: 'Fajar Nugroho',
    gender: 'L',
    status: 'I',
    note: 'Izin lomba pramuka',
    baseSemester: { H: 13, I: 1, S: 0, A: 0 },
    dailyScore: 78,
    dailyNote: 'Perlu melengkapi latihan bab 3.',
    sumatifScore: 80,
    sasScore: 82,
  },
  {
    id: 4,
    nis: '2401004',
    nisn: '0099100004',
    nikMasked: '6372••••••••0004',
    name: 'Siti Aulia Rahma',
    gender: 'P',
    status: 'S',
    note: 'Surat istirahat orang tua',
    baseSemester: { H: 12, I: 0, S: 2, A: 0 },
    dailyScore: 84,
    dailyNote: 'Pemahaman kosakata baku baik.',
    sumatifScore: 86,
    sasScore: 85,
  },
  {
    id: 5,
    nis: '2401005',
    nisn: '0099100005',
    nikMasked: '6303••••••••0005',
    name: 'Bagas Saputra',
    gender: 'L',
    status: 'H',
    note: '',
    baseSemester: { H: 14, I: 0, S: 0, A: 1 },
    dailyScore: 74,
    dailyNote: 'Perlu lebih teliti membaca soal.',
    sumatifScore: 76,
    sasScore: 79,
  },
  {
    id: 6,
    nis: '2401006',
    nisn: '0099100006',
    nikMasked: '6372••••••••0006',
    name: 'Alya Maharani',
    gender: 'P',
    status: 'H',
    note: '',
    baseSemester: { H: 15, I: 0, S: 0, A: 0 },
    dailyScore: 89,
    dailyNote: 'Presentasi lugas dan runtut.',
    sumatifScore: 88,
    sasScore: 91,
  },
];

export const INITIAL_JOURNALS = [
  {
    id: 'j-1',
    meeting: 1,
    date: '2026-12-23',
    jpSlots: ['JP 1', 'JP 2'],
    material: 'Struktur & Kaidah Kebahasaan Teks Laporan Hasil Observasi',
    followUp: 'Siswa menandai kalimat definisi dan deskripsi berkelompok.',
    driveUrl: 'https://drive.google.com/drive/folders/modul-lho',
  },
  {
    id: 'j-2',
    meeting: 2,
    date: '2026-12-28',
    jpSlots: ['JP 3', 'JP 4'],
    material: 'Menyusun Kerangka Karangan & Menyunting Ejaan (EYD V)',
    followUp: 'Draf paragraf dikumpulkan untuk umpan balik pertemuan depan.',
    driveUrl: 'https://drive.google.com/drive/folders/lkpd-eyd',
  },
];

export const SHOWCASE_TABS = [
  {
    id: 'jurnal',
    label: 'Jurnal',
    fullLabel: 'Jurnal Mengajar',
    summary:
      'Pilih lebih dari satu Jam Pelajaran (JP), pisahkan materi tiap jam bila perlu, tulis tindak lanjut, dan tempel tautan folder Google Drive langsung di satu form.',
  },
  {
    id: 'penilaian',
    label: 'Penilaian',
    fullLabel: 'Penilaian & Asesmen',
    summary:
      'Pisahkan Penilaian Harian, Sumatif, dan SAS dengan bobot otomatis serta catatan per siswa. NIK siswa disamarkan di tabel agar aman saat difoto atau dibagikan.',
  },
  {
    id: 'absensi',
    label: 'Absensi',
    fullLabel: 'Presensi Harian',
    summary:
      'Seluruh siswa otomatis berstatus Hadir saat tanggal baru dibuka. Guru cukup mengubah status siswa yang Izin, Sakit, atau Alpa; rekap semester langsung terhitung.',
  },
  {
    id: 'portal',
    label: 'Portal',
    fullLabel: 'Portal Masuk',
    summary:
      'Login dengan email resmi sekolah dan pilih periode akademik aktif maupun arsip (Ganjil/Genap). Dilengkapi mode Terang/Gelap serta indikator koneksi cloud Supabase.',
  },
];

export const VALUE_PILLARS = [
  {
    title: 'Absen satu kelas dalam beberapa detik',
    desc: 'Status bawaan langsung Hadir. Cukup klik Izin, Sakit, atau Alpa bagi siswa yang berhalangan. Tombol Tandai Semua Hadir dan Reset Tanggal Ini menjaga koreksi tetap cepat.',
    meta: 'Presensi',
  },
  {
    title: 'Jurnal mengajar rapi per Jam Pelajaran',
    desc: 'Mendukung jadwal blok multi-JP dengan opsi membedakan materi di tiap jam. Tautkan materi PDF, slide, atau LKPD melalui kolom Link Google Drive tanpa memenuhi penyimpanan server.',
    meta: 'Jurnal',
  },
  {
    title: 'Penilaian Harian langsung tampil di Waka',
    desc: 'Tidak perlu menunggu akhir semester untuk mengecek kelengkapan nilai. Nilai Harian langsung tersinkronisasi saat disimpan, sementara Sumatif dan SAS tetap terkendali dalam status Draft.',
    meta: 'Sinkronisasi',
  },
  {
    title: 'Arsip multi-periode & siap export Excel',
    desc: 'Data Ganjil dan Genap tersimpan di cloud Supabase tanpa saling menimpa. Kapan pun sekolah memerlukan arsip cetak, seluruh tabel dapat diunduh sebagai file spreadsheet.',
    meta: 'Arsip',
  },
];

export const WORKFLOW_STEPS = [
  {
    num: '1',
    title: 'Pilih paket di Lynk.id',
    desc: 'Tentukan siklus Semester atau Tahunan sesuai kalender mengajar, lalu selesaikan pembayaran lokal.',
  },
  {
    num: '2',
    title: 'Aktivasi akun sekolah',
    desc: 'Tim SolusiDigitalWeb menyiapkan periode aktif, daftar kelas/mapel, dan akun guru maksimal 1×24 jam.',
  },
  {
    num: '3',
    title: 'Pakai dari HP & laptop',
    desc: 'Masuk lewat browser tanpa instalasi. Absen dari HP di kelas, olah nilai dan export Excel dari laptop.',
  },
];

export const FAQS = [
  {
    q: 'Bagaimana alur aktivasi setelah membayar di Lynk.id?',
    a: 'Setelah checkout selesai di Lynk.id, Anda akan diarahkan ke tautan konfirmasi WhatsApp. Dalam maksimal 1×24 jam kerja, akun guru atau sekolah beserta periode akademik aktif langsung kami siapkan.',
  },
  {
    q: 'Mengapa tidak menggunakan tagihan bulanan?',
    a: 'Karena periode mengajar berjalan per semester (6 bulan), bukan bulanan. Tagihan per semester atau tahunan membuat administrasi guru dan bendahara jauh lebih praktis tanpa perpanjangan berulang.',
  },
  {
    q: 'Apakah data sekolah tetap bisa diunduh dalam bentuk Excel?',
    a: 'Ya. Setiap modul — Presensi, Jurnal Mengajar, dan Penilaian — memiliki tombol Export Excel agar sekolah selalu memegang cadangan data lokal kapan pun dibutuhkan.',
  },
  {
    q: 'Apakah bisa kustom format rekap, domain sekolah (.sch.id), atau lebih dari 25 guru?',
    a: 'Bisa. Gunakan tombol Konsultasi Tim untuk mendiskusikan penyesuaian format cetak, migrasi data siswa dari Excel lama, domain khusus, hingga database terpisah.',
  },
  {
    q: 'Aplikasi ini berbasis perangkat apa?',
    a: 'REKAJAR berbasis desktop. Tampilan tabel presensi, jurnal mengajar, dan penilaian siswa dirancang agar lebih lega, cepat, dan nyaman dikelola melalui layar komputer atau laptop.',
  },
];