# Origin Index — Design Proposal

> A pocket field guide to 5e + expanded rules and 5.5e (2024) feats and backgrounds, wearing Trio + Punch.

Status: Design proposal (v0.4 — design-system colour sync, 30 Dec 2026) · Live at origins.mistystep.net · Repository: octini/origin-index · Design system: Trio + Punch (colour balance / soft-first support guidance, post-v1.4 main 2cd5191) · Prior Impeccable critique (33/40, Good) fixes retained.

## 1. The short version

Origin Index turns a four-tab spreadsheet — 5e feats, 5.5e feats, 5.5e backgrounds, and a source key — into a fast, warm reference for D&D character creation. The concept is unchanged from v0.2: a modern pocket field guide / index-card catalogue on cream paper, not a dark fantasy tome. Look up a feat by ruleset, build around a background, or start from the book on your shelf.

This revision supersedes v0.2 entirely: the old 51-background / 33-origin-feat workbook has been replaced by the updated sheet (29 Dec 2026) with separate 5e (2014) and 5.5e (2024) feat lists, 73 5.5e backgrounds, and per-feat reference links to D&D Beyond and Wikidot. The site keeps the gains from the earlier Impeccable critique — URL-backed state, deep-linkable dialogs, A–Z defaults with visible sort controls, source labels on every chip, sticky dialog chrome, and a friendly not-found view — rebuilt around the new data.

v0.4 syncs the site with Trio + Punch's updated colour guidance (Option D colour balance): the periwinkle and mint supports now carry ambient and secondary colour through soft tints, while coral stays scarce for signals — primary actions, links, focus rings, active/selected states, and emphasis (roughly 10% of a view). The inlined token block is refreshed to the design system's current generated `dist/tokens.css`, in which the support-soft aliases now resolve correctly. No content, data, IA, or layout changes.

Deliverables: the live site (origins.mistystep.net, built from `proposal/`), preview screenshots in `proposal/preview/`, and this document.

## 2. Data audit

| Dataset | Rows | Notes |
|---|---|---|
| 5e Feats + Expanded Rules | 105 | 13 sources; species + other prerequisites; Fixed 10 / Chosen 35 / blank 60 |
| 5.5e Feats + Expanded Rules | 212 | 8 feat types; 12 Fixed / 126 Chosen / 74 blank |
| 5.5e Backgrounds | 73 | Every row has exactly 3 ability flags |
| Sources/Key | 13 + 9 | 2014 and 2024 source keys with full titles |

Source counts — 5e: PHB 41, XGtE 15, TCoE 15, DSotDQ 9, BPGotG 8, PAitM 7, FToD 3, SCC 2, BR / EEPC / ERftLW / TBOMT / WGtE 1 each. Ability TRUE counts: STR 25, DEX 18, CON 24, INT 19, WIS 21, CHA 20.

Feat types (5.5e): General 91, Origin 35, Epic Boon 31, Dragonmark 27, Fighting Style 13, Dark Gift 9, Planar Pact 4, “Epic Boon, Dragonmark” 2. Ability TRUE counts: STR 75, DEX 77, CON 59, INT 87, WIS 91, CHA 96. All 212 rows carry D&D Beyond and Wikidot URLs (subject to the sanitation below).

Background sources: FRHF 18, EFotA 17, PHB 16, AU 10, RtHW 4, ABoH 3, DDBD 3, LFL 2. Background origin feats map to 5.5e feats exactly (63 of 73), with three mapping rules: Magic Initiate (Cleric/Druid/Wizard) → **Magic Initiate**; “Survivor or your choice of a Dark Gift” → **Survivor**; “Sharp Eye or your choice of a Dark Gift” → **Sharp Eye**. Three type-choice values remain plain text (“Your choice of a Dark Gift” ×2, “Your choice of a Planar Gift” ×1). 164 of 212 feats are granted by no background.

Sources/Key lists every code with its full title (PHB appears in both eras: “Player's Handbook (2014)” / “(2024)”). All 2014 codes are used; DMLS (Dungeon Masters: Living Spells) is listed with zero entries. Workbook notes explain that campaign-specific feats and feats with a specific prerequisite feat are highlighted in the sheet.

**Display cleanups (sheet untouched; disclosed):**

- Whitespace trimmed/collapsed everywhere (fixes the multi-line Drow High Magic and Lucky descriptions, three leading-space descriptions, the trailing space in “Agent of the Ninth Quill ”).
- Typo fixes — 5e: artificier→artificer, profociency→proficiency, disavantage→disadvantage, succesful→successful, “try to restrained”→“try to restrain”, “an heavy weapon”→“a heavy weapon”, “enter your reach”→“enters your reach”, supercedes→supersedes, “saving throws against spell”→“against spells”, “inflicting damages”→“inflicting damage”, “read on lips”→“read lips”, and Skulker's prerequisite reworded to “Dexterity must equal 13 or higher”. 5.5e: Irresistable→Irresistible, dispell→dispel, “an cantrip”→“a cantrip”, “succeed a saving throw”→“succeed on a saving throw”, “Natura,”→“Nature,”, Keen Mind's stray trailing punctuation cleaned, final periods added to Ability Score Improvement, Archery, and Fey Pact.
- Ability corrections where descriptions state a boost but the sheet's flags are blank: Piercer STR/DEX Chosen, Revenant Blade STR/DEX Chosen, Soul of the Storm Giant STR/CON/WIS Chosen, Tavern Brawler STR/CON Chosen, Telepathic INT/WIS/CHA Chosen, Dragon Hide (flags already STR/CON/CHA) mode set to Chosen.
- URL sanitation (no fabricated URLs): Illusion Adept's D&D Beyond cell held a wikidot URL, so it is blanked and its wikidot URL corrected to `illusion-adept`; Shadow Pact's D&D Beyond cell duplicated its wikidot URL, so it is blanked.

**Flagged for sheet review:** Mythal Touched and Boon of Revelry descriptions disagree with their flags; Potent Dragonmark and Purple Dragon Commandant mention no +1 yet carry Chosen flags; the two Boon of Siberys variants share one wikidot URL; DMLS is unused; the Sources/Key footnote has a grammar slip (“highlighted in this color with have a…”).

## 3. Who it's for & jobs to be done

- **Find a feat fast** — by name, rules text, prerequisite, sourcebook, type, or ability boost, in either ruleset.
- **Build around a background** — see its ability boosts, origin feat, skills, and tool, then jump to the feat card.
- **Work backward from a feat** — see which backgrounds grant it (5.5e), or follow its reference links.
- **Check a sourcebook** — browse the source key with live counts that link straight into filtered lists.

Non-goal: a full character builder or rules compendium. Descriptions are the workbook's one-line summaries; authoritative text lives at the linked references.

## 4. Information architecture & URL-backed state

| Route | Purpose |
|---|---|
| `#/` | Overview |
| `#/feats` | Feat index (5.5e default; `rules=5e` for 2014) |
| `#/feats/<rules>/<slug>` | Feat detail dialog (deep link) |
| `#/backgrounds` | 5.5e background directory |
| `#/backgrounds/<slug>` | Background detail dialog (deep link) |
| `#/sources` | Source key with counts |
| anything else | Not-found view (generic, feat, or background variant) |

Query parameters (defaults omitted from URLs):

- Feats: `q`, `rules=5e`, `type=<slug>` (origin, general, epic-boon, dragonmark, fighting-style, dark-gift, planar-pact, epic-boon-dragonmark; 5.5e only), `source=<CODE>`, `ability=STR,DEX` (**any** selected), `boost=fixed|chosen|none`, `view=table`, `sort=<key>-<asc|desc>` (keys: name, source, boosts, type; default name-asc omitted).
- Backgrounds: `q`, `source`, `abilities=STR,DEX` (**every** selected), `view=table`, `sort=name|feat|source` (same omission rule).

Invalid values fall back to defaults. Filter/sort/view changes use `replaceState`; opening a dialog from a directory pushes a history entry carrying the directory query, so Back/Close returns to the filtered list. Direct deep links close by replacing to the parent directory (a 5e feat deep link returns to the 5e list). Cross-links inside the dialog replace the URL and content while keeping history state; Escape, backdrop click, and both close buttons share one close path. Navigation: Overview · Feats · Backgrounds · Sources in a sticky header on all views.

## 5. Screen-by-screen

**Overview (`#/`).** Hero split on warm paper with a dot-grid backdrop: eyebrow “5e + expanded rules · 5.5e (2024)”, H1 “Find your next feat.”, lede, and a scoped search (ruleset select + input + secondary Search button) with Try links (Alert, Origin feats, Acolyte). Exactly one coral primary in the hero zone (“Browse feats”); “Browse backgrounds” is secondary. The specimen deck shows a real 5.5e Actor card with a 5e Aberrant Dragonmark card peeking behind it — two rulesets at a glance, no heading-level pollution. Stats strip: four periwinkle-tint support-1 tiles with accent-ink text (borderless support surface) — 317 feats (105 + 212), 73 backgrounds, 22 source keys, 8 feat types. Three FeatureRows-style editorial ways-in (By feat / By background / By sourcebook) with hairline rows and text links — no icon tiles or numbered labels. The anatomy section annotates a real Athlete card with six numbered callouts; markers and legend numbers are mint-tint support-2 with accent-ink numerals. The quiet “Two rulesets” callout is a mint-tint support-2 panel with accent-ink text and a solid periwinkle dot (no side stripe). The 2024 specimen seal is a solid mint support-2 small mark, not coral.

**Feats (`#/feats`).** Quiet control panel: search with clear button, visible Sort select (works in both layouts), Cards/Table segmented toggle; ruleset toggle (5e · 105 / 5.5e · 212); sourcebook select and ability-increase select populated from the active ruleset; ability pills (any-selected semantics, with helper text); and — 5.5e only — feat-type pills with counts. Cards lead with ruleset/type/source badges (feat-type badges are periwinkle-tint support-1 tags with accent-ink text; source badges stay neutral and text-first), a title button, the one-line description, six ability pips (active pips periwinkle-tint with accent-ink text) with a Fixed/Chosen summary (“Fixed +1 CHA”, “Choose +1: INT, WIS, CHA”, “Choose +1: any ability”, or “No ability increase”), prerequisite when present, a clickable “Open card” button, and external D&D Beyond / Wikidot links. The table mirrors this with seven columns per ruleset (5e swaps Type for Species + Other prerequisite), a focusable scroll region with caption, a periwinkle-tint support-1 header band with accent-ink text, `aria-sort` on the active header only with directional icons (sorted state shown by icon and weight, not coral text), a narrow-screen scroll hint, and a polite sort-status live region outside the scroll area. Empty state clears filters and refocuses search.

**Feat dialog (`#/feats/<rules>/<slug>`).** Sticky header (kind eyebrow, source badge, title focused on open, close button) under a soft periwinkle spine band instead of a coral strip; description, Ability boost (large periwinkle-tint pips + sentence), Prerequisite (or “None.”), Reference links as buttons (blank when the sheet URL was invalid), and — 5.5e only — “Granted by backgrounds” chips with short source codes and full-name accessible labels. Copy summary falls back to a visible selected textarea when the clipboard is unavailable.

**Backgrounds (`#/backgrounds`).** 5.5e only. Search, Sort select (Name / Origin feat / Sourcebook), Layout toggle, sourcebook select, and AND-semantics ability pills. Cards show the source badge, title button, ability pips (periwinkle-tint when active) with the “Boosts …” sentence, the origin feat as a link into the feat dialog when it maps (plain text for type-choice gifts), skill chips as mint-tint support-2 tags, tool, and reference links. Table columns: Background, Ability scores, Origin feat, Skills, Tools, Source, Links — same sort/scroll-hint/live-status patterns. The detail dialog adds Ability scores, Origin feat, Skills (mint-tint chips), Tool, and Reference links sections with the same sticky chrome, soft spine, and copy fallback.

**Sources (`#/sources`).** Both keys rendered as quiet rows: code, full title, and count links that jump into pre-filtered lists (2014 rows carry `rules=5e`; PHB 2014 and PHB 2024 stay distinct). Zero counts are muted text (DMLS). A mint-tint support-2 callout (periwinkle dot) notes that campaign-specific and prerequisite-gated feats are highlighted in the workbook.

**Not found.** One recovery view with three variants — generic page, unknown feat slug, unknown background slug — each with its own title/eyebrow/lede and links back to the indexes. Any other path — including legacy ones — is an unknown route and lands here.

## 6. How Trio + Punch is applied

Warm cream paper, plum ink, one coral accent, periwinkle + mint supports; Bricolage Grotesque (display) + Inter (body). The v0.4 Option D colour balance governs where colour appears: supports carry ambient and secondary colour, coral stays scarce for signals (primary actions, links, focus rings, active/selected states, emphasis — roughly 10% of a view), and support surfaces are soft-first — soft tints are the default for bands, panels, badges, pips, markers, and table headers, while solid support fills are reserved for small marks only (the specimen seal, the callout dot, compact icon chips). Text on support tints is always `accent-ink`. Punch voice for actions and entry points (coral primary buttons, 2px ink frames, hard offset shadows, pills) with exactly one coral primary in the hero; quiet hairline surfaces for data regions (control panels, cards, table, modal) via `data-voice="quiet"`. Motion is a whisper (100–150ms token easings), disabled under `prefers-reduced-motion`. Dark mode is token-driven under `.dark` with a System/Light/Dark toggle (`ds-theme` persistence, no-FOUC pre-paint script, synced theme-color meta).

| Piece | Treatment |
|---|---|
| Header / Nav / ThemeToggle | Sticky, mobile disclosure menu, 4 links |
| Button | Primary / secondary / outline; quiet overrides in panels and dialog |
| Card | Punch specimen; quiet feat/background cards |
| Badge | Text-first source badges (code + full title, neutral); ruleset badge ink; feat-type badges periwinkle-tint support-1 tags with accent-ink text; skill chips mint-tint support-2 tags |
| AbilityPips | Active pips periwinkle-tint support-1 with accent-ink text; inactive quiet hairlines |
| Stats tiles | Periwinkle-tint support-1 surface, accent-ink text (borderless strip) |
| Callout | Mint-tint support-2 panel, accent-ink text, solid periwinkle dot |
| Anatomy markers | Mint-tint support-2 circles with accent-ink numerals and borders |
| Input / Select | Icon search with clear button; visible Sort selects in both layouts |
| FeatureRows | Ways-in editorial rows (hairline, text links) |
| Table | Periwinkle-tint support-1 header band (accent-ink text); caption, focusable region, directional sort arrows, active-only `aria-sort`, polite status, scroll hint |
| Modal | Native dialog; soft support-1 spine band; sticky header and action bar; title focus; copy fallback |
| EmptyState / NotFound | Dashed quiet state with periwinkle-tint icon chip; specialized recovery variants |
| Footer | Brand, tagline, exact disclaimer, section links, source spreadsheet |

New site molecules: FeatCard, BackgroundCard, AbilityPips, SourceBadge, GrantChip, SourceRow.

**Token notes:** the site's token block is now byte-identical to Trio + Punch's current generated `dist/tokens.css`. The v0.3-era bug — self-referential `--support-1-soft` / `--support-2-soft` semantic aliases, worked around with solid fallbacks — is fixed upstream: primitive keys are renamed to tint/fill (`--support-1-tint` / `--support-1-fill`, `--support-2-tint` / `--support-2-fill`) and the soft aliases resolve through them in both modes. Solid `--support-1` / `--support-2` fills are used only for small marks (callout dot, specimen seal); support tints stay light in both modes with `accent-ink` text on top (verified tint/ink pairs in light and dark). `--data-1` still resolves to the same values as `--accent-strong`, so source identity remains **text-first** — codes and full titles everywhere, never colour alone. Status colours remain reserved and unused.

## 7. Architecture, accessibility & verification

Multi-file static site in `proposal/`: `index.html` shell (31 KB), `app.css` (60,794 B, 544 lines; tokens + local fonts + site styles), `app.js` (60 KB, classic script, no modules), `data.js` (148 KB, generated `window.FEAT_DATA` from the workbook), and two local WOFF2 fonts (~41 KB + ~48 KB). No build step and no runtime dependencies; everything works from `file://`. Deployed via Cloudflare Pages (build output directory `proposal/`) from the GitHub `main` branch. Outbound links only: per-entry D&D Beyond / Wikidot references and the source spreadsheet, all opening in a new tab with an accessible “(opens in a new tab)” note. No external runtime requests, trackers, or CDN calls.

Accessibility: skip link, one H1 per view, heading outlines without skips, 44px targets, focus-visible rings everywhere, dialog title focus on open and opener restoration on close, single live regions for counts/sorts/copy, `aria-pressed`/`aria-current` state, colour never alone (source codes + titles), and table semantics with captions. A startup data assertion logs `Origin Index data check passed` (105 / 212 / 73 / 13 + 9) and errors loudly on mismatch.

Verification: headless deep-link battery across all routes (counts, filters, type slugs, parameterized table sort, dialog deep links for both rulesets, sources singulars, not-found variants) plus interactive browser smoke on the local file — role-based filters driving the URL, card-cue clicks opening dialogs, cross-dialog chip switching updating the tab title, Close/Back restoring the filtered list, and a direct 5e deep link returning to the 5e directory on Escape. Prior-round disclosures stand: true 320/390px widths and forced light/dark captures remain manual checks (this headless Chrome resolves theme from the OS). Colour-sync verification (30 Dec 2026): the `app.css` token block matches `design_system/dist/tokens.css` byte-for-byte; computed styles confirm the tints resolve (`--support-1-soft` #dde5fd, `--support-2-soft` #d3f5e8) with accent-ink text in light and dark and no coral on support surfaces; headless renders clean; all 11 previews recaptured.

## 8. Files & how to review

| File | Size | Role |
|---|---|---|
| `proposal/index.html` | 31,404 B | Shell: head, header, views, dialog, footer |
| `proposal/app.css` | 60,794 B | Trio + Punch tokens (verbatim) + site styles |
| `proposal/app.js` | 60,384 B | Router, renderers, dialog, filters |
| `proposal/data.js` | 147,517 B | Generated workbook data (`window.FEAT_DATA`) |
| `proposal/assets/fonts/*.woff2` | 41,344 B + 48,256 B | Bricolage Grotesque + Inter variable fonts |

Previews (11): `hero-1440.png`, `overview-light-1440.png` (full page), `overview-700.png`, `mobile500.png`, `feats-1440.png`, `feats-5e-1440.png`, `feats-table-1440.png`, `backgrounds-1440.png`, `sources-1440.png`, `feat-dialog-1440.png`, `background-dialog-1440.png`. Live at origins.mistystep.net.

60-second tour: `#/` search “Alert” → `#/feats?type=origin` (35) → `#/feats?rules=5e` (105, no type pills) → `#/feats?type=origin&source=PHB&ability=CHA` → open the Alert card, follow a “Granted by” chip, Close back to your filtered list → `#/feats/5e/aberrant-dragonmark`, Escape → `#/backgrounds/acolyte`, Back → `#/sources` (find the “1 feat” rows) → `#/does-not-exist` → toggle Dark.

Provenance: workbook “Feats and Backgrounds - 5e + Expanded Rules // 5.5e + Expanded Rules” retrieved 29 Dec 2026 (CSV/XLSX exports; hyperlinks extracted from the XLSX relationship parts); Trio + Punch (post-v1.4 main 2cd5191; Option D colour sync applied 30 Dec 2026); Fontsource variable fonts 5.3.0; Impeccable critique 33/40 (Good) with all priority fixes preserved.
