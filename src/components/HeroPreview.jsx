import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, RotateCcw } from 'lucide-react';
import { INITIAL_STUDENTS } from '../data/rekajarData';

/* Warna solid shade -700 agar teks putih selalu kontras tinggi (> 5:1) */
const STATUS_BTN = {
  H: {
    label: 'Hadir',
    active: 'bg-[#047857] text-white border-[#047857]',
    bar: 'bg-[#10B981]',
  },
  I: {
    label: 'Izin',
    active: 'bg-[#B45309] text-white border-[#B45309]',
    bar: 'bg-[#D97706]',
  },
  S: {
    label: 'Sakit',
    active: 'bg-[#1D4ED8] text-white border-[#1D4ED8]',
    bar: 'bg-[#2563EB]',
  },
  A: {
    label: 'Alpa',
    active: 'bg-[#B91C1C] text-white border-[#B91C1C]',
    bar: 'bg-[#DC2626]',
  },
};

const IDLE_BTN =
  'bg-white text-[#1E293B] border-[#CBD5E1] hover:bg-[#F1F5F9] hover:border-[#64748B] dark:bg-[#0F172A] dark:text-[#E2E8F0] dark:border-[#334155] dark:hover:bg-[#1E293B]';

export default function HeroPreview() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [savedNotice, setSavedNotice] = useState('');

  const ping = (msg) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2200);
  };

  const setStatus = (id, code) => {
    setStudents((prev) => prev.map((row) => (row.id === id ? { ...row, status: code } : row)));
    ping('Status diperbarui (simulasi)');
  };

  const markAllPresent = () => {
    setStudents((prev) => prev.map((row) => ({ ...row, status: 'H' })));
    ping('Semua siswa ditandai Hadir');
  };

  const resetAll = () => {
    setStudents(INITIAL_STUDENTS);
    setQuery('');
    setStatusFilter('ALL');
    ping('Simulasi dikembalikan ke awal');
  };

  const stats = useMemo(() => {
    const counts = { H: 0, I: 0, S: 0, A: 0 };
    students.forEach((s) => {
      counts[s.status] += 1;
    });
    const total = students.length || 1;
    return {
      total: students.length,
      ...counts,
      pctH: ((counts.H / total) * 100).toFixed(1),
      wH: (counts.H / total) * 100,
      wI: (counts.I / total) * 100,
      wS: (counts.S / total) * 100,
      wA: (counts.A / total) * 100,
    };
  }, [students]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      const okStatus = statusFilter === 'ALL' || s.status === statusFilter;
      const okText = !q || s.name.toLowerCase().includes(q) || s.nis.includes(q) || s.nisn.includes(q);
      return okStatus && okText;
    });
  }, [students, query, statusFilter]);

  return (
    <div className="rounded-xl bg-[#0F172A] p-2.5 shadow-[0_24px_50px_-20px_rgba(15,23,42,0.45)] sm:rounded-2xl sm:p-4 dark:border dark:border-[#334155] dark:bg-[#1E293B]">
      {/* Header bingkai aplikasi */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 text-[12px] text-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <span className="rounded bg-[#3730A3] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
            LIVE DEMO
          </span>
          <span className="font-semibold">Absensi Siswa · Kelas VIII-B</span>
        </div>
        <span className="font-mono text-[11px] text-[#94A3B8]">Bahasa Indonesia · 2026/2027</span>
      </div>

      {/* Kanvas aplikasi */}
      <div className="overflow-hidden rounded-lg bg-white text-[#0F172A] sm:rounded-xl dark:bg-[#090D16] dark:text-[#F8FAFC]">
        {/* Header KPI warna tegas + Bar Proporsi Kehadiran */}
        <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E293B] dark:bg-[#111827]">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            <div className="col-span-2 rounded-lg bg-[#0F172A] px-3.5 py-2.5 text-white sm:col-span-1">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#CBD5E1]">
                Total
              </div>
              <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums">{stats.total}</div>
            </div>
            <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-2.5 dark:border-[#047857] dark:bg-[#064E3B]/50">
              <div className="text-[11px] font-bold uppercase text-[#065F46] dark:text-[#6EE7B7]">
                Hadir ({stats.pctH}%)
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold text-[#047857] tabular-nums dark:text-white">
                {stats.H}
              </div>
            </div>
            <div className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-2.5 dark:border-[#B45309] dark:bg-[#78350F]/40">
              <div className="text-[11px] font-bold uppercase text-[#92400E] dark:text-[#FCD34D]">
                Izin
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold text-[#B45309] tabular-nums dark:text-white">
                {stats.I}
              </div>
            </div>
            <div className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-2.5 dark:border-[#1D4ED8] dark:bg-[#1E3A8A]/40">
              <div className="text-[11px] font-bold uppercase text-[#1E40AF] dark:text-[#93C5FD]">
                Sakit
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold text-[#1D4ED8] tabular-nums dark:text-white">
                {stats.S}
              </div>
            </div>
            <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2.5 dark:border-[#B91C1C] dark:bg-[#7F1D1D]/40">
              <div className="text-[11px] font-bold uppercase text-[#991B1B] dark:text-[#FCA5A5]">
                Alpa
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold text-[#B91C1C] tabular-nums dark:text-white">
                {stats.A}
              </div>
            </div>
          </div>

          {/* Bar visual kehadiran real-time */}
          <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1E293B]">
            <div style={{ width: `${stats.wH}%` }} className="bg-[#10B981] transition-all duration-300" />
            <div style={{ width: `${stats.wI}%` }} className="bg-[#D97706] transition-all duration-300" />
            <div style={{ width: `${stats.wS}%` }} className="bg-[#2563EB] transition-all duration-300" />
            <div style={{ width: `${stats.wA}%` }} className="bg-[#DC2626] transition-all duration-300" />
          </div>
        </div>

        {/* Toolbar pencarian & tombol aksi */}
        <div className="p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari nama atau NIS/NISN siswa..."
                  className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 text-[13px] text-[#0F172A] focus:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                aria-label="Filter status kehadiran"
                className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[13px] font-medium text-[#0F172A] focus:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
              >
                <option value="ALL">Semua status</option>
                <option value="H">Hadir</option>
                <option value="I">Izin</option>
                <option value="S">Sakit</option>
                <option value="A">Alpa</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={markAllPresent}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#047857] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#065F46] sm:flex-initial"
              >
                <Check className="h-4 w-4" />
                Tandai Semua Hadir
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[12px] font-semibold text-[#0F172A] transition-colors hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#1E293B] dark:text-white dark:hover:bg-[#334155]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>

          {/* DESKTOP: Tabel */}
          <div className="clean-scroll mt-4 hidden overflow-x-auto rounded-lg border border-[#CBD5E1] md:block dark:border-[#1E293B]">
            <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#CBD5E1] bg-[#0F172A] text-[11px] font-semibold uppercase tracking-[0.05em] text-white dark:bg-[#1E293B]">
                  <th className="w-12 px-3 py-2.5 text-center">No</th>
                  <th className="px-3 py-2.5">NIS / NISN</th>
                  <th className="px-3 py-2.5">Nama Siswa (Fiktif)</th>
                  <th className="px-3 py-2.5 text-center">Status Kehadiran (Klik)</th>
                  <th className="px-3 py-2.5 text-right">Total Sem.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E293B]">
                {rows.map((s, idx) => {
                  const h = s.baseSemester.H + (s.status === 'H' ? 1 : 0);
                  const i = s.baseSemester.I + (s.status === 'I' ? 1 : 0);
                  const sk = s.baseSemester.S + (s.status === 'S' ? 1 : 0);
                  const a = s.baseSemester.A + (s.status === 'A' ? 1 : 0);
                  return (
                    <tr key={s.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#111827]">
                      <td className="px-3 py-2.5 text-center font-mono text-[12px] text-[#64748B] tabular-nums">
                        {idx + 1}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[12px] text-[#475569] tabular-nums dark:text-[#94A3B8]">
                        {s.nis} / {s.nisn}
                      </td>
                      <td className="px-3 py-2.5 font-semibold text-[#0F172A] dark:text-white">
                        {s.name}{' '}
                        <span className="font-normal text-[#64748B]">({s.gender})</span>
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center justify-center gap-1.5">
                          {['H', 'I', 'S', 'A'].map((code) => {
                            const active = s.status === code;
                            return (
                              <button
                                key={code}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setStatus(s.id, code)}
                                className={`rounded-md border px-2.5 py-1 text-[12px] font-semibold transition-colors ${
                                  active ? STATUS_BTN[code].active : IDLE_BTN
                                }`}
                              >
                                {STATUS_BTN[code].label}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] font-semibold tabular-nums">
                        <span className="text-[#047857] dark:text-[#6EE7B7]">H:{h}</span>
                        <span className="mx-1 text-[#CBD5E1] dark:text-[#334155]">·</span>
                        <span className="text-[#B45309] dark:text-[#FCD34D]">I:{i}</span>
                        <span className="mx-1 text-[#CBD5E1] dark:text-[#334155]">·</span>
                        <span className="text-[#1D4ED8] dark:text-[#93C5FD]">S:{sk}</span>
                        <span className="mx-1 text-[#CBD5E1] dark:text-[#334155]">·</span>
                        <span className="text-[#B91C1C] dark:text-[#FCA5A5]">A:{a}</span>
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-[13px] text-[#64748B]">
                      Tidak ada siswa yang sesuai pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* MOBILE: Baris kartu ramah jempol */}
          <div className="mt-4 divide-y divide-[#E2E8F0] overflow-hidden rounded-lg border border-[#CBD5E1] md:hidden dark:divide-[#1E293B] dark:border-[#334155]">
            {rows.map((s) => {
              const h = s.baseSemester.H + (s.status === 'H' ? 1 : 0);
              const i = s.baseSemester.I + (s.status === 'I' ? 1 : 0);
              const sk = s.baseSemester.S + (s.status === 'S' ? 1 : 0);
              const a = s.baseSemester.A + (s.status === 'A' ? 1 : 0);
              return (
                <div key={s.id} className="bg-white p-3.5 dark:bg-[#0F172A]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[14px] font-bold text-[#0F172A] dark:text-white">
                        {s.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#64748B] tabular-nums">
                        NIS {s.nis} · {s.gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                      </div>
                    </div>
                    <div className="font-mono text-[11px] font-semibold text-[#475569] tabular-nums dark:text-[#94A3B8]">
                      H:{h} I:{i} S:{sk} A:{a}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {['H', 'I', 'S', 'A'].map((code) => {
                      const active = s.status === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setStatus(s.id, code)}
                          className={`h-10 rounded-md border text-[12px] font-bold transition-colors ${
                            active ? STATUS_BTN[code].active : IDLE_BTN
                          }`}
                        >
                          {STATUS_BTN[code].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {rows.length === 0 && (
              <div className="px-4 py-6 text-center text-[13px] text-[#64748B]">
                Tidak ada siswa yang sesuai pencarian.
              </div>
            )}
          </div>

          <div className="mt-3 flex min-h-[20px] flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="text-[#475569] dark:text-[#94A3B8]">
              Klik Hadir / Izin / Sakit / Alpa untuk mencoba perhitungan otomatis.
            </span>
            <AnimatePresence>
              {savedNotice && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded bg-[#047857] px-2 py-0.5 font-semibold text-white"
                >
                  {savedNotice}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}