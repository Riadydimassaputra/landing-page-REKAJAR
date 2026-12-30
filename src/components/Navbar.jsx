import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/links';

const NAV_ITEMS = [
  { label: 'Modul', href: '#modul' },
  { label: 'Keunggulan', href: '#fitur' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ isDark, toggleDark, onOpenConsult }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md transition-colors dark:border-[#1E293B] dark:bg-[#090D16]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Kiri: Brand mark sederhana 2 warna */}
        <a href="#top" className="inline-flex shrink-0 items-center gap-2.5">
          <img
            src="/assets/img/logo.png"
            alt={SITE_CONFIG.appName}
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-lg object-contain"
          />
          <span className="text-[16px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {SITE_CONFIG.appName}
          </span>
        </a>

        {/* Tengah: Navigasi desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3.5 py-2 text-[14px] font-semibold text-[#334155] transition-colors hover:bg-[#EEF2FF] hover:text-[#3730A3] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B] dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Kanan: Toggle tema + CTA kontras tinggi */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleDark}
            aria-label={isDark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 text-[12px] font-semibold text-[#0F172A] transition-colors hover:bg-[#E2E8F0] dark:border-[#334155] dark:bg-[#1E293B] dark:text-white dark:hover:bg-[#334155]"
          >
            {isDark ? <Sun className="h-4 w-4 text-[#FBBF24]" /> : <Moon className="h-4 w-4 text-[#3730A3]" />}
            <span className="hidden sm:inline">{isDark ? 'Terang' : 'Gelap'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenConsult({ topic: 'Konsultasi Umum' })}
            className="hidden h-9 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#3730A3] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#312E81] md:inline-flex dark:bg-[#4F46E5] dark:hover:bg-[#4338CA]"
          >
            Konsultasi
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F172A] transition-colors hover:bg-[#F1F5F9] md:hidden dark:border-[#334155] dark:bg-[#1E293B] dark:text-white"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#CBD5E1] bg-white md:hidden dark:border-[#1E293B] dark:bg-[#090D16]"
          >
            <nav className="mx-auto max-w-6xl space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-[15px] font-semibold text-[#0F172A] transition-colors hover:bg-[#EEF2FF] hover:text-[#3730A3] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
                >
                  <span>{item.label}</span>
                  <span className="text-[#64748B]" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
              <div className="grid gap-2.5 pt-3">
                <a
                  href="#harga"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#3730A3] text-[14px] font-semibold text-white hover:bg-[#312E81]"
                >
                  Lihat Paket Langganan
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenConsult({ topic: 'Konsultasi Sekolah / Yayasan' });
                  }}
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg border-2 border-[#0F172A] bg-white text-[14px] font-semibold text-[#0F172A] dark:border-white dark:bg-[#0F172A] dark:text-white"
                >
                  Konsultasi &amp; Kustom Tim
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}