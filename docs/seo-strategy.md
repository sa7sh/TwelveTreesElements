# SEO strategy: Twelve Trees Elements

> **Update, 25 December 2026:** implemented on the existing pages only, with no new service or area pages. See [seo-implementation-report.md](seo-implementation-report.md) for what was done and what is still open. Section 8 below remains the Google Business Profile guide.

Prepared 25 December 2026 for https://twelvetreeselements.com/ and the new website in this repository.

**How to read the labels**

| Label | Meaning |
|---|---|
| **BUILD** | Can be done in the website code now |
| **INPUT** | Can be built, but needs facts, prices or photos from the studio first |
| **OUTSIDE** | Done outside the website (Google, hosting, reviews), by someone with account access |
| **ADVICE** | A judgement or ongoing habit, not a single change |

**What this is based on.** The live site's code, the new site's code and build, a web search for each keyword, five competitor pages and Google's own documentation. **What it does not include:** search volumes, current rankings, Search Console data, or speed scores (Google's PageSpeed service was over its daily limit). The searches were not made from Navi Mumbai, so local results, especially the map, will differ. Difficulty ratings are judgement, not tool scores.

No one can guarantee rankings. "Seven keywords we will rank for" should be treated as seven targets.

---

## 1. Fix these first

| # | Finding | Why it matters | Action |
|---|---|---|---|
| 1 | **All seven blog posts on the live site are set to `noindex`.** Google is told to leave them out of search. | They cannot rank at all. Google can only show the homepage and a leftover author page. | **OUTSIDE:** launch the new site, where all seven are indexable. If launch is more than a couple of weeks away, change the posts setting in Yoast SEO now. |
| 2 | The live homepage still shows template text: "Far far away, behind the word mountains…", made-up team members and made-up testimonials. | Damages trust with visitors and gives Google meaningless content. | **OUTSIDE:** remove from WordPress now. The new site does not have it. |
| 3 | The live site is one page trying to rank for everything. | Six of the seven keywords have no suitable page. | **BUILD:** pages in section 3. |
| 4 | The new site's estimate calculator uses **placeholder prices** and will be indexable at launch. | Publishing made-up prices is misleading, and "cost" is one of the seven targets. | **INPUT:** confirm rates. Until then, keep the page out of Google and off the live site. |
| 5 | The author page on the live site is indexable, and its address contains the studio's email name. | Worthless in search, and exposes the login name. | **BUILD:** redirect it to `/about`. **OUTSIDE:** disable author archives in Yoast until launch. |
| 6 | The new homepage's main heading and introduction never say "interior designer" or "Navi Mumbai" clearly. | The strongest page does not state what it is about. | **BUILD:** section 5.1. |

---

## 2. Search intent

| Keyword | What the searcher wants | Who appears in search | Difficulty | Value of an enquiry |
|---|---|---|---|---|
| Luxury interior designer in Navi Mumbai | To shortlist a studio. Wants to see work, taste and process | HomeLane, Interior Company, IndiaMART, Houzz | High | Very high |
| Interior designer in Vashi | Someone nearby to call or visit. Google usually answers this with a map | HomeLane's Vashi page, RealEstateIndia, small local firms | Medium. **Best opportunity:** the studio is actually there | High |
| Turnkey interior designer Mumbai | One team for design and execution. Compares scope and responsibility | IndiaMART, Houzz, small contractors | Medium to high | Very high |
| Interior designer in Kharghar | Same as Vashi, from people moving into new flats | HomeLane's Kharghar page, directories, local blogs | Medium | High |
| 3 BHK interior design cost Navi Mumbai | A realistic number and what changes it. Still researching | navimumbai.com, NoBroker, Asian Paints, Livspace, DesignCafe | Medium to high | Medium now, high later |
| Villa interior designer Mumbai | A designer with proven large-home work | Livspace, IndiaMART, architecture magazines | High | Very high, few searches |
| Modular kitchen designer Navi Mumbai | A kitchen supplier or designer, with price and photos | HomeLane, IndiaMART, Asian Paints Sleek | High | Medium |

**What this means**

- National brands win on size. They cannot match a real Vashi studio, named local projects or honest detail. HomeLane's Vashi page promotes its **Borivali** centre, and its Vashi and Kharghar pages have the same headings with the place name swapped.
- Do not copy that approach. Google's spam policy names near-identical pages made for similar searches as doorway abuse. A large brand may get away with it, a small studio should not risk it.

---

## 3. Keyword map

One main keyword per page, and one page per main keyword.

| Main keyword | Page | Type | Status |
|---|---|---|---|
| Luxury interior designer in Navi Mumbai | `/` | Homepage | Exists: **BUILD** changes |
| Interior designer in Vashi | `/interior-designer-vashi` | Location (real studio) | New: **BUILD**, better with **INPUT** |
| Turnkey interior designer Mumbai | `/services/turnkey-interior-design` | Service | New: **BUILD** |
| Interior designer in Kharghar | `/interior-designer-kharghar` | Location (area served) | New: **INPUT**, needs local proof |
| 3 BHK interior design cost Navi Mumbai | `/blog/3-bhk-interior-design-cost-navi-mumbai` | Guide, linked to `/estimate` | New: **INPUT**, needs real prices |
| Villa interior designer Mumbai | `/services/villa-interior-design` | Service | New: **INPUT**, needs villa work |
| Modular kitchen designer Navi Mumbai | `/services/modular-kitchen-design` | Service | New: **BUILD**, photos exist |

These are landing pages for search. The menu can stay as it is, and Services can stay on the About page.

### Preventing pages from competing with each other

| Overlap | Rule |
|---|---|
| Homepage and the blog posts "How to choose…" and "Why hiring a luxury interior designer in Navi Mumbai…" | Posts answer *how* and *why*. Each links to the homepage with "luxury interior designer in Navi Mumbai". |
| Homepage and `/work/residential` | Residential targets "residential interior design" and shows projects. It does not target "luxury interior designer". |
| Villa page and the villa ideas post | The page is for hiring, the post is for ideas. Post links to page. |
| Turnkey page and the "Why turnkey…" post | The page covers scope and process for Mumbai. The post stays on benefits. Post links to page. |
| Cost guide and `/estimate` | The guide explains prices and targets the keyword. The calculator targets "interior design cost calculator". They link to each other. |
| Vashi and Kharghar | Different projects, questions and photos. If a page still makes sense after swapping the place name, it is not ready. |
| Homepage and `/about` | About targets the studio's name. Its heading should stop competing for "interior ideas Mumbai". |

---

## 4. Titles, descriptions and keywords

| Page | Title | Meta description |
|---|---|---|
| `/` | Luxury Interior Designer in Navi Mumbai \| Twelve Trees Elements | Luxury interior design studio in Vashi, Navi Mumbai. Homes and commercial spaces, from first concept to turnkey execution. View our work and get in touch. |
| `/interior-designer-vashi` | Interior Designer in Vashi, Navi Mumbai \| Twelve Trees Elements | Meet an interior design studio based in Vashi. Apartments, renovations, offices and restaurants, designed and executed locally. Arrange a studio visit. |
| `/services/turnkey-interior-design` | Turnkey Interior Designer in Mumbai \| Twelve Trees Elements | Design, materials, civil work, electrical, furniture and handover managed by one team. See what our turnkey interiors in Mumbai and Navi Mumbai include. |
| `/interior-designer-kharghar` | Interior Designer in Kharghar \| Twelve Trees Elements | Interior design for Kharghar apartments and homes by a Navi Mumbai studio: space planning, storage, kitchens and turnkey execution. Discuss your flat. |
| `/blog/3-bhk-interior-design-cost-navi-mumbai` | 3 BHK Interior Design Cost in Navi Mumbai: A Clear Guide | What a 3 BHK interior costs in Navi Mumbai, room by room: what changes the price, what quotes leave out, and how to plan a realistic budget. |
| `/services/villa-interior-design` | Villa Interior Designer in Mumbai \| Twelve Trees Elements | Villa and bungalow interiors in Mumbai and Navi Mumbai, planned floor by floor: layouts, stairs, lighting, materials, custom furniture and execution. |
| `/services/modular-kitchen-design` | Modular Kitchen Designer in Navi Mumbai \| Twelve Trees Elements | Modular kitchens designed around how you cook: layout, storage, finishes and hardware, made and installed for Navi Mumbai homes. See our kitchens. |

Google often rewrites titles and descriptions. Descriptions influence clicks, not rankings.

| Page | Secondary keywords (use only where they read naturally) |
|---|---|
| Homepage | interior design studio Navi Mumbai, luxury home interiors, residential and commercial interior designers |
| Vashi | interior design studio in Vashi, flat renovation Vashi, office interior designer Vashi, interior designers near Sanpada and Turbhe |
| Turnkey | turnkey interior contractor Mumbai, end-to-end interior design, design and build interiors |
| Kharghar | 2 BHK and 3 BHK interior design Kharghar, flat interiors Kharghar, home interior designers near Kharghar |
| 3 BHK cost | 3 BHK interior budget, interior cost per sq ft Navi Mumbai, 3 BHK full home interior price |
| Villa | bungalow interior designer Mumbai, luxury villa interiors, duplex interior design |
| Kitchen | L-shaped, parallel and U-shaped modular kitchen, small kitchen design, kitchen renovation Navi Mumbai |

---

## 5. Page outlines

### 5.1 Homepage: BUILD

The design stays the same, only the words change.

- **H1:** Luxury interiors in Navi Mumbai, designed around you
  - Now: "Thoughtfully designed spaces, distinctly yours." This can become the line underneath.
- **H2:** An interior design studio in Vashi
- **H2:** Homes and commercial spaces we have designed
- **H2:** What we do
  - **H3:** Turnkey interiors / Modular kitchens / Villas / Bespoke furniture (each links to its page)
- **H2:** Three stages, from first conversation to finished space
- **H2:** Tell us about the space you have in mind

### 5.2 Vashi: BUILD, better with INPUT

- **H1:** Interior designer in Vashi
- **H2:** Visit our Vashi studio (address, map link, photos of the studio)
- **H2:** What we design in and around Vashi
  - **H3:** Apartments and renovations / Offices and shops / Restaurants and salons
- **H2:** Renovating an older Vashi flat (plumbing, wiring, storage, society permissions)
- **H2:** Projects nearby
- **H2:** Questions people ask

**Needed:** studio photos, opening hours, and which projects are in or near Vashi.

### 5.3 Turnkey: BUILD

- **H1:** Turnkey interior design in Mumbai and Navi Mumbai
- **H2:** What turnkey includes
  - **H3:** Design and 3D views / Materials and finishes / Civil, electrical and plumbing / Lighting, flooring and ceilings / Furniture and installation
- **H2:** What is not included (be specific: this builds trust and few competitors say it)
- **H2:** How a turnkey project runs
- **H2:** Turnkey, consultancy or a partial project: which suits you? (comparison table)
- **H2:** Projects we have completed
- **H2:** Common questions

**Needed:** what is excluded, payment stages, typical timelines, any warranty.

### 5.4 Kharghar: INPUT

- **H1:** Interior designer in Kharghar
- **H2:** Interiors for Kharghar apartments
  - **H3:** 2 BHK layouts / 3 BHK layouts / Larger homes
- **H2:** Taking possession of a new flat: what to plan first
- **H2:** A project in or near Kharghar
- **H2:** How we work from our Vashi studio
- **H2:** Common questions

**Do not publish without at least one real Kharghar project, or first-hand local detail.** Never suggest there is a Kharghar office.

### 5.5 3 BHK cost guide: INPUT

- **H1:** How much does 3 BHK interior design cost in Navi Mumbai?
- **H2:** The short answer (range and carpet area in the first lines)
- **H2:** Cost by finish level (essential, premium, luxury table)
- **H2:** Cost room by room
  - **H3:** Kitchen / Living and dining / Bedrooms and wardrobes / Bathrooms
- **H2:** What pushes the price up or down
- **H2:** What quotes often leave out
- **H2:** A worked example
- **H2:** Get a range for your own home (calculator)
- **H2:** Common questions

Published figures disagree widely: one local guide says ₹6 to 18 lakh for Navi Mumbai, Asian Paints ₹15 to 20 lakh or more for a flat in Mumbai. Real figures from the studio's own quotes, with the date and what they include, would be more useful than either. Do not reuse the calculator's placeholder numbers.

### 5.6 Villa: INPUT

- **H1:** Villa interior design in Mumbai and Navi Mumbai
- **H2:** How planning a villa differs from an apartment
  - **H3:** Connecting the floors / Double-height spaces and light / Indoor to outdoor / Guests, staff and parents
- **H2:** Materials that handle sun and monsoon
- **H2:** Our villa work
- **H2:** From first site visit to handover
- **H2:** Common questions

None of the four homes in the portfolio is recorded as a villa. Without a real one, publish it as a description of the service, make no claim of past villa work, and expect it to rank weakly.

### 5.7 Modular kitchen: BUILD

- **H1:** Modular kitchen design in Navi Mumbai
- **H2:** Kitchens we have designed (The Refined Abode and The Timeless Residence)
- **H2:** Which layout fits your kitchen?
  - **H3:** L-shaped / Parallel / U-shaped / Straight / Island
- **H2:** Cabinets, shutters and worktops compared (honest table: moisture, heat, care, cost level)
- **H2:** Planning for Indian cooking (chimney, wet and dry areas, masala and grain storage)
- **H2:** From measuring to installation
- **H2:** Common questions

**Needed:** whether kitchens are made in-house or by a partner, brands used, any warranty.

### Common questions to answer on the pages

- Do you take on a single room, or only full homes?
- Can I hire you for design only and use my own contractor?
- What happens if the cost changes during the work?
- How long does a 3 BHK take? **INPUT**
- Is there a consultation fee? **INPUT**

---

## 6. Content gaps

| Gap | Why it matters | Label |
|---|---|---|
| No service pages. Footer service links mostly go to the About page | Nothing for Google to rank for turnkey, villa or kitchen | **BUILD** |
| Projects have no location, home type, size, year or scope | This is the strongest proof a studio has. Large brands use generic photos | **INPUT** |
| All homes share one page | Give each project its own page, such as `/work/residential/the-refined-abode`, once details exist | **INPUT** |
| No real client reviews | Affects enquiries and local ranking | **OUTSIDE** |
| No named founder or team | Visitors want to know who they are hiring | **INPUT** |
| No price information | A target keyword, and the first question most people have | **INPUT** |
| About page says "leading luxury interior designers" | Not supported by any evidence shown. Replace with a plain statement | **BUILD** |
| Live site's counters show 20 and 1375 for years and projects | Do not carry these over unless the studio can prove them | **INPUT** |

---

## 7. Internal links

All **BUILD**, once the target pages exist.

| From | To | Link text |
|---|---|---|
| Homepage "What we do" | Each service page | Turnkey interiors, Modular kitchens, Villas |
| Footer: Turnkey Design & Execution | Turnkey page | (same text) |
| Footer: Studio address | Vashi page | Our Vashi studio |
| Kitchen photos on `/work/residential` | Kitchen page | See how we design kitchens |
| "Why turnkey…" post | Turnkey page | what our turnkey service includes |
| Villa ideas post | Villa page | villa interior design |
| 2 BHK ideas post | Kitchen page, cost guide | modular kitchen design, what a home interior costs |
| "How to choose…" and "Why hiring…" posts | Homepage | luxury interior designer in Navi Mumbai |
| Cost guide | `/estimate`, kitchen and turnkey pages | get a range for your home |
| `/estimate` | Cost guide | how these costs are worked out |
| Vashi and Kharghar | Relevant projects and services, and each other once | natural wording |

Use varied, natural link text. Two or three useful links per article is enough.

---

## 8. Local SEO

For "in Vashi" and "in Kharghar", the Google Business Profile may matter more than the website. Google says local results are based mainly on **relevance, distance and popularity**.

I could not confirm whether the studio already has a profile. Check this first.

**Everywhere: OUTSIDE**

1. Claim or create **one** profile, at the real Vashi address. Google allows one profile per real location, with a service area. Do not create a Kharghar profile or use a virtual office.
2. Main category: Interior designer. Add only services actually offered.
3. Service area: Vashi, Kharghar, Navi Mumbai, and the parts of Mumbai actually served.
4. Use exactly the same name, address and phone everywhere. The brief says "12 Tree Elements" and the website says "Twelve Trees Elements". Choose one, normally the name on the signboard.
5. Settle the address wording: it currently says both Turbhe and Vashi. Add the PIN code.
6. Add real photos of the studio and finished work regularly.
7. Ask every genuine client for a review after handover. Never offer rewards, write them yourself, or ask only happy clients. Reply to all.
8. Create matching listings on Houzz India, Justdial and IndiaMART. Skip bulk directory packages.

| Area | Website | Outside the website |
|---|---|---|
| Navi Mumbai | Homepage, service pages, cost guide | Business Profile, Houzz, local press or suppliers linking to projects |
| Vashi | Vashi page with map link, studio photos and hours | Studio visits and reviews. Clients may mention the area in their own words |
| Kharghar | Page only when there is a real project | Service area only. Being further away makes the map harder, so rely on the page and the cost guide |

---

## 9. Blog topics

In order of likely enquiries. Studio experience should be in every one.

| # | Topic | Leads to | Label |
|---|---|---|---|
| 1 | 3 BHK interior design cost in Navi Mumbai | Estimate | **INPUT** |
| 2 | Modular kitchen cost: what changes the price | Kitchen page | **INPUT** |
| 3 | How to compare interior design quotes line by line | Turnkey page | **BUILD** |
| 4 | Just got possession? Interior checklist for a new flat | Kharghar page | **BUILD** |
| 5 | Renovating an older Navi Mumbai flat: what to check before you start | Vashi page | **INPUT** |
| 6 | Turnkey or separate contractors: who is responsible for what | Turnkey page | **BUILD** |
| 7 | How long does a 3 BHK interior take, week by week | Contact | **INPUT** |
| 8 | Kitchen materials for Mumbai humidity: plywood, MDF, acrylic, laminate | Kitchen page | **BUILD** |
| 9 | Housing society rules for interior work: what to ask first | Vashi and Kharghar | **INPUT** |
| 10 | Project story: how one of our homes was designed | Project page | **INPUT** |

One strong article a month is better than four thin ones. Update the "2026 trends" post for 2027 at the **same address** rather than writing a second one: its address contains 2026, so keep the title honest about the update date.

---

## 10. Structured data (schema)

| Type | Now | Next | Label |
|---|---|---|---|
| LocalBusiness | Homepage has `ProfessionalService`, a type of LocalBusiness, with address and phone | Repeat on the Vashi page with the same ID. Add PIN code, map position and hours once confirmed | **INPUT** |
| Organization, WebSite | On every page | Keep | Done |
| BreadcrumbList | On inner pages | Add to new pages | **BUILD** |
| Service | On the three work categories | Add to turnkey, villa and kitchen pages | **BUILD** |
| BlogPosting | On all posts | Add a real named author when agreed | **INPUT** |
| FAQPage | None | Optional, low priority | **ADVICE** |
| Review, AggregateRating | None | Do not add for the studio's own reviews: Google does not show stars for a business's reviews of itself | **ADVICE** |

**About FAQ schema:** Google stopped showing FAQ rich results on 7 May 2026. Questions and answers are still worth having for readers, but the markup no longer gives extra space in results.

Example for the turnkey page:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://twelvetreeselements.com/services/turnkey-interior-design#service",
  "name": "Turnkey interior design and execution",
  "serviceType": "Turnkey interior design",
  "url": "https://twelvetreeselements.com/services/turnkey-interior-design",
  "provider": { "@id": "https://twelvetreeselements.com/#business" },
  "areaServed": [
    { "@type": "City", "name": "Mumbai" },
    { "@type": "City", "name": "Navi Mumbai" }
  ]
}
```

---

## 11. Technical SEO

| Area | New site now | Recommendation | Label |
|---|---|---|---|
| Indexing | Complete HTML for every page. Test address is blocked from Google | Check in Search Console after launch | Done, then **OUTSIDE** |
| Canonical addresses | One per page, without `www` | Make `www` redirect to the non-`www` address on Vercel | **OUTSIDE** |
| Sitemap | Created at each build, with images. Build stops if an address is wrong | New pages must be added to the same route list. Submit after launch | Done, then **OUTSIDE** |
| robots.txt | Allows everything except `/api/` and names the sitemap | No change | Done |
| Old addresses | All old blog addresses redirect | Add the author page and the old feed | **BUILD** |
| JavaScript | One file, about 186 KB compressed, for all pages | Split by page so each loads only what it needs | **BUILD** |
| Images | Modern format, several sizes | Check the largest files (270 to 465 KB) are not sent to phones | **BUILD** |
| Fonts | Four families from Google Fonts | Host them on the site and drop unused weights | **BUILD** |
| Mobile | All 15 pages checked at 13 screen sizes, simulated only | Check on one real Android phone and one iPhone | **OUTSIDE** |
| Headings | Footer headings repeat on every page as H2 | Change to normal text with the same look | **BUILD** |
| Language | Page language is `en`, schema says `en-IN` | Use `en-IN` for both | **BUILD** |

**Core Web Vitals targets,** for at least 75% of visits: main content visible within 2.5 seconds (LCP), response to taps within 200 ms (INP), layout shift below 0.1 (CLS). The live WordPress homepage loads 42 stylesheets and about 40 scripts, so the new site should be lighter, but neither has been measured here. Speed helps mainly when competing pages are equally good. It does not replace content.

### Launch day: OUTSIDE

1. Export current Search Console data so there is a "before" to compare with.
2. Point the domain to the new site, and check `www` redirects.
3. Open each old blog address and confirm it reaches the new article.
4. Submit the new sitemap, then request indexing for the homepage and new pages.
5. Send a test enquiry and confirm it arrives.

---

## 12. Order of work

| Stage | What | Needs from the studio |
|---|---|---|
| **1. Now** | Homepage wording, About claim, redirects, footer headings, language | Approval of the new homepage heading |
| **2. First pages** | Turnkey, kitchen and Vashi pages, with links and schema | Quick fact check |
| **3. Launch** | Move the domain, Search Console, Business Profile | Account access, confirmed estimate prices |
| **4. Proof** | 3 BHK cost guide, project details, reviews | Real prices and project facts |
| **5. Expand** | Kharghar and villa pages, one article a month | Real projects of each kind |

**Most realistic early wins:** Vashi first, then turnkey and the 3 BHK guide. Luxury, villa and kitchen will take longer because large brands and directories are established there. New pages usually need months, not weeks.

### What to measure

- **Enquiries by page:** contact form, calls, WhatsApp and estimate requests. This is the main measure. It needs analytics on the new site: **INPUT** (consent and account).
- **Search Console:** impressions, clicks and average position for the seven keywords and their page. Two pages swapping for one keyword means they are competing.
- **Business Profile:** calls, direction requests and new reviews.

### Facts needed from the studio

1. Exact business name, address with PIN code, opening hours.
2. For each project: area, type of home, size, year, scope, and permission to publish.
3. Any completed projects in Kharghar, and any villas.
4. Real price ranges for a 3 BHK and a kitchen, and what they include.
5. Typical timelines, what turnkey excludes, any warranty.
6. Who makes the kitchens.
7. Founder's name and title.
8. Access to Search Console and the Business Profile.

---

## Sources

- Google: [spam policies, doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies), [documentation updates, FAQ removal](https://developers.google.com/search/updates), [LocalBusiness data](https://developers.google.com/search/docs/appearance/structured-data/local-business), [local ranking](https://support.google.com/business/answer/7091), [Business Profile rules](https://support.google.com/business/answer/3038177)
- Competitors: [HomeLane Vashi](https://www.homelane.com/cities/interior-designers-mumbai/vashi), [HomeLane Kharghar](https://www.homelane.com/cities/interior-designers-mumbai/kharghar), [HomeLane kitchens](https://www.homelane.com/interior-design/modular-kitchen-design/navi-mumbai), [Interior Company](https://www.interiorcompany.com/in/interiors/navi-mumbai)
- Costs: [navimumbai.com](https://navimumbai.com/interior-design-navi-mumbai-cost/), [Asian Paints Beautiful Homes](https://www.beautifulhomes.asianpaints.com/blogs/interior-design-cost-per-square-foot-in-mumbai.html)
