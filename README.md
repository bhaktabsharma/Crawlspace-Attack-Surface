# Crawlspace

**Attack-surface candidate discovery for authorized security testing.**

Crawlspace takes a target you're already authorized to test and turns it into a categorized list of *testing candidates* — the forms, parameters, and functionality worth checking, the vulnerability classes that fit each one, a manual testing checklist, and pre-built search-engine queries to go find real instances on the live site.

🔗 **Live tool:** [bhaktabsharma.github.io/Crawlspace-Attack-Surface](https://bhaktabsharma.github.io/Crawlspace-Attack-Surface/)

![Crawlspace overview](./screenshot-overview.png)

---

## What this is

Crawlspace answers one question: *"Given this authorized target, what functionality is worth testing, and what should I test it for?"*

It is a **candidate-discovery and testing-playbook tool**, built around three things:

1. **A taxonomy** of 13 attack-surface groups and 72 categories, covering everything from XSS and IDOR to SSRF, business-logic abuse, and race conditions
2. **Search-query generation** — every category ships with curated `site:` / `inurl:` / `intitle:` / `filetype:` templates, scoped to your target the moment you type it in
3. **A testing playbook** — each category explains *why* the functionality matters, lists common parameter/keyword indicators, and gives a manual checklist for that vulnerability class

## What this is *not*

Crawlspace deliberately does **not** do reconnaissance or asset enumeration. It will not find:

- Subdomains
- DNS records / ASN / IP ranges
- Live hosts or open ports
- Historical URLs or full-site crawls

That's a different category of tool (Amass, Subfinder, httpx, gau, etc.), and Crawlspace is meant to sit *after* it in your workflow — once you already know your scope, Crawlspace helps you decide what to actually test on it.

It also does not scan, fetch, or exploit anything itself. Every button builds a search-engine query string and opens it in Google, Bing, or DuckDuckGo — nothing ever touches your target's servers directly.

---

## How to use it

1. **Enter your scope** — a bare domain (`target.com`), a subdomain (`app.target.com`), or a scoped path (`target.com/app`). Paths are preserved and matched with `inurl:`, since `site:` alone only reliably filters by host.
2. **Pick a search engine** — Google, Bing, or DuckDuckGo.
3. **Set your max tabs** — caps how many result tabs a single click opens, so you don't get flooded or rate-limited.
4. **Narrow with Focus filters** — toggle whole groups on/off, or switch on "Favorites only" to jump straight to the categories you use every time.
5. **Turn on a Technology pack** (optional) — if you already know the target runs WordPress, Laravel, Django, Next.js, Drupal/Joomla, or Magento, toggle it to reveal framework-specific candidates.
6. **Expand any category** to see:
   - Why that functionality matters
   - Common indicator keywords
   - A manual testing checklist
   - The actual search queries, already scoped to your target
7. **Run or copy** — a single query, a whole category, or a whole group. Copy is there for anything past your max-tabs limit.
8. **Star favorites** and **add your own custom categories** for target-specific functionality the built-in taxonomy doesn't cover.
9. **Export** your visible candidates as JSON, CSV, a Markdown report, or plain text — useful for pasting into your notes, a report, or a ticket.

![Candidate card detail](./screenshot-candidate-card.png)

## Where this fits in a bug bounty workflow

```
Program scope confirmed
        ↓
Recon tool (subdomains, live hosts, URLs)  ← not Crawlspace
        ↓
Crawlspace → what functionality is worth testing, and for what
        ↓
Manual testing (Burp, browser, custom scripts)
        ↓
Write-up / report
```

Typical use: you've picked a target in scope, you already know the domain (or a specific host from your recon pass), and now you want a structured starting point instead of guessing where to look first. Crawlspace gives you a prioritized, checklist-driven list of candidates instead of a blank Burp tab.

It's built for:
- Triaging a new bug bounty target quickly
- Making sure you don't skip a whole vulnerability class (business logic and race conditions are easy to forget)
- Building a repeatable personal methodology — favorite the categories you always check, add custom ones for recurring target types (e.g. SaaS admin panels, e-commerce)
- Producing a quick report of what you checked and why

## Attack-surface coverage

| Group | Covers | Categories |
|---|---|---|
| Injection Surfaces | XSS (reflected/stored/blind/DOM), SQLi, NoSQLi, LDAP, XXE, SSTI, command injection, header/CRLF injection, prototype pollution | 11 |
| File & Content Handling | LFI, RFI, path traversal, file upload, archive extraction, image/document processing, import/export, directory listing, backup exposure | 9 |
| Authentication Surfaces | Login, password reset, email verification, MFA/OTP/magic links, OAuth/SSO, sessions, JWT | 7 |
| Authorization & Access Control | IDOR/BOLA, broken function-level authz, multi-tenant isolation, mass assignment, CSRF | 5 |
| Server-Side Request Surfaces | SSRF, webhooks/callbacks, screenshot/PDF-from-URL, third-party integrations, feed import | 5 |
| Redirect & Navigation | Open redirect, auth-flow redirects | 2 |
| Business Logic & Race Conditions | Checkout/pricing, coupons/refunds, subscriptions, referrals/rewards, booking/inventory, race conditions | 6 |
| API & GraphQL Surfaces | REST discovery, GraphQL/introspection, API docs, WebSockets | 4 |
| Information & Secret Disclosure | Debug/error pages, config/env files, VCS exposure, DB backups, logs, JS secrets, source maps, sensitive docs | 8 |
| HTTP, Cache & Protocol-Level | Cache poisoning/deception, request smuggling indicators, host header handling | 3 |
| Client-Side & Storage Surfaces | postMessage/DOM clobbering, local/session storage token exposure, client-side redirects | 3 |
| Cloud & Storage Exposure | Object storage buckets, signed URLs, CDN/public asset exposure | 3 |
| Technology-Specific Packs | WordPress, Drupal/Joomla, Laravel, Django, Next.js, Magento | 6 |

**72 categories, 220+ curated query templates, 3 search engines.**

## Features

- Scope-aware query builder that correctly handles bare domains, subdomains, and scoped paths
- Priority and confidence ratings on every candidate, plus multi-tag vulnerability mapping (one functionality often maps to several vuln classes)
- Per-category manual testing checklists
- Focus filters by group, plus a favorites-only view
- Toggleable technology packs
- Custom category builder for target-specific functionality
- Configurable max-tabs limit so you never flood your browser
- Export to JSON, CSV, Markdown report, or plain text
- Fully client-side — no backend, no tracking, no build step

## Data & privacy

- Crawlspace never sends your target, your queries, or your custom categories anywhere. Every query is built in your browser and opened directly against the search engine you pick, enforced by `connect-src 'self'`.
- Favorites, your last-used scope, and custom categories are saved locally in `localStorage` so they carry over between visits on GitHub Pages and local servers.

## Running it locally / self-hosting

Crawlspace is a single static HTML file — no build step, no dependencies, no server.

```bash
git clone https://github.com/bhaktabsharma/Crawlspace-Attack-Surface.git
cd Crawlspace-Attack-Surface
# open the HTML file directly in a browser, or serve it:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`. To deploy your own copy, push it to any static host (GitHub Pages, Netlify, Vercel, S3) — there's nothing to configure.

## Responsible use

Crawlspace only builds search-engine queries — it doesn't scan or touch a target directly — but that doesn't make it exempt from scope rules. Only ever point it at:

- A target you have explicit written authorization to test (a bug bounty or VDP in scope)
- Your own applications or infrastructure
- A lab or intentionally vulnerable target you control

Nothing this tool surfaces is a confirmed vulnerability. Every candidate needs manual, authorized validation before you report it.

### ☕ Support This Project

If you find this project useful, consider supporting its development. Support is optional and helps maintain the project and create more free open-source cybersecurity and developer tools.

[![Buy Me a Coffee](https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png)](https://www.buymeacoffee.com/bhaktabsharma)

[Buy me a coffee](https://www.buymeacoffee.com/bhaktabsharma)

[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/bhaktabsharma)

## License

No license has been set yet. If you want others to be able to reuse or contribute to this project, add a `LICENSE` file (MIT is a common, permissive default for tools like this).

---

Built for triage, not reconnaissance. Pair it with your recon tool of choice, not instead of one.
