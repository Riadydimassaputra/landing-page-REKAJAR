import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Plus, Minus, MessageSquare } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroPreview from './components/HeroPreview';
import ShowcaseSection from './components/ShowcaseSection';
import PricingSection from './components/PricingSection';
import ConsultModal from './components/ConsultModal';
import { SITE_CONFIG } from './config/links';
import { VALUE_PILLARS, WORKFLOW_STEPS, FAQS } from './data/rekajarData';

const EASE = [0.22, 1, 0.36, 1];

/* Aksen kiri untuk 4 pilar menggunakan 3 warna utama */
const PILLAR_ACCENT = [
  'border-t-[#047857] bg-[#ECFDF5] dark:bg-[#0A251F]',
  'border-t-[#3730A3] bg-[#EEF2FF] dark:bg-[#1E1B4B]/60',
  'border-t-[#0F172A] bg-[#F1F5F9] dark:bg-[#1E293B]',
  'border-t-[#047857] bg-white dark:bg-[#111827]',
];

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState('Konsultasi Umum');
  const [consultTeachers, setConsultTeachers] = useState('10–25 guru');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const openConsult = ({ topic = 'Konsultasi Umum', teacherCount = '10–25 guru' } = {}) => {
    setConsultTopic(topic);
    setConsultTeachers(teacherCount);
    setConsultOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#090D16] dark:text-[#F8FAFC]">
        <Navbar
          isDark={isDark}
          toggleDark={() => setIsDark((prev) => !prev)}
          onOpenConsult={openConsult}
        />

        <main>
          {/* ================= HERO ================= */}
          <section className="pb-16 pt-10 sm:pb-24 sm:pt-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex flex-wrap items-center gap-2 rounded-md bg-[#0F172A] px-3 py-1 font-mono text-[11px] font-bold text-white dark:bg-[#1E293B]">
                    <span className="text-[#6EE7B7]">{SITE_CONFIG.fullName}</span>
                    <span className="text-[#64748B]">|</span>
                    <span>{SITE_CONFIG.activePeriod}</span>
                  </div>
                  <h1 className="mt-4 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0F172A] sm:text-[48px] lg:text-[52px] dark:text-white">
                    Absen, jurnal per JP, dan nilai siswa{' '}
                    <span className="text-[#3730A3] dark:text-[#818CF8]">dalam satu ruang.</span>
                  </h1>
                </div>

                <div className="lg:col-span-5 lg:pb-1">
                  <p className="text-[15px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    Berbasis cloud Supabase untuk guru dan Wakil Kurikulum. Buka dari HP saat di
                    kelas, unduh spreadsheet Excel kapan pun sekolah membutuhkan arsip.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <a
                      href="#harga"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#3730A3] px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#312E81] dark:bg-[#4F46E5] dark:hover:bg-[#4338CA]"
                    >
                      Lihat Paket Harga
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openConsult({ topic: 'Demo Langsung dengan Waka' })}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#0F172A] bg-white px-5 text-[14px] font-bold text-[#0F172A] transition-colors hover:bg-[#0F172A] hover:text-white dark:border-white dark:bg-transparent dark:text-white dark:hover:bg-white dark:hover:text-[#0F172A]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Minta Demo
                    </button>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
                className="mt-10 sm:mt-12"
              >
                <HeroPreview />
              </motion.div>
            </div>
          </section>

          {/* ================= 4 MODUL (DEEP NAVY STAGE) ================= */}
          <ShowcaseSection />

          {/* ================= KEUNGGULAN ================= */}
          <section
            id="fitur"
            className="bg-[#F8FAFC] py-16 sm:py-24 dark:bg-[#0B1120]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <div className="inline-block rounded bg-[#047857] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Kenapa REKAJAR
                </div>
                <h2 className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0F172A] sm:text-[36px] dark:text-white">
                  Dibangun mengikuti ritme kerja guru di kelas.
                </h2>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {VALUE_PILLARS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.32, delay: idx * 0.05, ease: EASE }}
                    className={`rounded-xl border border-[#CBD5E1] border-t-4 p-6 dark:border-[#334155] ${PILLAR_ACCENT[idx]}`}
                  >
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#3730A3] dark:text-[#A5B4FC]">
                      {item.meta}
                    </div>
                    <h3 className="mt-2 text-[19px] font-extrabold tracking-[-0.015em] text-[#0F172A] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* 3 Langkah mulai */}
              <div className="mt-10 grid gap-5 rounded-2xl bg-[#0F172A] p-6 text-white sm:p-8 md:grid-cols-3">
                {WORKFLOW_STEPS.map((step) => (
                  <div key={step.num} className="flex items-start gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#10B981] font-mono text-[15px] font-extrabold text-[#022C22]">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="text-[15px] font-bold">{step.title}</h4>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#CBD5E1]">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= HARGA & KONSULTASI ================= */}
          <PricingSection onOpenConsult={openConsult} />

          {/* ================= FAQ ================= */}
          <section
            id="faq"
            className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-24 dark:border-[#1E293B] dark:bg-[#0B1120]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="text-[28px] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
                    Pertanyaan umum
                  </h2>
                  <p className="mt-2 text-[14px] text-[#475569] dark:text-[#CBD5E1]">
                    Hal yang paling sering ditanyakan guru dan pihak sekolah sebelum berlangganan.
                  </p>
                </div>

                <div className="space-y-2.5 lg:col-span-8">
                  {FAQS.map((item, idx) => {
                    const expanded = openFaq === idx;
                    return (
                      <div
                        key={item.q}
                        className={`overflow-hidden rounded-xl border transition-colors ${
                          expanded
                            ? 'border-[#3730A3] bg-white dark:border-[#6366F1] dark:bg-[#111827]'
                            : 'border-[#CBD5E1] bg-white dark:border-[#334155] dark:bg-[#0F172A]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(expanded ? -1 : idx)}
                          aria-expanded={expanded}
                          className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-bold transition-colors ${
                            expanded
                              ? 'bg-[#3730A3] text-white dark:bg-[#4F46E5]'
                              : 'text-[#0F172A] hover:bg-[#F1F5F9] dark:text-white dark:hover:bg-[#1E293B]'
                          }`}
                        >
                          <span>{item.q}</span>
                          {expanded ? (
                            <Minus className="h-4 w-4 shrink-0" />
                          ) : (
                            <Plus className="h-4 w-4 shrink-0 text-[#3730A3] dark:text-[#818CF8]" />
                          )}
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 py-4 text-[14px] leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                                {item.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="bg-[#0F172A] py-8 text-white dark:border-t dark:border-[#1E293B]">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-[13px] text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <img
                          src="/assets/img/logo.png"
                          alt={SITE_CONFIG.appName}
                          width={32}
                          height={32}
                          className="h-8 w-8 shrink-0 rounded-lg object-contain"
                        />
              <span>
                <strong className="font-bold text-white">{SITE_CONFIG.appName}</strong> —{' '}
                {SITE_CONFIG.fullName} oleh{' '}
                <a
                  href={SITE_CONFIG.publisherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#6EE7B7] underline underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.publisher}
                </a>
              </span>
            </div>
            <div className="font-mono text-[12px] text-[#94A3B8]">
              © 2026 {SITE_CONFIG.publisher}
            </div>
          </div>
        </footer>

        <ConsultModal
          isOpen={consultOpen}
          defaultTopic={consultTopic}
          defaultTeachers={consultTeachers}
          onClose={() => setConsultOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}