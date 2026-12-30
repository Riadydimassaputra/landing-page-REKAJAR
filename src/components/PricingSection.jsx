import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowUpRight, MessageSquare, ChevronDown, Users, Minus } from 'lucide-react';
import { PRICING_PLANS, SITE_CONFIG } from '../config/links';

const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

/* Pemetaan 3 warna tegas per kolom pricelist */
const PLAN_THEME = {
  mandiri: {
    cardIdle:
      'border-[#CBD5E1] bg-white text-[#0F172A] dark:border-[#334155] dark:bg-[#111827] dark:text-white',
    ringSelected: 'ring-4 ring-[#0F172A]/25 dark:ring-white/40',
    header: 'bg-[#0F172A] text-white',
    headerSub: 'text-[#CBD5E1]',
    badge: 'bg-[#334155] text-white',
    priceText: 'text-[#0F172A] dark:text-white',
    periodText: 'text-[#475569] dark:text-[#94A3B8]',
    savingText: 'text-[#047857] dark:text-[#6EE7B7]',
    divider: 'border-[#E2E8F0] dark:border-[#1E293B]',
    checkWrap: 'bg-[#0F172A] text-white dark:bg-[#E2E8F0] dark:text-[#0F172A]',
    featText: 'text-[#334155] dark:text-[#E2E8F0]',
    cta: 'bg-[#0F172A] text-white hover:bg-[#1E293B] dark:bg-white dark:text-[#0F172A] dark:hover:bg-[#E2E8F0]',
  },
  pro: {
    cardIdle:
      'border-[#312E81] bg-[#312E81] text-white shadow-[0_20px_44px_-16px_rgba(49,46,129,0.55)] dark:border-[#6366F1]',
    ringSelected: 'ring-4 ring-[#4F46E5]/45',
    header: 'bg-[#3730A3] text-white border-b border-white/15',
    headerSub: 'text-[#E0E7FF]',
    badge: 'bg-[#10B981] text-[#022C22]',
    priceText: 'text-white',
    periodText: 'text-[#E0E7FF]',
    savingText: 'text-[#6EE7B7]',
    divider: 'border-white/20',
    checkWrap: 'bg-[#10B981] text-[#022C22]',
    featText: 'text-[#F8FAFC]',
    cta: 'bg-white text-[#312E81] hover:bg-[#ECFDF5]',
  },
  sekolah: {
    cardIdle:
      'border-[#059669]/50 bg-[#ECFDF5] text-[#0F172A] dark:border-[#10B981]/50 dark:bg-[#0A251F] dark:text-white',
    ringSelected: 'ring-4 ring-[#059669]/40',
    header: 'bg-[#065F46] text-white',
    headerSub: 'text-[#D1FAE5]',
    badge: 'bg-white text-[#065F46]',
    priceText: 'text-[#064E3B] dark:text-white',
    periodText: 'text-[#065F46]/80 dark:text-[#A7F3D0]',
    savingText: 'text-[#047857] dark:text-[#6EE7B7]',
    divider: 'border-[#A7F3D0] dark:border-[#065F46]',
    checkWrap: 'bg-[#047857] text-white dark:bg-[#10B981] dark:text-[#022C22]',
    featText: 'text-[#0F172A] dark:text-[#E2E8F0]',
    cta: 'bg-[#047857] text-white hover:bg-[#065F46] dark:bg-[#10B981] dark:text-[#022C22] dark:hover:bg-[#34D399]',
  },
};

const TEAM_SIZES = [
  { id: '1-light', label: '1 Guru (≤4 kelas)', recommend: 'mandiri', count: 1 },
  { id: '1-pro', label: '1 Guru (Penuh)', recommend: 'pro', count: 1 },
  { id: 'school', label: '2–25 Guru', recommend: 'sekolah', count: 15 },
  { id: 'custom', label: '>25 Guru / Yayasan', recommend: 'custom', count: 35 },
];

const COMPARE_ROWS = [
  { label: 'Batas Rombel / Kelas', mandiri: 'Maks. 4', pro: 'Tanpa batas', sekolah: 'Tanpa batas' },
  { label: 'Presensi H/I/S/A + Export Excel', mandiri: true, pro: true, sekolah: true },
  { label: 'Jurnal Multi-JP & Link Drive', mandiri: true, pro: true, sekolah: true },
  { label: 'Penilaian Harian, Sumatif & SAS', mandiri: false, pro: true, sekolah: true },
  { label: 'Bobot Nilai Otomatis', mandiri: false, pro: true, sekolah: true },
  { label: 'Panel Pantau Waka Real-time', mandiri: false, pro: false, sekolah: true },
  { label: 'Import Data Massal Dibantu Tim', mandiri: false, pro: false, sekolah: true },
];

export default function PricingSection({ onOpenConsult }) {
  const [billing, setBilling] = useState('yearly');
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [teamFilter, setTeamFilter] = useState('1-pro');
  const [showCompare, setShowCompare] = useState(false);

  const activeTeam = TEAM_SIZES.find((t) => t.id === teamFilter);
  const effectivePerMonth = (plan) => {
    const months = billing === 'yearly' ? 12 : 6;
    const base = plan.price[billing] / months;
    if (plan.id === 'sekolah') return `${formatRupiah(Math.round(base / 25))}/guru/bln (25 guru)`;
    return `${formatRupiah(Math.round(base))}/bln`;
  };

  const handleTeamSelect = (opt) => {
    setTeamFilter(opt.id);
    if (opt.recommend !== 'custom') {
      setSelectedPlan(opt.recommend);
    }
  };

  return (
    <section
      id="harga"
      className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24 dark:border-[#1E293B] dark:bg-[#090D16]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Toggle Siklus Tagihan */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="inline-block rounded bg-[#3730A3] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              Paket &amp; Harga
            </div>
            <h2 className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[38px] dark:text-white">
              Bayar per semester atau tahunan, tanpa repot tagihan bulanan.
            </h2>
            <p className="mt-2.5 text-[15px] text-[#475569] dark:text-[#CBD5E1]">
              Seluruh checkout dilakukan aman via{' '}
              <span className="font-bold text-[#0F172A] dark:text-white">lynk.id</span>.
            </p>
          </div>

          {/* Toggle solid berkontras tinggi */}
          <div
            role="group"
            aria-label="Pilih siklus langganan"
            className="grid w-full grid-cols-2 gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#E2E8F0] p-1.5 sm:inline-flex sm:w-auto dark:border-[#334155] dark:bg-[#1E293B]"
          >
            {[
              { id: 'semester', label: 'Semester (6 Bln)' },
              { id: 'yearly', label: 'Tahunan · Hemat' },
            ].map((opt) => {
              const active = billing === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBilling(opt.id)}
                  className={`whitespace-nowrap rounded-lg px-4 py-2.5 text-[13px] font-bold transition-colors ${
                    active
                      ? 'bg-[#3730A3] text-white shadow-sm dark:bg-[#4F46E5]'
                      : 'bg-transparent text-[#0F172A] hover:bg-white/70 dark:text-[#E2E8F0] dark:hover:bg-[#334155]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Interaktif Rekomendasi Jumlah Guru */}
        <div className="mt-8 flex flex-col gap-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#334155] dark:bg-[#111827]">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#0F172A] dark:text-white">
            <Users className="h-4 w-4 text-[#3730A3] dark:text-[#818CF8]" />
            <span>Berapa pengguna di tempat Anda?</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {TEAM_SIZES.map((opt) => {
              const active = teamFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleTeamSelect(opt)}
                  className={`rounded-lg border px-3 py-1.5 text-[12px] font-bold transition-colors ${
                    active
                      ? 'border-[#0F172A] bg-[#0F172A] text-white dark:border-[#10B981] dark:bg-[#10B981] dark:text-[#022C22]'
                      : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#E2E8F0]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Kolom Pricelist Berwarna Kontras */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_PLANS.map((plan) => {
            const theme = PLAN_THEME[plan.id] || PLAN_THEME.mandiri;
            const isSelected = selectedPlan === plan.id && activeTeam?.recommend !== 'custom';
            const isRecommended = activeTeam?.recommend === plan.id;

            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`flex cursor-pointer flex-col overflow-hidden rounded-2xl border-2 transition-shadow ${
                  theme.cardIdle
                } ${isSelected ? theme.ringSelected : ''}`}
              >
                {/* Header blok warna tegas */}
                <div className={`px-6 py-5 ${theme.header}`}>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[19px] font-extrabold tracking-[-0.015em]">{plan.name}</h3>
                    {isRecommended ? (
                      <span className={`shrink-0 rounded-md px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wide ${theme.badge}`}>
                        Cocok
                      </span>
                    ) : (
                      plan.badge && (
                        <span className={`shrink-0 rounded-md px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wide ${theme.badge}`}>
                          {plan.badge}
                        </span>
                      )
                    )}
                  </div>
                  <p className={`mt-1.5 text-[13px] leading-snug ${theme.headerSub}`}>
                    {plan.tagline}
                  </p>
                </div>

                {/* Isi kolom */}
                <div className="flex flex-1 flex-col p-6">
                  <div className={`border-b pb-5 ${theme.divider}`}>
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className={`font-mono text-[32px] font-extrabold tracking-[-0.025em] tabular-nums ${theme.priceText}`}>
                        {formatRupiah(plan.price[billing])}
                      </span>
                      <span className={`font-mono text-[12px] font-semibold ${theme.periodText}`}>
                        {plan.periodLabel[billing]}
                      </span>
                    </div>
                    <div className={`mt-1.5 font-mono text-[12px] font-bold ${theme.savingText}`}>
                      {billing === 'yearly' ? plan.savingNote : `Setara ~${effectivePerMonth(plan)}`}
                    </div>
                  </div>

                  <ul className={`mt-5 flex-1 space-y-3 text-[13px] font-medium leading-snug ${theme.featText}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${theme.checkWrap}`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={plan.checkoutUrl[billing]}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[14px] font-extrabold transition-colors ${theme.cta}`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <div className={`mt-2.5 text-center font-mono text-[11px] font-medium ${theme.periodText}`}>
                    via lynk.id · {isSelected ? 'Paket sedang dipilih' : 'Klik untuk pilih'}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Toggle Tabel Perbandingan Detail */}
        <div className="mt-7 text-center">
          <button
            type="button"
            aria-expanded={showCompare}
            onClick={() => setShowCompare((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-[13px] font-bold text-[#0F172A] transition-colors hover:border-[#3730A3] hover:text-[#3730A3] dark:border-[#334155] dark:bg-[#1E293B] dark:text-white dark:hover:border-[#818CF8]"
          >
            <span>{showCompare ? 'Sembunyikan' : 'Lihat'} perbandingan fitur lengkap</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${showCompare ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AnimatePresence>
          {showCompare && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="clean-scroll mt-5 overflow-x-auto rounded-xl border border-[#CBD5E1] dark:border-[#334155]">
                <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr className="text-[12px] font-bold text-white">
                      <th className="bg-[#1E293B] px-4 py-3">Fitur</th>
                      <th className="bg-[#0F172A] px-4 py-3 text-center">Mandiri</th>
                      <th className="bg-[#3730A3] px-4 py-3 text-center">Pro Mapel</th>
                      <th className="bg-[#065F46] px-4 py-3 text-center">Sekolah &amp; Waka</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] bg-white dark:divide-[#1E293B] dark:bg-[#111827]">
                    {COMPARE_ROWS.map((row) => (
                      <tr key={row.label}>
                        <td className="px-4 py-3 font-semibold text-[#0F172A] dark:text-white">
                          {row.label}
                        </td>
                        {['mandiri', 'pro', 'sekolah'].map((col) => {
                          const val = row[col];
                          return (
                            <td key={col} className="px-4 py-3 text-center font-semibold">
                              {val === true ? (
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#047857] text-white">
                                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                                </span>
                              ) : val === false ? (
                                <Minus className="mx-auto h-4 w-4 text-[#94A3B8]" />
                              ) : (
                                <span className="font-mono text-[12px] text-[#0F172A] dark:text-[#E2E8F0]">
                                  {val}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Banner Konsultasi & Kustomisasi Tim */}
        <div
          className={`mt-8 flex flex-col gap-5 rounded-2xl border-l-[6px] border-l-[#10B981] bg-[#0F172A] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
            activeTeam?.recommend === 'custom' ? 'ring-4 ring-[#10B981]/50' : ''
          }`}
        >
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#6EE7B7]">
              Konsultasi &amp; Kustomisasi Tim
            </div>
            <h3 className="mt-1.5 text-[20px] font-extrabold sm:text-[24px]">
              Butuh lebih dari 25 guru, domain .sch.id, atau format Excel khusus?
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#CBD5E1]">
              Diskusikan kebutuhan sekolah atau yayasan bersama tim {SITE_CONFIG.publisher} —
              migrasi data siswa lama, kustomisasi cetak, hingga setup database terpisah.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenConsult({
                topic: 'Kustomisasi Sekolah / Yayasan',
                teacherCount: activeTeam?.id === 'custom' ? 'Lebih dari 25 guru' : '10–25 guru',
              })
            }
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#10B981] px-6 text-[14px] font-extrabold text-[#022C22] transition-colors hover:bg-[#34D399]"
          >
            <MessageSquare className="h-4 w-4" />
            Konsultasi Sekarang
          </button>
        </div>

        <p className="mt-4 text-center text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
          {SITE_CONFIG.responseSla}.
        </p>
      </div>
    </section>
  );
}