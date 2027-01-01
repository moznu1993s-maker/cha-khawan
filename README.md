# মজনুকে চা খাওয়ান

সহজ বাংলায় তৈরি একটি ক্রিয়েটর সাপোর্ট পেজ — দর্শকরা bKash অথবা Bangla QR দিয়ে এক কাপ চা খাওয়াতে পারবেন এবং TrxID জমা দিতে পারবেন।

## GitHub Pages-এ চালু করার নিয়ম

১. এই প্রজেক্টটি GitHub রিপোজিটরিতে Push করুন।
২. GitHub রিপোজিটরির **Settings → Pages** অপশনে যান।
৩. **Build and deployment → Source** থেকে **GitHub Actions** বেছে নিন।
৪. কয়েক সেকেন্ডের মধ্যেই আপনার সাইটটি লাইভ হয়ে যাবে।

## নিজের তথ্য পরিবর্তন করতে

সব তথ্য এক জায়গায় রাখা আছে: `src/config.ts`।
সেখানে সহজেই বদলাতে পারবেন:
- নাম (`name`), ট্যাগলাইন (`tagline`), পরিচিতি (`bio`)
- এক কাপ চায়ের দাম (`price`)
- বিকাশ নম্বর (`bkash`) ও ধরন (`bkashType`)
- WhatsApp নম্বর (`whatsapp`)
- সোশ্যাল লিংক (`socialLinks`)
- ঐচ্ছিক Supabase কনফিগারেশন (`supabaseUrl`, `supabaseKey`)

ছবি পরিবর্তন করতে `public/images/` ফোল্ডারে `avatar.jpg` ও `bangla-qr.png` প্রতিস্থাপন করুন।

## লোকাল রান ও বিল্ড

```bash
npm install
npm run dev
npm run build
```
