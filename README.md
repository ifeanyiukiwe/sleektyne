# Sleektyne Home Services

A fast, accessible website for a plumbing and heating business across Northumberland and Tyneside, built with Next.js, TypeScript and Tailwind CSS.

**Live site:** [sleektyne.vercel.app](https://sleektyne.vercel.app)

> **Portfolio demo.** Sleektyne is a fictional business. The phone number, reviews, accreditations and map location are samples for demonstration only.

![Sleektyne homepage](docs/hero.png)

---

## Why I built it

Trades customers usually arrive with one of two questions: _"Do you cover my area?"_ and _"How much will it cost?"_. They are often on a phone, and sometimes in an emergency. I wanted to build a site that answers both questions in seconds and turns a visitor into a quote request with as little effort as possible.

## Features

- **Postcode coverage checker.** Validates a UK postcode and tells the customer whether they are covered, in the extended area or outside it. It highlights the matching region and town, including districts shared by more than one town.
- **Search to quote in one step.** The homepage search and the service cards open the quote form with the service and postcode already filled in.
- **Accessible quote form.** Inline validation with clear, GOV.UK-style error messages linked to each field, and focus moved to the first error.
- **Emergency first.** A 24/7 call bar and click-to-call buttons are on every screen.
- **Brands marquee.** A scrolling list of supported brands with a pause button, and no motion for people who have turned on reduced-motion settings.
- **Footer map.** A Leaflet and OpenStreetMap map that only loads when the visitor scrolls near it.
- **Share preview.** Open Graph and Twitter metadata with a custom preview image for WhatsApp, LinkedIn and social links.

## Performance and accessibility

Lighthouse, mobile, on the live site:

![Lighthouse scores: Performance 98, Accessibility 100, Best Practices 100, SEO 100](docs/lighthouse.png)

|                     | Before   | After     |
| ------------------- | -------- | --------- |
| Performance         | 75       | 91–98     |
| Accessibility       | 95       | 100       |
| Best Practices      | 100      | 100       |
| SEO                 | 100      | 100       |
| Total Blocking Time | 1,200 ms | 60–320 ms |

**What I changed:**

- **Lazy-loaded the footer map** with `IntersectionObserver`. Leaflet was loading on page load even though the map sits in the footer, which caused most of the blocking time. It now loads only when the visitor scrolls within 300px of it.
- **Fixed a colour contrast failure** by adding a darker eyebrow colour that passes WCAG AA on tinted backgrounds.
- **Added a `<main>` landmark** so screen-reader users can jump straight to the content.

The site is built to **WCAG 2.1 AA**: semantic HTML, labelled form fields, visible focus states, screen-reader announcements for results and errors, and information that never relies on colour alone.

## Tech stack

| Area      | Tools                                 |
| --------- | ------------------------------------- |
| Framework | Next.js (App Router), React           |
| Language  | TypeScript                            |
| Styling   | Tailwind CSS v4                       |
| Map       | Leaflet, React Leaflet, OpenStreetMap |
| Icons     | Lucide                                |
| Hosting   | Vercel                                |

## Technical decisions

- **One fact in one place.** All business content (services, areas, reviews, brands) lives in `lib/site.ts`, so components stay simple and the data can later move to a CMS or API without rewriting the UI.
- **Postcodes stored at town level.** Each town lists its own postcode districts, so a district shared by two towns (for example NE12 or NE13) is matched correctly without duplicate data.
- **Logic kept separate from UI.** Postcode checking (`lib/coverage.ts`) and form validation (`lib/validateQuote.ts`) are plain TypeScript functions, which makes them easy to reuse and test.
- **URL parameters for pre-filling.** The quote form reads `?service=` and `?postcode=`, validates them against known values, then cleans the URL so a refresh starts fresh.
- **Server components by default.** Only interactive parts (the area finder, quote form, marquee and map) are client components, which keeps the JavaScript sent to the browser small.

## Getting started

Requires Node.js 20 or later.

```bash
git clone https://github.com/ifeanyiukiwe/sleektyne.git
cd sleektyne
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  components/      Page sections (Hero, Services, Areas, QuoteForm, Footer and more)
  layout.tsx       Root layout and metadata
  page.tsx         Home page
  opengraph-image.png
lib/
  site.ts          Business content and data
  coverage.ts      Postcode coverage checker
  validateQuote.ts Quote form validation
```

## What's next

- A **C# / .NET API** to receive quote requests, stored in a database and hosted on **Azure**
- An **admin dashboard** for the business to manage incoming leads
- **Automated tests** for the postcode checker and form validation

## Credits

- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Brand names are trademarks of their respective owners and are shown as text only

---

Built by **Ojo Ifeanyi Ukiwe**: [ifeanyiukiwe.com](https://ifeanyiukiwe.com) · [GitHub](https://github.com/ifeanyiukiwe)
