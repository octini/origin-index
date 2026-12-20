# Origin Index — Design Proposal

> A pocket field guide to the 2024 backgrounds & origin feats sheet, wearing Trio + Punch.

Status: Design proposal (v0.2 — post-Impeccable revision) · Date: 19 December 2026 · Prototype: `proposal/index.html` · Design system: Trio + Punch v1.3.0 · Impeccable critique (19 Dec 2026): 33/40 Good; all P1/P2 + minor recommendations applied

## 1. The short version

Origin Index turns the 2024 D&D backgrounds and origin feats spreadsheet into a fast, warm reference for character creation at session zero. Instead of scrolling a grid, a player opens a pocket field guide: every background becomes an index card showing its sourcebook, its three abilities, its origin feat, its two skills, and its tool — searchable, filterable, and comparable in seconds.

The concept is a modern field guide / index-card catalogue on warm cream paper — not a dark fantasy tome. There are three routes in, matching how tables actually talk: start from a **background** you have in mind, work backward from an **origin feat** you want, or start from the **three abilities** you want to boost. All three routes lead to the same 51 rows.

The site is built on Trio + Punch unchanged: warm paper, plum ink, one coral punch, periwinkle and mint supports, Bricolage Grotesque for display and Inter for body text. Actions speak punch (coral buttons, ink frames, small hard shadows); long-form data speaks quiet (hairline cards, the table, the modal). The three sourcebooks are coded with the design system's fixed data roles — data-1, data-2, data-3 — used only as a card spine and a dot, always with the book's name printed beside it.

The prototype was run through the Impeccable skill — an independent design review plus a manual detector-equivalent pass against its 60-rule registry — scoring **33/40 (Good)**. Every priority fix and minor polish item was then applied: lookup state is URL-backed with shareable deep links, Feats cards are chips-first with labeled Rules disclosures and inline search, Backgrounds defaults to A–Z with a visible Sort control, source labels travel with every chip and dot, and the dialog and overview received the polish described below.

Deliverables in this proposal package:

- Interactive prototype: `proposal/index.html` (single self-contained page; open it in any browser)
- Preview screenshots: `proposal/preview/`
- This document: `DESIGN_PROPOSAL.md`

## 2. What's in the sheet (data audit)

The sheet was audited from its CSV export (51 data rows, 11 columns). Verified figures:

| Measure | Count |
| --- | --- |
| Backgrounds | 51 |
| Sourcebooks | 3 — Player's Handbook 16 · Heroes of Faerûn 18 · Eberron: Forge of the Artificer 17 |
| Distinct origin feats | 33 — General 12 (PHB) · Faction & setting 8 (Heroes of Faerûn) · Dragonmarks 13 (Eberron: Forge of the Artificer: Aberrant Dragonmark + 12 marks) |
| Feats on more than one background | 10 — Skilled 5 · Alert 4 · Lucky 4 · Tough 3 · Healer, Crafter, Magic Initiate (Wizard), Magic Initiate (Druid), Savage Attacker, Mark of Shadow 2 each |
| Feats spanning multiple books | 9 of the 10 above; Mark of Shadow repeats twice inside Eberron: Forge of the Artificer |
| Ability triples | 20 of 20 possible triples appear; max 4 backgrounds share one triple (DEX/CON/INT, DEX/WIS/CHA, CON/INT/WIS) |
| Ability appearances | STR 22 · DEX 26 · CON 25 · INT 27 · WIS 26 · CHA 27 |
| Skills | 18 distinct (all 18 D&D skills appear) |
| Tools | 20 distinct entries (specific kits plus generic “one kind of…” choices) |
| Feat descriptions | 33 of 33 from 5e.tools 2024 entries (31 unique entries; the three Magic Initiate variants share one). Cards lead with count + source-labeled chips; the full verbatim text and link live in a labeled Rules disclosure; the background detail shows the full text inline |

Observations & display normalizations:

- Abilities are eligibility triples, not exact bonuses. Per the 2024 rule, a player increases one of the three listed abilities by 2 and another by 1 — or all three by 1. The site shows eligibility and states the rule; it never invents exact values.
- Default browse order is A–Z by background name (Aberrant Heir → Zhentarim Mercenary); the `No. XX` label remains the sheet row number (Acolyte is No. 01). Sorting is exposed in both Cards and Table views.
- Generic tool entries (“One kind of gaming set”, “One kind of musical instrument”, …) are intentional sheet content and are preserved as-is.
- Display normalizations are approved and applied in display only — the raw CSV stays untouched and embedded verbatim in the prototype:
  - “Investigaiton” → “Investigation” (House Agent's skill list)
  - “One kind of artisan's Tools” → “One kind of Artisan's Tools” (casing)
  - “Heroes of Faerun” → “Heroes of Faerûn” (source display name)
  - Raw “Forge of the Artificer” → display “Eberron: Forge of the Artificer” (official title; the raw CSV cell and its mapping stay as-is, short code FotA unchanged)
- Magic Initiate (Cleric), (Druid), and (Wizard) are treated as three separate feats, exactly as they appear in the sheet.
- Terminology: the site uses “origin feats” throughout (confirmed in review).
- Feat descriptions come from 5e.tools' 2024 entries (sources XPHB / FRHoF / EFA), used verbatim: feat cards lead with the granting count and source-labeled background chips, then a labeled, collapsed `Rules` disclosure holding the full verbatim text (prerequisites shown muted) and a “Read on 5e.tools” link; the background detail shows the full verbatim text inline. Every feat links to its 5e.tools entry, opening in a new tab with an accessible “(opens in a new tab)” note. The three Magic Initiate variants share one 5e.tools entry and URL.

## 3. Who it's for & jobs to be done

For players (and DMs) building or checking a 2024 character, usually at session zero or between sessions:

- **Choosing a background at session zero** — browse or search all 51 backgrounds, filter by book, ability, skill, or tool, and open a card to see everything at a glance.
- **Working backward from a feat** — find every background that grants a wanted origin feat (e.g. every background that grants Lucky or a Mark of Shadow). Each feat card's Rules disclosure carries the full 5e.tools text.
- **Starting from a desired ability triple** — pick the three abilities to boost and see every matching background; all 20 triples are covered, so an answer always exists.
- **Checking and optimising with the table view** — a sortable, side-by-side grid for comparing rows without opening cards one by one.

Non-goal: this is not a full character builder or a rules compendium. It is a lookup and comparison tool for one sheet.

## 4. The idea: a pocket field guide

Backgrounds are treated as index cards in a catalogue drawer. Signature motifs:

- A 4px source-colour spine along the top of each card — one colour per sourcebook, always paired with the printed book name and an 8px dot.
- A six-pip ability strip on every card: STR through CHA, with the background's three abilities filled in ink and the rest quiet.
- A source badge plus a catalogue number (“No. 01 / 51”) anchoring each card.
- One coral primary in the hero (“Browse backgrounds”); the search submit is a quiet secondary action.
- A coral “2024” seal sticker on the hero specimen card — the one playful sticker in an otherwise restrained system.
- The three ways in as editorial FeatureRows-style hairline rows — text links, no icon tiles, no numbered labels.
- A quiet “2024 rule” callout marked by a coral dot (no side stripe), next to an annotated anatomy card whose five coral numbered callouts match the numbered legend (“How to read a card”).
- A subtle dot grid behind the hero specimen stack, masked to fade at the edges.
- Source labels on everything: full book names in badges and the Feats legend, short codes (PHB · HoF · FotA) on every chip.

The tone is editorial, not kitsch: no dice, no emoji, no parchment texture. Voice traits are plain, direct, quietly warm, and occasionally punchy — sample headlines: “Find your origin.”, “Start where your table starts.”, “Anatomy of an origin.”

## 5. Information architecture & routes

The prototype is a single HTML file with hash-routed views; production maps each view to a real route:

| Prototype hash route | Production route | Purpose |
| --- | --- | --- |
| `#/` | `/` | Overview — hero, search, stats, three ways-in rows, card anatomy |
| `#/backgrounds` | `/backgrounds` | Directory — cards/table with search, filters, and sort |
| `#/backgrounds/<slug>` (dialog) | `/backgrounds/[slug]` | Background recipe card (production page; the dialog stays for quick view from Feats/Abilities) |
| `#/feats` | `/feats` | Origin feat index — every feat with its granting backgrounds |
| `#/abilities` | `/abilities` | Ability-triple picker — matches for a chosen triple |
| anything else | 404 | Not-found recovery view — unknown routes and background slugs |

**URL-backed state (prototype):** `#/backgrounds?q=&source=&abilities=&view=table&sort=<key>-<asc|desc>` (defaults omitted — A–Z `name-asc` is the implicit default), `#/backgrounds/<slug>` opens the detail dialog (card clicks push history so Back closes it; a direct deep link closes by replacing to the directory; related-background switches replace in place), `#/feats?q=&cat=`, `#/abilities?abilities=`. Unknown routes and slugs render a friendly not-found view with recovery links.

Navigation is consistent everywhere: Overview, Backgrounds, Origin feats, Abilities — in a sticky header on all views, with the footer carrying the unofficial fan-content disclaimer and a link to the source spreadsheet.

## 6. Screen-by-screen

### Overview (`#/`)

- Hero split: eyebrow “2024 backgrounds & origin feats”, display headline “Find your origin.”, lede, and a search form. Submitting a search (or using the “Try Alert / Stealth / gaming set” examples) resets any directory filters, carries the query into the Backgrounds directory, and navigates there. The search submit is a quiet secondary button with a search icon — “Browse backgrounds” is the hero's only coral primary.
- Right column: a pinned specimen stack — two decorative back cards (Harper; House Cannith Heir) behind a live, clickable Acolyte specimen card with the coral 2024 seal. Opening it shows the detail dialog. Its title is a paragraph, not a heading, so the page outline stays h1 → section h2s.
- Stats strip, computed from the data: 51 backgrounds · 33 origin feats · 3 sourcebooks · 20 ability triples.
- “Three ways in”: three editorial hairline rows (FeatureRows-style) — a muted eyebrow label (By background / By feat / By ability), an h3, muted copy, and a text link with arrow. No cards, icon tiles, or numbered labels.
- Anatomy section: an annotated Harper card with five coral numbered callouts, a matching numbered legend (“How to read a card”), and a quiet “The 2024 rule” callout (coral dot eyebrow, no side stripe) explaining +2/+1 or +1/+1/+1.

### Backgrounds directory (`#/backgrounds`)

- A quiet control panel: search field with icon and clear button; a visible Sort select (Name A–Z/Z–A, Sourcebook, Origin feat, Skills, Tool) that works in both Cards and Table views; a Cards/Table segmented toggle; source filter pills (All sources, Player's Handbook, Heroes of Faerûn, Eberron: Forge of the Artificer) with colour dots; ability filter chips (STR–CHA, AND logic — “shows backgrounds that include every ability you select”) with check marks when pressed. All of it URL-backed (`?q=&source=&abilities=&view=&sort=`; the A–Z default `name-asc` is omitted).
- A live results line (“Showing N of 51 backgrounds.”), a plain-language summary of active filters, and a Clear filters button that appears only when filters are active. Clearing filters keeps the current sort and layout.
- Default order is alphabetical by background name (Aberrant Heir → Zhentarim Mercenary) in both views; the card's `No. XX` remains the sheet row number.
- Card view: quiet hairline cards (spine, badge + number, title button that stretches over the whole card, pips, feat, skill chips, tool, “Open card” cue). The whole card is clickable; focus rings the card.
- Table view: a real table with a screen-reader caption, a focusable scroll region for narrow screens, sortable headers (Background, Source, Origin feat, Skills, Tool) with directional arrow icons — the Background header carries `aria-sort="ascending"` by default — `aria-sort` on the active column only, a shared polite sort status that lives outside the table area (so it announces in Cards view too), and a “Scroll sideways” hint on narrow screens (< 61rem).
- Empty state when nothing matches, with a Clear filters action; clearing returns focus to the search field.

### Background detail (dialog)

- Deep-linkable at `#/backgrounds/<slug>`: card clicks push a history entry (Back closes the dialog and refocuses the opener card); opening a direct deep link and closing replaces to the plain directory; “Also granted by” switches replace the URL in place. Escape, backdrop click, and both close buttons all unwind the same way.
- A quiet native modal: sticky header (source spine above it; badge + “No. 07 of 51”, h2 title, 44px close button) that stays pinned while the body scrolls. The title receives focus on open — initial load, card click, and related switches alike.
- Real section headings, no skipped levels: h3 Ability scores (full names, +2/+1 rule note, large pips), h3 Origin feat, h4 Also granted by, h3 Skill proficiencies, h3 Tool proficiency.
- A quiet feat block (hairline inside the quiet modal) carrying the feat's full 5e.tools description — prerequisites shown muted — followed by a “Read on 5e.tools” link opening in a new tab; plus “Also granted by” cross-links (source-dotted, short-coded, full-name accessible labels) to every other background granting the same feat. Unique feats say so plainly.
- Skill proficiencies and tool proficiency side by side; a source footer line.
- A sticky bottom action bar (Copy summary / Close / live status) that never scrolls away. “Copy summary” copies a plain-text recipe (name, source, abilities with the +2/+1 note, feat, skills, tool); if the clipboard is unavailable, a readonly summary textarea appears with the text pre-selected for manual copying. The scroll region contains overscroll.

### Origin feats (`#/feats`)

- A quiet panel: inline search (matches feat names, rules text, category labels, and granting backgrounds; URL-backed via `?q=&cat=`), category pills with live counts (All feats 33 · General 12 · Faction & setting 8 · Dragonmarks 13), and a sourcebook legend (dot + full name + short code for each of the three books).
- Alphabetical groups with a one-line description each. Feat cards lead with the name and granting count, then one chip per granting background — source dot, name, and visible short code (`· PHB` / `· HoF` / `· FotA`) with a full-name accessible label — opening that background's dialog. A labeled, collapsed native `Rules` disclosure per card holds the full verbatim 5e.tools text (prerequisites muted) and the “Read on 5e.tools ↗” link.
- The grid does not stretch shorter cards; an empty state covers searches with no matches.
- A note that the three Magic Initiate variants count as separate feats, as in the sheet (they share one 5e.tools entry).
- Categories are deliberately **not** colour-coded (see §7): data-1/2/3 encode sourcebooks only.

### Abilities (`#/abilities`)

- Eyebrow “Pick three”, h1 “Abilities”. Six large toggles (STR Strength … CHA Charisma). Pressed abilities fill ink with a check and `aria-pressed`; after three are picked the rest disable until one is deselected — disabled toggles stay fully legible (muted text, no faded opacity). Picks are URL-backed (`?abilities=STR,DEX,CON`).
- One combined live status announces progress and, at three picks, the verdict in a single sentence (“3 of 3 picked. 2 backgrounds include Strength, Dexterity, Constitution.”); a plain visible line repeats the match count. Clear picks returns focus to the first toggle.
- Prompt state while fewer than three are picked (“Pick one more ability.”) above the usual background cards. All 20 triples match at least one background.

### Not found (any unknown route or slug)

- A recovery view in the same quiet style: “Page not found” for unknown paths, “Background not found” for unknown slugs, each with Browse backgrounds / Browse origin feats / Back to overview actions. The primary nav correctly shows no current page here.

### Navigation & footer naming

- Primary nav (4 links): Overview · Backgrounds · Origin feats · Abilities. The footer reads “Origin feats” and keeps the source-spreadsheet link and the unofficial fan-content disclaimer.

## 7. How Trio + Punch is applied

The prototype consumes the design system's semantic tokens only — no hard-coded colours in custom CSS (the `#fbf8f5`/`#241a2e` theme-color values are the paper primitives, synced by script).

Palette and roles in play:

| Token | Role in Origin Index |
| --- | --- |
| `--paper` / `--paper-raised` | Page background; cards, panels, badges |
| `--ink` | Primary text; punch borders and hard shadows; filled pips and pressed toggles |
| `--muted` | Secondary text; also the border colour for interactive controls (3:1 non-text contrast in both modes) |
| `--accent` / `--accent-ink` | Coral primary buttons, seal, numbered callouts |
| `--accent-strong` | Accent text, focus rings, hover states, eyebrows |
| `--accent-soft` | Current nav link, theme-toggle selection |
| `--support-1` (periwinkle) / `--support-2` (mint) | Reserved support fills (soft tints where valid, solid fallback — see token quirk below); currently unused on composed surfaces after the ways-in redesign |
| `--data-1` / `--data-2` / `--data-3` | Sourcebooks only: card spines and dots (see key below) |
| `--border` | Decorative hairlines: card edges, dividers, table chrome |

Status colours are reserved for meaning and deliberately unused — nothing here is an error, warning, or success state.

**Source colour key** (fixed order, never cycled or invented; official titles):

- Player's Handbook → `--data-1` (berry)
- Heroes of Faerûn → `--data-2` (periwinkle)
- Eberron: Forge of the Artificer → `--data-3` (mint) — short code FotA; the sheet's raw cell reads “Forge of the Artificer” and is mapped to this display title

Colour appears only as a 4px card spine and an 8–10px dot; the book's name always prints beside it, so colour never carries meaning alone. Feat categories are intentionally not colour-coded, so data-1/2/3 keep a single meaning across the whole site: sourcebook.

**Token quirk (worth an upstream fix):** in Trio + Punch v1.3.0's `dist/tokens.css`, the semantic aliases `--support-1-soft` and `--support-2-soft` are self-referential (`var(--support-1-soft)`), which makes them guaranteed-invalid at computed-value time. The prototype consumes them defensively as `var(--support-1-soft, var(--support-1))` and `var(--support-2-soft, var(--support-2))`, falling back to the solid supports. Recommendation: fix the alias in `tokens/tokens.json` upstream so soft tints resolve as intended.

**Token overlap (`--data-1` = `--accent-strong`):** in Trio + Punch v1.3.0, `--data-1` resolves to `--accent-700` (light) / `--accent-200` (dark) — the same values as `--accent-strong`. Player's Handbook's source colour therefore doubles as the interactive accent colour (links, eyebrows, hover/focus text). The prototype mitigates this by always pairing source colour with text: full book names in badges/legend, short codes (PHB · HoF · FotA) on every chip, and full-name accessible labels. Production should either give the source series distinct tokens in `tokens/tokens.json` or keep source badges on neutral dots with text labels. No tokens were edited in the prototype.

**Typography:** Bricolage Grotesque Variable for display, H1–H3, and stat numbers; Inter Variable for body and UI. Type roles and measures come from tokens (55ch lede, 65ch prose); a few site-specific display sizes (stat numerals, card titles, pips) are layered on top.

**Punch vs quiet voice:** Punch (2px ink borders, 3px hard offset shadow, pill buttons, 12px radius) is used for actions and entry points — primary/secondary buttons, the hero specimen, numbered callouts. Quiet (hairline borders, 8px radius, no shadow) is used wherever data is read for long — directory cards, the table, filter surfaces, badges, and the modal — expressed with the system's `data-voice="quiet"` override pattern. Motion is a whisper: 100ms micro transitions and 150ms lift/press on the token easings, fully disabled under `prefers-reduced-motion`.

**Dark mode:** everything styles from semantic tokens, so `.dark` flips the whole site with no per-component overrides. The ThemeToggle (System / Light / Dark) persists to `ds-theme`, a pre-paint script prevents flash on load, media-query and cross-tab `storage` changes are honoured, and a single `theme-color` meta is kept in sync so browser chrome follows the chosen mode.

**Components from the system, and how they're used:**

| System component | Used as |
| --- | --- |
| Header + Nav + ThemeToggle | Sticky site header, four-link hash-route nav (Overview / Backgrounds / Origin feats / Abilities) with `aria-current`, mobile menu disclosure (Menu/Close, Escape/outside-click/focusout close, no-JS fallback), segmented theme group |
| Button | Primary (coral), secondary (raised), outline; sm/md/lg sizes; quiet overrides inside data surfaces; exactly one coral primary in the hero |
| Card | Punch card only for the hero specimen; quiet hairline cards for the directory and feats; the dialog feat block is quiet inside the quiet modal |
| Badge | Quiet source badges (dot + printed full book name; wraps safely for the long official Eberron title) |
| Input field + Select | Search fields with labelled controls, icon adornment, clear button, muted interactive borders; the Backgrounds Sort select restores its native arrow on the same control styling |
| FeatureRows-style rows | The overview's three ways in: hairline editorial rows (eyebrow label, h3, muted copy, text link with arrow) — no card tiles |
| Table patterns | Caption, focusable scroll region, sortable headers with directional arrows and `aria-sort` on the active column only, a shared polite sort status outside the table area, a narrow-screen scroll hint, and a visible Sort select shared with Cards view |
| Modal | Native `<dialog>`: labelled by the background title, sticky header and action bar, real h3/h4 section headings, title focus on open, backdrop click and Escape close, copy fallback textarea |
| EmptyState + not-found | No-results state in the directory and feats search; prompt state in the ability picker; recovery view for unknown routes/slugs |
| Footer | Brand row, proposal note, unofficial fan-content disclaimer, section links, source-spreadsheet link |
| External links | “Read on 5e.tools” feat links and the footer spreadsheet link open in a new tab (`target="_blank" rel="noopener"`) with an external-link icon and a screen-reader “(opens in a new tab)” note |
| Type roles & layout primitives | Display/H1–H3/body/caption/eyebrow utilities, container/section/stack/grid helpers, measures |
| Icons | Phosphor Regular-style inline SVG sprite (menu, close, search, arrows, check, copy, tray, external, chevron) |

**New site molecules** (to become Astro components in production): `OriginCard` (spine, badge, pips, stretched title button), `AbilityPips`, `SourceBadge`, `FeatCard` (excerpt, count, background chips, 5e.tools link), `AbilityPicker` (three-pick constraint), and `AnatomyCallouts` (numbered markers pinned to card rows).

## 8. Accessibility, performance & verification notes

Accessibility is structural, not cosmetic: semantic landmarks, a skip link as the first focusable element, exactly one `<h1>` per view (plus a screen-reader-only “Background results” `<h2>` so card `<h3>`s never skip a level), labelled inputs, and decorative SVGs hidden from assistive tech. Focus is managed deliberately — to the view heading on route changes, into the dialog on open, to the new title when switching via “Also granted by”, back to the search field after clearing filters, and to the first toggle after clearing picks. State is never colour-alone: `aria-pressed` toggles with check icons and ink fills, `aria-current` navigation, filled-vs-outline pips with text labels, directional sort arrows (not just tint). Live regions (polite) announce result counts, filter summaries are plain text, sort order, ability matches, and copy success. All controls meet 44px targets; interactive borders use `--muted` for at least 3:1 non-text contrast; `prefers-reduced-motion` zeroes the motion tokens. The dialog is a native `<dialog>` (Escape, inert background, focus containment) with a dark-invariant scrim. External links announce their new-tab behaviour to screen readers.

Performance & privacy: one HTML file (~195 KB including the embedded feat-info JSON) and two local WOFF2 fonts (~41 KB + 48 KB); no external runtime requests, no CDN, no trackers. Outbound links are user-clicked only: the source spreadsheet in the footer and the per-feat 5e.tools links. It works from `file://` with no build step.

Verification performed on the prototype: clean headless-Chrome renders on every view and on a deep-link battery (plain load; `#/backgrounds` default A–Z with `aria-sort="ascending"` on the Background header; the fully-parameterized table link resolving to its single matching row with descending feat sort; `#/feats` and `#/feats?q=magic&cat=general` (5 cards) and `?cat=dragonmark&q=mark` (13); dialog deep links for a unique-feat and a shared-feat background with full headings, sticky bars, fallback textarea, description and link; `#/abilities?abilities=STR,DEX,CON` with the combined live status; `#/bogus` not-found); an in-page data assertion (51 rows; 16/18/17 sources; 33 feats; ability counts 22/26/25/27/26/27; 20 triples, max 4 per triple; 10 multi-background feats) that logs a console error if the sheet ever disagrees; all 33 feats resolve to a 5e.tools entry and link (31 unique entries; Magic Initiate variants share one); horizontal-overflow measurements passing at 768px and at the tooling's 500px floor (the implicit-grid-track overflow found in review was fixed with `minmax(0,1fr)` tracks throughout, and later layout changes added no new overflow vectors); every preview screenshot re-captured and eyeballed (single hero primary, FeatureRows ways-in rows, quiet callout, Sort select and A–Z grid, chips-first feat cards with collapsed Rules disclosures and fitted Eberron labels, Abilities h1). Disclosed limits: this headless Chrome clamps layout to a 500px minimum, so true 320/390px widths and a true light-theme full-page capture (headless here follows the dark system appearance, hence the dark overview) still deserve a human browser pass; interactive paths (filter reset, sort arrows/select, dialog focus switching and history Back/Escape, copy) are code-reviewed rather than click-exercised, as no click automation is available in this environment.

**Impeccable critique follow-ups (19 Dec 2026).** The prototype was scored with the Impeccable skill: an independent dual-agent design review plus browser/detector evidence. The detector CLI itself is blocked in this environment (`G3-SHELL-DENY-INTERPRETER`), so the detector pass was performed as a manual equivalent — every rule in the bundled 60-rule registry checked against the file, with headless-Chrome renders as browser evidence. Score: **33/40 (Good)**. All P1/P2 findings and minor polish were applied: chips-first Feats cards with labeled Rules disclosures and inline search; URL-backed state, deep links, and a not-found view; source labels on every chip and dot; A–Z default with visible Sort and scroll hint; dialog title focus, sticky header/actions, real section headings, and copy fallback; single hero primary, FeatureRows ways-in rows, quiet callout, stray-h2 removal; 4-link nav naming, single combined ability live status, legible disabled toggles. (The mechanical detector hits that remain — cream paper, Inter, eyebrows, punch shadows — are the committed Trio + Punch world, explicitly overridden by the brief.)

## 9. Production implementation path

1. Copy Trio + Punch `starter/` into the site repo; keep tokens unchanged — except the upstream `--support-*-soft` alias fix noted in §7 (and the `--data-1`/`--accent-strong` overlap decision from the token-overlap note).
2. Add the routes from §5, including `src/pages/backgrounds/[slug].astro` and a data module, with the prototype's URL semantics: query params for backgrounds (`q`, `source`, `abilities`, `view`, `sort`) and feats (`q`, `cat`) and ability picks (`abilities`) with defaults omitted (A–Z `name-asc` implicit), shareable slug deep links, dialog history semantics (push on open, replace on related-switch, Back/Escape unwind), and a not-found/404 recovery route. Publish the sheet as static JSON (`src/data/backgrounds.json`) generated from the CSV with the approved display normalizations from §2; build feat categories and counts at build time.
3. Convert the new molecules to Astro components — `OriginCard`, `AbilityPips`, `SourceBadge`, `FeatCard` (count + source-labeled chips + Rules disclosure), `AbilityPicker`, `AnatomyCallouts` — composed with the existing Button/Card/Badge/Input+Select/Table/Modal/EmptyState/ThemeToggle/Header/Footer/PageHeader components. Keep the A–Z default sort and visible Sort select (Cards and Table), the sticky dialog header/actions with real headings, title focus, and copy fallback (production backgrounds/[slug] pages, with the dialog retained as a quick-view overlay). Keep the prototype's copy as written.
4. Embed the 31 unique 5e.tools entries as JSON (verbatim descriptions + URLs); feat cards carry the full text inside their Rules disclosure and background pages render it inline — production can derive this from a `feats.json` or a maintained static map keyed the same way (exact name, else the Magic Initiate family base name).
5. Run the repo gates: `npm run tokens:build`, `npm run smoke`, `npm run audit`, `npm run build`, `node scripts/contrast.mjs`.

Compact JSON models (one background, one feat-info record):

```json
{
  "index": 1,
  "slug": "acolyte",
  "name": "Acolyte",
  "sourceKey": "phb",
  "sourceLabel": "Player's Handbook",
  "abilities": ["INT", "WIS", "CHA"],
  "feat": "Magic Initiate (Cleric)",
  "skills": ["Insight", "Religion"],
  "tool": "Calligrapher's Supplies"
}
```

```json
{
  "name": "Alert",
  "category": "general",
  "description": "You gain the following benefits. ...",
  "url": "https://5e.tools/feats.html#alert_xphb"
}
```

## 10. Decisions from review

1. Name: “Origin Index” confirmed.
2. Terminology: “origin feats” throughout.
3. Feat content: full verbatim 5e.tools text + link inside a labeled Rules disclosure on each feat card; full text also inline in the background detail.
4. Data fixes: the three display normalizations are approved; the source sheet stays untouched.
5. Source titles: official titles — Player's Handbook, Heroes of Faerûn, Eberron: Forge of the Artificer.
6. Extras: none for now.
7. Attribution: no personal name anywhere in the site or docs; the unofficial fan-content disclaimer stays as worded.

## 11. Files & how to review

- `proposal/index.html` — the interactive prototype (179,305 bytes): embedded verbatim CSV plus embedded 5e.tools feat info, local fonts, URL-backed hash-routed views with deep links, no build step (open it in any browser; it works from `file://`).
- `proposal/assets/fonts/*.woff2` — Bricolage Grotesque Variable and Inter Variable (Fontsource variable 5.3.0), loaded locally.
- `proposal/preview/*.png` — screenshots: `hero-1440.png`, `overview-dark-1440.png`, `overview-700.png`, `mobile500.png`, `backgrounds-1440.png`, `feats-1440.png`, `abilities-1440.png`.
- `DESIGN_PROPOSAL.md` — this document (v0.2).

Suggested 60-second tour: on Home, search “Alert” → land in Backgrounds with filters reset → try the Sort select (A–Z default) and a source pill → open the deep link `#/backgrounds?view=table&sort=feat-desc`, then `#/backgrounds/acolyte` and close it with Back/Escape → Copy summary → on Feats, search “magic”, expand a Rules disclosure and follow “Read on 5e.tools” → Abilities at `#/abilities?abilities=STR,DEX,CON` → `#/does-not-exist` for recovery → toggle Dark and try the mobile menu.

Provenance: Google Sheet CSV export retrieved 19 Dec 2026 (sha256 a87e333c16574485a4f285317cdc7ccf027e746c90d08cf82879101798154e7e); Trio + Punch v1.3.0 at commit 2cece340b4da3e94d5398a3e31ae2cb467151d5f; fonts Fontsource variable 5.3.0. 5e.tools 2024 feat descriptions (XPHB, FRHoF, EFA) retrieved 19 Dec 2026; links follow 5e.tools' hash format `feats.html#<name>_<source>`. Impeccable critique run 19 Dec 2026 (33/40 Good; dual-agent review + manual detector-equivalent pass over the 60-rule registry, detector CLI blocked in this environment).
