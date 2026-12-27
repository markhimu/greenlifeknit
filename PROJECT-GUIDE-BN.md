# Green Life Knit Composite Ltd.: পুরো প্রজেক্টের গাইড

এই গাইডে আছে প্রজেক্টে কী আছে, নিজের কম্পিউটারে কীভাবে চালাবেন, admin থেকে কীভাবে সব বদলাবেন, আর পরে কোড বদলালে কীভাবে লাইভ করবেন। প্রথমবার সার্ভারে তোলার ধাপগুলো আলাদা করে আছে **DEPLOY-BN.md**-এ।

---

## ১. প্রজেক্টে কী আছে

প্রজেক্টের দুইটা অংশ, দুই জায়গায় চলে:

| অংশ | কী | কোথায় চলে |
|---|---|---|
| **ওয়েবসাইট** (`frontend/`) | Nuxt 4 + Tailwind CSS + GSAP অ্যানিমেশন। পেজ: Home, About, Facilities, Products, Sustainability, Contact | Cloudflare Workers (`greenlifeknittex.com`) |
| **Admin panel + API** (`backend/`) | Laravel 13 + Filament 5। লগইন করে লোগো থেকে ফুটার পর্যন্ত সব বদলানো যায়, inquiry দেখা যায় | cPanel (`api.greenlifeknittex.com`) |

ওয়েবসাইট প্রতিবার পেজ খোলার সময় API থেকে কনটেন্ট নেয়, তাই admin-এ Save করলে ৫ থেকে ১০ সেকেন্ডে লাইভ সাইটে দেখা যায়। API কোনো কারণে বন্ধ থাকলে ওয়েবসাইট বন্ধ হয় না। তখন সর্বশেষ কনটেন্ট দেখায়, না থাকলে কোডের ভেতরের কনটেন্ট।

### ফোল্ডার

```
greenlifeknit/
  frontend/                 ওয়েবসাইট
    app/data/site.ts          কোম্পানির তথ্য, product, unit, certification, client, মানুষ (ডিফল্ট কনটেন্ট)
    app/data/pages.ts         প্রতিটা পেজের লেখা, ছবি, ভিডিও (ডিফল্ট কনটেন্ট)
    app/pages/                ৬টা পেজ
    app/components/           header, footer, hero ইত্যাদি
    public/images, video      ছবি আর ভিডিও (optimize করা)
    scripts/                  ছবি optimize, product ছবির তালিকা (catalog.json), কনটেন্ট export
  backend/                  admin panel + API
    app/Filament/             admin-এর স্ক্রিন
    database/seeders/         content.json = ওয়েবসাইটের কনটেন্ট, প্রথমবার ডাটাবেসে লোড হয়
    deploy/                   cPanel-এর zip বানানোর স্ক্রিপ্ট আর .env টেমপ্লেট
    tests/                    ১৭টা অটোমেটেড টেস্ট
  product image/            ক্লায়েন্টের দেওয়া product ছবি (মূল ফাইল)
  release/                  বানানো zip ফাইল (git-এ যায় না)
  .tools/                   portable PHP আর Composer (git-এ যায় না)
  DEPLOY-BN.md              প্রথমবার লাইভ করার গাইড
  PROJECT-GUIDE-BN.md       এই ফাইল
  start-local.cmd           নিজের কম্পিউটারে দুইটা অংশ একসাথে চালু করে
  wrangler.jsonc            Cloudflare-এর সেটিং
```

---

## ২. নিজের কম্পিউটারে চালানো

**সহজ উপায়:** `start-local.cmd`-এ ডাবল ক্লিক করুন। দুইটা কালো উইন্ডো খুলবে।

* ওয়েবসাইট: http://localhost:3000
* Admin: http://127.0.0.1:8200/admin
  * ইমেইল: `admin@greenlifebd.com`
  * পাসওয়ার্ড: `Local@12345` (শুধু নিজের কম্পিউটারের জন্য)

বন্ধ করতে দুইটা উইন্ডো বন্ধ করে দিন।

**নতুন কম্পিউটারে প্রথমবার** (Node.js 20+ আর PHP 8.3 লাগবে, অথবা `.tools` ফোল্ডারটা কপি করে আনুন):

```
cd backend
composer install
copy .env.example .env
php artisan key:generate
type nul > database\database.sqlite
php artisan migrate --seed
php artisan storage:link

cd ..\frontend
npm install
copy .env.example .env
```

---

## ৩. Admin থেকে কী কোথায় বদলাবেন

| যা বদলাতে চান | Admin-এ কোথায় |
|---|---|
| লোগো, লোগোর দুই লাইনের লেখা, favicon | Pages & site settings → Company info, logo & contacts |
| ফোন, ইমেইল, অফিসের ঠিকানা, Google ম্যাপের জায়গা, Company profile PDF | ওই একই জায়গায় |
| উপরের মেনু | Pages & site settings → Main menu |
| হোমের ৪টা সংখ্যা (2010, 2,800, 15M, $54M) | Pages & site settings → Key numbers |
| হোম পেজের ভিডিও, বড় headline, প্রতিটা section-এর লেখা ও ছবি | Pages & site settings → Home page |
| About / Facilities / Products / Sustainability / Contact পেজের লেখা ও ছবি | Pages & site settings → ওই পেজের নাম |
| ফুটারের লেখা, কপিরাইট | Pages & site settings → Footer |
| নিচের সবুজ inquiry band | Pages & site settings → Inquiry band |
| Google-এর জন্য title আর description | প্রতিটা পেজের section-এর প্রথম দুই ঘর, আর "Search engines & sharing" |
| Product ছবি | Website content → Products |
| Men / Women / Boys / Girls নাম, বিবরণ, হোমের কার্ডের ছবি | Website content → Product categories |
| ফ্যাক্টরি ইউনিট, ছবি, তথ্যের টেবিল, মেশিন লিস্ট | Website content → Factory units |
| Certification আর client লোগো | Website content → Certifications / Clients |
| Director আর management-এর ছবি, নাম, পদবি, ইমেইল, ফোন | Website content → People |
| ওয়েবসাইট থেকে আসা inquiry | Inquiries → Buyer inquiries (নতুনগুলোর সংখ্যা মেনুতে দেখায়) |
| নতুন staff লগইন | Pages & settings → Staff accounts |
| নিজের পাসওয়ার্ড | উপরে ডানে avatar → Profile |

### কয়েকটা কাজের নিয়ম

* **একসাথে অনেক product ছবি:** Products → **Upload many photos** → category বাছুন → একবারে সর্বোচ্চ ৬০টা ছবি দিন → Submit। খাড়া (2:3) ছবি সবচেয়ে ভালো দেখায়। বড় ছবি নিজে থেকেই ছোট হয়ে যায়।
* **ছবির ক্রম বদলানো:** লিস্টের উপরের ↕ বোতাম চেপে টেনে সাজান।
* **ভুল category-তে থাকা ছবি সরানো:**
  1. ছবিগুলোর বাম পাশের checkbox টিক দিন।
  2. Bulk actions → Move to category।
* **কিছু মুছে না ফেলে লুকানো:** "Shown" সুইচ বন্ধ করুন। পরে আবার চালু করা যায়।
* **ছবি বদলানো:** পুরোনো ছবির উপরের ✕ চেপে মুছুন, তারপর নতুনটা দিন, তারপর **Save changes**।
* **ভিডিও:** MP4, ৪০ MB পর্যন্ত। ছোট আর শব্দ ছাড়া হলে ভালো, ১০ থেকে ৩০ সেকেন্ড।
* **Link বা ঘরে কী লিখবেন:** লেখার ঘরের নিচে ছোট নির্দেশনা আছে। যেমন link-এ `/about` বা `/contact#inquiry`।
* **ফুটারের "Made with ❤ by Creative Tech Park":** এটা কোডে বসানো, admin থেকে বদলায় না।

---

## ৪. পরে কোড বদলালে কীভাবে লাইভ করবেন

### ওয়েবসাইটের ডিজাইন বা কোড বদলালে (`frontend/`)

1. নিজের কম্পিউটারে `npm run dev` দিয়ে দেখে নিন।
2. GitHub-এ push করুন (`main` branch)। Cloudflare নিজে থেকেই ২ থেকে ৩ মিনিটে নতুন সাইট লাইভ করে।
   ```
   git add -A
   git commit -m "যা বদলেছেন"
   git push
   ```
3. Cloudflare → Workers & Pages → প্রজেক্ট → Deployments-এ সবুজ টিক দেখলে কাজ শেষ।

> Cloudflare-এর GitHub অ্যাক্সেস মাঝে মাঝে চলে যায়। তখন GitHub → Settings → Applications → Cloudflare Workers and Pages → Configure-এ গিয়ে repo যোগ করুন। "All repositories" দিলে আর এই সমস্যা হয় না।

### Admin বা API-এর কোড বদলালে (`backend/`)

1. প্রজেক্ট ফোল্ডারে PowerShell খুলে টেস্ট চালান: `cd backend` তারপর `..\.tools\php\php.exe artisan test`। সব passed হতে হবে।
2. নতুন zip বানান:
   ```
   powershell -ExecutionPolicy Bypass -File backend\deploy\build-release.ps1
   ```
3. সার্ভারে আপডেট করুন:
   * **আগে পুরো `greenlife-api` ফোল্ডারের ব্যাকআপ নিন** (File Manager → Compress)। phpMyAdmin থেকে ডাটাবেসও Export করে রাখুন।
   * নতুন zip অন্য একটা ফোল্ডারে Extract করুন। সেখান থেকে এগুলো পুরোনো ফোল্ডারে বদলে দিন: `app`, `bootstrap`, `config`, `database`, `resources`, `routes`, `vendor`, `artisan`, `composer.json`, `composer.lock`। `public` ফোল্ডারের ভেতরে শুধু `index.php`, `css`, `js`, `fonts`, `brand` বদলান।
   * **এগুলো বদলাবেন না:**
     * পুরোনো `.env`;
     * পুরোনো `storage` ফোল্ডার;
     * পুরোনো `public/storage` ফোল্ডার, এখানে admin থেকে আপলোড করা সব ছবি আছে।
4. ডাটাবেস আপডেট:
   * পুরোনো `.env`-এ `INSTALL_TOKEN=` লাইনটা আবার দিন। নতুন zip-এর `.env` থেকে মান কপি করতে পারেন, অথবা যেকোনো লম্বা গোপন লেখা।
   * তারপর `https://api.greenlifeknittex.com/install/<token>` খুলুন। "Update finished" দেখালে কাজ শেষ।
   * এটা শুধু ডাটাবেস আপডেট করে। কনটেন্ট, inquiry বা account বদলায় না।
   * শেষে `INSTALL_TOKEN` লাইনটা আবার মুছে দিন।
   * Terminal থাকলে লিংকের বদলে এগুলো চালান: `php artisan migrate --force` আর `php artisan optimize`।

### কোডের ভেতরের ডিফল্ট কনটেন্ট বদলালে (`site.ts`, `pages.ts`)

এটা শুধু নতুন সেটআপের জন্য দরকার, কারণ লাইভ সাইটের কনটেন্ট admin থেকেই বদলায়। বদলানোর পর:

```
cd frontend
npm run export-content
cd ..\backend
php artisan db:seed --class=ContentSeeder
```

> সতর্কতা: `ContentSeeder` admin-এ করা সব কনটেন্ট মুছে ডিফল্টে ফিরিয়ে দেয়। শুধু inquiry আর staff account থাকে। লাইভ সার্ভারে কখনো চালাবেন না।

### ওয়েবসাইটের সঙ্গে আসা ছবি বদলালে

`frontend/raw/` বা `product image/` ফোল্ডারে ছবি বদলে `frontend`-এ `npm run images` চালান। product ছবি কোন category-তে যাবে সেটা ঠিক হয় `frontend/scripts/catalog.json`-এ। তবে সাধারণত admin থেকে আপলোড করাই সহজ।

---

## ৫. Zip ফাইলগুলো (`release/` ফোল্ডার)

| ফাইল | কী |
|---|---|
| `Green-Life-Handover.zip` | নিচের সবকিছু একসাথে |
| `greenlife-project-full.zip` | পুরো প্রজেক্ট: সোর্স কোড, ক্লায়েন্টের ছবি, গাইড। GitHub repo-র মতোই। `node_modules`, `vendor` নেই; `npm install` / `composer install` দিয়ে আসে |
| `greenlife-api-cpanel.zip` | cPanel-এ আপলোড করার admin + API (সব package, ছবি, ভিডিও, PDF ভেতরে) |
| `SETUP-LINK.txt` | ওই zip-এর একবারের setup লিংক |

প্রতিবার `build-release.ps1` চালালে নতুন `APP_KEY` আর setup token তৈরি হয়। প্রথমবার যে zip সার্ভারে তুলেছেন তার `.env` পরে আর বদলাবেন না, শুধু ৪ নম্বর অংশের মতো ফাইল বদলান।

---

## ৬. নিরাপত্তা

* Admin পাসওয়ার্ড শক্ত রাখুন। প্রতিটা staff-এর আলাদা account দিন, একজনের পাসওয়ার্ড আরেকজনকে দেবেন না।
* `.env` ফাইল কাউকে পাঠাবেন না, GitHub-এ তুলবেন না। এতে ডাটাবেস আর ইমেইলের পাসওয়ার্ড থাকে। `.gitignore` এটা আটকে রাখে।
* সেটআপ বা আপডেটের পর `.env` থেকে `INSTALL_TOKEN` মুছে দিন।
* ওয়েবসাইটের inquiry ফর্মে স্প্যাম ঠেকানোর ব্যবস্থা আছে: একটা লুকানো ঘর, আর একই জায়গা থেকে ১০ মিনিটে সর্বোচ্চ ৬টা।
* মাসে একবার phpMyAdmin থেকে ডাটাবেস Export করুন। মাঝে মাঝে `public/storage/uploads` ফোল্ডারের ব্যাকআপ নিন।

---

## ৭. সমস্যা হলে

| সমস্যা | কী করবেন |
|---|---|
| Admin-এ সাদা পেজ বা 500 error | সার্ভারের `storage/logs/` ফোল্ডারের সর্বশেষ log ফাইল দেখুন বা পাঠান |
| Admin-এ Save করলাম কিন্তু সাইটে আসছে না | ১০ সেকেন্ড পর refresh করুন। না এলে Cloudflare-এর `NUXT_PUBLIC_API_BASE` আর `https://api.../api/content` খুলে দেখুন |
| ছবি বা ভিডিও আপলোড হয় না | ছবি ৮ MB, ভিডিও ৪০ MB-এর বেশি কিনা দেখুন। cPanel → MultiPHP INI Editor-এ `upload_max_filesize` আর `post_max_size` 64M করুন |
| Inquiry পাঠাতে error | API-এর `.env`-এ `CORS_ORIGINS`-এ ওয়েবসাইটের ঠিকানা আছে কিনা দেখুন |
| Inquiry admin-এ আসে কিন্তু ইমেইল আসে না | `.env`-এর `MAIL_*` ঠিক আছে কিনা দেখুন। ইমেইল না গেলেও inquiry হারায় না |
| পাসওয়ার্ড ভুলে গেছেন | লগইন পেজের "Forgot password" (ইমেইল সেটআপ থাকলে)। না হলে অন্য admin Staff accounts থেকে নতুন পাসওয়ার্ড দিতে পারে |
| Cloudflare deploy হচ্ছে না | ৪ নম্বর অংশের GitHub অ্যাক্সেসের নোট দেখুন। Deployments-এ লাল হলে build log-এর screenshot পাঠান |
