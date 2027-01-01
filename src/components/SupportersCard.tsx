import { CREATOR_CONFIG } from '../config';
import type { TipEntry } from '../services/tips';
import { formatBengaliAmount, formatBengaliDate, toBengaliNumber } from '../utils/format';
import { TeaCupIcon } from './Icons';

interface SupportersCardProps {
  entries: TipEntry[];
  loading: boolean;
  error: boolean;
}

export function SupportersCard({ entries, loading, error }: SupportersCardProps) {
  return (
    <section
      id="supporters"
      className="tea-card rounded-2xl bg-white dark:bg-[#183022] p-6 transition-colors"
    >
      <div className="flex items-baseline justify-between gap-3 border-b border-[#17331f]/12 dark:border-[#8fb899]/20 pb-3">
        <h2 className="text-xl font-bold text-[#17331f] dark:text-[#eef6ea]">
          যাঁরা চা খাইয়েছেন
        </h2>
        {entries.length > 0 && (
          <span className="text-sm font-medium text-[#526959] dark:text-[#b4ccb9] tabular-nums whitespace-nowrap shrink-0">
            {toBengaliNumber(entries.length)} জন চা খাইয়েছেন
          </span>
        )}
      </div>

      {loading ? (
        <p className="mt-4 text-sm text-[#526959] dark:text-[#b4ccb9]">তালিকা লোড হচ্ছে…</p>
      ) : error && entries.length === 0 ? (
        <p className="mt-4 text-sm text-[#b31845] dark:text-[#f88ab0]">
          তালিকা আনা যায়নি। পেজটি আবার লোড করুন।
        </p>
      ) : entries.length === 0 ? (
        <div className="mt-5 flex items-center gap-3.5 text-[#435c4b] dark:text-[#cde0d1]">
          <div className="w-11 h-11 rounded-full bg-[#fdf5da] dark:bg-[#234330] border border-[#17331f]/20 dark:border-[#8fb899]/30 flex items-center justify-center shrink-0">
            <TeaCupIcon className="w-6 h-6 text-[#17331f] dark:text-[#eef6ea]" />
          </div>
          <div>
            <p className="font-semibold text-[#17331f] dark:text-[#eef6ea]">
              প্রথম কাপটা আপনিই খাওয়ান।
            </p>
            <p className="text-sm text-[#526959] dark:text-[#b4ccb9]">
              চা পাঠিয়ে TrxID জমা দিলে এখানে আপনার নাম যুক্ত হবে।
            </p>
          </div>
        </div>
      ) : (
        <ul className="mt-4 divide-y divide-[#17331f]/12 dark:divide-[#8fb899]/20">
          {entries.map((entry) => {
            const cups = Math.max(1, Math.round(entry.amount / CREATOR_CONFIG.price));
            const displayName = entry.name || 'একজন চা-প্রেমী';
            return (
              <li key={entry.id} className="py-3.5 first:pt-1 last:pb-1 flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-[#fdf5da] dark:bg-[#234330] border border-[#17331f]/20 dark:border-[#8fb899]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <TeaCupIcon className="w-5 h-5 text-[#17331f] dark:text-[#eef6ea]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15.5px] leading-snug text-[#17331f] dark:text-[#eef6ea]">
                    <span className="font-bold">{displayName}</span>{' '}
                    <span className="text-[#435c4b] dark:text-[#cde0d1]">
                      {toBengaliNumber(cups)} কাপ চা খাইয়েছেন ({formatBengaliAmount(entry.amount)})
                    </span>
                  </p>
                  {entry.msg && (
                    <p className="mt-1 text-sm text-[#2c4433] dark:text-[#dcebe0]">
                      “{entry.msg}”
                    </p>
                  )}
                  <p className="mt-1 text-xs text-[#647b6b] dark:text-[#a6c0ac] flex items-center gap-1.5 flex-wrap">
                    <span>{formatBengaliDate(entry.createdAt)}</span>
                    {!entry.approved && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>যাচাইয়ের অপেক্ষায় (এই ডিভাইসে সংরক্ষিত)</span>
                      </>
                    )}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
