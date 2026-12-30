import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/links';

export default function ConsultModal({ isOpen, defaultTopic, defaultTeachers, onClose }) {
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [teacherCount, setTeacherCount] = useState(defaultTeachers || '10–25 guru');
  const [topic, setTopic] = useState(defaultTopic || 'Konsultasi Umum');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (defaultTopic) setTopic(defaultTopic);
    if (defaultTeachers) setTeacherCount(defaultTeachers);
  }, [defaultTopic, defaultTeachers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      `Halo Tim ${SITE_CONFIG.publisher}, saya ingin konsultasi tentang ${SITE_CONFIG.appName}.`,
      '',
      `Nama: ${name}`,
      `Sekolah / Instansi: ${school}`,
      `Jumlah guru: ${teacherCount}`,
      `Topik: ${topic}`,
      `Catatan: ${note || '-'}`,
    ].join('\n');

    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl dark:border dark:border-[#334155] dark:bg-[#111827]"
          >
            <div className="flex items-start justify-between bg-[#0F172A] px-5 py-4 text-white sm:px-6">
              <div>
                <h3 id="consult-title" className="text-[16px] font-extrabold">
                  Konsultasi &amp; Kustomisasi Tim
                </h3>
                <p className="mt-0.5 text-[12px] text-[#CBD5E1]">
                  Pesan langsung diarahkan ke WhatsApp {SITE_CONFIG.publisher}.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="rounded-lg p-1.5 text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5 text-[13px] text-[#0F172A] sm:p-6 dark:text-white">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-bold">Nama lengkap</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Ibu Rina"
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold">Sekolah / instansi</label>
                  <input
                    required
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="Contoh: SMPN / MTs"
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12px] font-bold">Jumlah guru</label>
                  <select
                    value={teacherCount}
                    onChange={(e) => setTeacherCount(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                  >
                    <option>1 guru (mandiri)</option>
                    <option>2–9 guru</option>
                    <option>10–25 guru</option>
                    <option>Lebih dari 25 guru</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-bold">Kebutuhan utama</label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[#0F172A] focus:border-[#3730A3] dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                  >
                    <option>Konsultasi Umum</option>
                    <option>Kustomisasi Sekolah / Yayasan</option>
                    <option>Demo Langsung dengan Waka</option>
                    <option>Migrasi Data Excel</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-bold">Catatan (opsional)</label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ceritakan fitur khusus atau format rekap yang dibutuhkan..."
                  className="w-full rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[#0F172A] focus:border-[#3730A3] focus:bg-white dark:border-[#334155] dark:bg-[#0F172A] dark:text-white"
                />
              </div>

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 rounded-lg border border-[#CBD5E1] bg-white px-4 font-bold text-[#0F172A] hover:bg-[#F1F5F9] dark:border-[#334155] dark:bg-[#1E293B] dark:text-white"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#047857] px-5 font-bold text-white transition-colors hover:bg-[#065F46]"
                >
                  <Send className="h-4 w-4" />
                  Lanjut ke WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}