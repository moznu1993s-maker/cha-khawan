import { useState } from 'react';
import { Check, Link2, Share2, Youtube, Facebook, Instagram, Globe } from 'lucide-react';
import { CREATOR_CONFIG, type SocialLink } from '../config';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'youtube':
      return <Youtube className="w-4 h-4" />;
    case 'facebook':
      return <Facebook className="w-4 h-4" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
}

export function ProfileCard() {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sharedLabel, setSharedLabel] = useState('শেয়ার করুন');

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${CREATOR_CONFIG.name}কে চা খাওয়ান`,
          text: CREATOR_CONFIG.bio,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(window.location.href);
      setSharedLabel('লিংক কপি হয়েছে');
      window.setTimeout(() => setSharedLabel('শেয়ার করুন'), 2200);
    } catch {
      // User dismissed native share sheet
    }
  };

  return (
    <section
      id="about"
      className="tea-card rounded-2xl bg-white dark:bg-[#183022] p-6 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 sm:w-22 sm:h-22 shrink-0 rounded-full border-2 border-[#17331f] dark:border-[#8fb899] bg-[#fdf5da] dark:bg-[#234330] overflow-hidden flex items-center justify-center">
          {!imgFailed ? (
            <img
              src={CREATOR_CONFIG.avatarUrl}
              alt={`${CREATOR_CONFIG.name}-এর অবতার`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-3xl font-bold text-[#17331f] dark:text-[#eef6ea]">
              {CREATOR_CONFIG.name.slice(0, 1)}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h1 className="text-3xl font-bold leading-tight text-[#17331f] dark:text-[#eef6ea] text-balance">
            {CREATOR_CONFIG.name}
          </h1>
          <p className="mt-1 text-base font-medium text-[#b36a00] dark:text-[#f4b63d]">
            {CREATOR_CONFIG.tagline}
          </p>
        </div>
      </div>

      <p className="mt-5 text-[16.5px] leading-relaxed text-[#2c4433] dark:text-[#d9e8dc]">
        {CREATOR_CONFIG.bio}
      </p>

      <div className="mt-6 pt-5 border-t border-[#17331f]/15 dark:border-[#8fb899]/25 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="tea-btn-press inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-[#fdf5da] dark:bg-[#223f2d] text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] hover:bg-[#f4b63d] dark:hover:bg-[#f4b63d] dark:hover:text-[#17331f] whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-2"
          >
            <Share2 className="w-4 h-4" />
            <span>{sharedLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="পেজের লিংক কপি করুন"
            className="tea-btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border-2 border-[#17331f] dark:border-[#8fb899] bg-white dark:bg-[#183022] text-sm font-semibold text-[#17331f] dark:text-[#eef6ea] hover:bg-[#f5f3e7] dark:hover:bg-[#223f2d] whitespace-nowrap shrink-0 focus-visible:outline-3 focus-visible:outline-[#f4b63d] focus-visible:outline-offset-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Link2 className="w-4 h-4" />
                <span>লিংক কপি</span>
              </>
            )}
          </button>
        </div>

        {CREATOR_CONFIG.socialLinks.length > 0 && (
          <div className="flex items-center gap-2">
            {CREATOR_CONFIG.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-9 h-9 rounded-full border-2 border-[#17331f] dark:border-[#8fb899] flex items-center justify-center text-[#17331f] dark:text-[#eef6ea] hover:bg-[#f4b63d] hover:text-[#17331f] transition-colors"
              >
                <SocialIcon id={link.id} />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
