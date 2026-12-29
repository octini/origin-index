(function () {
'use strict';

/* ============ Data ============ */
var DATA = window.FEAT_DATA || { sources: { '5e': [], '5.5e': [] }, feats5e: [], feats55: [], backgrounds: [] };
var ABILITIES = [
  { code: 'STR', name: 'Strength' }, { code: 'DEX', name: 'Dexterity' }, { code: 'CON', name: 'Constitution' },
  { code: 'INT', name: 'Intelligence' }, { code: 'WIS', name: 'Wisdom' }, { code: 'CHA', name: 'Charisma' }
];
var ABILITY_NAMES = { STR: 'Strength', DEX: 'Dexterity', CON: 'Constitution', INT: 'Intelligence', WIS: 'Wisdom', CHA: 'Charisma' };
var TYPE_ORDER = ['Origin', 'General', 'Epic Boon', 'Dragonmark', 'Fighting Style', 'Dark Gift', 'Planar Pact', 'Epic Boon, Dragonmark'];
var TYPE_SLUGS = { 'Origin': 'origin', 'General': 'general', 'Epic Boon': 'epic-boon', 'Dragonmark': 'dragonmark', 'Fighting Style': 'fighting-style', 'Dark Gift': 'dark-gift', 'Planar Pact': 'planar-pact', 'Epic Boon, Dragonmark': 'epic-boon-dragonmark' };
var SLUG_TYPES = {};
Object.keys(TYPE_SLUGS).forEach(function (k) { SLUG_TYPES[TYPE_SLUGS[k]] = k; });
function pluralCount(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

function escapeHTML(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function stripAccents(s) {
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function slugify(name) {
  return stripAccents(String(name).toLowerCase()).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function sourceTitle(rules, code) {
  var list = rules === '5e' ? DATA.sources['5e'] : DATA.sources['5.5e'];
  for (var i = 0; i < list.length; i++) if (list[i].code === code) return list[i].title;
  return code;
}
function enrichFeat(f, rules) {
  f.rules = rules;
  f.slug = slugify(f.name);
  f.sourceTitle = sourceTitle(rules, f.source);
  f.haystack = stripAccents([f.name, f.description || '', f.type || '', f.species || '', f.prereq || '',
    f.source, f.sourceTitle, rules, rules === '5e' ? '2014' : '2024',
    (f.abilities || []).map(function (a) { return a + ' ' + ABILITY_NAMES[a]; }).join(' '),
    f.mode || ''].join(' ')).toLowerCase();
  return f;
}
DATA.feats5e.forEach(function (f) { enrichFeat(f, '5e'); });
DATA.feats55.forEach(function (f) { enrichFeat(f, '5.5e'); });
DATA.backgrounds.forEach(function (b) {
  b.slug = slugify(b.name);
  b.sourceTitle = sourceTitle('5.5e', b.source);
  b.haystack = stripAccents([b.name, b.featGiven || '', (b.skills || []).join(' '), b.tool || '',
    b.source, b.sourceTitle, '5.5e 2024',
    (b.abilities || []).map(function (a) { return a + ' ' + ABILITY_NAMES[a]; }).join(' ')].join(' ')).toLowerCase();
});
var FEATS5E_BY_SLUG = new Map(DATA.feats5e.map(function (f) { return [f.slug, f]; }));
var FEATS55_BY_SLUG = new Map(DATA.feats55.map(function (f) { return [f.slug, f]; }));
var BGS_BY_SLUG = new Map(DATA.backgrounds.map(function (b) { return [b.slug, b]; }));
var BGS_BY_FEAT = new Map();
DATA.backgrounds.forEach(function (b) {
  var f = featForBackground(b.featGiven);
  if (f) {
    if (!BGS_BY_FEAT.has(f.slug)) BGS_BY_FEAT.set(f.slug, []);
    BGS_BY_FEAT.get(f.slug).push(b);
  }
});
function featForBackground(featGiven) {
  var g = String(featGiven || '').trim();
  if (FEATS55_BY_SLUG.has(slugify(g))) return FEATS55_BY_SLUG.get(slugify(g));
  if (g.indexOf('Magic Initiate') === 0 && FEATS55_BY_SLUG.has('magic-initiate')) return FEATS55_BY_SLUG.get('magic-initiate');
  if (g.indexOf('Survivor') !== -1 && FEATS55_BY_SLUG.has('survivor')) return FEATS55_BY_SLUG.get('survivor');
  if (g.indexOf('Sharp Eye') !== -1 && FEATS55_BY_SLUG.has('sharp-eye')) return FEATS55_BY_SLUG.get('sharp-eye');
  return null;
}
function abilitySummaryText(f) {
  var abs = f.abilities || [];
  if (!abs.length) return 'No ability increase';
  if (f.mode === 'Fixed') return 'Fixed +1 ' + abs[0];
  if (f.mode === 'Chosen') return abs.length === 6 ? 'Choose +1: any ability' : 'Choose +1: ' + abs.join(', ');
  return 'Options: ' + abs.join(', ');
}
function abilitySentence(f) {
  var abs = f.abilities || [];
  if (!abs.length) return 'No ability increase.';
  if (f.mode === 'Fixed') return 'Increase ' + ABILITY_NAMES[abs[0]] + ' by 1.';
  if (f.mode === 'Chosen') return abs.length === 6 ? 'Choose any ability to increase by 1.' : 'Choose one of ' + abs.join(', ') + ' to increase by 1.';
  return 'Options: ' + abs.join(', ') + '.';
}
function bgAbilitySentence(b) {
  return 'Boosts ' + (b.abilities || []).map(function (a) { return ABILITY_NAMES[a]; }).join(', ') + '.';
}
function pipsHTML(abilities, size) {
  var on = {};
  (abilities || []).forEach(function (a) { on[a] = true; });
  var label = (abilities && abilities.length)
    ? 'Abilities: ' + abilities.map(function (a) { return ABILITY_NAMES[a]; }).join(', ')
    : 'No ability increase';
  return '<span class="pips' + (size === 'lg' ? ' pips--lg' : '') + '" role="img" aria-label="' + escapeHTML(label) + '">' +
    ABILITIES.map(function (a) {
      return '<span class="pip' + (on[a.code] ? ' is-on' : '') + '" aria-hidden="true">' + a.code + '</span>';
    }).join('') + '</span>';
}
function srcBadgeHTML(code, title) {
  return '<span class="src-badge"><span class="src-badge__code">' + escapeHTML(code) + '</span> ' + escapeHTML(title) + '</span>';
}
function extLinksHTML(dnd, wiki) {
  var out = '';
  if (dnd) out += '<a class="ext-link" href="' + escapeHTML(dnd) + '" target="_blank" rel="noopener">D&amp;D Beyond <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (opens in a new tab)</span></a>';
  if (wiki) out += '<a class="ext-link" href="' + escapeHTML(wiki) + '" target="_blank" rel="noopener">Wikidot <svg class="icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (opens in a new tab)</span></a>';
  return out;
}
function sortByName(a, b, keyA, keyB) {
  var ka = keyA != null ? keyA : a.name, kb = keyB != null ? keyB : b.name;
  return String(ka).localeCompare(String(kb), undefined, { sensitivity: 'base' });
}

/* ============ Theme toggle ============ */
var THEME_KEY = 'ds-theme';
function applyThemeMode(mode, persist) {
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var dark = mode === 'dark' || (mode === 'system' && prefersDark);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.dataset.themeMode = mode;
  var meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute('content', mode === 'system' ? 'light dark' : mode);
  var tc = document.getElementById('theme-color-meta');
  if (tc) tc.setAttribute('content', dark ? '#241a2e' : '#fbf8f5');
  if (persist) {
    try {
      if (mode === 'system') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, mode);
    } catch (e) {}
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (group) {
    group.querySelectorAll('[data-theme-option]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-theme-option') === mode));
    });
  });
}
function currentThemeMode() {
  try {
    var s = localStorage.getItem(THEME_KEY);
    return s === 'light' || s === 'dark' ? s : 'system';
  } catch (e) { return 'system'; }
}
document.querySelectorAll('[data-theme-toggle]').forEach(function (group) {
  group.querySelectorAll('[data-theme-option]').forEach(function (btn) {
    btn.addEventListener('click', function () { applyThemeMode(btn.getAttribute('data-theme-option'), true); });
  });
});
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
  if (currentThemeMode() === 'system') applyThemeMode('system', false);
});
window.addEventListener('storage', function (e) {
  if (e.key === THEME_KEY) applyThemeMode(currentThemeMode(), false);
});
applyThemeMode(currentThemeMode(), false);

/* ============ Header (mobile disclosure) ============ */
var siteheadEl = document.getElementById('sitehead');
var navToggleEl = document.getElementById('site-nav-toggle');
var navPanelEl = document.getElementById('site-nav-panel');
var mobileMQ = window.matchMedia('(max-width: 55.999rem)');
function setNavOpen(open, focusToggle) {
  navToggleEl.setAttribute('aria-expanded', String(open));
  navPanelEl.hidden = !open;
  if (!open && focusToggle) navToggleEl.focus();
}
function enhanceHeader() {
  siteheadEl.classList.add('is-enhanced');
  navToggleEl.hidden = false;
  setNavOpen(false, false);
}
if (mobileMQ.matches) enhanceHeader();
if (typeof mobileMQ.addEventListener === 'function') {
  mobileMQ.addEventListener('change', function (e) {
    if (e.matches) enhanceHeader();
    else { setNavOpen(false, false); }
  });
}
navToggleEl.addEventListener('click', function () {
  setNavOpen(navToggleEl.getAttribute('aria-expanded') !== 'true', false);
});
siteheadEl.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && navToggleEl.getAttribute('aria-expanded') === 'true') {
    e.preventDefault();
    setNavOpen(false, true);
  }
});
siteheadEl.addEventListener('focusout', function (e) {
  if (!siteheadEl.contains(e.relatedTarget)) setNavOpen(false, false);
});
document.addEventListener('click', function (e) {
  if (navToggleEl.getAttribute('aria-expanded') === 'true' && !siteheadEl.contains(e.target)) setNavOpen(false, false);
});
function closeNav() { setNavOpen(false, false); }

/* ============ State & element refs ============ */
var featState = { rules: '5.5e', q: '', type: 'all', source: 'all', abilities: new Set(), boost: 'all', view: 'cards', sortKey: 'name', sortDir: 1 };
var bgState = { q: '', source: 'all', abilities: new Set(), view: 'cards', sortKey: 'name', sortDir: 1 };
var currentView = 'overview';
var dialogEl = document.getElementById('detail-dialog');
var dialogPanelEl = document.getElementById('dialog-panel');
var dialogScrollEl = document.getElementById('dialog-scroll');
var dialogEyebrowEl = document.getElementById('dialog-eyebrow');
var dialogMetaEl = document.getElementById('dialog-meta');
var dialogTitleEl = document.getElementById('detail-title');
var dialogBodyEl = document.getElementById('dialog-body');
var currentFeat = null;
var currentBg = null;
var lastDialogKey = null;
var copyTimer = null;
var FEAT_SORT_LABELS = { name: 'Name', source: 'Sourcebook', boosts: 'Ability boosts', type: 'Type' };
var BG_SORT_LABELS = { name: 'Name', feat: 'Origin feat', source: 'Sourcebook' };

function $(id) { return document.getElementById(id); }
function queryTerms(q) { return stripAccents(String(q || '').trim().toLowerCase()).split(/\s+/).filter(Boolean); }
function matchesQuery(haystack, q) {
  var terms = queryTerms(q);
  return terms.every(function (t) { return haystack.includes(t); });
}
function sortedList(list, key, dir, keyOf) {
  return list.slice().sort(function (a, b) {
    var ka = keyOf(a), kb = keyOf(b);
    var c = 0;
    if (typeof ka === 'number' && typeof kb === 'number') c = ka - kb;
    else c = String(ka).localeCompare(String(kb), undefined, { sensitivity: 'base' });
    if (c === 0) c = sortByName(a, b);
    return c * dir;
  });
}
function featListForRules() { return featState.rules === '5e' ? DATA.feats5e : DATA.feats55; }
function filteredFeats() {
  var list = featListForRules().filter(function (f) { return matchesQuery(f.haystack, featState.q); });
  if (featState.rules === '5.5e' && featState.type !== 'all') list = list.filter(function (f) { return f.type === featState.type; });
  if (featState.source !== 'all') list = list.filter(function (f) { return f.source === featState.source; });
  if (featState.boost === 'fixed') list = list.filter(function (f) { return f.mode === 'Fixed'; });
  else if (featState.boost === 'chosen') list = list.filter(function (f) { return f.mode === 'Chosen'; });
  else if (featState.boost === 'none') list = list.filter(function (f) { return !f.abilities || !f.abilities.length; });
  if (featState.abilities.size) list = list.filter(function (f) {
    return (f.abilities || []).some(function (a) { return featState.abilities.has(a); });
  });
  return list;
}
function sortedFeats(list) {
  var key = featState.sortKey, dir = featState.sortDir;
  if (key === 'boosts') return sortedList(list, key, dir, function (f) { return (f.abilities || []).length; });
  if (key === 'source') return sortedList(list, key, dir, function (f) { return (f.sourceTitle || f.source) + ' ' + f.source; });
  if (key === 'type') return sortedList(list, key, dir, function (f) { return f.type || ''; });
  return sortedList(list, key, dir, function (f) { return f.name; });
}
function filteredBackgrounds() {
  var list = DATA.backgrounds.filter(function (b) { return matchesQuery(b.haystack, bgState.q); });
  if (bgState.source !== 'all') list = list.filter(function (b) { return b.source === bgState.source; });
  if (bgState.abilities.size) list = list.filter(function (b) {
    return Array.from(bgState.abilities).every(function (a) { return (b.abilities || []).includes(a); });
  });
  return list;
}
function sortedBackgrounds(list) {
  var key = bgState.sortKey, dir = bgState.sortDir;
  if (key === 'feat') return sortedList(list, key, dir, function (b) { return b.featGiven; });
  if (key === 'source') return sortedList(list, key, dir, function (b) { return (b.sourceTitle || b.source) + ' ' + b.source; });
  return sortedList(list, key, dir, function (b) { return b.name; });
}
function prereqText(f) {
  var parts = [];
  if (f.species) parts.push(f.species);
  if (f.prereq) parts.push(f.prereq);
  return parts.join(' · ');
}
function featCardHTML(f) {
  var key = f.rules + ':' + f.slug;
  var typeBadge = f.rules === '5.5e' ? '<span class="mini-badge mini-badge--type">' + escapeHTML(f.type || '') + '</span>' : '';
  var prereq = prereqText(f);
  var prereqHTML = prereq
    ? '<div><p class="card__meta-label">Prerequisite</p><p class="card__meta-text">' + escapeHTML(prereq) + '</p></div>'
    : '';
  return '<article class="feat-card" data-voice="quiet"><div class="card__body">' +
    '<div class="card__head"><span class="mini-badge mini-badge--ruleset">' + escapeHTML(f.rules) + '</span>' + typeBadge + srcBadgeHTML(f.source, f.sourceTitle) + '</div>' +
    '<h3 class="card__title"><button type="button" class="card__btn" data-open-feat="' + escapeHTML(key) + '">' + escapeHTML(f.name) + '<span class="sr-only"> — open feat details</span></button></h3>' +
    '<p class="card__desc">' + escapeHTML(f.description) + '</p>' +
    '<div><p class="card__meta-label">Ability increase</p>' + pipsHTML(f.abilities) + '<p class="ability-summary">' + escapeHTML(abilitySummaryText(f)) + '</p></div>' +
    prereqHTML +
    '<div class="card__footer"><button type="button" class="card__cue" data-open-feat="' + escapeHTML(key) + '" aria-label="Open card for ' + escapeHTML(f.name) + '">Open card <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></button>' + extLinksHTML(f.dndbeyond, f.wikidot) + '</div>' +
    '</div></article>';
}
function bgCardHTML(b) {
  var mapped = featForBackground(b.featGiven);
  var featHTML = mapped
    ? '<button type="button" class="inline-feat-link" data-open-feat="5.5e:' + escapeHTML(mapped.slug) + '">' + escapeHTML(b.featGiven) + '<span class="sr-only"> — open feat details</span></button>'
    : escapeHTML(b.featGiven);
  var skills = (b.skills || []).map(function (s) { return '<span class="trait-chip">' + escapeHTML(s) + '</span>'; }).join('');
  return '<article class="bg-card" data-voice="quiet"><div class="card__body">' +
    '<div class="card__head">' + srcBadgeHTML(b.source, b.sourceTitle) + '</div>' +
    '<h3 class="card__title"><button type="button" class="card__btn" data-open-bg="' + escapeHTML(b.slug) + '">' + escapeHTML(b.name) + '<span class="sr-only"> — open background details</span></button></h3>' +
    '<div><p class="card__meta-label">Ability scores</p>' + pipsHTML(b.abilities) + '<p class="ability-summary">' + escapeHTML(bgAbilitySentence(b).replace(/\.$/, '')) + '</p></div>' +
    '<div><p class="card__meta-label">Origin feat</p><p class="card__meta-text">' + featHTML + '</p></div>' +
    '<div><p class="card__meta-label">Skills</p><div class="chip-row">' + skills + '</div></div>' +
    '<div><p class="card__meta-label">Tool</p><p class="card__meta-text">' + escapeHTML(b.tool) + '</p></div>' +
    '<div class="card__footer"><button type="button" class="card__cue" data-open-bg="' + escapeHTML(b.slug) + '" aria-label="Open card for ' + escapeHTML(b.name) + '">Open card <svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></button>' + extLinksHTML(b.dndbeyond, b.wikidot) + '</div>' +
    '</div></article>';
}
function sortHeaderHTML(label, key, attr) {
  return '<button type="button" class="ds-table__sort" ' + attr + '="' + escapeHTML(key) + '">' + escapeHTML(label) + ' <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-down"/></svg></button>';
}
function setSortIcons(theadEl, activeKey, dir, attr) {
  theadEl.querySelectorAll('th').forEach(function (th) { th.removeAttribute('aria-sort'); });
  theadEl.querySelectorAll('[data-feat-sort-key], [data-bg-sort-key]').forEach(function (btn) {
    var key = btn.getAttribute(attr);
    var use = btn.querySelector('use');
    if (!use) return;
    if (key === activeKey) {
      use.setAttribute('href', dir === 1 ? '#i-arrow-up' : '#i-arrow-down');
      if (btn.closest('th')) btn.closest('th').setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
    } else {
      use.setAttribute('href', '#i-arrow-up-down');
    }
  });
}
function renderFeatsTable(list) {
  var rules = featState.rules;
  var captionEl = $('feat-table-caption');
  var theadEl = $('feat-thead');
  var tbodyEl = $('feat-tbody');
  captionEl.textContent = (rules === '5e' ? '5e feats' : '5.5e feats') + ' (' + list.length + ' rows)';
  var head = '';
  if (rules === '5.5e') {
    head = '<tr>' +
      '<th scope="col">' + sortHeaderHTML('Feat', 'name', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">' + sortHeaderHTML('Type', 'type', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">' + sortHeaderHTML('Ability boost', 'boosts', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">Increase</th>' +
      '<th scope="col">Prerequisite</th>' +
      '<th scope="col">' + sortHeaderHTML('Source', 'source', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">Links</th></tr>';
  } else {
    head = '<tr>' +
      '<th scope="col">' + sortHeaderHTML('Feat', 'name', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">' + sortHeaderHTML('Ability boost', 'boosts', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">Increase</th>' +
      '<th scope="col">Species</th>' +
      '<th scope="col">Other prerequisite</th>' +
      '<th scope="col">' + sortHeaderHTML('Source', 'source', 'data-feat-sort-key') + '</th>' +
      '<th scope="col">Links</th></tr>';
  }
  theadEl.innerHTML = head;
  setSortIcons(theadEl, featState.sortKey, featState.sortDir, 'data-feat-sort-key');
  tbodyEl.innerHTML = list.map(function (f) {
    var key = f.rules + ':' + f.slug;
    var boostText = !f.abilities || !f.abilities.length ? '—' : (f.abilities.length === 6 && f.mode === 'Chosen' ? 'Any (6)' : f.abilities.join(' · '));
    var incText = f.mode || '—';
    var links = extLinksHTML(f.dndbeyond, f.wikidot) || '—';
    var cells = '<td><button type="button" class="ds-table__openlink" data-open-feat="' + escapeHTML(key) + '" aria-label="Open ' + escapeHTML(f.name) + ' feat details">' + escapeHTML(f.name) + '</button></td>';
    if (rules === '5.5e') {
      cells += '<td>' + escapeHTML(f.type || '—') + '</td><td>' + escapeHTML(boostText) + '</td><td>' + escapeHTML(incText) + '</td>' +
        '<td>' + escapeHTML(prereqText(f) || '—') + '</td>';
    } else {
      cells += '<td>' + escapeHTML(boostText) + '</td><td>' + escapeHTML(incText) + '</td>' +
        '<td>' + escapeHTML(f.species || '—') + '</td><td>' + escapeHTML(f.prereq || '—') + '</td>';
    }
    cells += '<td>' + srcBadgeHTML(f.source, f.sourceTitle) + '</td><td>' + links + '</td>';
    return '<tr>' + cells + '</tr>';
  }).join('');
}
function featSummaryText() {
  var parts = [];
  parts.push(featState.rules === '5e' ? '5e (2014)' : '5.5e (2024)');
  if (featState.q) parts.push('Search: “' + featState.q + '”');
  if (featState.source !== 'all') parts.push('Source: ' + sourceTitle(featState.rules, featState.source) + ' (' + featState.source + ')');
  if (featState.rules === '5.5e' && featState.type !== 'all') parts.push('Type: ' + featState.type);
  if (featState.boost !== 'all') parts.push('Increase: ' + (featState.boost === 'none' ? 'No increase' : featState.boost.charAt(0).toUpperCase() + featState.boost.slice(1)));
  if (featState.abilities.size) parts.push('Boosts: ' + ABILITIES.filter(function (a) { return featState.abilities.has(a.code); }).map(function (a) { return a.code; }).join(', '));
  return parts.join(' · ');
}
function rebuildFeatSourceOptions() {
  var sel = $('feat-source');
  var current = featState.source;
  var counts = {};
  featListForRules().forEach(function (f) { counts[f.source] = (counts[f.source] || 0) + 1; });
  var entries = Object.keys(counts).map(function (code) {
    return { code: code, title: sourceTitle(featState.rules, code), count: counts[code] };
  }).sort(function (a, b) { return a.title.localeCompare(b.title) || a.code.localeCompare(b.code); });
  if (current !== 'all' && !counts[current]) current = 'all';
  sel.innerHTML = '<option value="all">All sources</option>' + entries.map(function (e) {
    return '<option value="' + escapeHTML(e.code) + '">' + escapeHTML(e.title) + ' · ' + escapeHTML(e.code) + ' (' + e.count + ')</option>';
  }).join('');
  sel.value = current;
  featState.source = current;
}
function rebuildFeatTypePills() {
  var wrap = $('feat-type-pills');
  var row = $('feat-type-row');
  if (featState.rules !== '5.5e') { row.hidden = true; return; }
  row.hidden = false;
  var counts = {};
  DATA.feats55.forEach(function (f) { counts[f.type] = (counts[f.type] || 0) + 1; });
  if (featState.type !== 'all' && !counts[featState.type]) featState.type = 'all';
  var html = '<button type="button" class="filter-pill" data-feat-type="all" aria-pressed="' + String(featState.type === 'all') + '">All feats <span class="filter-pill__count">' + DATA.feats55.length + '</span></button>';
  TYPE_ORDER.filter(function (t) { return counts[t]; }).forEach(function (t) {
    html += '<button type="button" class="filter-pill" data-feat-type="' + escapeHTML(TYPE_SLUGS[t]) + '" aria-pressed="' + String(featState.type === t) + '">' + escapeHTML(t) + ' <span class="filter-pill__count">' + counts[t] + '</span></button>';
  });
  wrap.innerHTML = html;
}
function syncFeatControls() {
  $('feat-search').value = featState.q;
  $('feat-clear-search').hidden = featState.q === '';
  $('feat-search').closest('.input-wrap').classList.toggle('has-value', featState.q !== '');
  document.querySelectorAll('[data-feat-rules]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-feat-rules') === featState.rules));
  });
  document.querySelectorAll('[data-feat-view]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-feat-view') === featState.view));
  });
  document.querySelectorAll('[data-feat-ability]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(featState.abilities.has(b.getAttribute('data-feat-ability'))));
  });
  var sortSel = $('feat-sort');
  var sortVal = featState.sortKey + '-' + (featState.sortDir === 1 ? 'asc' : 'desc');
  sortSel.value = sortVal;
  Array.prototype.forEach.call(sortSel.options, function (o) {
    o.disabled = featState.rules !== '5.5e' && o.value.indexOf('type-') === 0;
  });
  if (sortSel.selectedOptions && sortSel.selectedOptions[0] && sortSel.selectedOptions[0].disabled) sortSel.value = 'name-asc';
  $('feat-boost').value = featState.boost;
}
function renderFeats() {
  rebuildFeatSourceOptions();
  rebuildFeatTypePills();
  syncFeatControls();
  var filtered = filteredFeats();
  var list = sortedFeats(filtered);
  var total = featListForRules().length;
  $('feat-status').textContent = 'Showing ' + list.length + ' of ' + total + ' feats.';
  $('feat-summary').textContent = list.length === total ? '' : featSummaryText();
  var anyFilter = featState.q !== '' || featState.source !== 'all' || featState.type !== 'all' ||
    featState.abilities.size > 0 || featState.boost !== 'all';
  $('feat-clear-filters').hidden = !anyFilter;
  var isTable = featState.view === 'table';
  $('feat-cards').hidden = isTable || list.length === 0;
  $('feat-table-area').hidden = !isTable || list.length === 0;
  $('feat-empty').hidden = list.length !== 0;
  if (!isTable) $('feat-cards').innerHTML = list.map(featCardHTML).join('');
  else renderFeatsTable(list);
}
function rebuildBgSourceOptions() {
  var sel = $('bg-source');
  var counts = {};
  DATA.backgrounds.forEach(function (b) { counts[b.source] = (counts[b.source] || 0) + 1; });
  var entries = Object.keys(counts).map(function (code) {
    return { code: code, title: sourceTitle('5.5e', code), count: counts[code] };
  }).sort(function (a, b) { return a.title.localeCompare(b.title) || a.code.localeCompare(b.code); });
  if (bgState.source !== 'all' && !counts[bgState.source]) bgState.source = 'all';
  sel.innerHTML = '<option value="all">All sources</option>' + entries.map(function (e) {
    return '<option value="' + escapeHTML(e.code) + '">' + escapeHTML(e.title) + ' · ' + escapeHTML(e.code) + ' (' + e.count + ')</option>';
  }).join('');
  sel.value = bgState.source;
}
function syncBgControls() {
  $('bg-search').value = bgState.q;
  $('bg-clear-search').hidden = bgState.q === '';
  $('bg-search').closest('.input-wrap').classList.toggle('has-value', bgState.q !== '');
  document.querySelectorAll('[data-bg-view]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-bg-view') === bgState.view));
  });
  document.querySelectorAll('[data-bg-ability]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(bgState.abilities.has(b.getAttribute('data-bg-ability'))));
  });
  $('bg-sort').value = bgState.sortKey + '-' + (bgState.sortDir === 1 ? 'asc' : 'desc');
}
function renderBgTable(list) {
  var theadEl = $('bg-thead');
  var tbodyEl = $('bg-tbody');
  theadEl.innerHTML = '<tr>' +
    '<th scope="col">' + sortHeaderHTML('Background', 'name', 'data-bg-sort-key') + '</th>' +
    '<th scope="col">Ability scores</th>' +
    '<th scope="col">' + sortHeaderHTML('Origin feat', 'feat', 'data-bg-sort-key') + '</th>' +
    '<th scope="col">Skills</th><th scope="col">Tools</th>' +
    '<th scope="col">' + sortHeaderHTML('Source', 'source', 'data-bg-sort-key') + '</th>' +
    '<th scope="col">Links</th></tr>';
  setSortIcons(theadEl, bgState.sortKey, bgState.sortDir, 'data-bg-sort-key');
  tbodyEl.innerHTML = list.map(function (b) {
    var mapped = featForBackground(b.featGiven);
    var featHTML = mapped
      ? '<button type="button" class="inline-feat-link" data-open-feat="5.5e:' + escapeHTML(mapped.slug) + '">' + escapeHTML(b.featGiven) + '</button>'
      : escapeHTML(b.featGiven);
    var links = extLinksHTML(b.dndbeyond, b.wikidot) || '—';
    return '<tr>' +
      '<td><button type="button" class="ds-table__openlink" data-open-bg="' + escapeHTML(b.slug) + '" aria-label="Open ' + escapeHTML(b.name) + ' background details">' + escapeHTML(b.name) + '</button></td>' +
      '<td>' + escapeHTML((b.abilities || []).join(' · ') || '—') + '</td>' +
      '<td>' + featHTML + '</td>' +
      '<td>' + escapeHTML((b.skills || []).join(', ')) + '</td>' +
      '<td>' + escapeHTML(b.tool) + '</td>' +
      '<td>' + srcBadgeHTML(b.source, b.sourceTitle) + '</td>' +
      '<td>' + links + '</td></tr>';
  }).join('');
}
function bgSummaryText() {
  var parts = [];
  if (bgState.q) parts.push('Search: “' + bgState.q + '”');
  if (bgState.source !== 'all') parts.push('Source: ' + sourceTitle('5.5e', bgState.source) + ' (' + bgState.source + ')');
  if (bgState.abilities.size) parts.push('Abilities include: ' + ABILITIES.filter(function (a) { return bgState.abilities.has(a.code); }).map(function (a) { return a.name; }).join(', '));
  return parts.join(' · ');
}
function renderBackgrounds() {
  rebuildBgSourceOptions();
  syncBgControls();
  var list = sortedBackgrounds(filteredBackgrounds());
  $('bg-status').textContent = 'Showing ' + list.length + ' of ' + DATA.backgrounds.length + ' backgrounds.';
  $('bg-summary').textContent = list.length === DATA.backgrounds.length ? '' : bgSummaryText();
  var anyFilter = bgState.q !== '' || bgState.source !== 'all' || bgState.abilities.size > 0;
  $('bg-clear-filters').hidden = !anyFilter;
  var isTable = bgState.view === 'table';
  $('bg-cards').hidden = isTable || list.length === 0;
  $('bg-table-area').hidden = !isTable || list.length === 0;
  $('bg-empty').hidden = list.length !== 0;
  if (!isTable) $('bg-cards').innerHTML = list.map(bgCardHTML).join('');
  else renderBgTable(list);
}
function renderSources() {
  function countBy(list) {
    var m = {};
    list.forEach(function (x) { m[x.source] = (m[x.source] || 0) + 1; });
    return m;
  }
  var c5 = countBy(DATA.feats5e), c55 = countBy(DATA.feats55), cb = countBy(DATA.backgrounds);
  $('sources-5e-list').innerHTML = DATA.sources['5e'].map(function (s) {
    var n = c5[s.code] || 0;
    var counts = n > 0
      ? '<a href="#/feats?rules=5e&amp;source=' + escapeHTML(s.code) + '">' + escapeHTML(pluralCount(n, 'feat', 'feats')) + '</a>'
      : '<span class="source-row__zero">No entries yet</span>';
    return '<li class="source-row"><span class="source-row__code">' + escapeHTML(s.code) + '</span><span class="source-row__title">' + escapeHTML(s.title) + '</span><span class="source-row__counts">' + counts + '</span></li>';
  }).join('');
  $('sources-55-list').innerHTML = DATA.sources['5.5e'].map(function (s) {
    var nf = c55[s.code] || 0, nb = cb[s.code] || 0;
    var fc = nf > 0 ? '<a href="#/feats?source=' + escapeHTML(s.code) + '">' + escapeHTML(pluralCount(nf, 'feat', 'feats')) + '</a>' : '<span class="source-row__zero">No feats yet</span>';
    var bc = nb > 0 ? '<a href="#/backgrounds?source=' + escapeHTML(s.code) + '">' + escapeHTML(pluralCount(nb, 'background', 'backgrounds')) + '</a>' : '<span class="source-row__zero">No backgrounds yet</span>';
    return '<li class="source-row"><span class="source-row__code">' + escapeHTML(s.code) + '</span><span class="source-row__title">' + escapeHTML(s.title) + '</span><span class="source-row__counts">' + fc + bc + '</span></li>';
  }).join('');
}
function buildAbilityPills(wrapId, attr) {
  $(wrapId).innerHTML = ABILITIES.map(function (a) {
    return '<button type="button" class="filter-pill" ' + attr + '="' + a.code + '" aria-pressed="false" aria-label="' + a.name + '">' + a.code + '</button>';
  }).join('');
}
buildAbilityPills('feat-ability-pills', 'data-feat-ability');
buildAbilityPills('bg-ability-pills', 'data-bg-ability');

/* ============ Detail dialog ============ */
function dialogActionsHTML() {
  return '<div class="dialog-actions">' +
    '<textarea class="dialog-copy-fallback" id="dialog-copy-fallback" readonly hidden aria-label="Summary text to copy manually"></textarea>' +
    '<button type="button" class="ds-btn ds-btn--primary ds-btn--md" data-copy-summary><svg class="ds-btn__icon icon" aria-hidden="true"><use href="#i-copy"/></svg>Copy summary</button>' +
    '<button type="button" class="ds-btn ds-btn--secondary ds-btn--md" data-close-dialog>Close</button>' +
    '<p class="dialog-status" id="dialog-status" role="status" aria-live="polite"></p></div>';
}
function refLinksSectionHTML(dnd, wiki) {
  var links = '';
  if (dnd) links += '<a class="ds-btn ds-btn--secondary ds-btn--sm" href="' + escapeHTML(dnd) + '" target="_blank" rel="noopener">D&amp;D Beyond <svg class="ds-btn__icon icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (opens in a new tab)</span></a>';
  if (wiki) links += '<a class="ds-btn ds-btn--secondary ds-btn--sm" href="' + escapeHTML(wiki) + '" target="_blank" rel="noopener">Wikidot <svg class="ds-btn__icon icon" aria-hidden="true"><use href="#i-external"/></svg><span class="sr-only"> (opens in a new tab)</span></a>';
  return '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Reference links</h3>' +
    (links ? '<div class="chip-row">' + links + '</div>' : '<p class="dialog-rule-note">No links in the sheet.</p>') + '</section>';
}
function populateFeatDialog(f) {
  currentFeat = f;
  currentBg = null;
  lastDialogKey = 'feat:' + f.rules + ':' + f.slug;
  dialogEyebrowEl.textContent = f.rules === '5.5e' ? '5.5e feat · ' + (f.type || '') : '5e feat';
  dialogMetaEl.innerHTML = srcBadgeHTML(f.source, f.sourceTitle);
  dialogTitleEl.textContent = f.name;
  var prereqLines = '';
  if (f.species) prereqLines += '<p class="card__meta-text"><strong>Species:</strong> ' + escapeHTML(f.species) + '</p>';
  if (f.prereq) prereqLines += '<p class="card__meta-text">' + escapeHTML(f.prereq) + '</p>';
  var granted = '';
  if (f.rules === '5.5e') {
    var list = BGS_BY_FEAT.get(f.slug) || [];
    granted = '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Granted by backgrounds</h3>' +
      (list.length
        ? '<div class="chip-row">' + list.map(function (b) {
            return '<button type="button" class="grant-chip" data-open-bg="' + escapeHTML(b.slug) + '" aria-label="' + escapeHTML(b.name) + ' — ' + escapeHTML(b.sourceTitle) + '"><span>' + escapeHTML(b.name) + '</span><span class="chip-source" aria-hidden="true">· ' + escapeHTML(b.source) + '</span></button>';
          }).join('') + '</div>'
        : '<p class="dialog-rule-note">No background in the 5.5e sheet grants this feat.</p>') + '</section>';
  }
  dialogBodyEl.innerHTML =
    '<p class="dialog-feat-desc" style="margin-top:0">' + escapeHTML(f.description) + '</p>' +
    '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Ability boost</h3>' +
    pipsHTML(f.abilities, 'lg') + '<p class="dialog-lead">' + escapeHTML(abilitySentence(f)) + '</p>' +
    '<p class="dialog-rule-note">' + escapeHTML(abilitySummaryText(f)) + '</p></section>' +
    '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Prerequisite</h3>' +
    (prereqLines || '<p class="card__meta-text">None.</p>') + '</section>' +
    refLinksSectionHTML(f.dndbeyond, f.wikidot) +
    granted +
    dialogActionsHTML();
  dialogScrollEl.scrollTop = 0;
  resetCopyUI();
}
function populateBgDialog(b) {
  currentBg = b;
  currentFeat = null;
  lastDialogKey = 'bg:' + b.slug;
  dialogEyebrowEl.textContent = '5.5e background';
  dialogMetaEl.innerHTML = srcBadgeHTML(b.source, b.sourceTitle);
  dialogTitleEl.textContent = b.name;
  var mapped = featForBackground(b.featGiven);
  var featHTML = mapped
    ? '<button type="button" class="inline-feat-link" data-open-feat="5.5e:' + escapeHTML(mapped.slug) + '">' + escapeHTML(b.featGiven) + '<span class="sr-only"> — open feat details</span></button>'
    : '<p class="card__meta-text">' + escapeHTML(b.featGiven) + '</p>';
  var skills = (b.skills || []).map(function (s) { return '<span class="trait-chip">' + escapeHTML(s) + '</span>'; }).join('');
  dialogBodyEl.innerHTML =
    '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Ability scores</h3>' +
    '<p class="dialog-lead">' + escapeHTML(bgAbilitySentence(b)) + '</p>' + pipsHTML(b.abilities, 'lg') + '</section>' +
    '<section class="dialog-section"><h3 class="eyebrow dialog-section__title">Origin feat</h3>' + featHTML + '</section>' +
    '<section class="skills-tool"><div><h3 class="eyebrow dialog-section__title">Skills</h3><div class="chip-row">' + skills + '</div></div>' +
    '<div><h3 class="eyebrow dialog-section__title">Tool</h3><p class="meta-text">' + escapeHTML(b.tool) + '</p></div></section>' +
    refLinksSectionHTML(b.dndbeyond, b.wikidot) +
    '<p class="dialog-source-note">Source · ' + escapeHTML(b.source) + ' — ' + escapeHTML(b.sourceTitle) + '</p>' +
    dialogActionsHTML();
  dialogScrollEl.scrollTop = 0;
  resetCopyUI();
}
function resetCopyUI() {
  var fb = document.getElementById('dialog-copy-fallback');
  if (fb) { fb.hidden = true; fb.value = ''; }
  var st = document.getElementById('dialog-status');
  if (st) st.textContent = '';
}
function setCopyStatus(message) {
  var statusEl = document.getElementById('dialog-status');
  if (!statusEl) return;
  statusEl.textContent = message;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(function () {
    if (statusEl.textContent === message) statusEl.textContent = '';
  }, 4000);
}
function fallbackCopy(text, done, fail) {
  var ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  var ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  if (ok) done(); else fail();
}
function copySummaryText() {
  if (currentFeat) {
    var f = currentFeat;
    var kind = f.rules === '5.5e' ? (f.type ? f.type + ' feat' : '5.5e feat') : '5e feat';
    var boost = (!f.abilities || !f.abilities.length) ? 'None' : abilitySummaryText(f);
    var pre = prereqText(f) || 'None';
    return f.name + ' — ' + kind + ' (' + f.source + ', ' + f.sourceTitle + '). ' + f.description +
      ' Ability boost: ' + boost + '. Prerequisite: ' + pre + '.';
  }
  if (currentBg) {
    var b = currentBg;
    return b.name + ' — 5.5e background (' + b.source + ', ' + b.sourceTitle + '). Ability boosts: ' +
      (b.abilities || []).join(', ') + '. Origin feat: ' + b.featGiven + '. Skills: ' + (b.skills || []).join(', ') +
      '. Tool: ' + b.tool + '.';
  }
  return '';
}
function copySummary() {
  var text = copySummaryText();
  if (!text) return;
  var fallbackEl = document.getElementById('dialog-copy-fallback');
  var done = function () {
    if (fallbackEl) { fallbackEl.hidden = true; fallbackEl.value = ''; }
    setCopyStatus('Copied to clipboard.');
  };
  var fail = function () {
    if (fallbackEl) {
      fallbackEl.value = text;
      fallbackEl.hidden = false;
      fallbackEl.focus();
      fallbackEl.select();
    }
    setCopyStatus("Couldn't copy automatically — the summary is selected below; press Ctrl+C or Cmd+C to copy.");
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done, fail); });
  } else {
    fallbackCopy(text, done, fail);
  }
}
function openDialogKnown() {
  if (!dialogEl.open) dialogEl.showModal();
  dialogTitleEl.focus({ preventScroll: true });
}
function closeDialog() {
  if (history.state && history.state.dialogPushed) {
    history.back();
    return;
  }
  var parsed = parseHash();
  if (parsed.kind === 'feat') { navigateHash(buildFeatsHash(), { replace: true, focusHeading: true }); return; }
  if (parsed.kind === 'bg') { navigateHash(buildBackgroundsHash(), { replace: true, focusHeading: true }); return; }
  if (dialogEl.open) dialogEl.close();
}
document.getElementById('dialog-close').addEventListener('click', function () { closeDialog(); });
dialogEl.addEventListener('click', function (e) {
  if (e.target === dialogEl) closeDialog();
});
dialogEl.addEventListener('cancel', function (e) {
  e.preventDefault();
  closeDialog();
});
dialogBodyEl.addEventListener('click', function (e) {
  if (e.target.closest('[data-copy-summary]')) copySummary();
  else if (e.target.closest('[data-close-dialog]')) closeDialog();
});
document.addEventListener('click', function (e) {
  var featBtn = e.target.closest('[data-open-feat]');
  var bgBtn = e.target.closest('[data-open-bg]');
  if (featBtn) {
    var parts = featBtn.getAttribute('data-open-feat').split(':');
    var rules = parts[0], slug = parts.slice(1).join(':');
    var feat = (rules === '5e' ? FEATS5E_BY_SLUG : FEATS55_BY_SLUG).get(slug);
    if (!feat) return;
    if (dialogEl.open) {
      populateFeatDialog(feat);
      history.replaceState(history.state, '', buildFeatsHash(feat.rules + '/' + feat.slug));
      document.title = feat.name + ' — Origin Index';
      dialogTitleEl.focus({ preventScroll: true });
    } else {
      var url = currentView === 'feats' ? buildFeatsHash(feat.rules + '/' + feat.slug) : '#/feats/' + feat.rules + '/' + encodeURIComponent(feat.slug);
      history.pushState({ dialogPushed: true }, '', url);
      handleRoute({ focusHeading: false });
    }
    return;
  }
  if (bgBtn) {
    var bslug = bgBtn.getAttribute('data-open-bg');
    var bg = BGS_BY_SLUG.get(bslug);
    if (!bg) return;
    if (dialogEl.open) {
      populateBgDialog(bg);
      history.replaceState(history.state, '', buildBackgroundsHash(bg.slug));
      document.title = bg.name + ' — Origin Index';
      dialogTitleEl.focus({ preventScroll: true });
    } else {
      var burl = currentView === 'backgrounds' ? buildBackgroundsHash(bg.slug) : '#/backgrounds/' + encodeURIComponent(bg.slug);
      history.pushState({ dialogPushed: true }, '', burl);
      handleRoute({ focusHeading: false });
    }
  }
});

/* ============ Filter wiring: feats ============ */
function announceFeatSort() {
  var el = $('feat-sort-status');
  el.textContent = 'Sorted by ' + (FEAT_SORT_LABELS[featState.sortKey] || featState.sortKey) + ', ' +
    (featState.sortDir === 1 ? 'ascending' : 'descending') + ', ' + filteredFeats().length + ' rows.';
}
function setFeatSort(key, dir) {
  featState.sortKey = key;
  featState.sortDir = dir;
  renderFeats();
  announceFeatSort();
  syncCurrentURL();
}
$('feat-search').addEventListener('input', function () {
  featState.q = this.value;
  $('feat-clear-search').hidden = this.value === '';
  this.closest('.input-wrap').classList.toggle('has-value', this.value !== '');
  renderFeats();
  syncCurrentURL();
});
function clearFeatSearch() {
  featState.q = '';
  $('feat-search').value = '';
  $('feat-clear-search').hidden = true;
  $('feat-search').closest('.input-wrap').classList.remove('has-value');
  renderFeats();
  syncCurrentURL();
  $('feat-search').focus();
}
$('feat-clear-search').addEventListener('click', clearFeatSearch);
$('feat-sort').addEventListener('change', function () {
  var sep = this.value.lastIndexOf('-');
  setFeatSort(this.value.slice(0, sep), this.value.slice(sep + 1) === 'desc' ? -1 : 1);
});
document.querySelectorAll('[data-feat-view]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    featState.view = btn.getAttribute('data-feat-view');
    renderFeats();
    syncCurrentURL();
  });
});
document.querySelectorAll('[data-feat-rules]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    featState.rules = btn.getAttribute('data-feat-rules');
    featState.type = 'all';
    featState.source = 'all';
    if (featState.sortKey === 'type') { featState.sortKey = 'name'; featState.sortDir = 1; }
    renderFeats();
    syncCurrentURL();
  });
});
$('feat-source').addEventListener('change', function () {
  featState.source = this.value;
  renderFeats();
  syncCurrentURL();
});
$('feat-boost').addEventListener('change', function () {
  featState.boost = this.value;
  renderFeats();
  syncCurrentURL();
});
document.addEventListener('click', function (e) {
  var ab = e.target.closest('[data-feat-ability]');
  if (ab) {
    var code = ab.getAttribute('data-feat-ability');
    if (featState.abilities.has(code)) featState.abilities.delete(code); else featState.abilities.add(code);
    ab.setAttribute('aria-pressed', String(featState.abilities.has(code)));
    renderFeats();
    syncCurrentURL();
    return;
  }
  var tb = e.target.closest('[data-feat-type]');
  if (tb) {
    var tv = tb.getAttribute('data-feat-type');
    featState.type = tv === 'all' ? 'all' : (SLUG_TYPES[tv] || 'all');
    renderFeats();
    syncCurrentURL();
    return;
  }
  var sk = e.target.closest('[data-feat-sort-key]');
  if (sk) {
    var key = sk.getAttribute('data-feat-sort-key');
    if (featState.sortKey === key) setFeatSort(key, featState.sortDir * -1);
    else setFeatSort(key, 1);
  }
});
function clearFeatFilters() {
  featState.q = '';
  featState.type = 'all';
  featState.source = 'all';
  featState.abilities.clear();
  featState.boost = 'all';
  $('feat-search').value = '';
  $('feat-clear-search').hidden = true;
  $('feat-search').closest('.input-wrap').classList.remove('has-value');
  renderFeats();
  syncCurrentURL();
  $('feat-search').focus();
}
$('feat-clear-filters').addEventListener('click', clearFeatFilters);
$('feat-empty-clear').addEventListener('click', clearFeatFilters);

/* ============ Filter wiring: backgrounds ============ */
function announceBgSort() {
  $('bg-sort-status').textContent = 'Sorted by ' + (BG_SORT_LABELS[bgState.sortKey] || bgState.sortKey) + ', ' +
    (bgState.sortDir === 1 ? 'ascending' : 'descending') + ', ' + filteredBackgrounds().length + ' rows.';
}
function setBgSort(key, dir) {
  bgState.sortKey = key;
  bgState.sortDir = dir;
  renderBackgrounds();
  announceBgSort();
  syncCurrentURL();
}
$('bg-search').addEventListener('input', function () {
  bgState.q = this.value;
  $('bg-clear-search').hidden = this.value === '';
  this.closest('.input-wrap').classList.toggle('has-value', this.value !== '');
  renderBackgrounds();
  syncCurrentURL();
});
function clearBgSearch() {
  bgState.q = '';
  $('bg-search').value = '';
  $('bg-clear-search').hidden = true;
  $('bg-search').closest('.input-wrap').classList.remove('has-value');
  renderBackgrounds();
  syncCurrentURL();
  $('bg-search').focus();
}
$('bg-clear-search').addEventListener('click', clearBgSearch);
$('bg-sort').addEventListener('change', function () {
  var sep = this.value.lastIndexOf('-');
  setBgSort(this.value.slice(0, sep), this.value.slice(sep + 1) === 'desc' ? -1 : 1);
});
document.querySelectorAll('[data-bg-view]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    bgState.view = btn.getAttribute('data-bg-view');
    renderBackgrounds();
    syncCurrentURL();
  });
});
$('bg-source').addEventListener('change', function () {
  bgState.source = this.value;
  renderBackgrounds();
  syncCurrentURL();
});
document.addEventListener('click', function (e) {
  var ab = e.target.closest('[data-bg-ability]');
  if (ab) {
    var code = ab.getAttribute('data-bg-ability');
    if (bgState.abilities.has(code)) bgState.abilities.delete(code); else bgState.abilities.add(code);
    ab.setAttribute('aria-pressed', String(bgState.abilities.has(code)));
    renderBackgrounds();
    syncCurrentURL();
    return;
  }
  var sk = e.target.closest('[data-bg-sort-key]');
  if (sk) {
    var key = sk.getAttribute('data-bg-sort-key');
    if (bgState.sortKey === key) setBgSort(key, bgState.sortDir * -1);
    else setBgSort(key, 1);
  }
});
function clearBgFilters() {
  bgState.q = '';
  bgState.source = 'all';
  bgState.abilities.clear();
  $('bg-search').value = '';
  $('bg-clear-search').hidden = true;
  $('bg-search').closest('.input-wrap').classList.remove('has-value');
  renderBackgrounds();
  syncCurrentURL();
  $('bg-search').focus();
}
$('bg-clear-filters').addEventListener('click', clearBgFilters);
$('bg-empty-clear').addEventListener('click', clearBgFilters);

/* ============ URL builders ============ */
function validAbilityCodes(value) {
  if (!value) return [];
  var valid = ABILITIES.map(function (a) { return a.code; });
  var out = [];
  value.split(',').forEach(function (s) {
    var c = s.trim().toUpperCase();
    if (valid.includes(c) && !out.includes(c)) out.push(c);
  });
  return valid.filter(function (c) { return out.includes(c); });
}
function buildFeatsHash(slugPath) {
  var path = '#/feats' + (slugPath ? '/' + slugPath.split('/').map(encodeURIComponent).join('/') : '');
  var p = new URLSearchParams();
  if (featState.rules === '5e') p.set('rules', '5e');
  if (featState.q) p.set('q', featState.q);
  if (featState.rules === '5.5e' && featState.type !== 'all') p.set('type', TYPE_SLUGS[featState.type] || featState.type);
  if (featState.source !== 'all') p.set('source', featState.source);
  if (featState.abilities.size) p.set('ability', ABILITIES.filter(function (a) { return featState.abilities.has(a.code); }).map(function (a) { return a.code; }).join(','));
  if (featState.boost !== 'all') p.set('boost', featState.boost);
  if (featState.view === 'table') p.set('view', 'table');
  if (!(featState.sortKey === 'name' && featState.sortDir === 1)) p.set('sort', featState.sortKey + '-' + (featState.sortDir === 1 ? 'asc' : 'desc'));
  var qs = p.toString();
  return qs ? path + '?' + qs : path;
}
function buildBackgroundsHash(slug) {
  var path = '#/backgrounds' + (slug ? '/' + encodeURIComponent(slug) : '');
  var p = new URLSearchParams();
  if (bgState.q) p.set('q', bgState.q);
  if (bgState.source !== 'all') p.set('source', bgState.source);
  if (bgState.abilities.size) p.set('abilities', ABILITIES.filter(function (a) { return bgState.abilities.has(a.code); }).map(function (a) { return a.code; }).join(','));
  if (bgState.view === 'table') p.set('view', 'table');
  if (!(bgState.sortKey === 'name' && bgState.sortDir === 1)) p.set('sort', bgState.sortKey + '-' + (bgState.sortDir === 1 ? 'asc' : 'desc'));
  var qs = p.toString();
  return qs ? path + '?' + qs : path;
}
function syncURL(hash) {
  if (window.location.hash !== hash) history.replaceState(history.state, '', hash);
}
function syncCurrentURL() {
  if (currentView === 'feats') syncURL(buildFeatsHash());
  else if (currentView === 'backgrounds') syncURL(buildBackgroundsHash());
}
function navigateHash(hash, opts) {
  if (opts && opts.replace) history.replaceState(history.state, '', hash);
  else history.pushState(null, '', hash);
  handleRoute({ focusHeading: !(opts && opts.replace), focusSelector: opts && opts.focusSelector });
}

/* ============ Router ============ */
var TITLES = {
  overview: 'Origin Index — Find your next feat',
  feats: 'Feats — Origin Index',
  backgrounds: 'Backgrounds — Origin Index',
  sources: 'Sources — Origin Index',
  notfound: 'Page not found — Origin Index'
};
var HEADING_IDS = {
  overview: 'overview-title', feats: 'feats-title', backgrounds: 'backgrounds-title',
  sources: 'sources-title', notfound: 'notfound-title'
};
var NAV_MAP = { '#/': 'overview', '#/feats': 'feats', '#/backgrounds': 'backgrounds', '#/sources': 'sources' };
function parseHash() {
  var hash = window.location.hash || '';
  if (hash === '' || hash === '#' || hash === '#/') return { view: 'overview', params: new URLSearchParams(), kind: null };
  if (hash === '#main-content') return { view: '_ignore', params: new URLSearchParams(), kind: null };
  try {
    var raw = hash.slice(1);
    if (raw.charAt(0) !== '/') return { view: 'notfound', params: new URLSearchParams(), kind: null };
    var qi = raw.indexOf('?');
    var path = qi >= 0 ? raw.slice(0, qi) : raw;
    var params = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : '');
    var segs = path.split('/').filter(Boolean).map(function (s) { return decodeURIComponent(s); });
    if (segs.length === 0) return { view: 'overview', params: params, kind: null };
    if (segs[0] === 'feats') {
      if (segs.length === 1) return { view: 'feats', params: params, kind: null };
      if (segs.length === 3) return { view: 'feats', params: params, kind: 'feat', featRules: segs[1], featSlug: segs[2] };
      return { view: 'notfound', params: params, kind: null };
    }
    if (segs[0] === 'backgrounds') {
      if (segs.length === 1) return { view: 'backgrounds', params: params, kind: null };
      if (segs.length === 2) return { view: 'backgrounds', params: params, kind: 'bg', bgSlug: segs[1] };
      return { view: 'notfound', params: params, kind: null };
    }
    if (segs.length === 1 && segs[0] === 'sources') return { view: 'sources', params: params, kind: null };
    return { view: 'notfound', params: params, kind: null };
  } catch (e) {
    return { view: 'notfound', params: new URLSearchParams(), kind: null };
  }
}
function parseSort(value, allowed) {
  var m = String(value || '').match(/^([a-z]+)-(asc|desc)$/);
  if (!m || !allowed.includes(m[1])) return { key: 'name', dir: 1 };
  return { key: m[1], dir: m[2] === 'desc' ? -1 : 1 };
}
function applyFeatsParams(params, fallbackRules) {
  var rp = params.get('rules');
  featState.rules = rp === '5e' ? '5e' : rp === '5.5e' ? '5.5e' : (fallbackRules || '5.5e');
  featState.q = params.get('q') || '';
  var typeRaw = params.get('type') || 'all';
  var typeLabel = TYPE_ORDER.includes(typeRaw) ? typeRaw : (SLUG_TYPES[typeRaw] || 'all');
  featState.type = (featState.rules === '5.5e' && TYPE_ORDER.includes(typeLabel)) ? typeLabel : 'all';
  var src = params.get('source') || 'all';
  var validSources = {};
  featListForRules().forEach(function (f) { validSources[f.source] = true; });
  featState.source = (src === 'all' || validSources[src]) ? src : 'all';
  featState.abilities = new Set(validAbilityCodes(params.get('ability')));
  var boost = params.get('boost');
  featState.boost = ['fixed', 'chosen', 'none'].includes(boost) ? boost : 'all';
  featState.view = params.get('view') === 'table' ? 'table' : 'cards';
  var allowed = featState.rules === '5.5e' ? ['name', 'source', 'boosts', 'type'] : ['name', 'source', 'boosts'];
  var s = parseSort(params.get('sort'), allowed);
  featState.sortKey = s.key;
  featState.sortDir = s.dir;
  renderFeats();
}
function applyBgParams(params) {
  bgState.q = params.get('q') || '';
  var src = params.get('source') || 'all';
  var validSources = {};
  DATA.backgrounds.forEach(function (b) { validSources[b.source] = true; });
  bgState.source = (src === 'all' || validSources[src]) ? src : 'all';
  bgState.abilities = new Set(validAbilityCodes(params.get('abilities')));
  bgState.view = params.get('view') === 'table' ? 'table' : 'cards';
  var s = parseSort(params.get('sort'), ['name', 'feat', 'source']);
  bgState.sortKey = s.key;
  bgState.sortDir = s.dir;
  renderBackgrounds();
}
function setNotFoundTexts(kind) {
  var eyebrowEl = $('notfound-eyebrow'), titleEl = $('notfound-title'), ledeEl = $('notfound-lede');
  if (kind === 'feat') {
    eyebrowEl.textContent = 'Not in the index';
    titleEl.textContent = 'Feat not found';
    ledeEl.textContent = "That feat isn't in the index. Check the link, or browse all feats.";
  } else if (kind === 'bg') {
    eyebrowEl.textContent = 'Not in the index';
    titleEl.textContent = 'Background not found';
    ledeEl.textContent = "That background isn't in the index. Check the link, or browse all backgrounds.";
  } else {
    eyebrowEl.textContent = 'Off the map';
    titleEl.textContent = 'Page not found';
    ledeEl.textContent = "We couldn't find that page in the index.";
  }
}
function showView(view) {
  document.querySelectorAll('.view').forEach(function (section) {
    section.hidden = section.getAttribute('data-view') !== view;
  });
  document.querySelectorAll('[data-nav-link]').forEach(function (link) {
    if (NAV_MAP[link.getAttribute('href')] === view) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  currentView = view;
  closeNav();
  window.scrollTo(0, 0);
}
function handleRoute(options) {
  options = options || {};
  var parsed = parseHash();
  if (parsed.view === '_ignore') return;
  var view = parsed.view;
  var wasDialogOpen = dialogEl.open;
  var closedKey = lastDialogKey;
  var dialogFeat = null, dialogBg = null;
  var notFoundKind = null;
  if (parsed.view === 'feats' && parsed.kind === 'feat') {
    if (parsed.featRules === '5e' || parsed.featRules === '5.5e') {
      dialogFeat = (parsed.featRules === '5e' ? FEATS5E_BY_SLUG : FEATS55_BY_SLUG).get(parsed.featSlug) || null;
    }
    if (!dialogFeat) { view = 'notfound'; notFoundKind = 'feat'; }
    else featState.rules = parsed.featRules;
  }
  if (parsed.view === 'backgrounds' && parsed.kind === 'bg') {
    dialogBg = BGS_BY_SLUG.get(parsed.bgSlug) || null;
    if (!dialogBg) { view = 'notfound'; notFoundKind = 'bg'; }
  }
  if (view === 'feats') {
    if (dialogFeat) parsed.params.set('rules', parsed.featRules);
    applyFeatsParams(parsed.params, dialogFeat ? dialogFeat.rules : undefined);
  }
  else if (view === 'backgrounds') applyBgParams(parsed.params);
  if (view === 'notfound') setNotFoundTexts(notFoundKind || 'page');
  var wantKey = dialogFeat ? 'feat:' + dialogFeat.rules + ':' + dialogFeat.slug : (dialogBg ? 'bg:' + dialogBg.slug : null);
  if (wantKey) {
    if (!(dialogEl.open && lastDialogKey === wantKey)) {
      if (dialogFeat) populateFeatDialog(dialogFeat); else populateBgDialog(dialogBg);
    }
  } else if (dialogEl.open) {
    dialogEl.close();
  }
  showView(view);
  var openedFresh = false;
  if (wantKey && !dialogEl.open) { dialogEl.showModal(); openedFresh = true; }
  if (openedFresh) dialogTitleEl.focus({ preventScroll: true });
  if (wantKey) {
    document.title = (dialogFeat ? dialogFeat.name : dialogBg.name) + ' — Origin Index';
  } else if (view === 'notfound' && notFoundKind === 'feat') {
    document.title = 'Feat not found — Origin Index';
  } else if (view === 'notfound' && notFoundKind === 'bg') {
    document.title = 'Background not found — Origin Index';
  } else {
    document.title = TITLES[view];
  }
  if (options.initial || wantKey) return;
  var focused = false;
  if (options.focusSelector) {
    var focusEl = document.querySelector(options.focusSelector);
    if (focusEl && focusEl.getClientRects().length) { focusEl.focus({ preventScroll: true }); focused = true; }
  }
  if (!focused && wasDialogOpen && closedKey) {
    var sel = closedKey.indexOf('feat:') === 0
      ? '[data-open-feat="' + closedKey.slice(5) + '"]'
      : '[data-open-bg="' + closedKey.slice(3) + '"]';
    var openerBtn = null;
    document.querySelectorAll(sel).forEach(function (btn) {
      if (!openerBtn && btn.getClientRects().length) openerBtn = btn;
    });
    if (openerBtn) { openerBtn.focus({ preventScroll: true }); focused = true; }
  }
  if (!focused && options.focusHeading) {
    var heading = document.getElementById(HEADING_IDS[view]);
    if (heading) heading.focus({ preventScroll: true });
  }
}
window.addEventListener('hashchange', function () { handleRoute({ focusHeading: true }); });
document.getElementById('skip-link').addEventListener('click', function (e) {
  e.preventDefault();
  var main = document.getElementById('main-content');
  main.focus({ preventScroll: false });
  window.scrollTo(0, 0);
});

/* ============ Home search ============ */
var homeSearchEl = $('home-search');
var homeScopeEl = $('home-scope');
function resetFeatFiltersForHome(rules, q) {
  featState.rules = rules;
  featState.q = q;
  featState.type = 'all';
  featState.source = 'all';
  featState.abilities.clear();
  featState.boost = 'all';
}
$('home-search-form').addEventListener('submit', function (e) {
  e.preventDefault();
  var q = homeSearchEl.value;
  var scope = homeScopeEl.value;
  if (scope === 'backgrounds') {
    bgState.q = q;
    bgState.source = 'all';
    bgState.abilities.clear();
    navigateHash(buildBackgroundsHash(), { focusHeading: false, focusSelector: '#bg-search' });
  } else {
    resetFeatFiltersForHome(scope === 'feats-5' ? '5e' : '5.5e', q);
    navigateHash(buildFeatsHash(), { focusHeading: false, focusSelector: '#feat-search' });
  }
});

/* ============ Init ============ */
(function init() {
  var ok = DATA.feats5e.length === 105 && DATA.feats55.length === 212 && DATA.backgrounds.length === 73 &&
    DATA.sources['5e'].length === 13 && DATA.sources['5.5e'].length === 9;
  if (ok) console.log('Origin Index data check passed');
  else console.error('Origin Index data check failed', {
    feats5e: DATA.feats5e.length, feats55: DATA.feats55.length, backgrounds: DATA.backgrounds.length,
    sources5e: DATA.sources['5e'].length, sources55: DATA.sources['5.5e'].length
  });
  renderSources();
  handleRoute({ focusHeading: false, initial: true });
})();
})();
