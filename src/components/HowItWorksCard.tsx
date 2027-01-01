export function HowItWorksCard() {
  const steps = [
    {
      num: '১',
      title: 'কয় কাপ চা, বেছে নিন',
      desc: '১, ২, ৪, ১০ কাপ অথবা নিজের পছন্দমতো টাকার পরিমাণ লিখুন।',
    },
    {
      num: '২',
      title: 'bKash বা Bangla QR-এ পাঠান',
      desc: 'নম্বর কপি করে Send Money করুন অথবা যেকোনো ব্যাংক/ওয়ালেট অ্যাপ দিয়ে QR স্ক্যান করুন।',
    },
    {
      num: '৩',
      title: 'TrxID লিখে পাঠিয়ে দিন',
      desc: 'পেমেন্টের পর প্রাপ্ত TrxID দিয়ে নিচের ফর্মটি পূরণ করলে আপনার বার্তাটি যাচাইয়ের জন্য জমা হবে।',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="tea-card rounded-2xl bg-white dark:bg-[#183022] p-6 transition-colors"
    >
      <h2 className="text-xl font-bold text-[#17331f] dark:text-[#eef6ea] border-b border-[#17331f]/12 dark:border-[#8fb899]/20 pb-3">
        যেভাবে চা খাওয়াবেন
      </h2>
      <ol className="mt-4 space-y-4">
        {steps.map((step) => (
          <li key={step.num} className="flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full border-2 border-[#17331f] dark:border-[#8fb899] bg-[#fdf5da] dark:bg-[#234330] text-[#17331f] dark:text-[#eef6ea] text-sm font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
              {step.num}
            </span>
            <div>
              <p className="font-semibold text-[15.5px] text-[#17331f] dark:text-[#eef6ea] leading-snug">
                {step.title}
              </p>
              <p className="mt-0.5 text-sm text-[#435c4b] dark:text-[#cde0d1] leading-relaxed">
                {step.desc}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
