import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Maximize2,
  MessageCircle,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { CREATOR_CONFIG } from '../config';
import { submitTip, type TipEntry } from '../services/tips';
import {
  formatBengaliAmount,
  isConfiguredWhatsApp,
  isValidTrxId,
  toBengaliNumber,
} from '../utils/format';
import { OrigamiBirdMark, TeaCupIcon } from './Icons';

interface SupportFormCardProps {
  onTipSubmitted: (entry?: TipEntry) => void;
  onOpenQrZoom: () => void;
}

export function SupportFormCard({ onTipSubmitted, onOpenQrZoom }: SupportFormCardProps) {
  const defaultAmount = CREATOR_CONFIG.price * 2;
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [customOpen, setCustomOpen] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>(String(defaultAmount));
  const [name, setName] = useState<string>('');
  const [msg, setMsg] = useState<string>('');
  const [trx, setTrx] = useState<string>('');
  const [showBkashHow, setShowBkashHow] = useState<boolean>(false);
  const [showQr, setShowQr] = useState<boolean>(false);
  const [copiedNum, setCopiedNum] = useState<boolean>(false);
  const [qrLogoFailed, setQrLogoFailed] = useState<boolean>(false);
  const [qrFailed, setQrFailed] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const customInputRef = useRef<HTMLInputElement>(null);
  const bkashPanelRef = useRef<HTMLDivElement>(null);
  const qrPanelRef = useRef<HTMLDivElement>(null);

  const formattedAmount = formatBengaliAmount(amount);
  const hasWhatsApp = isConfiguredWhatsApp(CREATOR_CONFIG.whatsapp);

  const handleSelectPreset = (cups: number) => {
    const nextAmount = cups * CREATOR_CONFIG.price;
    setAmount(nextAmount);
    setCustomInput(String(nextAmount));
    setCustomOpen(false);
    setFeedback(null);
  };

  const handleToggleCustom = () => {
    setCustomOpen(true);
    setCustomInput(String(amount > 0 ? amount : ''));
    window.setTimeout(() => customInputRef.current?.focus(), 40);
  };

  const handleCustomChange = (value: string) => {
    setCustomInput(value);
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) {
      setAmount(Math.round(parsed));
    } else {
      setAmount(0);
    }
  };

  const handleBkashClick = () => {
    if (amount < 10) {
      setCustomOpen(true);
      setFeedback({
        type: 'error',
        text: 'অনুগ্রহ করে ন্যূনতম ৳১০ বা তার বেশি পরিমাণ লিখুন।',
      });
      window.setTimeout(() => customInputRef.current?.focus(), 40);
      return;
    }
    setFeedback(null);
    setShowBkashHow(true);
    window.setTimeout(() => {
      bkashPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  };

  const handleToggleQr = () => {
    setShowQr((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          qrPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
      }
      return next;
    });
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_CONFIG.bkash);
      setCopiedNum(true);
      window.setTimeout(() => setCopiedNum(false), 2400);
    } catch {
      setFeedback({
        type: 'error',
        text: 'নম্বরটি চেপে ধরে কপি করুন।',
      });
    }
  };

  const handleSubmitTrx = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedTrx = trx.trim().toUpperCase();

    if (amount < 10) {
      setFeedback({
        type: 'error',
        text: 'সঠিক টাকার পরিমাণ দিন (ন্যূনতম ৳১০)।',
      });
      return;
    }

    if (!isValidTrxId(cleanedTrx)) {
      setFeedback({
        type: 'error',
        text: 'সঠিক TrxID দিন (৮–২০ অক্ষর বা সংখ্যা)।',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    const result = await submitTip({
      name,
      msg,
      amount,
      trx: cleanedTrx,
    });

    setSubmitting(false);

    if (result.ok) {
      setTrx('');
      setFeedback({
        type: 'success',
        text: result.message,
      });
      onTipSubmitted(result.entry);
    } else {
      setFeedback({
        type: 'error',
        text: result.message,
      });
    }
  };

  const buildWhatsAppHref = () => {
    const cleanPhone = CREATOR_CONFIG.whatsapp.replace(/[^\d]/g, '');
    const text = `আসসালামু আলাইকুম, আমি ${formatBengaliAmount(amount)} চা পাঠিয়েছি।\nনাম: ${
      name.trim() || 'একজন চা-প্রেমী'
    }\nTrxID: ${trx.trim().toUpperCase() || '(লিখুন)'}${msg.trim() ? `\nবার্তা: ${msg.trim()}` : ''}`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="support"
      className="tea-card rounded-2xl bg-white dark:bg-[#183022] p-5 sm:p-6 transition-colors"
    >
      <h2 className="text-2xl font-bold text-[#17331f] dark:text-[#eef6ea] leading-tight">
        {CREATOR_CONFIG.name}কে চা খাওয়ান
      </h2>

      {/* Golden Tea Selector Panel */}
      <div className="mt-4 rounded-xl border border-[#e6d39c] dark:border-[#8fb899]/35 bg-[#fdf5da] dark:bg-[#213b2a] p-4">
        <div className="flex items-center gap-2 text-[#17331f] dark:text-[#eef6ea] font-semibold">
          <TeaCupIcon className="w-6 h-6 shrink-0" />
          <span className="tabular-nums">এক কাপ = {formatBengaliAmount(CREATOR_CONFIG.price)}</span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="কাপের সংখ্যা বেছে নিন">
          {CREATOR_CONFIG.cupPresets.map((cups) => {
            const presetAmount = cups * CREATOR_CONFIG.price;
            const isSelected = !customOpen && amount === presetAmount;
            return (
              <button
                key={cups}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelectPreset(cups)}
                className={`tea-btn-press flex flex-col items-center justify-center rounded-xl border-2 px-1 py-2.5 leading-tight focus-visible:outline-3 focus-visible:outline-[#17331f] focus-visible:outline-offset-2 tabular-nums ${
                  isSelected
                    ? 'bg-[#f4b63d] text-[#17331f] border-[#17331f] shadow-[2px_2px_0_#17331f]'
                    : 'bg-white dark:bg-[#183022] text-[#17331f] dark:text-[#eef6ea] border-[#17331f] dark:border-[#8fb899] hover:bg-[#fff9e8] dark:hover:bg-[#274632]'
                }`}
              >
                <span className="text-lg font-bold">{toBengaliNumber(cups)}</span>
                <span className="text-xs font-medium opacity-85 mt-0.5">
                  {formatBengaliAmount(presetAmount)}
                </span>
              </button>
            );
          })}
        </div>

        {!customOpen ? (
          <button
            type="button"
            onClick={handleToggleCustom}
            className="tea-btn-press mt-2.5 w-full rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white dark:bg-[#183022] px-4 py-2 text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] hover:bg-[#fff9e8] dark:hover:bg-[#274632] focus-visible:outline-3 focus-visible:outline-[#17331f] focus-visible:outline-offset-2"
          >
            অন্য পরিমাণ
          </button>
        ) : (
          <div className="mt-2.5">
            <label
              htmlFor="custom-amount"
              className="block text-xs font-semibold text-[#17331f] dark:text-[#d9e8dc] mb-1"
            >
              পছন্দমতো পরিমাণ লিখুন (ন্যূনতম ৳১০)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-[#17331f] dark:text-[#eef6ea]">
                ৳
              </span>
              <input
                ref={customInputRef}
                id="custom-amount"
                type="number"
                min={10}
                inputMode="numeric"
                value={customInput}
                onChange={(e) => handleCustomChange(e.target.value)}
                placeholder="যেমন: ১৫০"
                className="w-full rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white dark:bg-[#183022] pl-8 pr-4 py-2 text-base font-bold text-[#17331f] dark:text-[#eef6ea] tabular-nums focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-1"
              />
            </div>
          </div>
        )}
      </div>

      {/* Optional Info Inputs */}
      <div className="mt-4 space-y-3.5">
        <div>
          <label
            htmlFor="supporter-name"
            className="block text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] mb-1"
          >
            আপনার নাম{' '}
            <span className="font-normal text-[#647b6b] dark:text-[#a6c0ac]">(ঐচ্ছিক)</span>
          </label>
          <input
            id="supporter-name"
            type="text"
            maxLength={40}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='না দিলে লেখা থাকবে "একজন চা-প্রেমী"'
            className="w-full rounded-xl border border-[#17331f]/35 dark:border-[#8fb899]/50 bg-white dark:bg-[#13261b] px-3.5 py-2.5 text-[15px] text-[#17331f] dark:text-[#eef6ea] placeholder:text-[#7c8f82] dark:placeholder:text-[#84a18c] focus:border-[#17331f] dark:focus:border-[#f4b63d] focus-visible:outline-2 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-1"
          />
        </div>

        <div>
          <label
            htmlFor="supporter-msg"
            className="block text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] mb-1"
          >
            কিছু বলতে চান?{' '}
            <span className="font-normal text-[#647b6b] dark:text-[#a6c0ac]">(ঐচ্ছিক)</span>
          </label>
          <textarea
            id="supporter-msg"
            rows={2}
            maxLength={200}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="যেমন: ভিডিওটা দারুণ কাজে লেগেছে!"
            className="w-full rounded-xl border border-[#17331f]/35 dark:border-[#8fb899]/50 bg-white dark:bg-[#13261b] px-3.5 py-2.5 text-[15px] text-[#17331f] dark:text-[#eef6ea] placeholder:text-[#7c8f82] dark:placeholder:text-[#84a18c] resize-none focus:border-[#17331f] dark:focus:border-[#f4b63d] focus-visible:outline-2 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-1"
          />
        </div>
      </div>

      {/* Primary bKash Button */}
      <button
        type="button"
        onClick={handleBkashClick}
        className="tea-btn-press mt-4 w-full min-h-[50px] rounded-xl border-2 border-[#17331f] dark:border-[#f06d97] bg-[#d12053] hover:bg-[#b31845] px-4 py-2.5 text-white font-bold text-base flex items-center justify-center gap-2 shadow-[0_2px_0_#17331f] focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-2 whitespace-nowrap"
      >
        <span className="font-bold tracking-tight text-lg">bKash</span>
        <OrigamiBirdMark className="w-5 h-5 shrink-0" />
        <span className="tabular-nums">দিয়ে {formattedAmount} দিন</span>
      </button>

      {/* Expandable bKash Payment Details */}
      {showBkashHow && (
        <div
          ref={bkashPanelRef}
          className="mt-3 rounded-xl border-2 border-dashed border-[#d12053]/45 bg-[#fff4f7] dark:bg-[#2c1921] p-4"
        >
          <p className="text-sm text-[#3d1f29] dark:text-[#f8dce5]">
            আপনার bKash অ্যাপ থেকে <strong>Send Money</strong> করুন{' '}
            <strong className="tabular-nums">{formattedAmount}</strong> এই নম্বরে (
            {CREATOR_CONFIG.bkashType}):
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-2 bg-white dark:bg-[#183022] border-2 border-[#17331f] dark:border-[#8fb899] rounded-xl px-3.5 py-2">
            <span className="text-xl font-bold tracking-wider text-[#17331f] dark:text-[#eef6ea] tabular-nums select-all">
              {CREATOR_CONFIG.bkash}
            </span>
            <button
              type="button"
              onClick={handleCopyNumber}
              className="tea-btn-press inline-flex items-center gap-1.5 rounded-lg border border-[#17331f] dark:border-[#8fb899] bg-[#fdf5da] dark:bg-[#223c2b] px-3 py-1.5 text-xs font-bold text-[#17331f] dark:text-[#eef6ea] hover:bg-[#f4b63d] hover:text-[#17331f] whitespace-nowrap shrink-0"
            >
              {copiedNum ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>কপি হয়েছে</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>কপি</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-[#69404d] dark:text-[#e5bdc9]">
            টাকা পাঠানো হলে নিচে TrxID লিখে জমা দিন।
          </p>
        </div>
      )}

      {/* Divider */}
      <div className="my-3.5 flex items-center gap-3 text-xs font-semibold text-[#647b6b] dark:text-[#a6c0ac]">
        <span className="h-px flex-1 bg-[#17331f]/15 dark:bg-[#8fb899]/25" />
        <span>অথবা</span>
        <span className="h-px flex-1 bg-[#17331f]/15 dark:bg-[#8fb899]/25" />
      </div>

      {/* Bangla QR Button */}
      <button
        type="button"
        aria-expanded={showQr}
        onClick={handleToggleQr}
        className="tea-btn-press w-full rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white dark:bg-[#13261b] hover:bg-[#faf8ee] dark:hover:bg-[#213b2a] px-4 py-2.5 flex items-center justify-center gap-3 focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-2"
      >
        {!qrLogoFailed ? (
          <div className="bg-white rounded px-1.5 py-0.5 border border-[#17331f]/10 shrink-0">
            <img
              src={CREATOR_CONFIG.banglaQrLogoUrl}
              alt="Bangla QR"
              referrerPolicy="no-referrer"
              onError={() => setQrLogoFailed(true)}
              className="h-5 w-auto object-contain"
            />
          </div>
        ) : (
          <span className="text-xs font-bold text-[#c81e1e] bg-white px-1.5 py-0.5 rounded border border-[#c81e1e]/30">
            QR
          </span>
        )}
        <div className="text-left leading-tight">
          <p className="text-sm font-bold text-[#17331f] dark:text-[#eef6ea]">
            Bangla QR দিয়ে দিন
          </p>
          <p className="text-[11.5px] text-[#526959] dark:text-[#b4ccb9]">
            Nagad, Rocket, Upay বা যেকোনো ব্যাংকের অ্যাপ
          </p>
        </div>
      </button>

      {/* Expandable Bangla QR Code Panel */}
      {showQr && (
        <div
          ref={qrPanelRef}
          className="mt-3 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white p-4 text-center"
        >
          {!qrFailed ? (
            <>
              <button
                type="button"
                onClick={onOpenQrZoom}
                className="group relative mx-auto block w-full max-w-[260px] rounded-xl overflow-hidden border border-[#17331f]/15 focus-visible:outline-3 focus-visible:outline-[#f4b63d]"
                aria-label="QR কোড বড় করে দেখুন"
              >
                <img
                  src={CREATOR_CONFIG.banglaQrUrl}
                  alt="Bangla QR কোড"
                  referrerPolicy="no-referrer"
                  onError={() => setQrFailed(true)}
                  className="w-full h-auto block"
                />
                <span className="sr-only">বড় করে দেখতে ক্লিক করুন</span>
              </button>
              <div className="mt-3 flex items-center justify-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={onOpenQrZoom}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#17331f] bg-[#fdf5da] px-3 py-1.5 text-xs font-semibold text-[#17331f] hover:bg-[#f4b63d] transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>বড় করে দেখুন</span>
                </button>
                <a
                  href={CREATOR_CONFIG.banglaQrUrl}
                  download="bangla-qr.png"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#17331f] bg-white px-3 py-1.5 text-xs font-semibold text-[#17331f] hover:bg-[#f5f3e7] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>QR ডাউনলোড</span>
                </a>
              </div>
              <p className="mt-2.5 text-xs text-[#435c4b]">
                স্ক্যান করে <strong className="tabular-nums">{formattedAmount}</strong> পাঠিয়ে নিচে
                TrxID দিন।
              </p>
            </>
          ) : (
            <p className="py-6 text-sm text-[#435c4b]">
              এখানে আপনার Bangla QR ছবি লোড হয়নি। দয়া করে bKash নম্বরে পাঠান।
            </p>
          )}
        </div>
      )}

      {/* TrxID Verification Form */}
      <form
        onSubmit={handleSubmitTrx}
        className="mt-5 pt-4 border-t-2 border-dashed border-[#17331f]/20 dark:border-[#8fb899]/30"
      >
        <label
          htmlFor="trx-id"
          className="block text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] mb-1.5"
        >
          টাকা পাঠানোর পর TrxID দিন
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            id="trx-id"
            type="text"
            maxLength={20}
            autoComplete="off"
            value={trx}
            onChange={(e) => setTrx(e.target.value.toUpperCase())}
            placeholder="যেমন: BGH7K9M2LP"
            className="flex-1 min-w-0 rounded-xl border-2 border-[#17331f]/40 dark:border-[#8fb899]/60 bg-white dark:bg-[#13261b] px-3.5 py-2.5 text-[15px] font-semibold tracking-wider uppercase text-[#17331f] dark:text-[#eef6ea] placeholder:normal-case placeholder:tracking-normal placeholder:font-normal placeholder:text-[#7c8f82] focus:border-[#17331f] dark:focus:border-[#f4b63d] focus-visible:outline-2 focus-visible:outline-[#f4b63d]"
          />
          <button
            type="submit"
            disabled={submitting}
            className="tea-btn-press inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-[#f4b63d] hover:bg-[#e5a62b] disabled:opacity-60 px-4 py-2.5 text-sm font-bold text-[#17331f] whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-[#17331f] focus-visible:outline-offset-2"
          >
            <Check className="w-4 h-4" />
            <span>{submitting ? 'পাঠানো হচ্ছে…' : 'যাচাইয়ের জন্য পাঠান'}</span>
          </button>
        </div>

        {hasWhatsApp && (
          <a
            href={buildWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="tea-btn-press mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-[#e9f8ef] dark:bg-[#1c3927] px-4 py-2 text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] hover:bg-[#d5f2e0] dark:hover:bg-[#234932]"
          >
            <MessageCircle className="w-4 h-4 text-[#15803d] dark:text-[#4ade80]" />
            <span>WhatsApp-এ TrxID জানান</span>
          </a>
        )}

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-3 rounded-xl border px-3.5 py-2.5 text-sm flex items-start gap-2 leading-snug ${
              feedback.type === 'success'
                ? 'bg-[#ecf8f0] dark:bg-[#1d3a27] border-[#2e7d47]/40 text-[#14532d] dark:text-[#b7f0c7]'
                : 'bg-[#fff2f5] dark:bg-[#321922] border-[#d12053]/40 text-[#9b143b] dark:text-[#ffb4c9]'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}
      </form>

      {/* Safety Note */}
      <p className="mt-4 text-xs leading-relaxed text-[#5e7264] dark:text-[#9eb8a4]">
        পেমেন্ট হয় আপনার নিজের bKash বা ব্যাংক অ্যাপে। আপনার PIN বা OTP এই সাইট কখনো দেখে না বা
        জিজ্ঞেস করে না।
      </p>
    </section>
  );
}
