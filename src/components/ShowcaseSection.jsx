import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Link2, Plus, ArrowRight } from 'lucide-react';
import { SHOWCASE_TABS, INITIAL_STUDENTS, INITIAL_JOURNALS } from '../data/rekajarData';

const EASE = [0.22, 1, 0.36, 1];

export default function ShowcaseSection() {
  const [activeTab, setActiveTab] = useState('jurnal');

  // Jurnal state
  const [journals, setJournals] = useState(INITIAL_JOURNALS);
  const [jpSelected, setJpSelected] = useState(['JP 1', 'JP 2']);
  const [separateJP, setSeparateJP] = useState(false);
  const [material, setMaterial] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [driveUrl, setDriveUrl] = useState('');
  const [journalMsg, setJournalMsg] = useState('');

  // Penilaian state
  const [gradeMode, setGradeMode] = useState('harian');
  const [sumatifWeight, setSumatifWeight] = useState(60);
  const [scores, setScores] = useState(() =>
    INITIAL_STUDENTS.map((s) => ({
      id: s.id,
      name: s.name,
      nikMasked: s.nikMasked,
      nis: s.nis,
      harian: s.dailyScore,
      sumatif: s.sumatifScore,
      sas: s.sasScore,
      note: s.dailyNote,
    }))
  );

  // Portal state
  const [showPass, setShowPass] = useState(false);
  const [period, setPeriod] = useState('2026/2027 — Genap • Aktif');
  const [portalNote, setPortalNote] = useState('');

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab);
  const sasWeight = 100 - sumatifWeight;

  const toggleJP = (slot) => {
    setJpSelected((prev) =>
      prev.includes(slot) ? prev.filter((item) => item !== slot) : [...prev, slot].sort()
    );
  };

  const addJournal = (e) => {
    e.preventDefault();
    if (!material.trim()) {
      setJournalMsg('Tulis materi singkat terlebih dahulu.');
      return;
    }
    setJournals((prev) => [
      {
        id: `j-${Date.now()}`,
        meeting: prev.length + 1,
        date: '2026-12-30',
        jpSlots: jpSelected.length ? jpSelected : ['JP 1'],
        material: material.trim(),
        followUp: followUp.trim() || 'Diskusi dan latihan mandiri.',
        driveUrl: driveUrl.trim() || 'https://drive.google.com/drive/folders/materi-kelas',
      },
      ...prev,
    ]);
    setMaterial('');
    setFollowUp('');
    setDriveUrl('');
    setJournalMsg('Jurnal ditambahkan ke pratinjau.');
    setTimeout(() => setJournalMsg(''), 2400);
  };

  const editScore = (id, field, value) => {
    const clean = Math.max(0, Math.min(100, Number(value) || 0));
    setScores((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: clean } : row)));
  };

  const classAverage = useMemo(() => {
    const total = scores.reduce((acc, r) => acc + r[gradeMode], 0);
    return (total / scores.length).toFixed(1);
  }, [scores, gradeMode]);

  return (
    <section id="modul" className="bg-[#0F172A] py-16 text-white sm:py-24 dark:border-y dark:border-[#1E293B] dark:bg-[#0B1120]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="inline-block rounded bg-[#10B981] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#022C22]">
              4 Modul Inti
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px]">
              Satu alur dari presensi pagi sampai nilai rapor.
            </h2>
          </div>

          {/* Tab solid berkontras tinggi — tidak pernah menyatu */}
          <div
            role="tablist"
            aria-label="Pilih modul REKAJAR"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {SHOWCASE_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-10 rounded-lg border px-4 text-[13px] font-bold transition-colors ${
                    active
                      ? 'border-[#818CF8] bg-[#4F46E5] text-white shadow-sm'
                      : 'border-[#334155] bg-[#1E293B] text-[#E2E8F0] hover:border-[#64748B] hover:bg-[#273549]'
                  }`}
                >
                  <span className="sm:hidden">{tab.label}</span>
                  <span className="hidden sm:inline">{tab.fullLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-[14px] leading-relaxed text-[#CBD5E1]">
          {currentTab?.summary}
        </p>

        <div className="mt-7">
          <AnimatePresence mode="wait">
            {activeTab === 'jurnal' && (
              <motion.div
                key="jurnal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="grid gap-6 lg:grid-cols-12"
              >
                {/* Form putih bersih di atas stage navy */}
                <form
                  onSubmit={addJournal}
                  className="rounded-xl bg-white p-5 text-[#0F172A] lg:col-span-5 dark:border dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]"
                >
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#1E293B]">
                    <div>
                      <div className="text-[15px] font-bold">Isi Jurnal Mengajar</div>
                      <div className="text-[12px] text-[#475569] dark:text-[#94A3B8]">
                        Kelas VIII-B · Bahasa Indonesia
                      </div>
                    </div>
                    <span className="rounded bg-[#3730A3] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                      {jpSelected.length} JP
                    </span>
                  </div>

                  <div className="mt-4 space-y-4 text-[13px]">
                    <div>
                      <div className="mb-1.5 font-semibold">Pilih Jam Pelajaran</div>
                      <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap">
                        {['JP 1', 'JP 2', 'JP 3', 'JP 4', 'JP 5', 'JP 6'].map((slot) => {
                          const on = jpSelected.includes(slot);
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={on}
                              onClick={() => toggleJP(slot)}
                              className={`h-9 rounded-md border px-3 font-mono text-[12px] font-bold transition-colors ${
                                on
                                  ? 'border-[#3730A3] bg-[#3730A3] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#E2E8F0]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <label htmlFor="j-materi" className="font-semibold">
                          Materi yang disampaikan
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-1.5 text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
                          <input
                            type="checkbox"
                            checked={separateJP}
                            onChange={(e) => setSeparateJP(e.target.checked)}
                            className="h-4 w-4 rounded border-[#94A3B8] accent-[#3730A3]"
                          />
                          Bedakan per JP
                        </label>
                      </div>
                      <textarea
                        id="j-materi"
                        rows={2}
                        value={material}
                        onChange={(e) => setMaterial(e.target.value)}
                        placeholder={
                          separateJP
                            ? 'JP 1: Pengantar eksposisi; JP 2: Latihan menyunting paragraf'
                            : 'Contoh: Bab 4 — Menulis Teks Eksposisi & Latihan'
                        }
                        className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[13px] text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="j-tl" className="mb-1 block font-semibold">
                        Tindak lanjut
                      </label>
                      <input
                        id="j-tl"
                        type="text"
                        value={followUp}
                        onChange={(e) => setFollowUp(e.target.value)}
                        placeholder="Catatan penugasan atau evaluasi singkat"
                        className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="j-drive" className="mb-1 block font-semibold">
                        Link Google Drive
                      </label>
                      <input
                        id="j-drive"
                        type="url"
                        value={driveUrl}
                        onChange={(e) => setDriveUrl(e.target.value)}
                        placeholder="https://drive.google.com/..."
                        className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[13px] text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-[12px] font-semibold text-[#047857] dark:text-[#6EE7B7]">
                        {journalMsg}
                      </span>
                      <button
                        type="submit"
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#3730A3] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#312E81]"
                      >
                        <Plus className="h-4 w-4" />
                        Simpan Jurnal
                      </button>
                    </div>
                  </div>
                </form>

                {/* Riwayat Pertemuan */}
                <div className="space-y-3 lg:col-span-7">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[14px] font-bold text-white">Riwayat Pertemuan</span>
                    <span className="rounded bg-[#1E293B] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[#6EE7B7]">
                      {journals.length} entri
                    </span>
                  </div>
                  {journals.map((item) => (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="rounded-xl border border-[#334155] bg-[#1E293B] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="rounded bg-[#4F46E5] px-2 py-0.5 font-bold text-white">
                          Pertemuan #{item.meeting}
                        </span>
                        <span className="text-[#CBD5E1]">
                          {item.date} · {item.jpSlots.join(', ')}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-[15px] font-bold text-white">{item.material}</h3>
                      <p className="mt-1 text-[13px] text-[#CBD5E1]">{item.followUp}</p>
                      <div className="mt-2.5 inline-flex max-w-full items-center gap-1.5 font-mono text-[12px] font-medium text-[#6EE7B7]">
                        <Link2 className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{item.driveUrl}</span>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'penilaian' && (
              <motion.div
                key="penilaian"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="overflow-hidden rounded-xl bg-white text-[#0F172A] dark:border dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]"
              >
                <div className="flex flex-col gap-4 border-b border-[#E2E8F0] bg-[#EEF2FF] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#1E293B] dark:bg-[#1E1B4B]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-bold text-[#0F172A] dark:text-white">
                        Bahasa Indonesia — Kelas VIII-B
                      </span>
                      <span className="rounded bg-[#047857] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                        Tampil di Waka Saat Diisi
                      </span>
                    </div>
                    <div className="mt-1 text-[12px] text-[#334155] dark:text-[#E0E7FF]">
                      Sumatif &amp; SAS: Draft · NIK otomatis disamarkan
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="font-mono text-[12px] font-bold text-[#312E81] tabular-nums dark:text-white">
                      Sumatif {sumatifWeight}% / SAS {sasWeight}%
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={80}
                      step={5}
                      value={sumatifWeight}
                      onChange={(e) => setSumatifWeight(Number(e.target.value))}
                      aria-label="Atur bobot Sumatif"
                      className="h-2 w-28 accent-[#3730A3]"
                    />
                  </div>
                </div>

                {/* Pilihan jenis nilai — solid kontras */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3 dark:border-[#1E293B]">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'harian', label: '1. Harian' },
                      { id: 'sumatif', label: '2. Sumatif' },
                      { id: 'sas', label: '3. SAS' },
                    ].map((opt) => {
                      const active = gradeMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setGradeMode(opt.id)}
                          className={`rounded-lg border px-3.5 py-1.5 text-[12px] font-bold transition-colors ${
                            active
                              ? 'border-[#3730A3] bg-[#3730A3] text-white'
                              : 'border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#E2E8F0]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-md bg-[#0F172A] px-3 py-1 font-mono text-[12px] font-bold text-white tabular-nums dark:bg-[#1E293B]">
                    Rata-rata: {classAverage}
                  </div>
                </div>

                {/* Desktop table */}
                <div className="clean-scroll hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[660px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#94A3B8]">
                        <th className="px-4 py-2.5">NIK (Tersamar)</th>
                        <th className="px-4 py-2.5">Nama Siswa</th>
                        <th className="w-32 px-4 py-2.5 text-center">
                          Skor {gradeMode === 'harian' ? 'Harian' : gradeMode === 'sumatif' ? 'Sumatif' : 'SAS'}
                        </th>
                        <th className="w-28 px-4 py-2.5 text-center">Nilai Akhir</th>
                        <th className="px-4 py-2.5">Catatan Guru</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                      {scores.map((row) => {
                        const final = ((row.sumatif * sumatifWeight + row.sas * sasWeight) / 100).toFixed(1);
                        return (
                          <tr key={row.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0F172A]">
                            <td className="px-4 py-2.5 font-mono text-[12px] text-[#64748B] tabular-nums">
                              {row.nikMasked}
                            </td>
                            <td className="px-4 py-2.5 font-semibold">{row.name}</td>
                            <td className="px-4 py-2 text-center">
                              <input
                                type="number"
                                min={0}
                                max={100}
                                value={row[gradeMode]}
                                onChange={(e) => editScore(row.id, gradeMode, e.target.value)}
                                aria-label={`Nilai ${row.name}`}
                                className="h-9 w-20 rounded-md border border-[#94A3B8] bg-white text-center font-mono text-[13px] font-bold text-[#0F172A] tabular-nums focus:border-[#3730A3] dark:border-[#475569] dark:bg-[#0F172A] dark:text-white"
                              />
                            </td>
                            <td className="px-4 py-2.5 text-center font-mono text-[13px] font-bold text-[#3730A3] tabular-nums dark:text-[#A5B4FC]">
                              {final}
                            </td>
                            <td className="px-4 py-2.5 text-[12px] text-[#475569] dark:text-[#CBD5E1]">
                              {row.note}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile rows */}
                <div className="divide-y divide-[#E2E8F0] md:hidden dark:divide-[#1E293B]">
                  {scores.map((row) => {
                    const final = ((row.sumatif * sumatifWeight + row.sas * sasWeight) / 100).toFixed(1);
                    return (
                      <div key={row.id} className="flex items-center justify-between gap-3 p-3.5">
                        <div className="min-w-0">
                          <div className="truncate text-[14px] font-bold">{row.name}</div>
                          <div className="mt-0.5 truncate text-[12px] text-[#475569] dark:text-[#94A3B8]">
                            {row.note}
                          </div>
                          <div className="mt-1 font-mono text-[11px] font-bold text-[#3730A3] tabular-nums dark:text-[#A5B4FC]">
                            Akhir: {final}
                          </div>
                        </div>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row[gradeMode]}
                          onChange={(e) => editScore(row.id, gradeMode, e.target.value)}
                          aria-label={`Nilai ${row.name}`}
                          className="h-10 w-16 shrink-0 rounded-md border border-[#94A3B8] bg-white text-center font-mono text-[13px] font-bold text-[#0F172A] tabular-nums dark:border-[#475569] dark:bg-[#0F172A] dark:text-white"
                        />
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'absensi' && (
              <motion.div
                key="absensi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="grid gap-6 rounded-xl border border-[#334155] bg-[#1E293B] p-6 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-5">
                  <h3 className="text-[22px] font-extrabold tracking-[-0.02em] text-white">
                    Presensi selesai sebelum jam pelajaran dimulai.
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#CBD5E1]">
                    Seluruh siswa langsung tercatat Hadir saat tanggal baru dibuka. Guru cukup
                    mengubah status siswa yang berhalangan.
                  </p>
                  <a
                    href="#top"
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#10B981] px-4 text-[13px] font-bold text-[#022C22] transition-colors hover:bg-[#34D399]"
                  >
                    Coba simulasi di atas
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
                <div className="divide-y divide-[#E2E8F0] overflow-hidden rounded-lg bg-white text-[#0F172A] md:col-span-7 dark:divide-[#1E293B] dark:bg-[#090D16] dark:text-white">
                  {INITIAL_STUDENTS.slice(0, 4).map((s) => (
                    <div key={s.id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
                      <div>
                        <div className="text-[14px] font-bold">{s.name}</div>
                        <div className="font-mono text-[11px] text-[#64748B] tabular-nums">
                          NIS {s.nis}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold tabular-nums">
                        <span className="rounded bg-[#047857] px-2 py-0.5 text-white">
                          H:{s.baseSemester.H}
                        </span>
                        <span className="rounded bg-[#B45309] px-2 py-0.5 text-white">
                          I:{s.baseSemester.I}
                        </span>
                        <span className="rounded bg-[#1D4ED8] px-2 py-0.5 text-white">
                          S:{s.baseSemester.S}
                        </span>
                        <span className="rounded bg-[#B91C1C] px-2 py-0.5 text-white">
                          A:{s.baseSemester.A}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'portal' && (
              <motion.div
                key="portal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="grid overflow-hidden rounded-xl border border-[#334155] bg-white text-[#0F172A] md:grid-cols-2 dark:bg-[#111827] dark:text-white"
              >
                <div className="flex flex-col justify-between bg-[#312E81] p-7 text-white sm:p-9">
                  <div>
                    <div className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#A5B4FC]">
                      REKAJAR · Portal Resmi
                    </div>
                    <h3 className="mt-4 text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] sm:text-[28px]">
                      Kelola Presensi, Jurnal, dan Asesmen dalam Satu Ruang.
                    </h3>
                  </div>

                  <div className="mt-10 border-t border-white/20 pt-4 text-[12px] text-[#E0E7FF]">
                    <div className="font-semibold text-[#6EE7B7]">Supabase Online · 2 Periode</div>
                    <div className="mt-1">© SolusiDigitalWeb</div>
                  </div>
                </div>

                <div className="flex items-center justify-center p-6 sm:p-9">
                  <div className="w-full max-w-sm">
                    <h4 className="text-[20px] font-extrabold">Selamat Datang</h4>
                    <p className="mt-1 text-[13px] text-[#475569] dark:text-[#94A3B8]">
                      Masuk dengan akun sekolah Anda (pratinjau UI).
                    </p>

                    <div className="mt-5 space-y-3.5 text-[13px]">
                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">Email akun</label>
                        <input
                          type="email"
                          defaultValue="guru.demo@sekolah.sch.id"
                          className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                        />
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">Kata sandi</label>
                        <div className="relative">
                          <input
                            type={showPass ? 'text' : 'password'}
                            defaultValue="rekajar2026"
                            className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 pr-10 text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPass((prev) => !prev)}
                            aria-label="Lihat kata sandi"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8]"
                          >
                            {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[12px] font-semibold">
                          Periode akademik
                        </label>
                        <select
                          value={period}
                          onChange={(e) => setPeriod(e.target.value)}
                          className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                        >
                          <option>2026/2027 — Genap • Aktif</option>
                          <option>2026/2027 — Ganjil • Arsip</option>
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPortalNote(`Simulasi login berhasil: ${period}.`)}
                        className="h-10 w-full rounded-lg bg-[#3730A3] text-[13px] font-bold text-white transition-colors hover:bg-[#312E81]"
                      >
                        Masuk ke Sistem
                      </button>

                      {portalNote && (
                        <div className="rounded-lg bg-[#047857] px-3 py-2 text-[12px] font-semibold text-white">
                          {portalNote}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}