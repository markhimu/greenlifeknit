# Green Life ওয়েবসাইট লাইভ করার গাইড

দুইটা অংশ:

* **Admin panel + API** (Laravel): cPanel-এ, যেমন `api.greenlifeknittex.com`।
* **ওয়েবসাইট** (Nuxt): Cloudflare Workers-এ, `greenlifeknittex.com`।

ওয়েবসাইট প্রতিটা পেজ খোলার সময় API থেকে কনটেন্ট নেয়। তাই admin-এ কিছু save করলে কয়েক সেকেন্ডের মধ্যে লাইভ সাইটে দেখা যায়, নতুন build লাগে না।

আগে cPanel (ধাপ ১ থেকে ৫), তারপর Cloudflare (ধাপ ৬)।

---

## ধাপ ১: release zip বানান (নিজের কম্পিউটারে)

প্রজেক্ট ফোল্ডারে (`greenlifeknit`) PowerShell খুলে:

```
powershell -ExecutionPolicy Bypass -File backend\deploy\build-release.ps1
```

শেষে দুইটা ফাইল তৈরি হবে:

* `release/greenlife-api-cpanel.zip`: cPanel-এ আপলোড করার ফাইল (PHP package, ছবি, ভিডিও, PDF সব ভেতরে আছে)।
* `release/SETUP-LINK.txt`: একবার ব্যবহারের setup লিংক।

## ধাপ ২: সাবডোমেইন আর ডাটাবেস (cPanel)

1. **Domains → Create A New Domain:** `api.greenlifeknittex.com`। Document Root দিন `greenlife-api/public`।
2. **MySQL Databases:**
   * নতুন ডাটাবেস বানান, যেমন `xxx_greenlife`।
   * নতুন user বানান, শক্ত পাসওয়ার্ড দিন।
   * user-কে ডাটাবেসে **ALL PRIVILEGES** দিন।
3. **MultiPHP Manager:** `api` সাবডোমেইনের PHP version **8.3 বা 8.4** দিন।
4. **SSL/TLS Status:** `api` সাবডোমেইনে AutoSSL চালান, যাতে `https` কাজ করে।

## ধাপ ৩: ফাইল আপলোড

1. **File Manager → home ফোল্ডার:** `greenlife-api` নামে ফোল্ডার বানান। ধাপ ২-এর Document Root এই ফোল্ডারের `public`।
2. ফোল্ডারে `greenlife-api-cpanel.zip` আপলোড করে **Extract** করুন।
3. `.env` ফাইল Edit করুন। দেখা না গেলে Settings → "Show Hidden Files" চালু করুন। যা বদলাতে হবে:
   * `APP_URL=https://api.greenlifeknittex.com`: API-এর আসল ঠিকানা।
   * `FRONTEND_URL` আর `CORS_ORIGINS`: ওয়েবসাইটের আসল ঠিকানা, `www` সহ ও ছাড়া, কমা দিয়ে।
   * `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`: ধাপ ২-এর ডাটাবেস।
   * `ADMIN_EMAIL`: যে ইমেইল দিয়ে admin-এ লগইন করবেন।
   * ইমেইল পাঠানোর জন্য cPanel → Email Accounts-এ `noreply@...` বানান। তারপর `MAIL_HOST`, `MAIL_USERNAME`, `MAIL_PASSWORD` দিন।
   * `INQUIRY_EMAIL`: ওয়েবসাইটের inquiry কোন ইমেইলে যাবে। খালি রাখলে admin-এর Company info-র ইমেইলে যায়।
4. **Permission:** `storage`, `bootstrap/cache` আর `public/storage` → 775।

## ধাপ ৪: setup লিংক (একবার)

ব্রাউজারে `SETUP-LINK.txt`-এর লিংকটা খুলুন, যেমন `https://api.greenlifeknittex.com/install/xxxxxxxx`।

* এটা ডাটাবেসের টেবিল বানায়, ওয়েবসাইটের সব কনটেন্ট লোড করে, আর প্রথম admin account বানায়।
* পেজে লেখা থাকবে `Admin account: <email> / <password>`। **পাসওয়ার্ডটা লিখে রাখুন**, এটা আর দেখানো হবে না।
* এরপর `.env` থেকে `INSTALL_TOKEN` লাইনটা মুছে দিন। লাইনটা না থাকলে লিংক কাজ করে না। পরে আবার খুললে লিংকটা শুধু ডাটাবেস আপডেট চালায়, কনটেন্ট বা account বদলায় না।

Terminal থাকলে লিংকের বদলে এটা চালাতে পারেন: `cd ~/greenlife-api && php artisan migrate --seed --force`

## ধাপ ৫: admin চেক করুন

1. `https://api.greenlifeknittex.com/admin` খুলে লগইন করুন।
2. উপরে ডানে avatar → Profile থেকে পাসওয়ার্ড বদলান।
3. Products, People, Pages & site settings খুলে দেখুন ছবি দেখাচ্ছে কিনা।
4. Terminal থাকলে একবার `php artisan optimize` দিন, সাইট দ্রুত চলবে। পরে `.env` বদলালে আবার দিন।

## ধাপ ৬: ওয়েবসাইট (Cloudflare Workers)

GitHub repo: `markhimu/greenlifeknit`, branch `main`।

1. **Workers & Pages-এ আগের প্রজেক্টটা খুলুন।** না থাকলে Create → Import a repository → `greenlifeknit`।
2. **Settings → Build:**
   * Build command: **খালি রাখুন**।
   * Deploy command: `npx wrangler deploy`।
   * Root directory: `/`।
   * repo-র `wrangler.jsonc` নিজেই build করে।
3. **Settings → Variables and secrets → Add:**
   * Type: Text।
   * Name: `NUXT_PUBLIC_API_BASE`।
   * Value: `https://api.greenlifeknittex.com/api`। শেষে `/api` থাকবে।
4. **Deployments → Retry deployment** (বা GitHub-এ নতুন push)।
5. **Settings → Domains & Routes → Add → Custom domain:** `greenlifeknittex.com` আর `www.greenlifeknittex.com`। ডোমেইনের DNS Cloudflare-এ থাকতে হবে।

> আগের সংস্করণ ছিল static site (Pages-এ `npm run generate`)। এখন সাইট Worker-এ চলে, তাই Pages প্রজেক্ট চলবে না। Workers প্রজেক্ট লাগবে।

## ধাপ ৭: শেষ চেক

1. ওয়েবসাইট খুলুন। ছবি, ভিডিও, Products gallery (Men / Women / Boys / Girls) ঠিক আছে কিনা দেখুন।
2. admin → Pages & site settings → Home page → headline-এ একটা শব্দ বদলে Save করুন। ৫ থেকে ১০ সেকেন্ড পর ওয়েবসাইট refresh করলে নতুন লেখা দেখা যাবে। তারপর আগের মতো করে দিন।
3. Contact পেজ থেকে একটা test inquiry পাঠান:
   * admin → Buyer inquiries-এ আসবে;
   * `INQUIRY_EMAIL`-এ ইমেইলও যাবে।

## admin-এ কোথায় কী বদলাবেন

| যা বদলাতে চান | কোথায় |
|---|---|
| লোগো, লোগোর লেখা, favicon, ফোন, ইমেইল, অফিসের ঠিকানা, ম্যাপ, company profile PDF | Pages & site settings → Company info, logo & contacts |
| মেনু | Pages & site settings → Main menu |
| হোম পেজের ভিডিও, headline, সব section-এর লেখা আর ছবি | Pages & site settings → Home page |
| ফুটারের লেখা | Pages & site settings → Footer |
| প্রতিটা পেজের লেখা আর ছবি | Pages & site settings → About / Facilities / Products / Sustainability / Contact page |
| Product ছবি যোগ করা, বাদ দেওয়া, category বদলানো | Website content → Products ("Upload many photos" দিয়ে একসাথে ৬০টা) |
| Director আর management-এর ছবি ও পদবি | Website content → People |
| ফ্যাক্টরি ইউনিট, মেশিন লিস্ট | Website content → Factory units |
| Certification আর client লোগো | Website content → Certifications / Clients |
| নতুন staff লগইন | Pages & settings → Staff accounts |

## সমস্যা হলে

* **API-তে সাদা পেজ বা 500 error:** `greenlife-api/storage/logs/` ফোল্ডারের সর্বশেষ log ফাইলটা পাঠান।
* **setup লিংকে "Setup failed":** `.env`-এর `DB_*` তিনটা আবার মিলিয়ে দেখুন, তারপর লিংকটা আবার খুলুন।
* **ভিডিও বা PDF আপলোড হচ্ছে না:** cPanel → MultiPHP INI Editor → `api` সাবডোমেইন:
  * `upload_max_filesize = 64M`;
  * `post_max_size = 64M`।
* **ওয়েবসাইটে admin-এর পরিবর্তন আসছে না:**
  * Cloudflare-এ `NUXT_PUBLIC_API_BASE` ঠিক আছে কিনা দেখুন;
  * ব্রাউজারে `https://api.greenlifeknittex.com/api/content` খুললে JSON আসছে কিনা দেখুন।
* **Inquiry পাঠাতে error:** `.env`-এর `CORS_ORIGINS`-এ ওয়েবসাইটের ঠিকানা আছে কিনা দেখুন, `https://` সহ।
* **`.env` বদলেছেন কিন্তু কাজ হচ্ছে না:** Terminal-এ `php artisan optimize:clear` দিন।
