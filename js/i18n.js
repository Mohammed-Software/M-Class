/* M CLASS - language engine (English / Kurdish Sorani / Arabic). The word lists live in translations.js */
/* languages: English, Kurdish Sorani, Arabic */
let LANG = ld('mc_lang', 'en'); if (!['en', 'ar', 'ckb'].includes(LANG)) LANG = 'en';
const TLW = { ar: 'ل.ت', ckb: 'لیرە' }, hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const RULES = [[/^Only (\d+) left$/, 'Only {1} left'], [/^(\d+) products?$/, '{1} products'], [/^(\d+) colours$/, '{1} colours'], [/^Size (.+)$/, 'Size {1}'], [/^Hello, (.+)$/, 'Hello, {1}'], [/^Order (.*?) is confirmed\. We'll email your delivery details soon\.$/, "Order {1} is confirmed. We'll email your delivery details soon."], [/^(.+) added to your bag$/, '{1} added to your bag'], [/^(.+) removed$/, '{1} removed']];
function tx(s) {
  if (LANG == 'en' || typeof s != 'string' || !s) return s;
  if (s.includes(' · ')) return s.split(' · ').map(tx).join(' · ');
  const D = I18N[LANG], am = [], k = s.replace(/([\d,]+) TL/g, (m, n) => { am.push(n); return '{n}' });
  const fill = r => { let i = 0; return r.replace(/\{n\}/g, () => (am[i++] || '') + ' ' + TLW[LANG]) };
  if (k == '{n}') return fill(k);
  if (hasOwn(D, k)) return fill(D[k]);
  for (const [re, key] of RULES) { const m = k.match(re); if (m && hasOwn(D, key)) return fill(D[key].replace('{1}', '\u2068' + m[1] + '\u2069')) }
  const p = k.match(/^\((.*)\)$/); if (p) return '(' + p[1].split(', ').map(tx).join('، ') + ')';
  return s
}
function i18n(root) {
  if (!root) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = []; let n; while (n = tw.nextNode()) list.push(n);
  list.forEach(n => {
    const p = n.parentNode; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) return;
    if (n._en === undefined) n._en = n.nodeValue;
    const o = n._en, t = o.trim(); if (!t) return; const i = o.indexOf(t), nv = o.slice(0, i) + tx(t) + o.slice(i + t.length);
    if (n.nodeValue !== nv) n.nodeValue = nv
  });
  (root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title],[alt]') : []).forEach(e => ['placeholder', 'aria-label', 'title', 'alt'].forEach(a => {
    if (!e.hasAttribute(a)) return; const k = '_en_' + a; if (e[k] === undefined) e[k] = e.getAttribute(a);
    const r = tx(e[k]); if (e.getAttribute(a) !== r) e.setAttribute(a, r)
  }))
}
function applyDir() { const h = document.documentElement; h.lang = LANG; h.dir = LANG == 'en' ? 'ltr' : 'rtl'; const l = document.getElementById('lang'); if (l) l.value = LANG }
function setLang(l) { LANG = l; sv('mc_lang', l); applyDir(); i18n(document.body); render() }
document.addEventListener('change', e => { if (e.target.id == 'lang') setLang(e.target.value) });
