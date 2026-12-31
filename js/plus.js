// Fiche d'une séance avant de la lancer, liste des étapes, vue à tourner au doigt et fin de séance.
window.Plus = (() => {
const $ = (i) => document.getElementById(i), T = Seances.T, S = Seances.S, calme = matchMedia('(prefers-reduced-motion:reduce)');
const lieu = (k) => ({ dra: 'acu', dos: 'str', pra: 'mouv', mud: 'str', med: 'str', res: 'mouv' })[k] || k, ec = (t) => String(t).replace(/[&<]/g, (c) => c === '&' ? '&amp;' : '&lt;');
const temps = (s) => { s = Math.round(s); const m = Math.floor(s / 60), r = s % 60; return m ? r ? `${m} min ${String(r).padStart(2, '0')}` : m + ' min' : r + ' s'; };
const dlg = (id, html) => { const d = document.createElement('dialog'); d.id = id; d.className = 'feuille'; d.innerHTML = html; document.body.append(d); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); return d; };

// ---------- Avant de commencer ----------
const F = dlg('fd', '<div class="fi-h"><img alt=""><span class="fi-e"></span><button class="fi-x" aria-label="Fermer la fiche">✕</button></div><div class="fi-c"></div><footer><button class="btn">Commencer</button></footer>');
F.setAttribute('aria-labelledby', 'fdt'); F.querySelector('.fi-x').onclick = () => F.close(); let parti = false; F.addEventListener('close', () => { if (!parti) Ambiance.stop(.6); });
// étapes identiques qui se suivent (droite, gauche) : une seule ligne
function lignes(l) { const o = []; l.forEach((s) => { const n = s.n.replace(/,? (côté|jambe|pied|cuisse) (droite?|gauche)( devant)?$/i, ''), d = (s.p || 0) + s.d, a = o.at(-1); if (a && a.n === n && a.b === (s.de || s.bloc || '')) { a.d += d; a.x++; } else o.push({ n, d, x: 1, r: s.sir ? s.rem || '' : '', y: s.y || '', b: s.de || s.bloc || '' }); }); return o; }
// pause de contrôle : les dernières mesures, en courbe et en chiffres
function pauses() { const l = (window.suite?.pauses?.() || []).slice(-12); if (!l.length) return ''; const m = Math.max(20, ...l.map((x) => x[1])), jr = (d) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }), X = (i) => l.length > 1 ? 8 + i * 284 / (l.length - 1) : 150, Y = (v) => 62 - v / m * 50;
  return `<h3>Tes pauses</h3><p>Dernière mesure : <b>${l.at(-1)[1]} secondes</b>, le ${jr(l.at(-1)[0]).replace(/\.$/, '')}.</p>${l.length > 1 ? `<div><svg viewBox="0 0 300 70" role="img" aria-label="${l.map(([d, v]) => jr(d) + ' : ' + v + ' secondes').join(', ')}" style="width:100%;height:auto;display:block"><polyline points="${l.map((x, i) => X(i) + ',' + Y(x[1])).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>${l.map((x, i) => `<circle cx="${X(i)}" cy="${Y(x[1])}" r="4" fill="var(--ink)"/>`).join('')}</svg></div><p class="mute">Du ${jr(l[0][0])} au ${jr(l.at(-1)[0])}, de ${l[0][1]} à ${l.at(-1)[1]} secondes.</p>` : ''}`; }
function fiche({ titre, ids, l, kg, go, si }) {
  const s = S[ids[0]], tot = l.reduce((a, x) => a + (x.p || 0) + x.d, 0), kc = kg ? Math.round(l.reduce((a, x) => a + (Seances.met(x) - 1) * kg * ((x.p || 0) + x.d) / 3600, 0)) : 0, av = [...new Set(ids.map((k) => S[k].av).filter(Boolean))], q = lignes(l.filter((x) => !x.prep)); let b = null;
  F.querySelector('.fi-h').style.background = T[s.h].c; F.querySelector('img').src = `img/s/${ids[0]}.webp`; F.querySelector('.fi-e').innerHTML = ids.length === 1 && window.Choix ? Choix.etoile(ids[0]) : '';
  F.querySelector('.fi-c').innerHTML = `<h2 id="fdt">${ec(titre)}</h2><p class="mute">${ids.length > 1 ? ids.map((k) => ec(Seances.nom(k))).join(', puis ') : ec(s.d)}</p>
<dl class="chif"><div><dd>${Math.max(1, Math.round(tot / 60))}</dd><dt>minutes</dt></div><div><dd>${l.filter((x) => !x.prep).length}</dd><dt>étapes</dt></div>${kc ? `<div><dd>${kc}</dd><dt>kcal environ</dt></div>` : ''}</dl>
${si ? `<div class="sio"><label><input type="checkbox"${si.on ? ' checked' : ''}${si.fixe ? ' disabled' : ''}><span>Option sacro-iliaque</span></label><p class="mute" role="status">${si.note}</p></div>` : ''}
${Seances.bouteilles(l) ? '<p class="mat">À préparer : deux bouteilles d\'eau et une table</p>' : ''}${av.map((x) => `<details class="avis"><summary>À lire avant</summary><p>${x}</p></details>`).join('')}
${ids.length === 1 && s.mu ? Mudras.fiche(ids[0]) : ''}${ids.includes('r_pause') ? pauses() : ''}${ids.some((k) => /^bassin|^z_sacro/.test(k)) && window.sicH ? sicH() : ''}<label class="fds"><span>Fond sonore</span><select>${Object.entries(Ambiance.SONS).map(([k, n]) => `<option value="${k}"${k === Ambiance.get().son ? ' selected' : ''}>${n}</option>`).join('')}</select></label><div class="fq"></div>
<h3>Déroulé</h3><ol class="der">${q.map((x) => { const t = x.b && x.b !== b && q.some((y) => y.b !== x.b) ? `<li class="blo">${ec(x.b)}</li>` : ''; b = x.b; return `${t}<li><span>${ec(x.n)}${x.x > 1 ? `<small>en ${x.x} fois</small>` : ''}${x.r ? `<small>à la place de : ${ec(x.r.replace(/,? (côté|jambe|pied|cuisse) (droite?|gauche)( devant)?$/i, ''))}</small>` : ''}</span><em>${temps(x.d)}</em></li>`; }).join('')}</ol>`;
  const but = Ambiance.viser(Ambiance.butDe(l, ids)), fq = () => { F.querySelector('.fq').innerHTML = Ambiance.get().son === 'freq' ? Frequences.fiche(but) : ''; }; fq();
  if (si) F.querySelector('.sio input').onchange = (e) => si.change(e.target.checked);
  F.querySelector('.fds select').onchange = (e) => { const son = e.target.value; Voix.ctx(); window.suite ? suite.son({ son }) : Ambiance.regler({ son }); Ambiance.essai(); fq(); };
  parti = false; F.querySelector('.btn').onclick = () => { parti = true; Ambiance.stop(.2); F.close(); go(); }; F.querySelector('.fi-c').scrollTop = 0; if (!F.open) F.showModal(); F.scrollTop = 0; F.querySelector('.btn').focus({ focusVisible: false, preventScroll: true });
}

// ---------- Pendant : les étapes, et passer directement à l'une d'elles ----------
const E = dlg('et', '<header><h2 id="ett">Les étapes</h2><button class="fi-x" aria-label="Fermer la liste">✕</button></header><ol class="der"></ol>');
E.setAttribute('aria-labelledby', 'ett'); E.querySelector('.fi-x').onclick = () => E.close();
function etapes(l, i, aller, fin) { let b = null; E.querySelector('ol').innerHTML = l.map((s, k) => { const x = s.de || s.bloc || '', t = x && x !== b && l.some((y) => (y.de || y.bloc || '') !== x) ? `<li class="blo">${ec(x)}</li>` : ''; b = x; return `${t}<li><button data-k="${k}"${k === i ? ' aria-current="step"' : ''} class="${k < i ? 'vu' : ''}"><span>${ec(s.n)}${s.y && /^Tour|côté|jambe/i.test(s.y) ? `<small>${ec(s.y)}</small>` : ''}</span><em>${temps((s.p || 0) + s.d)}</em></button></li>`; }).join('');
  E.onclick = (e) => { const x = e.target.closest('[data-k]'); if (x) { E.close(); aller(+x.dataset.k); } }; E.onclose = fin; E.showModal(); const c = E.querySelector('[aria-current]'); c.scrollIntoView({ block: 'center' }); c.focus({ focusVisible: false, preventScroll: true }); }

// ---------- Pendant : tourner autour du personnage ----------
const vue = { yaw: 0, tilt: 0, zoom: 1 }; let but = { yaw: 0, tilt: 0, zoom: 1 }, ecart = 0; const P = new Map();
function tourner(zone, salle, change) {
  const fin = (e) => { P.delete(e.pointerId); ecart = 0; };
  zone.addEventListener('pointerdown', (e) => { if (e.target.closest('button,#pan,#pa,#pz,header')) return; P.set(e.pointerId, [e.clientX, e.clientY]); ecart = 0; try { zone.setPointerCapture(e.pointerId); } catch {} });
  zone.addEventListener('pointermove', (e) => { const a = P.get(e.pointerId); if (!a) return; const x = e.clientX, y = e.clientY;
    if (P.size === 1) { const lim = salle() ? 38 : 180; but.yaw -= (x - a[0]) * .45; if (lim < 180) but.yaw = Math.max(-lim, Math.min(lim, but.yaw)); but.tilt = Math.max(-12, Math.min(45, but.tilt + (y - a[1]) * .25)); }
    P.set(e.pointerId, [x, y]); if (P.size === 2) { const [p, q] = [...P.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (ecart) but.zoom = Math.max(.5, Math.min(1.35, but.zoom * ecart / d)); ecart = d; } change(); });
  zone.addEventListener('pointerup', fin); zone.addEventListener('pointercancel', fin); zone.addEventListener('lostpointercapture', fin);
  zone.addEventListener('wheel', (e) => { if (e.target.closest('#pan,#pz,#pa,dialog dialog')) return; e.preventDefault(); but.zoom = Math.max(.5, Math.min(1.35, but.zoom * Math.exp(e.deltaY * .0012))); change(); }, { passive: false });
  zone.addEventListener('dblclick', (e) => { if (!e.target.closest('button,#pan,#pa,#pz')) { recadrer(); change(); } });
}
const recadrer = () => { vue.yaw = ((vue.yaw + 180) % 360 + 360) % 360 - 180; but = { yaw: 0, tilt: 0, zoom: 1 }; };
const tournee = () => Math.abs(but.yaw) + Math.abs(but.tilt) > 2 || Math.abs(but.zoom - 1) > .02;
// rapproche la vue de ce que demande le doigt ; dt nul : tout de suite
function regard(dt) { const k = calme.matches || !dt ? 1 : 1 - Math.exp(-dt * 9); for (const c in vue) vue[c] += (but[c] - vue[c]) * k; return vue; }

// ---------- Après ----------
const COU = ['#ff8a4c', '#ffd04f', '#8fd0cf', '#a9d49a', '#f0a08a', '#fff'];
function fete() { if (calme.matches) return; const c = document.createElement('canvas'), W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d'); c.className = 'fete'; c.setAttribute('aria-hidden', 'true'); $('pl').append(c);
  const g = Array.from({ length: 90 }, (_, i) => ({ x: W * (.5 + (Math.random() - .5) * .3), y: H * .3, a: Math.random() * 6.28, v: 2 + Math.random() * 7, r: 3 + Math.random() * 4, t: Math.random() * 6, c: COU[i % 6] })).map((p) => ({ ...p, vx: Math.cos(p.a) * p.v, vy: Math.sin(p.a) * p.v - 4 })); let t0 = performance.now(), av = t0;
  const f = (t) => { const d = Math.min(3, (t - av) / 16.7), u = (t - t0) / 2600; av = t; if (u >= 1 || !c.isConnected) return c.remove(); x.clearRect(0, 0, W, H); x.globalAlpha = Math.min(1, 2.4 * (1 - u)); for (const p of g) { p.vx *= .98 ** d; p.vy = (p.vy + .13 * d) * .985 ** d; p.x += p.vx * d; p.y += p.vy * d; p.t += .13 * d; x.save(); x.translate(p.x, p.y); x.rotate(p.t); x.scale(1, Math.cos(p.t * 1.7)); x.fillStyle = p.c; x.beginPath(); x.roundRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2, 2); x.fill(); x.restore(); } requestAnimationFrame(f); }; requestAnimationFrame(f); }
const compter = (el, n) => { if (calme.matches || n < 2) { el.textContent = n; return; } const t0 = performance.now(), f = (t) => { const u = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - (1 - u) ** 3)); if (u < 1) requestAnimationFrame(f); }; f(t0); };
let der = null;
function fin(o) { der = o; const c = [[Math.max(1, o.min), o.min > 1 ? 'minutes' : 'minute'], o.kc ? [o.kc, 'kcal environ'] : null, o.serie > 1 ? [o.serie, 'jours d\'affilée'] : null, [o.total, o.total > 1 ? 'séances en tout' : 'séance en tout']].filter((x) => x && x[0]).slice(0, 3);
  $('zr').innerHTML = `${o.ok ? '<svg class="rond" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33 29 42 45 24"/></svg>' : ''}`; $('zk').innerHTML = c.map(([n, t]) => `<div><dd>${n}</dd><dt>${t}</dt></div>`).join(''); [...$('zk').querySelectorAll('dd')].forEach((e, k) => compter(e, c[k][0])); $('zp').hidden = !o.ok; $('zp').textContent = 'Partager une image'; $('pz').scrollTop = 0; if (o.ok) fete(); }
const photo = (u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = u; });
async function carte() { const o = der, s = S[o.ids[0]], c = document.createElement('canvas'), W = c.width = 1080, H = c.height = 1350, x = c.getContext('2d'), f = await photo(`img/s/${o.ids[0]}.webp`);
  x.fillStyle = '#12414a'; x.fillRect(0, 0, W, H); if (f) { const k = W / f.width, h = f.height * k; x.drawImage(f, 0, 380, W, h); let g = x.createLinearGradient(0, 380, 0, 500); g.addColorStop(0, '#12414a'); g.addColorStop(1, '#12414a00'); x.fillStyle = g; x.fillRect(0, 379, W, 125); g = x.createLinearGradient(0, 380 + h - 120, 0, 380 + h); g.addColorStop(0, '#12414a00'); g.addColorStop(1, '#12414a'); x.fillStyle = g; x.fillRect(0, 380 + h - 120, W, 122); }
  x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; const te = (t, y, px, w, max) => { do x.font = `${w} ${px}px Figtree, system-ui, sans-serif`; while (x.measureText(t).width > max && (px -= 2) > 20); x.fillText(t, 80, y); }; te('Ma santé', 130, 40, 700, 900); te(o.titre, 240, 84, 800, 920); te(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }), 300, 38, 500, 900);
  const l = [...$('zk').children].map((d) => [d.firstChild.textContent, d.lastChild.textContent]).slice(0, 3); l.forEach(([n, t], k) => { x.font = '800 104px Figtree, sans-serif'; x.fillText(n, 80 + k * 320, 1170); x.font = '600 34px Figtree, sans-serif'; x.fillText(t, 84 + k * 320, 1225); });
  return new Promise((ok) => c.toBlob(ok, 'image/jpeg', .9)); }
async function partager() { const b = $('zp'); b.disabled = true; try { const f = new File([await carte()], 'ma-seance.jpg', { type: 'image/jpeg' }); if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }); else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); b.textContent = 'Image enregistrée'; } } catch (e) { if (e.name !== 'AbortError') b.textContent = 'Le partage n\'a pas marché'; } b.disabled = false; }
$('zp').onclick = partager;
// courbe : le doigt ou la souris montre la date et la valeur la plus proche
function courbe(s, W, P) { const f = (e) => { const b = s.getBoundingClientRect(), x = (e.clientX - b.left) * W / b.width, q = P.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a), t = `${q[2]} : ${q[3]}`, l = t.length * 7.6 + 20, g = Math.max(0, Math.min(W - l, q[0] - l / 2)); s.querySelector('.cu')?.remove(); s.insertAdjacentHTML('beforeend', `<g class="cu"><path d="M${q[0]} 14V195" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${q[0]}" cy="${q[1]}" r="8" fill="var(--bg)" stroke="var(--acc)" stroke-width="4"/><rect x="${g}" y="-16" width="${l}" height="30" rx="15" fill="var(--deep)"/><text x="${g + l / 2}" y="4" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${t}</text></g>`); };
  s.onpointerdown = s.onpointermove = f; s.onpointerleave = () => s.querySelector('.cu')?.remove(); }
const viser = (y) => { but.yaw = y; };
return { pauses, courbe, viser, fiche, etapes, tourner, recadrer, tournee, regard, fin, carte, temps };
})();
