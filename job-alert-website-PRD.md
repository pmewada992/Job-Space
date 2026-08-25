# Job Alert Blog Website — Product & Technical Requirements Document

**Doc type:** PRD + Functional Design Requirements (FDR) + Security & Non-Functional Requirements
**Owner:** You (solo builder, using Claude Code for development)
**Goal:** A simple, ad-monetized job-alert blog that drives traffic from LinkedIn/WhatsApp shares, ranks well on Google, and generates a few thousand rupees/month in ad revenue with minimal ongoing effort.

---

## 1. Vision & Context

A lightweight blog where each post is a short "job alert" — a few paragraphs about a company, the role, and market context — with a clear link to the official application page. Traffic is driven by sharing post links on LinkedIn and WhatsApp communities ("New Jobs at Apple 👉 [link]"). Revenue comes from display ads (Google AdSense or similar) placed non-intrusively. The site should look simple and functional — not a flashy modern SaaS landing page, more like a classic content/blog site (think: old-school Blogspot or a clean newspaper-style layout) — because that keeps build/maintenance effort low and doesn't distract from content + ads.

**Market focus:** Primarily the **US job market**, with a strong emphasis on **IT/tech roles** — with MAANG (Meta, Apple, Amazon, Netflix, Google) and other major tech companies as the anchor content pillar for SEO and shareability — while still covering non-IT sectors as supporting content.

This is a **side-income project**, so the guiding principle throughout is: **low maintenance, low cost, low complexity, sustainable long-term.**

---

## 2. Goals & Non-Goals

### 2.1 Goals
- Publish job-alert posts quickly, with as much of the sourcing/drafting pipeline automated as is safe to automate (target: a few minutes of *review* time per post, not writing time).
- Rank on Google for long-tail queries like "Apple jobs 2026", "Amazon software engineer jobs USA", "[Company] hiring", etc., with the US market as the primary audience.
- Serve ads without hurting readability or triggering ad-network policy violations.
- Be cheap to host and maintain (target: near-zero to low hosting cost).
- Be simple enough that Claude Code can build and you can maintain it without deep web-dev expertise.

### 2.2 Non-Goals (explicitly out of scope for v1)
- User accounts, login, personalized alerts, or push notifications.
- Directly scraping company career pages (ToS risk) — automated sourcing instead relies on email alerts you've subscribed to and official ATS job-board APIs (see Section 5.6). A human review step stays in the loop even with automation.
- Comments section, forums, or community features.
- Mobile app.
- Multi-author CMS with roles/permissions — it's just you.

---

## 3. Target Users

| User type | Need |
|---|---|
| Job seeker clicking from LinkedIn/WhatsApp | Quickly see role, company, key details, and a working apply link |
| Google search visitor | Find job alerts for a specific company/role via search |
| You (site owner) | Publish a new post fast, without fighting the CMS or ad setup |

---

## 4. Product Requirements (PRD)

### 4.1 Core User Flow
1. A new job alert lands in your inbox (from LinkedIn Job Alerts, Indeed, or a company careers subscription) — or, once automated, is pulled automatically via the pipeline in Section 5.6.
2. A short post gets drafted: company, role, location, experience level, key skills, 2–3 lines of "market context" commentary, and an **official application link** (never host the actual application form yourself). Automated drafts still go through a quick manual review before publishing.
3. Post gets published with a clean URL (e.g. `/jobs/apple-software-engineer-remote-usa-2026`).
4. The post link (not the raw company link) gets shared on LinkedIn/WhatsApp with a short teaser ("New Jobs at Apple 👉").
5. Visitor lands on post, reads it, sees ads, clicks through to apply on the company's site.

### 4.2 Must-Have Features (v1)
- **Post/article system** — title, body (rich text or Markdown), featured tags (company name, role type, location, experience level, industry/sector), publish date, "Apply Link" button.
- **Homepage — no hero section.** Instead of a banner, the homepage is organized into scannable sector/role sections right from the top (see Section 7.2 for the exact layout). This keeps the page useful immediately and gives Google more real, linkable content above the fold instead of a decorative banner.
- **Category/tag pages** — e.g. `/company/apple`, `/location/remote-usa`, `/category/software-engineer` — these become strong long-tail SEO landing pages.
- **Industry filter page** (`/jobs-by-industry`) — a single page with small pill/button filters for each sector (Tech, Finance, Healthcare, Retail, Manufacturing, etc.); clicking a filter shows that sector's jobs without a full page reload. See Section 7.2.
- **Search bar** (basic, site-internal) — helps both users and SEO (site search reduces bounce).
- **Ad slots** — defined, fixed placements (see Section 8).
- **RSS feed / sitemap.xml** — for SEO and optionally for auto-cross-posting.
- **About / Contact / Privacy Policy / Terms / Disclaimer pages** — **mandatory** for AdSense approval and legal safety (see Section 9).
- **Mobile-first responsive layout** — most LinkedIn/WhatsApp traffic will be mobile.

### 4.3 Nice-to-Have (v2+, only if v1 proves the model works)
- Newsletter/email capture (e.g. simple Mailchimp/Buttondown embed) for repeat visitors without needing WhatsApp/LinkedIn dependency.
- Auto-post to a Telegram channel too (often better than WhatsApp for scaling reach).
- "Save for later" via localStorage (no accounts needed).
- Basic analytics dashboard view for you (or just use Google Analytics/Search Console directly).

### 4.4 Success Metrics
- Organic search sessions/month (via Search Console).
- Click-through rate from shared links to site.
- Ad RPM (revenue per 1000 impressions) and total monthly ad revenue.
- Bounce rate / average time on page (indicator that ads aren't ruining UX).
- Number of posts published per week (your operational cadence).

---

## 5. Functional Design Requirements (FDR)

### 5.1 Content Model
Each **Job Post** should have (minimum fields):
- `title` (e.g. "Apple is hiring Software Engineers in Bangalore — 2026")
- `slug` (URL-friendly, SEO-optimized)
- `company_name`
- `role_title`
- `location`
- `experience_level` (fresher / 1-3 yrs / senior, etc.)
- `body` (your written content — market context, role summary, why it's worth applying)
- `apply_url` (external link to the official job posting — outbound, `rel="nofollow sponsored"` if required by ad network policy, `target="_blank"`)
- `tags[]` (for filtering/SEO pages)
- `published_date`
- `featured_image` (optional, or a simple generated placeholder/company-initial banner to keep it lightweight)
- `meta_description` (for SEO — write this manually per post, don't autogenerate)

### 5.2 Site Structure / URL Design
```
/                          → homepage (sector sections, no hero — see 7.2)
/jobs                      → "All Jobs" — full reverse-chronological feed, paginated
/jobs/[slug]               → individual job post
/category/software-engineer → "Software Engineer Jobs" hub page
/category/analyst           → "Analyst Jobs" hub page
/category/ai-ml             → "AI/ML Jobs" hub page
/category/[role-type]       → any other role-type hub (extensible)
/jobs-by-industry          → "Jobs By Industries" — button/pill filters (Tech, Finance,
                              Healthcare, Retail, Manufacturing, Non-Profit, etc.)
/company/[company-slug]    → all posts for a company (e.g. /company/apple, /company/amazon)
/location/[location-slug]  → all posts for a location (e.g. /location/remote-usa)
/about
/contact
/privacy-policy
/terms-of-service
/disclaimer
/sitemap.xml
/rss.xml
```

### 5.3 Recommended Tech Stack (optimized for "simple, cheap, SEO-friendly, buildable via Claude Code")
Given your constraints (side project, low budget, SEO-critical, ads, content-heavy, low interactivity needs), a **static-site-generator + Markdown-as-CMS** approach is strongly recommended over a heavy CMS or SPA:

- **Framework:** Astro (excellent SEO/performance defaults, minimal JS shipped, great for ad-supported content sites) or Next.js (static export) if you want more flexibility later. Astro is the simpler pick for this use case.
- **Content storage:** Markdown/MDX files in the repo (one file per job post) — no database needed for v1. This also means **Claude Code can literally write a new post as a Markdown file** for you, or you can maintain a simple script/CLI to scaffold new posts.
- **Styling:** Plain CSS or a minimal utility framework — deliberately avoid heavy "modern SaaS" component libraries. Simple, readable typography, light color palette, newspaper/blog feel.
- **Hosting:** Vercel / Netlify / Cloudflare Pages — all have generous free tiers suitable for a static content site with moderate traffic.
- **Domain:** Buy a `.com` or `.in` domain matching your niche (e.g. `jobalerts.in` style) — needed for AdSense approval and brand trust.
- **Ads:** Google AdSense (most reliable, widest fill rate) — apply only once you have ~20-30 quality posts and the mandatory pages (Section 9) live.
- **Analytics:** Google Search Console (mandatory, free) + Google Analytics or a privacy-friendly lightweight alternative (Plausible/Umami) if you want to avoid cookie-consent complexity.
- **Search (site-internal):** Client-side search via a small JSON index (e.g. Pagefind or Fuse.js) — no backend needed.

> If later you want non-technical ability to publish from your phone without touching code, consider a headless CMS (e.g. Decap CMS / Tina CMS, both git-based and free) on top of the same Astro setup — this is a good v2 upgrade, not required for v1.

### 5.4 Publishing Workflow (your day-to-day operation)

**Manual (v1 fallback, always available):**
1. See a job alert from a company's careers page/email/LinkedIn.
2. Create a new Markdown file (or use a small script — Claude Code can build you a "new post" CLI command that scaffolds the front-matter).
3. Fill in title, company, role, location, your commentary, and the apply link.
4. Commit & push (auto-deploys via Vercel/Netlify).
5. Copy the live post URL, share on LinkedIn/WhatsApp with your teaser line.

**Semi-automated (target state — see Section 5.6 for the pipeline):**
1. Pipeline pulls new alerts from your Gmail label and drafts posts automatically as Markdown files in a "pending" folder.
2. You skim each draft (30–60 seconds), fix anything off, and move it to "published" (or approve via a simple script/command).
3. GitHub Actions auto-commits and your host auto-deploys.
4. You copy the live URL and share it manually on LinkedIn/WhatsApp (this step stays manual — see 5.6).

### 5.5 Content Guidelines (important — protects you legally and for SEO)
- Never copy-paste the company's job description verbatim — write your own summary in your own words (avoids copyright issues and thin/duplicate-content SEO penalties). This applies to AI-drafted posts too.
- Always link out to the **official** company careers page/application — never claim to be affiliated with the company, and never collect applications yourself.
- Clearly state (e.g. in an "About"/"Disclaimer" page) that this is an independent job-alert/news blog, not a recruiter or the company itself.
- Avoid using company logos/trademarks in a way that implies endorsement — text-only company name mentions are safer than using their brand logos without permission.

### 5.6 Automation & Sourcing Pipeline

Since you already have job alerts set up on email, that's the most practical automation foundation — official ATS job-board APIs (Greenhouse, Lever, etc.) are a good v2 addition for mid-size tech companies, but MAANG companies mostly run their own career-site infrastructure without a public feed, so email remains your primary MAANG source. Directly scraping company career pages is out of scope (Section 2.2) — it usually violates their terms of service.

**Pipeline:**
1. **Centralize alerts with Gmail filters** — create a Gmail filter/label (e.g. `JobAlerts`) that auto-tags incoming emails from LinkedIn Job Alerts, Indeed, and company career-page subscriptions, so your script only has to poll one folder.
2. **Pull emails via Gmail API** — use the Gmail API (or Google Apps Script, simpler to set up) to fetch unread emails from that label on a schedule, and mark them read/archived once processed so nothing gets reprocessed.
3. **Extract structured data with the Claude API** — feed each raw email's text to Claude with a prompt to extract company, role title, location, experience level, and the direct apply URL as JSON. An LLM extraction step handles the wide variety of email formats far better than regex.
4. **Deduplicate against a posted-jobs ledger** — keep a simple JSON/SQLite file of job URLs/IDs already posted, checked before drafting anything new, so the same listing from two different alert emails doesn't get published twice.
5. **Auto-draft the post** — send the extracted job data back to the Claude API with instructions to write a short, original post (title, 2–3 lines of market context, meta description) in your voice, not a copy of the company's listing. Save as a Markdown file with frontmatter in a "pending" folder.
6. **Keep a human review queue** — route drafts to "pending" rather than auto-publishing blind. A quick skim before publishing catches bad extractions, expired links, and generic filler — this step is what keeps quality high as volume increases, and protects you from the "scaled low-value content" problem some auto-generated job-listing sites run into with Google's spam policies.
7. **Auto-commit and deploy** — a scheduled GitHub Actions workflow (free tier is enough) runs the script every few hours, commits approved posts, and your host (Vercel/Netlify) auto-deploys on push.
8. **Sharing the teaser stays manual** — LinkedIn doesn't allow unsupervised auto-posting to a personal profile without going through their Partner Program approval, and WhatsApp community/group posting has no simple public API either. Budget ~1 minute per post to paste the teaser, or use a scheduling tool like Buffer for the LinkedIn side if partial automation is worth it to you.

> **Caution:** automation should speed up drafting, not replace judgment. A pipeline that publishes generic, low-specificity content at scale without review is exactly the pattern that gets penalized under Google's "scaled content abuse" policy and can also hurt AdSense account standing. Every post should map to one real, specific job with a real apply link — the review step in Step 6 is not optional if you want this to hold up long-term.

---

## 6. SEO Requirements

Since SEO is your primary traffic engine long-term (LinkedIn/WhatsApp gives short bursts, search gives compounding traffic):

- **Technical SEO baseline:**
  - Fast load (static site, minimal JS, optimized images — target Core Web Vitals "Good" scores).
  - Proper `<title>` and `meta description` per page (unique, human-written, not templated boilerplate).
  - Semantic HTML (proper heading hierarchy, one `<h1>` per page).
  - `sitemap.xml` submitted to Google Search Console.
  - `robots.txt` correctly configured.
  - Canonical URLs to avoid duplicate-content issues (especially between tag/category pages).
  - Structured data: use `JobPosting` schema (schema.org) on each job post — this is a well-known win for Google's job-search visibility and can even surface in Google's dedicated Jobs listings.
  - Mobile-friendly/responsive (Google is mobile-first index).
  - HTTPS by default (all recommended hosts provide this free).

- **Content SEO:**
  - Title format like `"[Company] Hiring [Role] in [Location] — [Year] | YourSiteName"`.
  - Include location, experience level, and role keywords naturally in body text.
  - Internal linking: link related posts (e.g. "See other remote software engineer jobs →").
  - Keep each post focused on one job/company for cleaner keyword targeting.
  - Freshness signals matter for job content — keep a visible "Last updated" date, and consider marking/removing posts once a role expires (helps user trust and SEO relevance).
  - **Company hub pages as SEO anchors** — `/company/apple`, `/company/amazon`, `/company/google`, `/company/meta`, `/company/netflix` (and Microsoft, often grouped with MAANG) should be pinned and linked from the homepage (see Section 7.2). Each hub auto-lists that company's latest posts and should carry an evergreen, auto-updating title like "Apple Jobs 2026 — Latest Openings" with a live "last updated" date — this is what actually earns rankings for "Apple new jobs 2026"-style queries, not the individual post titles alone.

- **Avoid these SEO traps:**
  - Thin content (a title + a bare link and nothing else) — Google devalues this and it's also against most ad network content-quality policies.
  - Duplicate content across near-identical posts — always add unique commentary per post.
  - Keyword stuffing.

---

## 7. UI/UX Design Requirements

Your instinct (simple, not too modern) is actually the right call for this use case — it reduces build complexity, keeps page weight low (helps SEO + ad viewability), and avoids UI patterns that clash with ad placements.

### 7.1 General Style
- **Visual style:** Clean, readable, editorial/newspaper-blog aesthetic — think generous whitespace, a simple serif or system-font pairing, muted color palette (1-2 accent colors), minimal iconography. Avoid heavy animations, parallax, glassmorphism, or trendy SaaS gradients — they add build complexity and distract from ad viewability/content.
- **Layout:** Single-column, centered content column (~650-750px reading width) for post pages.
- **Typography:** One heading font + one body font, good line-height (1.5-1.7) for readability — job-seekers often read on mobile during a commute.
- **Dark mode:** Optional, not necessary for v1 — skip unless you want it, it adds testing overhead with ad rendering.
- **CTA clarity:** Each post has one clear, visually distinct "Apply on [Company] Website →" button, separate from ad units, so users don't confuse ads with the actual application link (this also matters for ad policy compliance — see Section 8).

### 7.2 Homepage Layout — No Hero, Sector-Based Sections

Skip the hero/banner entirely. Straight after the header, the homepage should read top-to-bottom as a series of scannable sections, each showing a small preview grid/list (e.g. 4-6 posts) with a "See all →" link to the full hub page:

1. **All Jobs** — most recent posts across every sector, newest first.
2. **Software Engineer Jobs** — pulls from `/category/software-engineer`.
3. **Analyst Jobs** — pulls from `/category/analyst`.
4. **AI/ML Jobs** — pulls from `/category/ai-ml`.
5. **Jobs By Industries** — not a content preview, but a promoted link/banner into `/jobs-by-industry`, the dedicated filter page (see below).
6. *(Optional, lower on the page)* **Non-IT highlights** — a lighter-weight section (e.g. Finance, Healthcare, Retail) so the site doesn't read as IT-only, without competing for top billing with the tech sections.

**Top navigation bar** should mirror the primary sections so users can jump directly: `Home | All Jobs | Software Engineer Jobs | Analyst Jobs | AI/ML Jobs | Jobs By Industries | Search`. Keep it a single row, no mega-menus or dropdown nesting — a few text links is enough at this content volume and keeps the "not too modern" feel.

**`/jobs-by-industry` page:** a simple filter UI — a row/grid of small pill-style buttons, one per sector (e.g. Tech, Finance, Healthcare, Retail, Manufacturing, Government, Non-Profit, Hospitality). Clicking a pill filters the job list below it client-side (no page reload needed — this can be done with a small amount of vanilla JS or an Astro island, no heavy framework required). Multi-select isn't necessary for v1; single-select filtering is enough. Each industry should still have its own crawlable URL (e.g. `/jobs-by-industry?sector=finance` or `/industry/finance`) so Google can index and rank each sector individually, not just the unfiltered page.

---

## 8. Ad Implementation Requirements (Non-Annoying, Policy-Safe)

This is the section most likely to make or break both user experience and AdSense approval, so treat it carefully.

### 8.1 Placement rules
- Maximum **3 ad units per page** for post pages (e.g. one after the intro paragraph, one mid-content, one at the end) — do not blanket the page.
- **Never place an ad directly above/below the "Apply" button** in a way that could cause accidental clicks — keep clear visual separation (padding + a divider) so ads are never confused with your actual content or the apply CTA.
- No pop-up ads, no interstitial ads that block content on page load, no auto-playing video/audio ads.
- No more than 1 ad "above the fold" (visible without scrolling) on mobile.
- Leave sufficient padding around ad units so they don't visually merge into your content or navigation (Google's policy explicitly penalizes ads that are hard to distinguish from content).
- No sticky/anchored ads that follow scroll and cover content, especially on mobile — these are a top complaint driver and increasingly restricted by ad networks.

### 8.2 Performance rules
- Lazy-load ads below the fold so they don't block initial page render/Core Web Vitals.
- Reserve ad container space (fixed height/aspect ratio) before the ad loads, to avoid layout shift (this is both a UX and an SEO/Core Web Vitals requirement — "Cumulative Layout Shift").

### 8.3 Policy compliance (Google AdSense, if you choose it)
- Must have: Privacy Policy page (mentioning ad personalization/cookies), About page, Contact page, and original, substantial content on the majority of pages before applying.
- Do not click your own ads or ask others to click them ("invalid traffic" — instant ban risk).
- Do not place ads on thin/low-content pages (e.g. an empty tag page with 1 post).
- Review Google's "Ad Placement Policies" and "Better Ads Standards" before launch — flagged patterns (e.g. ads disguised as navigation, mobile pop-ups) risk deindexing your ad account, not just a warning.

### 8.4 Consent/legal requirement for ads
- If you have or expect **any EU/UK/California visitors**, you are required to show a **cookie/ad-consent banner** (GDPR/CCPA) before loading personalized ad scripts. Simple free consent-management tools (Google's own "Funding Choices"/consent mode, or CookieYes free tier) can handle this — build this in from day one rather than retrofitting later.

---

## 9. Legal, Trust & Compliance Requirements

These are small pages but **mandatory**, both for ad network approval and to protect you legally:

| Page | Why it's required |
|---|---|
| **Privacy Policy** | Required by ad networks (data/cookie usage disclosure) and by law if you use analytics/ads |
| **Terms of Service** | Sets expectations, limits your liability |
| **Disclaimer** | Clarify: "We are an independent job-alert blog. We are not affiliated with, endorsed by, or representing any company listed. All applications happen on the respective company's official website. We do not guarantee job availability or accuracy at all times." |
| **About** | Builds trust/credibility (also helps human + AdSense reviewers understand your site's purpose) |
| **Contact** | Required by most ad networks; also builds trust — simple email or contact form is enough |

**Additional legal considerations:**
- Don't use "Apple," "Google," etc. logos/trademarks — text mentions of company names for descriptive/informational purposes are standard practice (nominative fair use) and low-risk, but using their brand marks/logos without permission carries more risk — avoid it.
- Don't imply any official partnership with the companies you cover.
- If you republish salary or headcount info, cite the source instead of presenting it as your own claim, to avoid misinformation liability.

---

## 10. Security Requirements

Even a simple static blog needs baseline security hygiene:

- **Static-site advantage:** By using a static-site generator (no database, no user login, no server-side form processing on your domain), you eliminate most common attack surfaces (SQL injection, auth bypass, session hijacking) by design. This is a strong reason to prefer this architecture.
- **HTTPS everywhere** — enforced by default on Vercel/Netlify/Cloudflare Pages; make sure HTTP→HTTPS redirect is on.
- **Dependency hygiene** — keep the Astro/Next.js and npm packages updated; run `npm audit` periodically (Claude Code can do this for you) to catch known vulnerabilities in dependencies.
- **Third-party script vetting** — only load ad scripts, analytics, and consent-management scripts from official, trusted sources (Google AdSense's own script, official GA snippet). Never paste ad-network scripts from unverified sources — malicious ad tags are a known malware vector.
- **Content Security Policy (CSP) header** — a basic CSP restricting which domains can load scripts on your site reduces risk from any compromised/malicious third-party ad tag.
- **Outbound link safety** — all outbound "Apply" links should use `rel="noopener noreferrer"` (prevents the linked page from gaining control of your tab — a real, if minor, security concern with `target="_blank"` links).
- **Admin/publishing security** — since publishing = git push to your repo, protect your GitHub/GitLab account and hosting account with 2FA. That's effectively your entire "admin panel" attack surface.
- **Backups** — since content lives as Markdown files in git, your version history *is* your backup; still, keep the repo on a platform with reliable uptime (GitHub) and consider an occasional local clone.
- **Rate-limiting/bot traffic** — not a major concern for a static content site, but if you later add a contact form or comments, add basic spam protection (e.g. a honeypot field or Cloudflare Turnstile) rather than a full CAPTCHA (keeps UX simple).

---

## 11. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | Largest Contentful Paint < 2.5s, minimal JS bundle, images optimized/lazy-loaded (impacts both SEO ranking and ad viewability revenue) |
| **Cost** | Target near-$0 hosting for early traffic levels (free tiers of Vercel/Netlify/Cloudflare Pages cover this comfortably); only cost should be domain (~₹800-1500/year) |
| **Scalability** | Static hosting scales automatically with traffic spikes (e.g. a post going semi-viral on LinkedIn) without you doing anything |
| **Maintainability** | One person (you) should be able to publish a post in under 5 minutes without touching code after initial setup |
| **Accessibility** | Reasonable color contrast, readable font sizes, alt text on images — helps both real accessibility and SEO |
| **Browser support** | Modern evergreen browsers + mobile Safari/Chrome (majority of your traffic will be mobile from LinkedIn/WhatsApp) |

---

## 12. Distribution Workflow (LinkedIn / WhatsApp)

- Always share the **your-site URL**, never the raw company application link directly — this is what drives your SEO/ad traffic loop.
- Suggested teaser format: `"📢 New Job Alert: [Role] at [Company], [Location] — freshers/[X] yrs exp. Details + apply link 👉 [your-url]"`.
- Keep a lightweight tracking convention — e.g. UTM parameters (`?utm_source=linkedin` / `?utm_source=whatsapp`) on shared links so Google Analytics/Search Console can show you which channel actually drives readers, helping you double down on what works.
- WhatsApp community sharing: be mindful of group rules/spam limits — avoid excessive frequency in the same group to prevent removal.

---

## 13. Suggested Build Phases (for Claude Code sessions)

**Phase 1 — Skeleton**
- Astro project setup, base layout, homepage feed, single post template, basic CSS/typography system.

**Phase 2 — Content model + pages**
- Markdown content collection setup for job posts, tag/company/location pages, sitemap/RSS, JobPosting schema markup.

**Phase 3 — Mandatory pages + SEO**
- About, Contact, Privacy, Terms, Disclaimer pages; meta tags; Search Console verification.

**Phase 4 — Ads + consent**
- Ad slot components (with reserved space, lazy load), consent banner, AdSense application (only after ~20-30 real posts are live).

**Phase 5 — Polish**
- Site-internal search (Pagefind), performance pass (Lighthouse audit), analytics setup.

**Phase 6 — Automation pipeline (Section 5.6)**
- Gmail label/filter setup, Gmail API script, Claude API extraction + drafting, dedup ledger, "pending" review folder, GitHub Actions scheduled workflow.

**Phase 7 (optional, later)** — Headless CMS for phone-based publishing, newsletter capture, Telegram channel auto-cross-post, ATS job-board API integrations (Greenhouse/Lever) for non-MAANG scale.

---

## 14. Open Questions / Decisions You Should Make Before Building
- Domain name and overall brand name for the site.
- Astro vs Next.js (recommendation: **Astro**, for simplicity + ad/SEO performance).
- AdSense vs an alternative ad network (AdSense has the best fill rate for Indian traffic generally, but check current eligibility requirements).
- Whether you want a headless CMS from day one or are fine editing Markdown files directly for now.
- Final list of industries/sectors to launch the "Jobs By Industries" filter with (start with a short list — 6-8 — and expand as content volume justifies it).
- How much of the review step in Section 5.6 you want to keep manual long-term vs. gradually trust the pipeline more once it's proven reliable.
