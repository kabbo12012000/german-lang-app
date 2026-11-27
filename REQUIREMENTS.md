# 🇦🇹 Project Blueprint: Everyday German for Austria (A1) — Interactive Learning Web App (v2)

> Revision notes: grammar sequencing fixed (modals, Perfekt, possessives, reflexives, Dativ, Sie-imperative added); factual errors corrected (Deka, Topfen, Master's titles); learner-error warnings added (halb, profession articles); production tasks and voice-availability notes added.

---

## 1. প্রজেক্টের মূল লক্ষ্য ও দর্শন (Project Vision & Learning Philosophy)

এই ওয়েব-অ্যাপের উদ্দেশ্য কোনো একাডেমিক সার্টিফিকেট বা পরীক্ষার জন্য মুখস্থবিদ্যা নয়। লক্ষ্য হলো অস্ট্রিয়ার বাস্তব জীবনে দৈনন্দিন চলাফেরা, কেনাকাটা, যাতায়াত, অফিস-আদালত ও সাধারণ কথাবার্তা আত্মবিশ্বাসের সাথে সামলানো।

**Core Methodology**

- **Standard German + Austrian Flavor (Österreichisches Deutsch):** ব্যাকরণ ও কাঠামো স্ট্যান্ডার্ড জার্মান (Hochdeutsch) অনুযায়ী শেখা হবে; অস্ট্রিয়ান শব্দ, অভিবাদন ও সংস্কৃতি আলাদা নোটসহ শেখানো হবে।
- **High-Frequency Words & Survival Chunks:** রেডিমেড বাক্যাংশ (যেমন: "Ich hätte gern...", "Grüß Gott...") দিয়ে ব্যাকরণের জটিলতা ছাড়াই শুরু থেকে কথা বলা।
- **Comprehensible Input:** সহজ, বাস্তবসম্মত ডায়ালগ ও প্যাসেজ পড়ে ও শুনে ভাষার কাঠামো আত্মস্থ করা।
- **Bilingual Scaffolding (ইংরেজি + বাংলা):** ইংরেজির সাথে জার্মানের মিল কাজে লাগানো এবং সূক্ষ্ম অর্থের জন্য বাংলা ব্যাখ্যা ব্যবহার করা।
- **Cultural & Social Awareness:** Sie/du সম্বোধন, Titel-Kultur (Mag., DI, MSc) এবং ভদ্রতার রীতি শুরু থেকে শেখা।
- **Production-First Practice:** শুধু চেনা (recognition) নয়, টাইপ করে লেখা ও বলে যাচাই করার অনুশীলন যুক্ত থাকবে।
- **Spaced Repetition:** প্রতিটি সেশনের শুরুতে আগের দিনের ৩–৫টি গুরুত্বপূর্ণ শব্দের কুইক রিভিশন। (নোট: "৭০% ভুলে যায়" একটি আনুমানিক সরলীকরণ; মূল নীতি হলো নিয়মিত ব্যবধানে পুনরাবৃত্তি।)

---

## 2. শিক্ষার্থীর বর্তমান অবস্থান ও টার্গেট (Learner Profile & Scope)

- **গন্তব্য:** অস্ট্রিয়া — দৈনন্দিন জীবন, পড়াশোনা বা কাজের পরিবেশে মানিয়ে নেওয়া।
- **বর্তমান লেভেল:** Absolute Beginner (A1)।
- **ইতিমধ্যে শেখা:** বর্ণমালা (ä, ö, ü, ß), সংখ্যা, বারের নাম, মাসের নাম।
- **সময়সীমা:** ৩০ দিনের ইনটেনসিভ রোডম্যাপ।
- **ভাষাগত সুবিধা:** ইংরেজিতে স্বচ্ছন্দ, বাংলা মাতৃভাষা।
- **প্রত্যাশা:** ৩০ দিন একটি শক্ত recognition ভিত্তি ও বাস্তব survival-ক্ষমতা তৈরি করবে। পূর্ণ A1 (Goethe / ÖSD) সাধারণত প্রায় ১০০ ঘণ্টার নির্দেশনা ধরে নেয়; অ্যাপের ডকুমেন্টেশনে এটি স্পষ্টভাবে জানানো হবে।

---

## 3. ওয়েব-অ্যাপের মূল ফিচারসমূহ (Core Functional Requirements)

### 3.1 নেভিগেশন ও প্রোগ্রেস

- ৩০ দিনের রোডম্যাপ, ৪টি সপ্তাহে (Week 1–4) এবং ৩০টি টপিকে সাজানো।
- সাইডবার/টপ-মেনু থেকে যেকোনো দিন বেছে নেওয়ার সুবিধা।
- **Quick Reference Drawer:** German Pronunciation Rules, Basic Gender Rules, এবং Austria vs. Germany Wordlist এক ক্লিকে।
- **"Mark as Completed"** বাটন; প্রোগ্রেস `localStorage`-এ সংরক্ষিত।

### 3.2 ভোকাবুলারি ও চাঙ্ক ইঞ্জিন

- **Noun কার্ড:** আর্টিকল (der/die/das) ও বহুবচন রূপসহ।
- **Gender Color Coding:** der = নীল (Blue), die = লাল/গোলাপি (Red/Rose), das = সবুজ (Green)।
- **Austrian Tip Badge (🇦🇹):** জার্মানি ও অস্ট্রিয়ায় ভিন্ন শব্দ আলাদা করে হাইলাইট করবে।
- **Article variation note:** "die E-Mail" ডিফল্ট হিসেবে দেখানো হবে; অস্ট্রিয়ায় "das E-Mail" প্রচলিত এবং অভিধানে দুটিই পাওয়া যায়, এটি নোট হিসেবে উল্লেখ থাকবে।
- **English + বাংলা অর্থ** ও সহজ ব্যাখ্যা (কোন পরিস্থিতিতে বলা হয়, বন্ধুদের সাথে না অফিসে)।
- **Survival Chunks:** প্রতিটি টপিকে ২–৩টি মুখস্থযোগ্য রেডিমেড বাক্যাংশ।

**Audio Pronunciation:** Web Speech API (Speech Synthesis)। প্রতিটি শব্দ ও বাক্যে 1.0x ও 0.75x গতির অপশন।

### 3.3 কমপ্রিহেনসিবল ইনপুট (Comprehensible Input Reader)

- প্রতিটি টপিকে ভিয়েনা, গ্রাৎস বা লিনৎসের বাস্তব প্রেক্ষাপটে ছোট ডায়ালগ/প্যাসেজ (A1 বাক্য)।
- লাইন-বাই-লাইন স্পিকার আইকন এবং "Play Full Dialogue" বাটন।
- **Translation Toggle:** শুরুতে শুধু জার্মান; এক ক্লিকে English ও বাংলা অন/অফ।
- **Word Breakdown:** নতুন শব্দে ক্লিক করলে অর্থ ও ব্যাকরণগত পরিচয়।

### 3.4 মাইক্রো-গ্রামার নোট

ওই টপিকের ডায়ালগে ব্যবহৃত গ্রামার নিয়মটিই ২–৩ পয়েন্ট ও উদাহরণসহ ইংরেজি ও বাংলায়। উদাহরণ: অস্ট্রিয়ায় কথ্য ভাষায় অতীত বোঝাতে Perfekt বেশি ব্যবহৃত হয়, Präteritum মূলত লিখিত ও সাহিত্যে।

### 3.5 ইন্টারঅ্যাক্টিভ প্র্যাকটিস (Recognition + Production)

প্রতিটি টপিকের শেষে:

1. **Quick Warm-up (Spaced Repetition):** আগের দিনের ১–২টি প্রশ্ন।
2. **Context Quiz (MCQ):** বাস্তব পরিস্থিতি (যেমন: Billa বা Spar-এ ক্যাশিয়ার ব্যাগ জিজ্ঞেস করলে কী বলবেন)।
3. **Article & Gender Match:** der/die/das মেলানো।
4. **Sentence Builder:** শব্দ ক্লিক করে সঠিক ক্রমে বাক্য সাজানো (V2 নিয়ম)।
5. **🆕 Typed Production:** ইংরেজি বা বাংলা প্রম্পট থেকে জার্মান বাক্য টাইপ করে লেখা (fill-in-the-blank ও "translate this chunk")। ছোট ভুলের জন্য ফিডব্যাক (যেমন: Artikel/Endung ভুল হলে কারণসহ ব্যাখ্যা)।
6. **🆕 Speaking Check:** Web Speech Recognition (de-AT, ফলব্যাক de-DE) দিয়ে শিক্ষার্থীর বলা লাইন মূল লক্ষ্যের সাথে তুলনা; স্কোর নয়, "কোন শব্দ স্পষ্ট হয়নি" ধরনের ফিডব্যাক।

---

## 4. ৩০ দিনের ইনটেনসিভ A1 কারিকুলাম (Austria-Tailored 30-Day Blueprint)

### Week 1: ভিত্তি, অভিবাদন ও মূল ব্যাকরণ (Foundations & Core Grammar)

- **Day 1 — Begrüßung & Vorstellung:** Grüß Gott, Servus, Guten Tag; du vs Sie; Sprechen Sie...? উচ্চারণের নিয়ম।
- **Day 2 — Herkunft & Wohnort:** Ich komme aus..., Ich wohne in Wien/Graz/Linz। Verben: kommen, wohnen, sprechen। **Länder-Artikel:** die Schweiz, die USA (Artikel সহ), aber Österreich, Bangladesch (ohne Artikel)।
- **Day 3 — Zahlen, Uhrzeit & Termine:** Viertel nach/vor, Dreiviertel। **⚠️ halb-Falle:** *halb drei* = 2:30 (3:30 নয়)। অ্যাপয়েন্টমেন্ট বলার chunk।
- **Day 4 — Fragen & Antworten:** W-Fragen, Ja/Nein-Fragen, Verb-Second (V2)। **Modal Verb 1:** *können* (Können Sie...?) ও *möchten* (Ich möchte...)।
- **Day 5 — Familie & Possessive:** mein/dein/sein/ihr (Das ist meine Mutter, Wie heißt dein Bruder?)। Negation: **kein** (Ich habe kein Auto) vs **nicht** (Ich komme nicht)।
- **Day 6 — Tagesablauf: Trennbare Verben, Reflexiv & Perfekt:** aufstehen, anziehen; sich waschen, sich freuen; **Perfekt-Einführung:** Ich habe gegessen, Ich bin gegangen (Hilfsverb haben/sein, Partizip)। Routine-Chunks: "Was hast du gestern gemacht?"
- **Day 7 — Week 1 Review & Roleplay:** Kurz-Dialog mit Sie/du-Wechsel।

### Week 2: Einkauf, Essen & Kaffeehaus (Shopping, Food & Café Culture)

- **Day 8 — Im Supermarkt (Billa, Spar, Hofer):** Lebensmittel; Paradeiser (Tomate), Erdäpfel (Kartoffel), Karfiol (Blumenkohl), Sackerl (Tüte)। **Akkusativ:** Ich nehme den/einen..., Ich brauche eine...
- **Day 9 — Mengen, Preise & Bezahlen:** **Deka-Korrektur:** 1 Deka = 10 g; daher "zehn Deka" = 100 g, "ein Kilo" = 1000 g। Ein Pfund (500 g) ist im Alltag ebenfalls verbreitet। "Was kostet das?", "Mit Karte, bitte" (vollständige Form: *Mit der Karte*)।
- **Day 10 — Bäckerei & Greißler:** Semmel (Brötchen), Topfen (**Quark**, Frischkäse নয়), Marmelade, Gebäck। Chunks: "Ich hätte gern eine Semmel", "Haben Sie...?"
- **Day 11 — Kaffeehaus & Beisl:** Melange, Verlängerter, Kleiner/Großer Braune, Schnitzel। Bestellen, Trinkgeld, "Zahlen, bitte!"
- **Day 12 — Vorlieben & Abneigungen:** mögen / gern; **Modal Verb 2:** *möchten* in Bestellung ও Wunsch।
- **Day 13 — Kleidung & Einkaufen:** Größe, Farbe, Anprobe (Umkleidekabine); Imperativ (Sie-Form) für Verkäufer: *Probieren Sie es an!*
- **Day 14 — Week 2 Review & Shopping Simulation**

### Week 3: Verkehr, Dativ & Stadtleben (Transport, Dative & City Life)

- **Day 15 — In der Stadt & Dativ-Einführung:** Magistrat, Apotheke, Trafik, Bank। **Dativ explizit:** Präpositionen mit Dativ — *mit, bei, von, nach, aus, zu* (mit dem Bus, bei der Bank, aus der Schweiz)। Artikel-Tabelle: dem / der / dem / den।
- **Day 16 — Nach dem Weg fragen:** links, rechts, geradeaus, ums Eck। **Imperativ (Sie-Form):** *Gehen Sie geradeaus! Nehmen Sie die erste Straße links!*
- **Day 17 — Am Bahnhof (ÖBB) & Fahrkarten:** Einfache Fahrt, Hin- und Rückfahrt, Klimaticket, Gleis, Abfahrt।
- **Day 18 — Bim, U-Bahn & Bus:** Bim = Straßenbahn (Wien); einsteigen, aussteigen, umsteigen; Wiener Linien-Chunks।
- **Day 19 — Wetter & Jahreszeiten:** Es regnet, Es ist kalt; Schnee in den Alpen; Sprechen über Wetter als Smalltalk।
- **Day 20 — Freizeit & Verabredungen:** Spazieren gehen, Wandern, Kino। **Modal Verb 3:** *wollen* und *müssen* (Ich will..., Ich muss...)।
- **Day 21 — Week 3 Review & Travel Simulation**

### Week 4: Wohnen, Gesundheit & Behörden (Housing, Health & Practical Life)

- **Day 22 — Meine Wohnung & Miete:** WG (Wohngemeinschaft), Zimmer, Möbel; Miete und Betriebskosten।
- **Day 23 — Probleme in der Wohnung:** kaputt, funktioniert nicht; Vermieter kontaktieren।
- **Day 24 — Körper & Gesundheit:** Mir tut ... weh; Körperteile।
- **Day 25 — Beim Arzt & Apotheke:** E-Card, Rezept, Termin; Modal *müssen* (Sie müssen...)।
- **Day 26 — Arbeit, Studium & Behörden:** Meldezettel; Titel-Kultur:
  - **Mag.** — Magister/Magistra-Abschluss (traditionell Universitäten).
  - **DI** — Diplomingenieur/in (technische Studien, TU-Absolvent/innen; Bachelor/Master-Systeme verwenden oft "BSc/MSc" in der Ausführung).
  - **MSc / BSc / PhD (Dr.)** — je nach Abschluss। App-Note: "Welcher Titel gilt, hängt vom Abschluss ab; im Zweifel bei der Institution nachfragen।"
  - **⚠️ Berufe ohne Artikel:** Ich bin Student / Ich bin Ärztin (nach *sein* kein Artikel)। Feminine: Studentin, Ärztin।
- **Day 27 — Telefonieren & E-Mails:** Formelle Mails: *Sehr geehrte Damen und Herren*, *Mit freundlichen Grüßen*; informelle Mails mit *Hallo* / *Liebe Grüße*।
- **Day 28 — Gefühle, Entschuldigungen & Höflichkeit:** Entschuldigung, Es tut mir leid; Austrian Höflichkeitsfloskeln (*Habe die Ehre*, nur im passenden Kontext erklären)।
- **Day 29 — Notfälle & Hilfe:** **112** (EU-Notruf), **133** Polizei, **144** Rettung, **122** Feuerwehr। Ich brauche Hilfe! Rufen Sie bitte einen Krankenwagen!
- **Day 30 — Grand Finale:** Real-Life Survival Challenge in Austria (gemischte Dialoge, Typed Production, Speaking Check)।

---

## 5. ডিজাইন ও টেকনিক্যাল নির্দেশিকা (UI/UX & Technical Specs)

- **Architecture:** Single-file web app (HTML5 + Tailwind CSS + Vanilla JavaScript)।
- **Audio Voice Priority:** `speechSynthesis.getVoices()` দিয়ে প্রথমে `de-AT` খোঁজা; না পেলে `de-DE`।
- **Voice Availability Notice:** যদি শুধু de-DE বা de-CH ভয়েস পাওয়া যায়, অ্যাপ স্পষ্ট জানাবে: "এই ভয়েসটি Deutschland-Deutsch; অস্ট্রিয়ান উচ্চারণ (বিশেষ করে ei/ai ও vowel-length-এর পার্থক্য) আলাদা হতে পারে।" ব্রাউজার ও OS ভেদে ভয়েসের মান ভিন্ন, তাই এটি জানানো জরুরি।
- **Offline Capability (সীমিত):** পাঠ্যবস্তু (content) ও localStorage-ভিত্তিক প্রোগ্রেস অফলাইনে কাজ করবে। অডিও নির্ভর করে ইনস্টল করা OS-ভয়েসের ওপর; Chrome-এর কিছু নেটওয়ার্ক-ভয়েস অফলাইনে কাজ নাও করতে পারে।
- **Speech Recognition:** `de-AT` ফলব্যাক `de-DE`; ব্রাউজার সাপোর্ট না থাকলে speaking check নিঃশব্দে বন্ধ হবে এবং বার্তা দেখাবে।
- **UI/UX:** পরিচ্ছন্ন, distraction-free, মোবাইল-ফার্স্ট; অস্ট্রিয়ান সাংস্কৃতিক ছোঁয়া (লাল-সাদা-লাল অ্যাকসেন্ট) শুধু সূক্ষ্মভাবে।

---

## 6. Changelog (v1 → v2)

| Area | Change |
|---|---|
| Grammar order | Modal verbs moved to Day 4, 12, 20; Perfekt introduced Day 6 |
| Grammar gaps | Possessives (Day 5), Reflexives (Day 6), explicit Dativ (Day 15), Sie-Imperativ (Day 13, 16) |
| Accuracy | Deka = 10 g corrected (Day 9); Topfen = Quark (Day 10); Titel-Kultur made context-dependent (Day 26) |
| Learner errors | halb-Falle (Day 3); Berufe ohne Artikel (Day 26); Länder-Artikel (Day 2) |
| Practice | Typed Production and Speaking Check added to every topic |
| Tech | Voice availability notice; offline claim narrowed; Speech Recognition fallback |
| Email | Formal and informal phrases added (Day 27) |
