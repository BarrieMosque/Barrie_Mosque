# Barrie Mosque website: SEO change plan

A self-contained brief for re-running the SEO changes on the barriemosque.ca codebase in a new chat.

Repo: `BarrieMosque/Barrie_Mosque`. Code is in `Frontend/`: Next.js 14.2 (App Router), `output: 'export'`, MUI, deployed on Vercel.

---

## 1. Goal

Make barriemosque.ca rank first in Barrie, Ontario for Muslim religious searches: "barrie mosque", "mosque barrie", "prayer times barrie", "jummah barrie", "zakat barrie", "sadaqah barrie", "donate to barrie mosque", "zakat al fitr barrie", "janazah barrie", "nikah barrie" and "islamic school barrie".

## 2. Audit findings (Saturday 28 November 2026)

Sources:
- **[Live]**: the live site, fetched with curl and Playwright
- **[Repo]**: the source code
- **[DFS]**: DataForSEO Google results for Barrie, Ontario, and Google Ads search volumes for Canada

### Rankings [DFS]

| Search | Monthly volume (Canada) | barriemosque.ca |
|---|---|---|
| barrie mosque | 3,600 | Not in organic top 20. Only the knowledge panel shows |
| mosque barrie | 70 | #12 (the /social-media page) |
| masjid barrie | 40 | #10 (/social-media) |
| prayer times barrie | 1,900 | Not in top 20 |
| jummah barrie | too low to measure | #20; Google shows /masjid-app as "Application error" |
| zakat / sadaqah / donate to barrie mosque | too low to measure | Not in top 20; themasjidapp.org/barrie/donations ranks instead |
| zakat al fitr barrie | too low to measure | #2 (homepage) |
| janazah barrie | too low to measure | GBP in the local pack; the site does not rank |

Canada-wide volumes: zakat 2,900, zakat calculator 4,400, zakat al fitr 1,600.

**Google Business Profile [DFS]:** #1 on Maps for "mosque" in Barrie, 4.9★ from 476 reviews, 206 photos. Categories: Mosque, plus Community center, Marriage celebrant, Non-profit organization, Religious organization and Religious school. Address 155 Ferris Ln, Barrie, ON L4M 1Z3; phone +1 705-726-4594. The website link is `http://barriemosque.ca/`. Hours are listed as 3–7 pm daily (Friday 12–7 pm), which looks doubtful.

### Technical problems [Live / Repo]

1. **No `<title>` or meta description in the HTML.** Every page is `"use client"`. Only the homepage sets a title, via `document.title` in a `useEffect` (`Frontend/src/app/page.js`). Google indexes bare labels like "Funeral".
2. **robots.txt and sitemap.xml both return 404.**
3. **No JSON-LD schema at all.**
4. **No canonical tags**, and `/about` and `/about/` both return 200 (`next.config.mjs` has `skipTrailingSlashRedirect: true`).
5. **Several H1s per page.**
   - Homepage: the random Quran verse in the hero is an H1, as is "Mosque in Barrie, Ontario" in `Welcome.jsx`.
   - `HomeTitle.jsx` defaults to H1 and is used many times per page.
6. **Prayer times, events, posts and donations are iframes from themasjidapp.org**, so Google credits that content to themasjidapp.org.
7. **No `/donate`, `/zakat` or `/sadaqah` page** (all 404). "Donate Now" opens donorchoice.ca directly.
8. **Only 23 pages are indexed** (site: search).
9. **The NAP is inconsistent.**
   - The footer has no postal code.
   - Other listings show L4M 3A2 (the Barrie Islamic School GBP) and L4M 2Y1 (MapQuest).
   - **Decision: use L4M 1Z3**, which matches the main GBP.
10. **The unclaimed "Barrie Islamic School" GBP links to `/sunday-islamic-school/`, which returns 404.**
11. **The footer typo "Our Iman" should read "Our Imam".**
12. `Frontend/.env` is committed to the repo. This is a separate security item, not part of this change.

## 3. Constraints

- **Branch:** `seo-updates`. Git branch names can't contain spaces, so "SEO updates" can't be used. Cut it from `origin/main`.
- **Commit author:** `Delawala Marketing <rizwan@delawalamarketing.com>`. Use `git -c user.name="Delawala Marketing" -c user.email="rizwan@delawalamarketing.com" commit ...`.
- **No AI or Claude attribution anywhere**: no Co-Authored-By trailer, and no "Generated with…" footer in the PR.
- **PR title:** "SEO updates", into `main`. Do not merge it.
- **Do not invent facts.** No prayer times typed into pages, no Zakat al-Fitr dollar amount, no opening hours in the schema.

## 4. Changes (all in `Frontend/`)

### 4.1 Shared SEO module: new `src/lib/seo.js`

- `SITE_URL = 'https://www.barriemosque.ca'`, `SITE_NAME = 'Barrie Mosque'`
- `NAP`:
  - name: Barrie Mosque
  - legalName: Noor-Ul-Islam Ontario Corp.
  - address: 155 Ferris Lane, Barrie, ON L4M 1Z3, CA
  - phone: (705) 726-4594 / +17057264594
  - email: barriemosque@gmail.com
  - charity number: 119058576RR0001
  - lat/lng: 44.4086368 / -79.6893191 (from the Google Maps data)
- `DONATE_URL = 'https://donorchoice.ca/barriemosque'`
- `SOCIAL_LINKS`: facebook.com/BarrieMosque, instagram.com/barriemosque/, themasjidapp.org/barrie
- `pageMetadata({ title, description, path, noIndex })` returns `{ title, description, alternates: { canonical: SITE_URL + path }, openGraph: {...en_CA, website} }`, plus `robots: { index: false, follow: false }` when `noIndex` is set. Paths start and end with `/`.
- `faqSchema(faqs)` builds FAQPage JSON-LD from `[{ q, a }]`.
- `organizationSchema` has `@type ['Mosque', 'NGO']` and covers:
  - `@id`, name, alternateName (Noor-Ul-Islam Ontario, Barrie Masjid, the legal name), url
  - logo `SITE_URL + '/logo.png'`
  - telephone, email, `taxID` (the charity number), `nonprofitStatus`
  - PostalAddress and GeoCoordinates
  - `areaServed`: Barrie, Simcoe County, Innisfil, Orillia, Midland, Newmarket, Muskoka
  - `sameAs`
  - **No `openingHours`.**

Copy `src/assets/images/logos/logo1.png` to `public/logo.png`.

### 4.2 Root layout: `src/app/layout.js`

- Export `metadata = { metadataBase: new URL(SITE_URL), ...pageMetadata({...}) }` for the homepage.
  - Title: `Best Mosque in Barrie | Barrie Mosque (Noor-Ul-Islam) | Zakat, Sadaqah, Donations, Janazah, Marriage, Islamic School Near Me | Serving Barrie, Newmarket, Orillia, Midland, Muskoka & Simcoe County`
  - Description: `Barrie Mosque (Noor-Ul-Islam Ontario) at 155 Ferris Lane, Barrie: daily prayers and Jummah, Zakat and Sadaqah donations, Janazah, Nikah, Sunday and Arabic school. Registered charity 119058576RR0001.`
- At the top of `<body>`, render `<script type="application/ld+json">` holding `organizationSchema`.
- In `src/app/page.js`, remove the `document.title` useEffect. Keep `useEffect`, which the verse code still uses.

### 4.3 Per-route metadata without refactoring the client pages

For each route, add `src/app/<route>/layout.js`:

```js
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({ title: '...', description: '...', path: '/<route>/' });
export default function Layout({ children }) { return children; }
```

Titles follow the pattern: service + Barrie + Barrie Mosque + related services. Descriptions are about 150–160 characters, and every claim must be checked against the page's own content.

| Route | Title |
|---|---|
| about | About Barrie Mosque (Noor-Ul-Islam Ontario) \| Mosque in Barrie, Ontario – Our Mission, History & Leadership \| Serving Barrie & Simcoe County |
| about-islam | About Islam \| Learn the Five Pillars, Beliefs & Practices of Islam at Barrie Mosque, Barrie Ontario \| Visit Your Local Mosque |
| activities-and-events | Activities & Events at Barrie Mosque \| Muslim Community Programs, Halaqa, Youth & Family Events in Barrie, Ontario |
| arabic-school | Arabic School Barrie \| Arabic & Quran Classes for Kids and Adults at Barrie Mosque, Barrie Ontario \| Register Online |
| become-a-teacher | Become a Teacher at Barrie Mosque \| Teach Quran, Islamic Studies & Arabic at Barrie Islamic Sunday School, Barrie Ontario |
| board-of-directors | Board of Directors \| Barrie Mosque (Noor-Ul-Islam Ontario) Leadership Team \| Mosque in Barrie, Ontario |
| business-directory | Muslim Business Directory Barrie \| Halal & Muslim-Owned Businesses in Barrie and Simcoe County \| Barrie Mosque |
| contact | Contact Barrie Mosque \| 155 Ferris Lane, Barrie, ON L4M 1Z3 \| (705) 726-4594 \| Mosque Near Me in Barrie, Ontario |
| funeral | Muslim Funeral & Janazah Services Barrie \| Islamic Funeral, Ghusl & Janazah Prayer at Barrie Mosque, Barrie Ontario |
| gallery | Barrie Mosque Gallery \| Photos of Our Mosque, Eid, Ramadan & Community Events in Barrie, Ontario |
| islamic-counseling | Islamic Counseling Barrie \| Faith-Based Personal, Family, Marriage & Youth Counselling at Barrie Mosque, Barrie Ontario |
| marriage | Nikah & Islamic Marriage Barrie \| Book a Nikah Ceremony at Barrie Mosque, Barrie Ontario \| Muslim Marriage Services |
| masjid-app | The Masjid App \| Barrie Mosque Prayer Times, Iqamah, Events & Donations on Your Phone \| Barrie, Ontario |
| our-imam | Our Imam \| Meet the Imam of Barrie Mosque, Barrie Ontario \| Khutbah, Nikah, Janazah & Islamic Guidance |
| principle-and-teachers | Principal & Teachers \| Barrie Islamic Sunday School at Barrie Mosque, Barrie Ontario |
| ramadan-calendar-2026 | Ramadan Calendar 2026 Barrie \| Suhoor & Iftar Times, Taraweeh at Barrie Mosque, Barrie Ontario |
| reverts-to-islam | Reverts to Islam Barrie \| Support, Classes & Guidance for New Muslims at Barrie Mosque, Barrie Ontario |
| social-media | Barrie Mosque Social Media \| Follow Us on Facebook, Instagram & WhatsApp \| Barrie, Ontario |
| soni | Sisters of Noor-ul-Islam (SONI) \| Muslim Women's Group at Barrie Mosque, Barrie Ontario |
| sports | Sports at Barrie Mosque \| Muslim Youth Sports & Recreation in Barrie, Ontario |
| suggest-event | Suggest an Event \| Propose a Program or Event at Barrie Mosque, Barrie Ontario |
| sunday-school | Islamic Sunday School Barrie \| Quran & Islamic Studies for Children at Barrie Mosque (BISS), Barrie Ontario \| Register Now |
| umrah-services | Umrah Packages 2026 from Canada \| Umrah Services with Barrie Mosque, Barrie Ontario |
| volunteer | Volunteer at Barrie Mosque \| Help Your Muslim Community in Barrie, Ontario \| Sign Up Online |
| admin, login | "Admin \| Barrie Mosque" / "Login \| Barrie Mosque", with `noIndex: true` |

Facts in the page content that can go into descriptions:
- **Funeral:** ghusl on site, and burial at the Barrie Mosque Muslim Garden, Innisvale Cemetery.
- **Umrah:** run with Saba Travels & Tours and led by Shaykh Imam Mateen.
- **Islamic counselling:** personal, family/marital, youth and convert counselling. Do **not** say "with the Imam".

### 4.4 Crawl files

- `src/app/robots.js` (`export const dynamic = 'force-static'`): allow `/`, disallow `/admin/` and `/login/`; set `sitemap: SITE_URL + '/sitemap.xml'` and `host`.
- `src/app/sitemap.js` (`force-static`): every public route with a trailing slash, including the five new pages, with priorities (home 1.0; donate, zakat and prayer-times 0.9; others 0.3–0.8) and `changeFrequency: 'weekly'`. Exclude admin and login.

### 4.5 One H1 per page

- **`src/components/Home/HomeSlide.jsx`:** add the prop `headingAs: HeadingTag = 'h1'` and render `<HeadingTag>` instead of `<h1>`. Change the image alt to `typeof heading === 'string' && heading ? heading : 'Barrie Mosque'`.
- **Homepage `page.js`:** pass `headingAs="p"` to the hero `Slide`, so `Welcome`'s "Mosque in Barrie, Ontario" is the only H1.
- **`src/components/Home/HomeTitle.jsx`:** change the default `as = 'h1'` to `as = 'h2'`.
- **Pages without a `Slide` hero** need their own H1. Pass `as="h1"` to their first `HomeTitle` in:
  - `umrah-services/page.js` ("Umrah Services")
  - `gallery/page.js` ("Barrie Mosque Gallery")
  - `ramadan-calendar-2026` already has its own `<h1>`.

### 4.6 URLs

- In `next.config.mjs`, remove `skipTrailingSlashRedirect: true`. Keep `trailingSlash: true`.
- Add a new `Frontend/vercel.json`:

  ```json
  {
    "trailingSlash": true,
    "redirects": [
      { "source": "/sunday-islamic-school", "destination": "/sunday-school/", "permanent": true },
      { "source": "/sunday-islamic-school/", "destination": "/sunday-school/", "permanent": true }
    ]
  }
  ```

  The `redirects()` in next.config don't work with `output: 'export'`.

### 4.7 Footer and navigation

- **`Shared/Footer/Footer.jsx`:**
  - Address becomes `155 Ferris Lane, <br/> Barrie, ON L4M 1Z3, Canada`.
  - Make the phone a link: `<a href="tel:+17057264594">`.
  - The Donate button links to `/donate/`, internally, with no `target="_blank"`.
- **`Shared/Footer/helper.js`:**
  - Change `'Our Iman'` to `'Our Imam'`.
  - Add Prayer Times, Donate, Zakat and Sadaqah to `ourServicesItems`.
- **`Shared/Navbar/Navbar.jsx`:** `handleClick` uses `useRouter()` from `next/navigation` and calls `router.push('/donate/')` instead of `window.open(donorchoice)`. The mobile menu uses the same handler.
- **`Shared/Navbar/helper.js`:** add these to `servicesItems`:
  - `{ title: 'Prayer Times', subTitle: 'Daily prayer, Jummah and Eid prayer times in Barrie', ref: '/prayer-times' }`
  - `{ title: 'Donate: Zakat & Sadaqah', subTitle: 'Give Zakat, Sadaqah and Zakat al-Fitr to Barrie Mosque', ref: '/donate' }`

### 4.8 Shared content components

New `src/components/Shared/SeoContent/SeoContent.jsx`. These are server components, so their text lands in the static HTML. Export:
- `ContentWrapper`, `Intro`, `Section({ title })` (an h2 plus children), `Callout`, `CtaRow({ links:[{href,label,external}] })`
- `JsonLd({ data })`
- `Faq({ faqs })`: an h2, then `<details><summary><h3>q</h3></summary><p>a</p></details>`, plus FAQPage JSON-LD
- `ContactLine`: the NAP with tel and mailto links
- `RelatedLinks({ links })`

Styles go in `seoContent.module.scss`. Import `../../../styles/colors.scss`:
- primary `#042A29`, secondary `#C69B47`, text colours `#597370` / `#54493C`
- Quicksand font, max-width 960px
- the CTA button in the secondary colour
- a calculator box

New `ZakatCalculator.jsx` (`'use client'`):
- Fields: cash and bank balances; gold and silver; shares and investments; business stock and money owed; debts due now (subtracted).
- The user enters **today's nisab value in CAD** themselves; there is no live gold price.
- Output: "Zakat due (2.5%): $X", or "below the nisab", or "Enter the nisab value". Use the CAD currency format and an `aria-live` result.

### 4.9 New pages

Each page is a server `page.js`: `export const metadata = pageMetadata(...)`, the `Slide` hero (H1), then `ContentWrapper` sections, the FAQ and related links.

**Verified facts to use:**
- **DonorChoice campaigns** (donorchoice.ca/barriemosque): Donation, Sadaqah, Zakat, Barrie South/Innisfil future masjid initiative, Wudu and washroom project 2026. The site has a "Tax Receipts" section for donors.
- **Masjid App donations:** General Masjid Donation, Sadaqah, Barrie Muslim Youth Program, SONI (Sisters of Noor Ul Islam).
- **Jummah:** Barrie Mosque holds **two Jummah prayers** every Friday. Do not type the times in; point to the live timetable.
- **Charity:** CRA-registered, 119058576RR0001.

| Route | Hero image (`@/assets/images/shared/`) | Content |
|---|---|---|
| `/donate/` | `service1.jpg` | Intro. CTAs: DonorChoice (external), /zakat/, /sadaqah/. "Ways to give": Zakat, Sadaqah, Zakat al-Fitr, general donation, the two building projects (Sadaqah Jariyah). Charity callout, giving in person, the existing `DonationsFrame` under `<HomeTitle text="Donate through the Masjid App" />`. 6 FAQs (how to donate, registered charity, tax receipts via DonorChoice, paying Zakat (choose the Zakat campaign), Zakat vs Sadaqah, specific projects). |
| `/zakat/` | `about1.jpg` | What Zakat is; who must pay (adult sane Muslim, at or above nisab, one lunar year); zakatable wealth (home, car and belongings excluded; debts due now subtracted); the calculator; nisab note (87.48 g gold / 612.36 g silver, **flag for Imam review**; complex cases such as pensions and RRSPs go to the Imam); how to pay in Barrie (DonorChoice, Zakat campaign, receipt in the DonorChoice account); Quran 2:110 callout. 7 FAQs, including the eight recipient categories (At-Tawbah 9:60). |
| `/sadaqah/` | `CommunityandGrowth.jpg` | What Sadaqah is; where it goes (general masjid support, Youth Program, SONI, the Barrie South/Innisfil masjid, the Wudu project); Sadaqah Jariyah; Sadaqah vs Zakat. 5 FAQs. |
| `/zakat-al-fitr/` | `DSC_6516.jpg` | Who pays (for every dependant, newborns included); deadline before the Eid al-Fitr prayer; **the amount is announced by the mosque each Ramadan, so no figure**; call (705) 726-4594. 5 FAQs. |
| `/prayer-times/` | `DSC_6516.jpg` | Intro; `<HomeTitle text="Today's prayer and iqamah times" />` + the existing `<NamazTimings />` iframe; CTAs to /masjid-app/ and /contact/; the five daily prayers explained; Jummah (two prayers); Eid prayers (link to Zakat al-Fitr); visiting. 5 FAQs (where to pray, Jummah time, adhan vs iqamah, Eid prayer, the app). |

Every new page links to the others through `RelatedLinks` and in-text links.

## 5. Verification

1. `cd Frontend && npm ci && npm run build`. The build must pass, with all 38 routes exported.
2. Run a script over `out/**/index.html`. Every public page must have a non-empty `<title>`, `<meta name="description">`, `<link rel="canonical">` and **exactly one `<h1>`**, and every `application/ld+json` block must `JSON.parse`. Admin and login are noindex, so they don't need an H1. `out/robots.txt` and `out/sitemap.xml` must exist; the sitemap has 30 URLs.
3. Serve `out/` locally with `python3 -m http.server --directory out`, then test in Playwright:
   - /, /donate/, /zakat/, /sadaqah/, /zakat-al-fitr/, /prayer-times/ and /funeral/ each show one H1 and no page errors.
   - Calculator: cash 20000, business 1000, debts 2000, nisab 8000 gives **"Zakat due (2.5%): $475.00"**. Nisab 50000 gives "below the nisab".
   - No horizontal scroll at 390px width.
4. Commit as Delawala Marketing, push `seo-updates`, and open the PR.

## 6. PR description checklist ("Needs review before merge")

- [ ] Imam review of the religious content on /zakat, /sadaqah and /zakat-al-fitr, including the nisab figures and the FAQ answers
- [ ] The mosque confirms the wording about tax receipts in DonorChoice accounts
- [ ] Confirm postal code L4M 1Z3
- [ ] Confirm Vercel serves this project from `Frontend/`, so `vercel.json` is picked up

**Separate, not in this PR:**
- Rotate or remove the committed `Frontend/.env` if it holds secrets.
- Off-site work:
  - change the GBP website link to https://www.barriemosque.ca/
  - verify the GBP hours and add Eid and holiday hours
  - list 30+ GBP services
  - claim the Barrie Islamic School GBP and fix its URL and NAP
  - retire barriemasjid.square.site
  - citations: Bing Places and Webmaster Tools, Apple Business Connect, Yelp, Foursquare, and Muslim directories (zabihah, gtamasjids, muslimlink, prayersconnect, masjidway)
  - submit the sitemap in Google Search Console
- Later: area pages (Innisfil, Orillia, Newmarket, Midland, Bradford) with real local detail.
