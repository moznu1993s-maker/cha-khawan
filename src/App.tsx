import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { CREATOR_CONFIG } from './config';
import { TeaCupIcon } from './components/Icons';
import { ProfileCard } from './components/ProfileCard';
import { HowItWorksCard } from './components/HowItWorksCard';
import { SupportersCard } from './components/SupportersCard';
import { SupportFormCard } from './components/SupportFormCard';
import { InfoModal } from './components/InfoModal';
import { fetchSupporters, type TipEntry } from './services/tips';
import { toBengaliNumber } from './utils/format';

type ModalKind = null | 'qr' | 'privacy' | 'safety';

const THEME_STORAGE_KEY = 'majnu_cha_theme';

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [supporters, setSupporters] = useState<TipEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [dark]);

  const loadSupporters = useCallback(async () => {
    setLoading(true);
    const result = await fetchSupporters();
    setSupporters(result.entries);
    setLoadError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadSupporters();
  }, [loadSupporters]);

  const handleTipSubmitted = (entry?: TipEntry) => {
    if (entry) {
      setSupporters((prev) => [entry, ...prev]);
    } else {
      void loadSupporters();
    }
  };

  const currentYearBn = toBengaliNumber(new Date().getFullYear());

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar (3-zone contract) */}
      <header className="w-full max-w-[980px] mx-auto px-4 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2 text-[#17331f] dark:text-[#eef6ea] font-bold text-lg whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-[#f4b63d] rounded-lg"
        >
          <TeaCupIcon className="w-7 h-7" />
          <span className="bg-[#f4b63d] text-[#17331f] px-2 py-0.5 rounded-md text-base font-bold leading-snug">
            চা খাওয়ান
          </span>
        </a>

        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden sm:flex items-center gap-6 text-sm font-semibold text-[#3c5644] dark:text-[#c7dccb]"
        >
          <a
            href="#about"
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            পরিচিতি
          </a>
          <a
            href="#how-it-works"
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            নিয়ম
          </a>
          <a
            href="#supporters"
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            চা-প্রেমী
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setDark((prev) => !prev)}
          aria-label={dark ? 'লাইট মোডে যান' : 'ডার্ক মোডে যান'}
          className="tea-btn-press inline-flex items-center justify-center w-10 h-10 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white dark:bg-[#183022] text-[#17331f] dark:text-[#eef6ea] hover:bg-[#fdf5da] dark:hover:bg-[#223c2b] shrink-0 focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-2"
        >
          {dark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
        </button>
      </header>

      {/* Main Content */}
      <main
        id="top"
        className="flex-1 w-full max-w-[980px] mx-auto px-4 sm:px-6 pt-4 pb-12 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-6 items-start"
      >
        <div className="flex flex-col gap-6 min-w-0">
          <ProfileCard />
          <SupportersCard entries={supporters} loading={loading} error={loadError} />
          <HowItWorksCard />
        </div>

        <div className="lg:sticky lg:top-6 min-w-0">
          <SupportFormCard
            onTipSubmitted={handleTipSubmitted}
            onOpenQrZoom={() => setActiveModal('qr')}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[980px] mx-auto px-4 sm:px-6 py-6 border-t border-[#17331f]/15 dark:border-[#8fb899]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#4f6857] dark:text-[#aac2af]">
        <p className="tabular-nums">
          © {currentYearBn} {CREATOR_CONFIG.name}
        </p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <a
            href="#how-it-works"
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
          >
            যেভাবে কাজ করে
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setActiveModal('privacy')}
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
          >
            গোপনীয়তা
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setActiveModal('safety')}
            className="hover:text-[#17331f] dark:hover:text-white hover:underline underline-offset-4 whitespace-nowrap"
          >
            নিরাপত্তা
          </button>
        </div>
      </footer>

      {/* QR Lightbox Modal */}
      <InfoModal
        open={activeModal === 'qr'}
        title="Bangla QR স্ক্যান করুন"
        onClose={() => setActiveModal(null)}
      >
        <div className="bg-white rounded-xl p-3 border border-[#17331f]/15">
          <img
            src={CREATOR_CONFIG.banglaQrUrl}
            alt="Bangla QR কোড বড় সংস্করণ"
            referrerPolicy="no-referrer"
            className="w-full max-w-[320px] mx-auto h-auto block"
          />
        </div>
        <p className="mt-3 text-sm text-center text-[#435c4b] dark:text-[#cde0d1]">
          Nagad, Rocket, Upay, bKash বা যেকোনো ব্যাংক অ্যাপ দিয়ে স্ক্যান করুন।
        </p>
      </InfoModal>

      {/* Privacy Modal */}
      <InfoModal
        open={activeModal === 'privacy'}
        title="গোপনীয়তা নীতি"
        onClose={() => setActiveModal(null)}
      >
        <p className="text-[15px] leading-relaxed text-[#2c4433] dark:text-[#d9e8dc]">
          এই পেজটি কেবল আপনার দেওয়া নাম, বার্তা এবং পেমেন্ট যাচাইয়ের জন্য TrxID গ্রহণ করে। কোনো
          অ্যাড-ট্র্যাকার, কার্ড নম্বর, PIN বা OTP এখানে সংগ্রহ করা হয় না।
        </p>
      </InfoModal>

      {/* Safety Modal */}
      <InfoModal
        open={activeModal === 'safety'}
        title="পেমেন্ট নিরাপত্তা"
        onClose={() => setActiveModal(null)}
      >
        <p className="text-[15px] leading-relaxed text-[#2c4433] dark:text-[#d9e8dc]">
          সব লেনদেন সরাসরি আপনার নিজের bKash, Nagad, Rocket বা ব্যাংক অ্যাপের মাধ্যমে সম্পন্ন হয়।
          কখনোই কাউকে আপনার মোবাইল ব্যাংকিং PIN বা OTP দেবেন না।
        </p>
      </InfoModal>
    </div>
  );
}
