{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const doiUrl = d => "https://doi.org/" + d;
const bold = au => esc(au).replace(esc(ME), "<b>" + esc(ME) + "</b>");
const ALL = PAPERS.concat(CONFERENCE);
const paper = id => ALL.find(p => p.id === id);
const lineName = k => (LINES[k].n ? LINES[k].n + " " : "") + LINES[k].name;
const srcName = p => p.j ? `${p.j}, ${p.y}` : `Conference talk, ${p.ab} ${p.y}`;

/* ---------- Addresses ---------- */
/* The preview is a single page with anchors. On the published website every tab has its own address, and <html data-root> leads back to the start. */
const PAGES = "root" in document.documentElement.dataset, ROOT = document.documentElement.dataset.root || "";
const VIEWS = { home: "", research: "research.html", publications: "publications.html", popular: "popular-science.html", talks: "talks.html", awards: "awards.html", teaching: "teaching.html", cv: "cv.html", personal: "personal.html", imprint: "imprint.html", privacy: "privacy.html" };
const viewOf = id => { const k = id.split("-")[0]; return { paper: "publications", diss: "publications", talk: "talks" }[k] || (k in VIEWS ? k : ""); };
/* Link to a tab or to a place in a tab, for example to("cv") or to("paper-remote") */
const to = id => {
  const v = viewOf(id);
  if (!PAGES || !v || (v !== id && $("#" + v))) return "#" + id;
  return (ROOT + VIEWS[v] || "./") + (v === id ? "" : "#" + id);
};
const at = p => to((p.j ? "paper-" : "talk-") + p.id);
/* Fills an element if it is on this page */
const put = (s, html) => { const e = $(s); if (e) e.innerHTML = html(); };

const refs = ids => (ids || []).length ? `<p class="src">${ids.map(paper).map(p => `<a href="${at(p)}">${esc(srcName(p))}</a>`).join("")}</p>` : "";

/* Line icons on a 28 by 28 grid */
const ICON = {
  resume: "M7 3.500h10l5 5v16H7z M17 3.500v5h5 M10 12.500h9 M10 16h9 M10 19.500h6",
  photo: "M5 3.500h18v21H5z M10.400 12a3.600 3.600 0 1 0 7.200 0a3.600 3.600 0 1 0 -7.200 0 M8 24.500c.8-4 3-6 6-6s5.200 2 6 6",
  profile: "M3.500 5.500h21v17h-21z M3.500 10.500h21 M6 12.500a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M14 14h8 M6.500 18.500h15",
  call: "M3 5h22v15H3z M6 8v6 M8.200 8v6 M10.400 9v5 M5.500 14h6.500 M15.400 11.500a2.600 2.600 0 1 0 5.200 0a2.600 2.600 0 1 0 -5.200 0 M13.600 20c.6-2.600 2.100-3.800 4.400-3.800s3.800 1.200 4.400 3.800 M14 20v4 M10.500 24h7",
  group: "M7 14a7 3.800 0 1 0 14 0a7 3.800 0 1 0 -14 0 M11.800 5.200a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0 -4.400 0 M11.800 22.800a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0 -4.400 0 M1.400 14a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0 -4.400 0 M22.200 14a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0 -4.400 0",
  chat: "M4.500 5h13a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H11l-4 3.200V15H4.500a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M22 11.500h1.500a2 2 0 0 1 2 2v5.500a2 2 0 0 1-2 2H22v3l-3.800-3H14a2 2 0 0 1-2-2v-1.500",
  eye: "M2.500 14c3-5.200 7-7.800 11.500-7.800s8.500 2.600 11.500 7.800c-3 5.200-7 7.800-11.500 7.800S5.500 19.200 2.500 14z M10.500 10.500h7v7h-7z M13 13h2v2h-2z",
  podium: "M2.500 24.500h23 M3.500 24.500v-6h7 M10.500 24.500v-10h7v10 M17.500 20.500h7v4 M11.700 4.600a2.300 2.300 0 1 0 4.600 0a2.300 2.300 0 1 0 -4.600 0 M10.500 14.500c.3-3.200 1.500-5 3.500-5s3.200 1.800 3.500 5",
  compass: "M3.500 14a10.500 10.500 0 1 0 21 0a10.500 10.500 0 1 0 -21 0 M18.700 9.300l-2.800 6.600-6.600 2.800 2.800-6.600z",
  home: "M3 13.200L14 4l11 9.200 M6 11v13h16V11 M10 19.500v-5h8v5 M8.500 19.500h11",
  mirror: "M6.500 11.500a7.500 8.500 0 1 0 15 0a7.500 8.500 0 1 0 -15 0 M14 20v5 M11 25h6 M14 7.300l1.200 3 3 1.200-3 1.200-1.200 3-1.200-3-3-1.200 3-1.200z",
  ad: "M20.500 13V3.500h-16v21H14 M8 8h9 M8 11.500h9 M8 15h5 M20 15.500l1.300 3.300 3.300 1.300-3.300 1.300-1.300 3.300-1.300-3.300-3.300-1.300 3.300-1.300z"
};
const icon = k => `<svg class="ico" viewBox="0 0 28 28" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

/* ---------- Covers, publications, popular science ---------- */
const cover = (p, attrs) => `<a class="cover" ${attrs} style="--c:var(--l-${p.l[0]})"><span class="cj">${esc(p.ab)}</span><span class="ct">${esc(p.cover)}</span><span class="cb">${icon(p.ic)}<span class="cy"><span>${p.y}</span><i>${LINES[p.l[0]].n}</i></span></span></a>`;
const summary = p => `<dl class="sum">${[["Question", p.q, "sq"], ["Study", p.s, ""], ["Result", p.r, ""], ["In practice", p.p, "sp"]]
  .map(([k, v, c]) => `<div class="${c}"><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const pubItem = p => {
  const url = doiUrl(p.doi);
  const links = [
    `<a href="${esc(url)}">Read the paper</a>`,
    PDF_READY && p.pdf ? `<a href="${ROOT}${esc(p.pdf)}">PDF</a>` : "",
    `<a href="${esc(p.osf)}">Materials, data and code</a>`,
    p.oa ? `<span class="mute">Open access</span>` : "",
    ...p.l.map(k => `<span class="tag" style="--c:var(--l-${k})">${esc(lineName(k))}</span>`)
  ].join("");
  return `<li class="pub" id="paper-${p.id}" data-l="${p.l.join(" ")}" style="--c:var(--l-${p.l[0]})">${cover(p, `href="${esc(url)}" aria-hidden="true" tabindex="-1"`)}<div class="pa"><p class="meta">${p.y}, <i>${esc(p.j)}</i>, ${esc(p.vol)}</p><h3><a href="${esc(url)}">${esc(p.t)}</a></h3></div><div class="pb"><p class="au">${bold(p.au)}${p.shared ? " (* shared first authorship)" : ""}</p>${summary(p)}<p class="plinks">${links}</p></div></li>`;
};
put("#pubs", () => PAPERS.map(pubItem).join(""));
put("#other", () => [DISSERTATION].map(o => `<li><span class="y">${o.y}</span><div><a href="${esc(o.u)}">${esc(o.t)}</a><span>${esc(o.o)}</span></div></li>`).join(""));

const keys = ["all", ...Object.keys(LINES)];
put("#filters", () => keys.map(k => {
  const n = k === "all" ? PAPERS.length : PAPERS.filter(p => p.l.includes(k)).length;
  return `<button class="chip" type="button" data-k="${k}" aria-pressed="${k === "all"}">${k === "all" ? "All" : `<span class="dot" style="--c:var(--l-${k})"></span>${esc(lineName(k))}`} <span class="n">${n}</span></button>`;
}).join(""));
const setFilter = k => {
  $$("#filters .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.k === k));
  $$(".pub").forEach(li => { li.hidden = k !== "all" && !li.dataset.l.split(" ").includes(k); });
  $$(".pubgroup").forEach(g => { g.hidden = k !== "all" && !$$(".pub", g).some(li => !li.hidden); });
};
if ($("#filters")) $("#filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) setFilter(b.dataset.k); });

const LANG = { German: "de", Spanish: "es", French: "fr" };
const mag = m => `<li><a href="${esc(m.u)}"><span class="mag" style="--c:var(--l-${m.c})" aria-hidden="true"><span class="mh">${esc(m.mast)}</span>${icon(m.ic)}<span class="my">${m.y}</span></span><b${LANG[m.lang] ? ` lang="${LANG[m.lang]}"` : ""}>${esc(m.t)}</b><span class="mm">${esc(m.o)}${m.d ? ", " + esc(m.d) : ""}, ${m.y}${m.by ? ", by " + esc(m.by) : ""}${m.lang === "English" ? "" : ", in " + esc(m.lang)}</span></a></li>`;
put("#own", () => OWN.map(mag).join(""));
put("#media", () => MEDIA.map(mag).join(""));

/* ---------- Research page ---------- */
$$(".covers[data-line]").forEach(ul => {
  ul.innerHTML = ALL.filter(p => p.l.includes(ul.dataset.line)).map(p => `<li>${cover(p, `href="${to("paper-" + p.id)}" aria-label="${esc(p.t)}"`)}<span class="cl">${esc(p.j || p.ab)}, ${p.y}</span></li>`).join("");
});
put("#topics", () => TOPICS.map(s => {
  const p = paper(s.refs[0]);
  return `<article class="topic"><a class="scene" href="${at(p)}" tabindex="-1" aria-hidden="true">${SCENES[s.id]}</a><div><p class="st">${esc(s.cat)}</p><h3>${esc(s.label)}</h3><p>${esc(s.long)}</p><a href="${at(p)}">${esc(srcName(p))}</a></div></article>`;
}).join(""));
$$("[data-scene]").forEach(e => { e.innerHTML = SCENES[e.dataset.scene]; });
put("#signpost", () => SIGNPOST);
put("#cue-table", () => `<thead><tr><th scope="col">Many cues say nothing</th><th scope="col">Each medium contains some informative cues</th><th scope="col">Common assumptions can mislead</th></tr></thead><tbody>${CUES.map(c =>
  `<tr><th scope="row"><div><svg viewBox="0 0 66 58" aria-hidden="true">${PIECES[c.id].replaceAll("§", "t" + c.id)}</svg><span><b>${esc(c.name)}</b>${esc(c.n)}</span></div></th><td data-l="Informative">${esc(c.yes)}</td><td data-l="Misleading">${esc(c.no)}</td></tr>`).join("")}</tbody>`);
put("#sub3", () => Object.values(LENS.stages).map(s => `<li><span class="num">${s.n}</span><div><h3>${esc(s.name)}</h3><p class="q">${esc(s.q)}</p><p>${esc(s.f)}</p></div></li>`).join(""));

/* ---------- Talks ---------- */
/* Address of a conference in the list of talks, for example #talks-2024-chicago */
const cityId = (y, city) => `talks-${y}-${city.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "-")}`;
const told = new Set();
const talkLi = it => {
  const p = it.p ? paper(it.p) : null, first = it.s && !told.has(it.s);
  if (first) told.add(it.s);
  const links = (p ? `<a href="${at(p)}">Published in ${esc(p.j)}, ${p.y}</a>` : "") + (it.u ? `<a href="${doiUrl(it.u)}">AOM Proceedings</a>` : "");
  return `<li${first ? ` id="talk-${it.s}"` : ""}>${esc(it.t)}${it.by ? ` <span>(presented by ${esc(it.by)})</span>` : ""}${links ? `<p class="tk">${links}</p>` : ""}</li>`;
};
put("#talk-years", () => [...new Set(TALKS.map(t => t.y))].map(y => `<div class="yr"><h3>${y}</h3><div>${TALKS.filter(t => t.y === y).map(t =>
  `<div class="ev" id="${cityId(t.y, t.city)}" data-city="${esc(t.city)}"><h4>${esc(t.city)}</h4><p class="where">${esc(t.c)}</p><ul>${t.items.map(talkLi).join("")}</ul></div>`).join("")}</div></div>`).join(""));
if ($("#map")) {
  const M = MAP, stage = $("#map");
  const n = {};
  TALKS.forEach(t => { n[t.city] = (n[t.city] || 0) + t.items.length; });
  const spot = c => [(CITIES[c][1] - M.lon0) * M.kx, (M.lat1 - CITIES[c][0]) * M.ky];
  const cities = Object.keys(n).map(c => ({ c, n: n[c], p: spot(c), l: CITIES[c].slice(2) })).sort((a, b) => b.n - a.n);
  const f1 = v => v.toFixed(1);
  const threads = PHOTOS.talks.map(p => {
    const [x, y, w] = p.m, h = w * p.h / p.w, x0 = x + w * p.a[0], y0 = y + h * p.a[1], [x1, y1] = spot(p.city);
    return `<path class="ln" data-city="${esc(p.city)}" d="M${f1(x0)},${f1(y0)}${p.b ? `Q${p.b.join(",")} ` : "L"}${f1(x1)},${f1(y1)}"/>`;
  }).join("");
  stage.innerHTML = `<svg role="group" aria-label="Map of conference cities in North America and Europe"><path class="dots" d="${M.d}"/>${threads}${cities.map(ci => {
    const r = 5.5 + ci.n * 3, many = `${ci.n} ${ci.n > 1 ? "talks" : "talk"}`;
    return `<g class="city" data-city="${esc(ci.c)}" tabindex="0" role="button" aria-label="${esc(ci.c)}, ${many}"><circle class="hit" cx="${f1(ci.p[0])}" cy="${f1(ci.p[1])}" r="${f1(r + 8)}"/><circle cx="${f1(ci.p[0])}" cy="${f1(ci.p[1])}" r="${f1(r)}"/><text>${esc(ci.c)}<title>${many}</title></text></g>`;
  }).join("")}</svg>${PHOTOS.talks.map(p => `<a class="ph" href="${to(cityId(p.y, p.city))}" data-city="${esc(p.city)}" style="left:${(p.m[0] / M.w * 100).toFixed(2)}%;top:${(p.m[1] / M.h * 100).toFixed(2)}%;width:${(p.m[2] / M.w * 100).toFixed(2)}%"><img src="${ROOT}${p.f}.webp" width="${p.w}" height="${p.h}" loading="lazy" decoding="async" alt="${esc(p.alt)}"><span>${esc(p.c)}${p.s ? `<small>${esc(p.s)}</small>` : ""}</span></a>`).join("")}`;
  /* Wide screens show the whole stage with the photos, smaller ones a closer view of the cities */
  new ResizeObserver(() => {
    const W = stage.clientWidth;
    if (!W) return;
    const big = innerWidth >= 1100, v = big ? [0, 0, M.w, M.h] : [199.5, 84, 1039.5, 420];
    $("svg", stage).setAttribute("viewBox", v.join(" "));
    /* Names stay readable at every size of the map */
    const size = (big ? Math.min(15.5, Math.max(13, W / M.w * 14.5)) : Math.min(14.5, 12 + W / 400)) * v[2] / W;
    stage.style.setProperty("--t", `${size.toFixed(2)}px`);
    $$(".city", stage).forEach((g, i) => {
      const { p: [x, y], l: [dx, dy, anchor, side], n: many } = cities[i], tx = $("text", g), r = 5.5 + many * 3, gap = r + size * .32;
      const [sx, sy, sa] = { left: [-gap, size * .35, "end"], right: [gap, size * .35, "start"], above: [0, -gap, "middle"], below: [0, gap + size * .75, "middle"],
        "left-low": [-r * .6, gap + size * .7, "end"], "right-low": [gap, size * .9, "start"] }[side];
      tx.setAttribute("x", f1(x + (big ? dx : sx)));
      tx.setAttribute("y", f1(y + (big ? dy : sy)));
      tx.setAttribute("text-anchor", big ? anchor : sa);
    });  }).observe(stage);
  const setCity = c => {
    $$("[data-city]", stage).forEach(g => g.classList.toggle("on", g.dataset.city === c));
    $$(".ev").forEach(e => e.classList.toggle("on", e.dataset.city === c));
  };
  const map = stage, ty = $("#talk-years");
  map.addEventListener("pointerover", e => { const g = e.target.closest(".city,.ph"); setCity(g ? g.dataset.city : null); });
  map.addEventListener("pointerleave", () => setCity(null));
  map.addEventListener("focusin", e => { const g = e.target.closest(".city,.ph"); if (g) setCity(g.dataset.city); });
  map.addEventListener("focusout", () => setCity(null));
  const jump = g => { const ev = $(`.ev[data-city="${CSS.escape(g.dataset.city)}"]`); if (ev) ev.scrollIntoView({ behavior: "smooth", block: "center" }); };
  map.addEventListener("click", e => { const g = e.target.closest(".city"); if (g) jump(g); });
  map.addEventListener("keydown", e => { const g = e.target.closest(".city"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); jump(g); } });
  ty.addEventListener("pointerover", e => { const ev = e.target.closest(".ev"); setCity(ev ? ev.dataset.city : null); });
  ty.addEventListener("pointerleave", () => setCity(null));
}

/* ---------- Words in drawings ---------- */
/* Until the web font has arrived, a browser shows another and often wider font. A text with data-max never gets longer than its frame allows. */
const snug = root => $$("text[data-max]", root).forEach(t => {
  t.removeAttribute("textLength");
  if (t.getComputedTextLength() > +t.dataset.max) { t.setAttribute("textLength", t.dataset.max); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); }
});
document.fonts.addEventListener("loadingdone", () => snug(document));

/* ---------- Awards as stamps ---------- */
{
  const em = s => [...s].reduce((w, c) => w + (/[MW]/.test(c) ? .95 : /[A-Z]/.test(c) ? .68 : /[il\-]/.test(c) ? .3 : .47), 0);
  const tilt = [-7, 4, -3, 6, -5, 3, -8, 5, -4];
  const scallop = "M" + Array.from({ length: 241 }, (_, i) => { const w = i / 240 * 2 * Math.PI, r = 64.5 + 2.4 * Math.cos(24 * w); return `${(70 + r * Math.cos(w)).toFixed(1)},${(70 + r * Math.sin(w)).toFixed(1)}`; }).join("L") + "Z";
  const stamp = (a, i) => {
    const big = Math.min(40, (a.sh === "s" ? 96 : 72) / em(a.st)).toFixed(1);
    const mid = (70 + big * 0.33).toFixed(1);
    const body = a.sh !== "s"
      ? `${a.sh === "f" ? `<path d="${scallop}" fill="none" stroke="currentColor" stroke-width="2.600"/>` : `<circle cx="70" cy="70" r="66" fill="none" stroke="currentColor" stroke-width="3"/>`}<circle cx="70" cy="70" r="${a.sh === "f" ? 44 : 45}" fill="none" stroke="currentColor" stroke-width="1.3"/>${a.sh === "f" ? `<path id="st${i}a" d="M20.500,70a49.500,49.500 0 0 1 99,0" fill="none"/><path id="st${i}b" d="M13,70a57,57 0 0 0 114,0" fill="none"/>` : `<path id="st${i}a" d="M19,70a51,51 0 0 1 102,0" fill="none"/><path id="st${i}b" d="M9.500,70a60.500,60.500 0 0 0 121,0" fill="none"/>`}<text font-size="13.500" font-weight="600"><textPath href="#st${i}a" startOffset="50%" text-anchor="middle">${esc(a.a)}</textPath></text><text font-size="13.500" font-weight="600"><textPath href="#st${i}b" startOffset="50%" text-anchor="middle">${esc(a.y)}</textPath></text><text data-max="80" x="70" y="${mid}" font-size="${big}" font-weight="600" text-anchor="middle">${esc(a.st)}</text>`
      : `<rect x="8" y="8" width="124" height="124" rx="9" fill="none" stroke="currentColor" stroke-width="3"/><rect x="15.500" y="15.500" width="109" height="109" rx="4" fill="none" stroke="currentColor" stroke-width="1.300"/><path d="M15.500,46h109 M15.500,96h109" fill="none" stroke="currentColor" stroke-width="1.300"/><text data-max="101" x="70" y="35.500" font-size="13" font-weight="600" text-anchor="middle">${esc(a.a)}</text><text data-max="101" x="70" y="${(71 + big * 0.33).toFixed(1)}" font-size="${big}" font-weight="600" text-anchor="middle">${esc(a.st)}</text><text data-max="101" x="70" y="115" font-size="15" font-weight="600" text-anchor="middle">${esc(a.ys || a.y)}</text>`;
    return `<svg class="stamp" viewBox="0 0 140 140" style="--r:${tilt[i % tilt.length]}deg" aria-hidden="true"><g filter="url(#ink)">${body}</g></svg>`;
  };
  /* An award with a photo becomes a postcard: photo on the left, postmark and text on the right */
  const postcard = (a, i) => {
    const waves = [30, 46, 62, 78, 94, 110].map((y, k) => {
      const end = 70 - Math.sqrt(66 * 66 - (y - 70) ** 2) - 5, from = -214 + (k % 2) * 10;
      let d = `M${from},${y}`, x = from, up = 1;
      while (x + 15 <= end) { d += `q7.5,${-7 * up} 15,0`; x += 15; up = -up; }
      return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;
    }).join("");
    const mark = stamp(a, i).replace('viewBox="0 0 140 140"', 'viewBox="-216 0 356 140"').replace('<g filter="url(#ink)">', `<g filter="url(#ink)">${waves}`);
    return `<li class="card"><img src="${ROOT}${a.img.f}.webp" width="${a.img.w}" height="${a.img.h}" loading="lazy" decoding="async" alt="${esc(a.img.alt)}"><div>${mark}<div><h2>${esc(a.t)}</h2><p class="by">${esc(a.by)}, ${esc(a.y)}</p><p class="ds">${esc(a.d)}</p></div></div></li>`;
  };
  put("#stamps", () => AWARDS.map((a, i) => a.img ? postcard(a, i) : `<li>${stamp(a, i)}<h2>${esc(a.t)}</h2><p class="by">${esc(a.by)}, ${esc(a.y)}</p><p class="ds">${esc(a.d)}${a.u ? `. <a href="${esc(a.u)}">Read more</a>` : ""}</p></li>`).join(""));
}

/* ---------- Teaching and CV ---------- */
/* Badges in the style of the TH seal, one for each kind of teaching */
const BADGE = {
  lecture: `<path d="M19,17.500h46v27H19z M42,44.500v5 M26,23v15.500h32 M29.500,34.500l8,-6 7,3 11,-7"/><circle cx="27" cy="56.500" r="3.700"/><circle cx="42" cy="56.500" r="3.700"/><circle cx="57" cy="56.500" r="3.700"/><path d="M20,69c0,-4.600 3,-7 7,-7s7,2.400 7,7 M35,69c0,-4.600 3,-7 7,-7s7,2.400 7,7 M50,69c0,-4.600 3,-7 7,-7s7,2.400 7,7"/>`,
  seminar: `<circle cx="42" cy="42" r="12"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(42 + 23 * Math.cos(i * Math.PI / 3 + Math.PI / 6)).toFixed(1)}" cy="${(42 + 23 * Math.sin(i * Math.PI / 3 + Math.PI / 6)).toFixed(1)}" r="4.800"/>`).join("")}`,
  exercise: `<path d="M18,18h33v48H18z M23.500,56.500L45.500,28.500 M57.500,58V27.500l4.200,-9.500 4.200,9.500V58z M57.500,27.500h8.400 M57.500,52h8.400 M57.500,58v3.200a4.200,4.200 0 0 0 8.400,0V58"/><g class="dot"><circle cx="25" cy="48" r="1.700"/><circle cx="31" cy="51.500" r="1.700"/><circle cx="32" cy="40" r="1.700"/><circle cx="39" cy="43" r="1.700"/><circle cx="38" cy="30.500" r="1.700"/><circle cx="45" cy="36" r="1.700"/></g>`,
  thesis: `<path d="M42,13.500L65,22 42,30.500 19,22z M30,26.200v6c4,4 20,4 24,0v-6 M61,23.600v9.900"/><circle cx="61" cy="35.500" r="1.800"/><path d="M29.500,40.500H56v29H29.500a3.500,3.500 0 0 1 -3.500,-3.500V44a3.500,3.500 0 0 1 3.500,-3.500z M26,66a3.500,3.500 0 0 1 3.500,-3.500H56 M36,48h13 M36,53h8"/>`
};
Object.assign(BADGE, {
  positions: `<path d="M17,33.500L42,18.500 67,33.500z M20.500,39h43 M25,39v19.500 M36.300,39v19.500 M47.700,39v19.500 M59,39v19.500 M20.500,58.500h43 M16.500,65.500h51"/>`,
  practice: `<path d="M17.500,31h49v33.500h-49z M33,31v-6.500a3,3 0 0 1 3,-3h12a3,3 0 0 1 3,3V31 M17.500,45h19 M47.500,45h19 M36.500,41h11v8h-11z"/>`,
  education: `<path d="M42,22L69,34 42,46 15,34z M25.500,38.700v15c7,6.800 26,6.800 33,0v-15 M64.500,36v16"/><circle cx="64.500" cy="54.600" r="2.400"/>`,
  scholarships: `<path d="M42,24l4,8.200 9,1.300-6.500,6.300 1.500,9-8,-4.200-8,4.200 1.500,-9-6.500,-6.300 9,-1.300z M35.500,66.500C21,62 14.500,48 18,31 M48.500,66.500C63,62 69.500,48 66,31"/><path d="M17.600,43.500c-3.500,-1 -5.200,-3.200 -5.400,-6.400 M20.600,53.500c-3.800,0 -6.200,-1.700 -7.300,-4.700 M26.500,61.300c-3.500,1.300 -6.400,.6 -8.600,-1.700 M66.400,43.500c3.500,-1 5.200,-3.200 5.400,-6.400 M63.400,53.500c3.800,0 6.200,-1.700 7.300,-4.700 M57.500,61.300c3.500,1.300 6.400,.6 8.600,-1.700"/>`,
  funding: `<ellipse cx="42" cy="25" rx="18" ry="7"/><path d="M24,25v11c0,3.900 8,7 18,7s18,-3.100 18,-7V25 M24,36v11c0,3.900 8,7 18,7s18,-3.100 18,-7V36 M24,47v11c0,3.900 8,7 18,7s18,-3.100 18,-7V47"/>`,
  reviewing: `<path d="M51,37V17H20v49h17.500 M27,27h17 M27,34.500h17 M27,42h8.500"/><circle cx="50.500" cy="52" r="10.500"/><path d="M58.200,59.700L67.500,69 M45.700,52.200l3.500,3.500 6.300,-6.800"/>`,
  committees: `<circle cx="42" cy="27.500" r="7"/><path d="M29,53c0,-9 5,-13.500 13,-13.500S55,44 55,53"/><circle cx="21.500" cy="35.500" r="5.300"/><path d="M12.500,55c0,-7 3.500,-10.500 9,-10.500 2.200,0 4,.5 5.400,1.500"/><circle cx="62.500" cy="35.500" r="5.300"/><path d="M71.500,55c0,-7 -3.500,-10.500 -9,-10.500-2.200,0 -4,.5 -5.400,1.500 M12.500,62.500h59"/>`,
  memberships: `<circle cx="42" cy="32" r="13.500"/><circle cx="31.500" cy="50" r="13.500"/><circle cx="52.500" cy="50" r="13.500"/>`
});
const badge = (k, c) => `<svg class="badge" viewBox="0 0 84 84" style="--c:${c};--i:${c === "var(--ink)" ? "var(--bg)" : "var(--on-c)"}" aria-hidden="true"><rect width="84" height="84" rx="5" fill="var(--c)"/><rect class="in" x="5.500" y="5.500" width="73" height="73" rx="2.500"/>${BADGE[k]}</svg>`;
const rosette = () => {
  const edge = Array.from({ length: 181 }, (_, i) => { const w = i / 180 * 2 * Math.PI, r = 30 + 1.500 * Math.cos(20 * w); return `${(42 + r * Math.cos(w)).toFixed(1)},${(33 + r * Math.sin(w)).toFixed(1)}`; }).join("L");
  return `<svg class="badge ros" viewBox="0 0 84 92" style="--c:var(--l-work);--i:var(--on-c)" aria-hidden="true"><path class="rib" d="M27,50L16,85l10.500,-3.500L33,91l9,-28 9,28 6.500,-9.500L68,85 57,50z"/><path d="M${edge}z" fill="var(--c)" stroke="var(--bg)" stroke-width="2.500"/><circle class="in" cx="42" cy="33" r="24.500"/><path d="M42,44c-4,-3.600 -9,-4.300 -14.500,-4.300V23.500c5.500,0 10.500,.7 14.500,4.300 4,-3.600 9,-4.300 14.500,-4.300v16.200c-5.500,0 -10.500,.7 -14.500,4.300z M42,27.800V44"/></svg>`;
};
const spines = n => `<svg class="spines" viewBox="0 0 ${n * 15 - 3} 62" role="img" aria-label="${n} bound theses in a row">${Array.from({ length: n }, (_, i) => `<g transform="translate(${i * 15},0)"><rect width="12" height="60" rx="1"/><path d="M0,7h12M0,53h12M3.500,${15 + i * 7 % 5}h5M6,${20 + i * 7 % 5}v${16 + i * 5 % 9}"/></g>`).join("")}<path class="base" d="M0,61h${n * 15 - 3}"/></svg>`;
const kind = (b, name, html, id) => `<section class="tg"${id ? ` id="${id}"` : ""}><div class="th">${b}<h2>${name}</h2></div><div>${html}</div></section>`;
const list = f => `<ul class="cl">${COURSES.filter(c => c.f === f).map(c => `<li><b>${esc(c.t)}${c.n ? `<small>${esc(c.n)}</small>` : ""}</b><span class="lv">${esc(c.lv)}</span><span class="un">${esc(c.at)}</span><span class="ys">${esc(c.y)}</span></li>`).join("")}</ul>`;
put("#kinds", () => kind(badge("lecture", "var(--l-cues)"), "Lectures", list("lecture")) +
  kind(badge("seminar", "var(--l-judge)"), "Seminars", list("seminar")) +
  kind(badge("exercise", "var(--l-conseq)"), "Exercises", list("exercise")) +
  kind(badge("thesis", "var(--ink)"), "Theses", `<h3>${esc(THESES.t)}</h3><p>${esc(THESES.d)}</p>${spines(THESES.n)}`) +
  kind(rosette(), "Teaching certificate", `<h3>${esc(CERTIFICATE.t)}</h3><p>${esc(CERTIFICATE.at)}</p><ul class="parts">${CERTIFICATE.parts.map(p => `<li>${esc(p)}</li>`).join("")}</ul>`));
const tl = (arr, id) => `<ul class="tl">${arr.map((x, i) => `<li${id ? ` id="cv-${id}-${i}"` : ""}${x.amt ? ' class="m"' : ""}><span class="y">${esc(x.y)}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.at)}</p></div>${x.amt ? `<b class="amt">${esc(x.amt)}</b>` : ""}</li>`).join("")}</ul>`;
const cv = [
  ["positions", "Academic positions", tl(POSITIONS, "positions")],
  ["practice", "Positions in practice", tl(PRACTICE, "practice")],
  ["education", "Education", tl(EDUCATION, "education")],
  ["scholarships", "Scholarships", tl(SCHOLARSHIPS)],
  ["funding", "Funding", FUNDING.map(f => `<h3 class="grp">${esc(f.g)}</h3>${tl(f.items)}`).join("")],
  ["reviewing", "Reviewing", `<p>I review for ${REVIEWING.length} journals and for the annual meetings of the Academy of Management and the European Academy of Management. The Academy of Management has given me its <a href="${to("awards")}">Best Reviewer Award</a> three times.</p><ul class="revs">${REVIEWING.map(r => `<li>${esc(r)}</li>`).join("")}</ul>`],
  ["committees", "Committees", tl(COMMITTEES)],
  ["memberships", "Memberships", `<ul class="members">${MEMBERSHIPS.map(m => `<li><a href="${esc(m.u)}"><b>${esc(m.st)}</b><span>${esc(m.t)}</span></a></li>`).join("")}</ul>`]
];
const CVC = ["judge", "work", "cues", "judge", "work", "conseq", "cues", ""];
put("#cv-body", () => cv.map(([id, t, html], i) => kind(badge(id, CVC[i] ? `var(--l-${CVC[i]})` : "var(--ink)"), t, html, "cv-" + id)).join(""));
put("#cv-index", () => cv.map(([id, t]) => `<a href="#cv-${id}">${t}</a>`).join(""));
/* Timeline: one lane for each part of the CV. The years come from the entries, so a new entry appears here by itself. */
if ($("#cv-line")) {
  const box = $("#cv-line"), LANES = [["education", "Education", EDUCATION, "cues"], ["positions", "Academic positions", POSITIONS, "judge"], ["practice", "Positions in practice", PRACTICE, "work"]];
  const now = new Date().getFullYear();
  const span = y => { const q = (y.match(/\d{4}/g) || []).map(Number); return /^Since/.test(y) ? [q[0], now, true] : [q[0], q[1] || q[0], false]; };
  const from = Math.min(...LANES.flatMap(l => l[2].map(x => span(x.y)[0])));
  let was = 0;
  new ResizeObserver(() => {
    const W = Math.round(box.clientWidth);
    if (!W || Math.abs(W - was) < 2) return;
    was = W;
    const wide = W >= 860, left = wide ? 176 : 0, cw = (W - left) / (now - from + 1), X = v => left + (v - from) * cw, fs = wide ? 14.5 : 13.5, row = wide ? 40 : 37;
    let y = 34, s = "", lanes = "";
    LANES.forEach(([id, name, items, col]) => {
      if (!wide) y += 31;
      const top = y, ends = [];
      const bars = items.map((x, i) => ({ ...x, i, sp: span(x.y) })).sort((a, b) => a.sp[0] - b.sp[0] || b.sp[1] - a.sp[1]).map(x => {
        const [a, b, open] = x.sp, x0 = a === b && !open ? X(a + .14) : X(a + .5), x1 = open ? W - 1 : a === b ? X(a + .86) : X(b + .5), label = `${x.s}, ${wide ? x.o : x.k || x.o}`, tw = label.length * fs * .53 + 6;
        const flip = x0 + tw > W, l = flip ? Math.min(x0, W - tw) : x0, r = Math.max(x1, flip ? W : x0 + tw);
        let k = ends.findIndex(e => e + 8 < l);
        if (k < 0) k = ends.length;
        ends[k] = r;
        const yy = top + k * row;
        return `<a class="bar${/student|intern\b|semester abroad/i.test(x.t) ? " sm" : ""}" href="#cv-${id}-${x.i}" style="--c:var(--l-${col})"><title>${esc(x.y)}: ${esc(x.t)}, ${esc(x.at)}</title><rect x="${l.toFixed(1)}" y="${yy - 4}" width="${(r - l).toFixed(1)}" height="${row - 4}" fill="transparent"/><text x="${flip ? W : x0.toFixed(1)}" y="${yy + 10}" font-size="${fs}"${flip ? ' text-anchor="end"' : ""}>${esc(label)}</text><path class="b" d="${open ? `M${x0.toFixed(1)},${yy + 17}H${(x1 - 8).toFixed(1)}l8,4.500-8,4.500H${x0.toFixed(1)}z` : `M${x0.toFixed(1)},${yy + 17}H${x1.toFixed(1)}v9H${x0.toFixed(1)}z`}"/></a>`;
      }).join("");
      const h = ends.length * row;
      lanes += `<text class="lane" style="--c:var(--l-${col})" x="0" y="${wide ? top + 13 : top - 15}">${esc(name)}</text>${bars}`;
      y = top + h + (wide ? 16 : 10);
      if (id !== "practice") lanes += `<path class="sep" d="M0,${y - 10}H${W}"/>`;
    });
    const H = y - 6;
    for (let v = from; v <= now; v++) {
      s += `<path class="yl" d="M${X(v).toFixed(1)},${wide ? 22 : 20}V${H}"/>`;
      if (wide || (v - from) % 3 === 0) s += `<text class="yt" x="${(wide ? X(v + .5) : X(v) + 3).toFixed(1)}" y="13"${wide ? ' text-anchor="middle"' : ""}>${v}</text>`;
    }
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="group" aria-label="Timeline of education, research and practice. Choose a bar to jump to the entry.">${s}${lanes}</svg>`;
  }).observe(box);
}
$("#yr").textContent = new Date().getFullYear();

/* ---------- Photos ---------- */
/* Fills the full width with rows of photos and never crops them. The rows are chosen so that their height comes close to the ideal height.
   Photos can come in groups with a heading. A group stays in one row, only four or more photos may continue in the next row. */
const gallery = (el, list, ideal) => {
  if (!el) return;
  const groups = list[0].photos ? list : [{ photos: list }], gap = 16, gapG = 28;
  const P = groups.flatMap((g, gi) => g.photos.map((p, k) => ({ p, gi, k, of: g.photos.length, r: p.w / p.h })));
  const fig = ({ p, r }) => `<figure style="--r:${r.toFixed(4)}"><img src="${ROOT}${p.f}.webp" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy" decoding="async"><figcaption>${esc(p.c).replace(/e-HRM/g, '<span class="nb">e-HRM</span>')}${p.s ? `<small>${esc(p.s)}</small>` : ""}</figcaption></figure>`;
  const row = q => `<div class="row">${q.map(fig).join("")}</div>`;
  const head = g => `<div class="sh"><h3>${esc(g.name)}</h3>${g.at ? `<a href="${to(cityId(/\d{4}/.exec(g.at)[0], g.city || g.name))}">${esc(g.at)}</a>` : ""}</div>`;
  const sum = q => q.reduce((a, x) => a + x.r, 0);
  const height = (q, W) => { const s = q[q.length - 1].gi - q[0].gi + 1; return (W - gapG * (s - 1) - gap * (q.length - s)) / sum(q); };
  const allowed = (a, b) => (a.k === 0 && b.k === b.of - 1) || (a.gi === b.gi && (!groups[a.gi].name || (a.of > 3 && a.k % 2 === 0 && b.k % 2 === 1)));
  let now = "";
  new ResizeObserver(() => {
    const W = el.clientWidth;
    if (!W) return;
    const goal = Math.max(200, Math.min(ideal, W * 0.5)), best = [{ cost: 0, rows: [] }];
    for (let j = 1; j <= P.length; j++) for (let i = 0; i < j; i++) {
      if (!best[i] || !allowed(P[i], P[j - 1])) continue;
      const q = P.slice(i, j), h = height(q, W);
      if (!(h > 0)) continue;
      const cost = best[i].cost + Math.log(h / goal) ** 2;
      if (!best[j] || cost < best[j].cost) best[j] = { cost, rows: [...best[i].rows, q] };
    }
    const html = best[P.length].rows.map(q => {
      if (!groups[q[0].gi].name) return row(q);
      const h = height(q, W), sets = [...new Set(q.map(x => x.gi))].map(gi => q.filter(x => x.gi === gi));
      const tight = sets.some(s => sum(s) * h + gap * (s.length - 1) < 215);
      return `<div class="sets${tight ? " tight" : ""}">${sets.map(s => `<div class="set" style="flex:${(sum(s) * 10).toFixed(3)} 1 ${gap * (s.length - 1)}px">${s[0].k ? "" : head(groups[s[0].gi])}${row(s)}</div>`).join("")}</div>`;
    }).join("");
    if (html === now) return;
    now = html;
    el.innerHTML = html;
  }).observe(el);
};
gallery($("#g-talks"), PHOTOS.talks, 330);
gallery($("#g-travel"), PHOTOS.travel, 360);
gallery($("#g-food"), PHOTOS.food, 330);

/* ---------- Bookshelf ---------- */
if ($("#shelf")) {
  const box = $("#shelf"), LEAN = 11 * Math.PI / 180;
  const COL = { green: "#1E4A36", navy: "#2A4466", red: "#9A3427", wine: "#74323B", brass: "#87672A", black: "#1D2620", paper: "#E8E2CF", sage: "#BAC5B0" };
  const light = c => c === "paper" || c === "sage";
  const spine = (b, k) => {
    const w = b.w * k, h = b.h * k, on = light(b.c) ? "#17201A" : "#F4F0E3", fs = Math.min(17 * k, w * 0.56), tw = b.t.length * fs * 0.52 + 18 * k;
    const line = (y, sw, o) => `<path d="M0,${(y - h).toFixed(1)}h${w.toFixed(1)}M0,${(-y).toFixed(1)}h${w.toFixed(1)}" stroke="${on}" stroke-width="${sw}" stroke-opacity="${o}"/>`;
    const deco = b.p === "bands" ? line(13 * k, 8 * k, .2) + line(21 * k, 1, .6) : b.p === "plate"
      ? line(11 * k, 1, .6) + `<rect x="${(w * .14).toFixed(1)}" y="${(-h / 2 - tw / 2).toFixed(1)}" width="${(w * .72).toFixed(1)}" height="${tw.toFixed(1)}" fill="#EFE9D8"/>` : line(11 * k, 1, .6) + line(15 * k, 1, .6);
    return `<rect y="${(-h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${COL[b.c]}"/>${deco}<text transform="translate(${(w / 2 + fs * .32).toFixed(1)},${(-h / 2).toFixed(1)}) rotate(-90)" font-size="${fs.toFixed(1)}" fill="${b.p === "plate" ? "#17201A" : on}">${esc(b.t)}</text>`;
  };
  const lying = (b, k, y) => {
    const w = b.w * k, h = b.h * k, on = light(b.c) ? "#17201A" : "#F4F0E3", fs = Math.min(17 * k, h * .62);
    return `<g transform="translate(${((206 - b.w) * k * .4).toFixed(1)},${y.toFixed(1)})"><rect width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${COL[b.c]}"/><path d="M${10 * k},0v${h}M${14 * k},0v${h}M${w - 10 * k},0v${h}M${w - 14 * k},0v${h}" stroke="${on}" stroke-opacity=".6"/><text data-max="${(w - 32 * k).toFixed(1)}" x="${(w / 2).toFixed(1)}" y="${(h / 2 + fs * .33).toFixed(1)}" font-size="${fs.toFixed(1)}" fill="${on}">${esc(b.t)}</text></g>`;
  };
  const balloon = (x, y, k) => {
    const s = 1.15 * k, by = -58 * k;
    return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><path d="M${(-23.5 * k).toFixed(1)},${30 * k}h${47 * k}" stroke="#F4F0E3" stroke-width="1.200"/><g class="balloon"><path class="string" d="M0,${30 * k}C${7 * k},${8 * k} ${-8 * k},${-10 * k} 0,${by + 38 * s}"/><g transform="translate(0,${by}) scale(${s})"><path d="M0,-32C18,-32 27,-17 27,-2C27,15 11,29 0,32C-11,29 -27,15 -27,-2C-27,-17 -18,-32 0,-32z" fill="#B23A2A"/><path d="M0,31l-4.500,6.500h9z" fill="#B23A2A"/><path d="M-17,-8C-16,-17 -10,-23 -3,-24.500" fill="none" stroke="#F7EFE4" stroke-opacity=".75" stroke-width="2.800" stroke-linecap="round"/></g></g></g>`;
  };
  /* The cat from the home office sleeps on the pile and wakes up when somebody comes close */
  const cat = (x, y, k) => `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${k.toFixed(3)})"><g class="tail" style="transform-origin:82px -8px"><path d="M80,-8C95,-10 102,2 98,14C95,24 100,30 107,28" fill="none" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/></g><path d="M8,0C2,-22 22,-33 46,-33C72,-33 90,-19 87,0z" fill="var(--ink)"/><path d="M4.400,-24L6.500,-38L15.500,-30.500H19.500L28.500,-38L30.600,-24A14.300,13.400 0 1 1 4.400,-24z" fill="var(--ink)"/><path class="shut" d="M8.500,-18q3.200,2.800 6.400,0M20.200,-18q3.200,2.800 6.400,0"/><g class="open"><ellipse cx="11.700" cy="-18" rx="3.500" ry="3.800"/><ellipse cx="23.400" cy="-18" rx="3.500" ry="3.800"/><path d="M11.700,-21v6M23.400,-21v6"/></g><path d="M16,-12.800h3.200l-1.600,1.900z" fill="#C98B86"/></g>`;
  let now = 0;
  new ResizeObserver(() => {
    const W = Math.round(box.clientWidth);
    if (!W || Math.abs(W - now) < 2) return;
    now = W;
    const k = Math.max(1, Math.min(1.36, W / 900)), pad = W > 700 ? 18 : 4, gap = 2, head = 100 * k, between = 34;
    const pile = b => b.reduce((s, q) => s + q.h * k, 0), tall = b => Array.isArray(b) ? pile(b) + 38 * k : b.h * k;
    const wide = b => Array.isArray(b) ? 206 * k : b.lean ? b.w * k * Math.cos(LEAN) + b.h * k * Math.sin(LEAN) : b.w * k;
    const rows = [{ x: pad, h: 0, items: [] }];
    BOOKS.forEach(b => {
      let r = rows[rows.length - 1];
      const side = Array.isArray(b) ? 16 * k : 0;
      if (r.x + side + wide(b) > W - pad) rows.push(r = { x: pad, h: 0, items: [] });
      const left = r.x > pad ? r.x + side : r.x;
      r.items.push([b, left]);
      r.h = Math.max(r.h, tall(b));
      r.x = left + wide(b) + (side || gap);
    });
    let body = "", fly = "", boards = "", y = head - between;
    rows.forEach(r => {
      y += between + r.h;
      r.items.forEach(([b, left]) => {
        if (Array.isArray(b)) {
          let top = y - pile(b);
          const nap = cat(left + (206 - b[0].w) * k * .4 + 30 * k, top, k);
          body += `<g transform="translate(${left.toFixed(1)},0)">${b.map(q => { const o = lying(q, k, top); top += q.h * k; return o; }).join("")}</g>${nap}`;
        } else body += `<g transform="translate(${(left + (b.lean ? b.h * k * Math.sin(LEAN) : 0)).toFixed(1)},${y.toFixed(1)})${b.lean ? ` rotate(${-LEAN * 180 / Math.PI})` : ""}">${spine(b, k)}</g>`;
        if (b.balloon) fly = balloon(left + wide(b) / 2, y - b.h * k, k);
      });
      boards += `<path class="board" d="M0,${(y + 1).toFixed(1)}h${W}"/>`;
    });
    const H = Math.ceil(y + 3);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="A shelf with many books by King, some by Kracht and Ellis, a red balloon and a pile of non-fiction books with a cat asleep on top">${body}${boards}${fly}</svg>`;
    snug(box);
  }).observe(box);
}

/* ---------- Small movements ---------- */
/* .live starts them: while the mouse is on a picture, or once when the picture comes into view on a touch screen. The movements themselves are in site.css. */
{
  const PICS = ".sc,.scene,.towns figure,.books,.stamps li,.lens .nd";
  let cur = null;
  document.addEventListener("pointerover", e => {
    if (e.pointerType !== "mouse") return;
    const t = e.target.closest(PICS);
    if (t === cur) return;
    if (cur) cur.classList.remove("live");
    if (t) t.classList.add("live");
    cur = t;
  });
  if (matchMedia("(hover:none)").matches) requestAnimationFrame(() => {
    const io = new IntersectionObserver(es => es.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      io.unobserve(target);
      target.classList.add("live");
      setTimeout(() => target.classList.remove("live"), 2800);
    }), { threshold: .7 });
    $$(".sc,.scene,.towns figure,.books,.stamps li").forEach(p => io.observe(p));
  });
}

/* ---------- Diagrams ---------- */
/* Part of the lens model from scenes.js. The key keeps the ids of its clipping shapes unique. */
const part = (k, key) => PIECES[k].replaceAll("§", key + k);

/* Shared behaviour: build(width) draws, apply() marks the selection, pick(target) returns the clicked item */
const figure = (root, { build, apply, pick, hover }) => {
  const svg = $("svg", root);
  let W = 0;
  const go = t => { const s = pick(t); if (s) apply(s, true); return s; };
  svg.addEventListener("click", e => go(e.target));
  if (hover) { svg.addEventListener("pointerover", e => hover(pick(e.target))); svg.addEventListener("pointerleave", () => hover(null)); }
  svg.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) go(e.target); });
  svg.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && go(e.target)) e.preventDefault(); });
  new ResizeObserver(() => {
    const w = Math.round(root.clientWidth);
    if (!w || Math.abs(w - W) < 2) return;
    W = w;
    const { H, s } = build(w);
    svg.setAttribute("viewBox", `0 0 ${w} ${H}`);
    svg.setAttribute("height", H);
    svg.innerHTML = s;
    apply();
  }).observe(root);
};

/* Lens model */
if ($("#lens")) {
  const root = $("#lens"), svg = $("svg", root), cap = $(".cap", root), sm = $(".stages-m", root);
  let sel = { k: "cue", id: "profile" }, touched = false, drawn = false;
  /* Symmetrical on one axis: three equal circles, equal gaps. Wide: from left to right. Narrow: from top to bottom, the cues side by side. */
  const geo = w => {
    if (w >= 640) {
      const big = w >= 700, r = big ? 54 : 46, pw = big ? 232 : 210, h = big ? 58 : 50, step = big ? 72 : 62, gap = (w - 6 * r - pw) / 3, y = big ? 262 : 228;
      const cx = 2 * r + gap + pw / 2, half = 2 * step + h / 2;
      return { v: false, big, r, gap, half, y, cx, H: y + half + 112, P: { x: r, y }, J: { x: cx + pw / 2 + gap + r, y }, D: { x: w - r, y },
        cues: LENS.cues.map((c, i) => ({ ...c, x: cx, y: y + (i - 2) * step, w: pw, h })) };
    }
    const r = 50, tw = Math.min(66, (w - 56) / 5), th = tw * 58 / 66, d = Math.min(92, (w - 28 - tw) / 4), cx = w / 2, top = 186;
    return { v: true, r, cx, H: top + th + 390, P: { x: cx, y: r + 2 }, J: { x: cx, y: top + th + 160 }, D: { x: cx, y: top + th + 316 }, edge: Math.min(w - 2, cx + 2 * d + tw / 2 + 13),
      cues: LENS.cues.map((c, i) => ({ ...c, x: cx + (i - 2) * d, y: top + th / 2, w: tw, h: th })) };
  };
  const on = (c, r, tx, ty) => { const dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy); return `${(c.x + dx / d * r).toFixed(1)},${(c.y + dy / d * r).toFixed(1)}`; };
  const build = W => {
    const g = geo(W), { v, big, r, H, P, J, D, cues, cx } = g, px = v || !big ? 28 : 32, plate = v ? 96 : big ? 108 : 94;
    let s = "";
    if (v) {
      const k = (g.edge - 0.25 * (cx + r)) / 0.75;
      s += `<path class="arc fade" style="--d:1.25s" d="M${cx + r},${P.y} C${k.toFixed(1)},${P.y - 10} ${k.toFixed(1)},${J.y + 10} ${cx + r},${J.y}"/><text class="acc fade" style="--d:1.3s" x="${(g.edge - 4).toFixed(1)}" y="${P.y - 8}" text-anchor="end">accuracy</text>`;
    } else {
      const apex = g.y - g.half - (big ? 62 : 54), a = g.y - r;
      s += `<path class="arc fade" style="--d:1.25s" d="M${P.x},${a} Q${cx.toFixed(1)},${2 * apex - a} ${J.x.toFixed(1)},${a}"/><text class="acc fade" style="--d:1.3s" x="${cx.toFixed(1)}" y="${apex - 10}" text-anchor="middle">accuracy</text>`;
    }
    const foot = P.y + r - 2 + px / 2, low = J.y + r - 2 + px / 2;
    cues.forEach((c, i) => {
      const s1 = v ? `M${cx},${foot} L${c.x.toFixed(1)},${(c.y - c.h / 2).toFixed(1)}` : `M${on(P, r, c.x - c.w / 2, c.y)} L${(c.x - c.w / 2).toFixed(1)},${c.y}`;
      const s2 = v ? `M${c.x.toFixed(1)},${(c.y + c.h / 2 + 38).toFixed(1)} L${on(J, r, c.x, c.y + c.h / 2 + 38)}` : `M${(c.x + c.w / 2).toFixed(1)},${c.y} L${on(J, r, c.x + c.w / 2, c.y)}`;
      s += `<path class="ln" data-c="${c.id}" data-s="s1" style="--d:${(0.1 + i * 0.06).toFixed(2)}s" d="${s1}"/><path class="ln" data-c="${c.id}" data-s="s2" style="--d:${(0.6 + i * 0.06).toFixed(2)}s" d="${s2}"/>`;
    });
    s += `<path class="ln" data-s="s3" style="--d:1.1s" d="${v ? `M${cx},${low} L${cx},${(D.y - r).toFixed(1)}` : `M${(J.x + r).toFixed(1)},${J.y} L${(D.x - r).toFixed(1)},${D.y}`}"/><g class="dots-on"></g>`;
    /* Portraits in a circle with the name on a plate, cues as small cards of the same person (drawings in scenes.js) */
    const node = (n, id, t2, d) => {
      const y = n.y + r - 2;
      return `<g class="nd fade" data-n="${id}" role="button" tabindex="0" aria-label="${esc(LENS.nodes[id].t)}" style="--d:${d}s"><svg class="pic" x="${(n.x - r).toFixed(1)}" y="${(n.y - r).toFixed(1)}" width="${2 * r}" height="${2 * r}" viewBox="0 0 100 100">${part(id, "h")}</svg><circle class="rim" cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${r}"/><rect class="plate" x="${(n.x - plate / 2).toFixed(1)}" y="${(y - px / 2).toFixed(1)}" width="${plate}" height="${px}" rx="4"/><text class="t1" x="${n.x.toFixed(1)}" y="${(y + (px > 30 ? 6 : 5.5)).toFixed(1)}" text-anchor="middle">${esc(LENS.nodes[id].t)}</text>${v ? "" : `<text class="t2" x="${n.x.toFixed(1)}" y="${(y + px / 2 + 18).toFixed(1)}" text-anchor="middle">${t2}</text>`}</g>`;
    };
    s += node(P, "person", "of the person", 0) + node(J, "judge", "by human or AI", 0.95) + node(D, "decide", "about the person", 1.2);
    cues.forEach((c, i) => {
      const x0 = +(c.x - c.w / 2).toFixed(1), y0 = +(c.y - c.h / 2).toFixed(1), tw = +(c.h * 66 / 58).toFixed(1);
      const label = v ? c.label.split(" ").map((q, k) => `<text x="${c.x.toFixed(1)}" y="${(y0 + c.h + 16 + k * 14).toFixed(1)}" text-anchor="middle" style="font-size:${Math.min(12.5, (cues[1].x - cues[0].x) / 5.6).toFixed(1)}px">${esc(q)}</text>`).join("") : `<text x="${(x0 + tw + (big ? 12 : 9)).toFixed(1)}" y="${c.y + 5}">${esc(c.label)}</text>`;
      s += `<g class="pill fade" data-c="${c.id}" role="button" tabindex="0" aria-pressed="false" aria-label="${esc(c.label)}" style="--d:${(0.35 + i * 0.06).toFixed(2)}s">${v ? `<rect x="${x0 - 3}" y="${y0}" width="${c.w + 6}" height="${c.h + 36}" fill="transparent"/>` : ""}<rect class="box" x="${x0}" y="${y0}" width="${c.w}" height="${c.h}" rx="${(9 * c.h / 58).toFixed(1)}"/><svg class="pic" x="${x0}" y="${y0}" width="${tw}" height="${c.h}" viewBox="0 0 66 58"><path class="tl" d="${v ? "M9,0H57a9,9 0 0 1 9,9V49a9,9 0 0 1 -9,9H9" : "M9,0H66V58H9"}a9,9 0 0 1 -9,-9V9a9,9 0 0 1 9,-9z"/>${part(c.id, "h")}</svg>${label}</g>`;
    });
    const stage = (id, body) => `<g class="stage fade" data-s="${id}" role="button" tabindex="0" aria-label="Research line ${LENS.stages[id].n}: ${esc(LENS.stages[id].q)}" style="--d:1.45s">${body}</g>`;
    if (v) {
      s += [["s1", cues[0].x - cues[0].w / 2, (foot + cues[0].y - cues[0].h / 2) / 2 + 2, "start"], ["s2", cues[0].x - cues[0].w / 2, (cues[0].y + cues[0].h / 2 + 38 + J.y - r) / 2 + 14, "start"], ["s3", cx + 12, (low + D.y - r) / 2 + 7, "start"]].map(([id, x, y, an]) => stage(id, `<text class="num" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${an}">${LENS.stages[id].n}</text>`)).join("");
    } else {
      /* The three steps as equal sections of an axis below the figure */
      const ax = g.y + g.half + 30;
      s += [["s1", P.x, cx], ["s2", cx, J.x], ["s3", J.x, D.x]].map(([id, a, b]) => {
        const m = ((a + b) / 2).toFixed(1), l = LENS.stages[id];
        return stage(id, `<rect x="${(a + 4).toFixed(1)}" y="${ax - 10}" width="${(b - a - 8).toFixed(1)}" height="88" fill="transparent"/><path class="ax" d="M${(a + 5).toFixed(1)},${ax - 6}v6H${(b - 5).toFixed(1)}v-6"/><text class="num" x="${m}" y="${ax + 27}" text-anchor="middle">${l.n}</text>${l.short.map((q, k) => `<text x="${m}" y="${ax + 46 + k * 17}" text-anchor="middle">${esc(q)}</text>`).join("")}`);
      }).join("");
    }
    root.classList.toggle("v", v);
    root.classList.toggle("big", !!big);
    if (!drawn) {
      drawn = true;
      requestAnimationFrame(() => {
        $$(".ln", svg).forEach(p => p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 1));
        root.classList.add("anim");
        setTimeout(() => { root.classList.remove("anim"); if (!touched) pulse(); }, 3400);
      });
    }
    return { H, s };
  };
  let run = 0;
  const pulse = () => {
    const box = $(".dots-on", svg), me = ++run;
    if (!box || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const L = q => $$(`.ln${q}`, svg), stage = sel.k === "stage" ? sel.id : { person: "s1", judge: "s2", decide: "s3" }[sel.id];
    const legs = sel.k === "cue" ? [L(`[data-c="${sel.id}"][data-s="s1"]`), L(`[data-c="${sel.id}"][data-s="s2"]`), L('[data-s="s3"]')] : [L(`[data-s="${stage}"]`)];
    const ends = sel.k === "cue" ? ["", "judge", "decide"] : [{ s2: "judge", s3: "decide" }[stage] || ""];
    const react = id => { const n = id && $(`.nd[data-n="${id}"]`, svg); if (n) { n.classList.add("hit"); setTimeout(() => n.classList.remove("hit"), 650); } };
    const go = k => {
      if (k >= legs.length || me !== run) { if (me === run) box.innerHTML = ""; return; }
      const paths = legs[k], len = paths.map(p => p.getTotalLength()), T = 420, t0 = performance.now();
      box.innerHTML = paths.map(() => `<circle r="5"/>`).join("");
      const step = now => {
        if (me !== run) return;
        const q = Math.min(1, (now - t0) / T), e = q < 0.5 ? 2 * q * q : 1 - (2 - 2 * q) ** 2 / 2;
        [...box.children].forEach((c, i) => { const pt = paths[i].getPointAtLength(len[i] * e); c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); });
        if (q < 1) requestAnimationFrame(step); else { react(ends[k]); setTimeout(go, ends[k] ? 160 : 60, k + 1); }
      };
      requestAnimationFrame(step);
    };
    go(0);
  };
  const caption = () => {
    if (sel.k === "stage") { const g = LENS.stages[sel.id]; return `<h3>${g.n}. ${esc(g.q)}</h3><p>${esc(g.r)}</p><p class="src"><a href="${to(g.href.slice(1))}">More on ${esc(g.name.toLowerCase())}</a></p>`; }
    const x = sel.k === "cue" ? LENS.cues.find(c => c.id === sel.id) : LENS.nodes[sel.id];
    return `<h3>${esc(x.label || x.t)}</h3><p>${esc(x.f)}</p>${refs(x.refs)}${touched ? "" : `<p class="hint">Choose a cue, a circle or a numbered step in the diagram.</p>`}`;
  };
  const apply = (s, user) => {
    if (s) sel = s;
    if (user) touched = true;
    const stage = sel.k === "stage" ? sel.id : sel.k === "node" ? { person: "s1", judge: "s2", decide: "s3" }[sel.id] : null;
    $$(".ln", svg).forEach(p => p.classList.toggle("on", sel.k === "cue" ? p.dataset.c === sel.id : p.dataset.s === stage));
    $$(".pill", svg).forEach(g => { const on = sel.k === "cue" && g.dataset.c === sel.id; g.classList.toggle("on", on); g.setAttribute("aria-pressed", on); });
    $$(".nd", svg).forEach(g => g.classList.toggle("on", sel.k === "node" && g.dataset.n === sel.id));
    $$(".stage", svg).forEach(g => g.classList.toggle("on", sel.k === "stage" && g.dataset.s === sel.id));
    $$("button", sm).forEach(b => b.setAttribute("aria-pressed", sel.k === "stage" && b.dataset.s === sel.id));
    cap.innerHTML = caption();
    if (user) pulse();
  };
  const pick = t => {
    const g = t.closest(".pill, .nd, .stage");
    return !g ? null : g.matches(".pill") ? { k: "cue", id: g.dataset.c } : g.matches(".nd") ? { k: "node", id: g.dataset.n } : { k: "stage", id: g.dataset.s };
  };
  sm.innerHTML = Object.entries(LENS.stages).map(([id, g]) => `<button type="button" data-s="${id}" aria-pressed="false">${g.n}. ${esc(g.name)}</button>`).join("");
  sm.addEventListener("click", e => { const b = e.target.closest("button"); if (b) apply({ k: "stage", id: b.dataset.s }, true); });
  const hover = s => $$(".ln", svg).forEach(p => p.classList.toggle("pre", !!s && (s.k === "cue" ? p.dataset.c === s.id : p.dataset.s === (s.k === "stage" ? s.id : { person: "s1", judge: "s2", decide: "s3" }[s.id]))));
  figure(root, { build, apply, pick, hover });
}

/* New work and AI: one person walks through four scenes */
{
  const SIGN = { ai: `<path d="M12,1Q12,12 23,12Q12,12 12,23Q12,12 1,12Q12,12 12,1z" fill="currentColor"/>`,
    remote: `<g fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="M8.500,15.500a5,5 0 0 1 7,0M5,12a10,10 0 0 1 14,0M1.500,8.500a15,15 0 0 1 21,0"/></g><circle cx="12" cy="19" r="1.900" fill="currentColor"/>` };
  put("#way", () => SHIFTS.map(d => `<section class="leg"><h3><svg viewBox="0 0 24 24" aria-hidden="true">${SIGN[d.id]}</svg>${esc(d.st)}</h3><div class="scs">${TOPICS.filter(c => c.by === d.id).map(c => `<article class="sc"><a class="pic" href="${at(paper(c.refs[0]))}" tabindex="-1" aria-hidden="true">${SCENES[c.id]}</a><h4>${esc(c.cat)}</h4><p class="q">${esc(c.t)}</p><p>${esc(c.f)}</p>${refs(c.refs)}</article>`).join("")}</div></section>`).join(""));
}

/* ---------- Travel map ---------- */
let travelReady = false;
const travel = () => {
  if (travelReady || typeof GEO === "undefined") return;
  travelReady = true;
  const box = $("#tmap"), svg = $("svg", box), name = $(".tname", box), list = $("#tlist"), views = $(".tviews", box);
  const been = new Set(TRAVEL.regions.flatMap(r => r.items.map(i => i[0]))), st = new Set(TRAVEL.states.map(i => i[0]));
  const own = Object.fromEntries(TRAVEL.regions.flatMap(r => r.items));
  $("#tcount").textContent = `${been.size} countries and ${st.size} US states`;
  const V = [["world", "World"], ["europe", "Europe"], ["usa", "United States"]];
  views.innerHTML = V.map(([k, t]) => `<button class="chip" type="button" data-v="${k}" aria-pressed="false">${t}</button>`).join("");
  const show = v => {
    const g = GEO[v];
    svg.setAttribute("viewBox", v === "world" ? "60 30 925 518" : `0 0 ${GEO.w} ${GEO.h}`);
    svg.innerHTML = (g.rest ? `<path d="${g.rest}"/>` : "") +
      Object.entries(g.c || {}).map(([id, [n, d]]) => `<path data-c="${id}" data-t="${esc(own[id] || n)}"${been.has(id) ? ` class="${id === "840" ? "us" : "v"}"` : ""} d="${d}"/>`).join("") +
      Object.entries(g.s || {}).map(([id, [n, d]]) => `<path data-s="${id}" data-t="${esc(n)}" class="${st.has(id) ? "v" : "us"}" d="${d}"/>`).join("");
    $$("button", views).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v));
    name.innerHTML = "";
  };
  const mark = q => { $$(".hi", box).concat($$(".hi", list)).forEach(e => e.classList.remove("hi")); if (q) $$(q, box).concat($$(q, list)).forEach(e => { if (e.matches(".v, .us, li")) e.classList.add("hi"); }); };
  views.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.v); });
  svg.addEventListener("pointerover", e => {
    const p = e.target.closest("path[data-t]");
    if (!p) { name.innerHTML = ""; mark(); return; }
    const s = p.dataset.s, yes = s ? st.has(s) : been.has(p.dataset.c);
    name.innerHTML = `${esc(p.dataset.t)}<small>${yes ? "at least one night" : "not yet"}</small>`;
    mark(yes ? (s ? `[data-s="${s}"]` : `[data-c="${p.dataset.c}"]`) : null);
  });
  svg.addEventListener("pointerleave", () => { name.innerHTML = ""; mark(); });
  list.innerHTML = TRAVEL.regions.map(r => `<div class="${r.items.length > 6 ? "cols" : ""}"><h3 aria-level="2">${esc(r.name)}</h3><ul>${r.items.map(([id, n]) => `<li data-c="${id}">${esc(n)}</li>`).join("")}${r.items.some(i => i[0] === "840") ? TRAVEL.states.map(([id, n]) => `<li data-s="${id}" class="mute">${esc(n)}</li>`).join("") : ""}</ul></div>`).join("");
  list.addEventListener("pointerover", e => { const li = e.target.closest("li"); mark(li && (li.dataset.s ? `[data-s="${li.dataset.s}"]` : li.dataset.c === "840" ? `[data-c="840"],[data-s]` : `[data-c="${li.dataset.c}"]`)); });
  list.addEventListener("pointerleave", () => mark());
  show("world");
};
addEventListener("load", () => { const p = $("#personal"); if (p && !p.hidden) travel(); });

if (!CONSULTING) $$("[data-consulting]").forEach(e => e.remove());

/* ---------- Contact form ---------- */
{
  const form = $("#cform"), stat = $(".fstat", form), send = $("[type=submit]", form);
  const mail = `<a href="mailto:${MAIL}">${MAIL}</a>`;
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  $$("[data-form]").forEach(p => { p.hidden = (p.dataset.form === "service") !== !!FORM_URL; });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-topic]");
    if (!a) return;
    e.preventDefault();
    const r = $(`input[name=topic][value="${a.dataset.topic}"]`, form);
    if (r) r.checked = true;
    form.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: "center" });
    form.elements.name.focus({ preventScroll: true });
  });
  const go = async () => {
    if (!form.reportValidity()) return;
    const { _honeypot, ...d } = Object.fromEntries(new FormData(form));
    if (_honeypot) return;
    if (!FORM_URL) {
      const text = `${d.message}\n\n${d.name}\n${d.email}`;
      stat.innerHTML = `Your mail program opens with the message. If nothing happens, <button type="button" class="copy">copy the message</button> and send it to ${mail}.`;
      $(".copy", stat).addEventListener("click", async e => { const b = e.target; try { await navigator.clipboard.writeText(text); b.textContent = "message copied"; } catch { form.elements.message.select(); b.textContent = "message selected"; } });
      location.href = `mailto:${MAIL}?subject=${encodeURIComponent(`${d.topic}: message from ${d.name}`)}&body=${encodeURIComponent(text)}`;
      return;
    }
    send.disabled = true;
    stat.textContent = "Sending …";
    try {
      const r = await fetch(FORM_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error(r.status);
      form.reset();
      stat.textContent = "Thank you. Your message has been sent, and I will answer by email.";
    } catch { stat.innerHTML = `The message could not be sent. Please write to ${mail}.`; }
    send.disabled = false;
  };
  send.addEventListener("click", e => { e.preventDefault(); go(); });
  form.addEventListener("submit", e => { e.preventDefault(); go(); });
}

/* ---------- Navigation ---------- */
const nav = $("#nav"), menu = $("#menu"), views = $$("[data-view]");
menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
$(".skip").addEventListener("click", e => { e.preventDefault(); const m = $("#main"); m.tabIndex = -1; m.focus(); });
if (PAGES) {
  /* One address per tab: the browser changes the page, the script only takes care of places within it */
  const here = views[0], place = () => decodeURIComponent(location.hash.slice(1));
  const go = () => {
    const h = place(), v = viewOf(h), el = h && document.getElementById(h);
    /* Addresses like /#publications lead to the tab */
    if (v && (v !== here.id || h === v)) { if (v !== here.id) location.replace(to(h)); return; }
    if (el && el.matches(".pub") && el.hidden) setFilter("all");
    if (el) el.scrollIntoView();
  };
  if (here) snug(here);
  if (here && here.id === "personal") travel();
  if (place()) {
    /* Drawings above the place need a moment, afterwards the page moves there once more unless somebody has scrolled */
    let moved = false;
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(n => addEventListener(n, () => { moved = true; }, { once: true, passive: true }));
    requestAnimationFrame(() => requestAnimationFrame(go));
    addEventListener("load", () => setTimeout(() => { if (!moved) go(); }, 60));
  }
  addEventListener("hashchange", go);
  /* A click on the current tab leads back to its top */
  nav.addEventListener("click", e => { const a = e.target.closest('a[aria-current="page"]'); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); scrollTo(0, 0); } });
} else {
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || "home";
    if (h === "contact") { $("#contact").scrollIntoView(); return; }
    let el = document.getElementById(h);
    let view = el ? (el.matches("[data-view]") ? el : el.closest("[data-view]")) : null;
    if (!view) { view = $("#home"); el = null; }
    if (el && el.matches(".pub") && el.hidden) setFilter("all");
    views.forEach(v => { v.hidden = v !== view; });
    $$("#nav a").forEach(a => { if (a.getAttribute("href") === "#" + view.id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.title = view.dataset.title ? `${view.dataset.title} | Dr. Tobias Marc Härtel` : "Dr. Tobias Marc Härtel";
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    if (view.id === "personal") travel();
    snug(view);
    if (el && el !== view) requestAnimationFrame(() => el.scrollIntoView());
    else window.scrollTo(0, 0);
  }
  addEventListener("hashchange", route);
  /* A click on the current tab leads back to its top */
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute("href") === location.hash) route(); });
  route();
}
}
