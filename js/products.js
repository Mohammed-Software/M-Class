/* M CLASS - live products from 4akc.com (public Shopify feed), random selection and fallback to sample items */
/* live data from 4akc.com (public Shopify product feed) */
const HOST = 'https://4akc.com', FEEDS = { shoes: 'mens-shoes', shirts: 'mens-shirts', suits: 'suits' }, PER = 8;
let POOL = [], SNAP = ld('mc_snap', {}), MAXP = 900, live = false;
const TRC = { siyah: 'Black', lacivert: 'Navy', kahve: 'Brown', gri: 'Grey', beyaz: 'White', mavi: 'Blue', bej: 'Beige', bordo: 'Burgundy', haki: 'Khaki', yesil: 'Green', ekru: 'Ecru', antrasit: 'Anthracite', taba: 'Tan', vizon: 'Mink', kirmizi: 'Red', krem: 'Cream', camel: 'Camel', zeytin: 'Olive', mor: 'Purple', sari: 'Yellow', turuncu: 'Orange', pembe: 'Pink', petrol: 'Petrol', fume: 'Grey', black: 'Black', brown: 'Brown', grey: 'Grey', gray: 'Grey', white: 'White', navy: 'Navy', blue: 'Blue', beige: 'Beige', burgundy: 'Burgundy', khaki: 'Khaki', green: 'Green', red: 'Red', cream: 'Cream', olive: 'Olive', tan: 'Tan', mink: 'Mink' };
Object.assign(COL, { Black: '#111111', Brown: '#5b3a29', Grey: '#808080', White: '#f2f2f2', Blue: '#3b6ea5', Beige: '#d8c3a5', Burgundy: '#6d1f2f', Khaki: '#8a8553', Green: '#2f6b4f', Ecru: '#e8dcc2', Anthracite: '#383e42', Tan: '#b5835a', Mink: '#8b7765', Red: '#b3202a', Cream: '#f1e7d0', Camel: '#c19a6b', Olive: '#6b6b2f', Purple: '#5a3a7a', Yellow: '#d9b83a', Orange: '#d9772b', Pink: '#d68fa3', Petrol: '#1f4e5a' });
const demoTL = () => DEMO.map(p => ({ ...p, price: p.price * 30 }));
const gp = id => POOL.find(x => x.id == id) || P.find(x => x.id == id) || SNAP[id];
const sized = (u, w) => u + (u.includes('?') ? '&' : '?') + 'width=' + w;
const SO = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL', '4XL'];
const sizeCmp = (a, b) => { const x = SO.indexOf(String(a)), y = SO.indexOf(String(b)), n = a => isNaN(+a); if (x > -1 && y > -1) return x - y; if (x > -1) return -1; if (y > -1) return 1; return n(a) || n(b) ? String(a).localeCompare(String(b)) : a - b };
function pic(p, color) { return p.img ? `<img src="${esc(sized(p.img, 640))}" alt="${esc(p.name)}" loading="lazy">` : art(p.cat, color, p.name) }
function catPic(cat, col, label) { const c = P.filter(p => p.cat == cat && p.img); if (!c.length) return art(cat, col, label); const p = c[Math.floor(Math.random() * c.length)]; return `<img src="${esc(sized(p.img, 800))}" alt="${esc(p.name)}">` }
function snapSave() { const m = {}; bag.forEach(l => { const p = gp(l.id); if (p) m[p.id] = p }); SNAP = m; sv('mc_snap', m) }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
const plain = h => { try { return (new DOMParser().parseFromString(h || '', 'text/html').body.textContent || '').replace(/\s+/g, ' ').trim() } catch (e) { return '' } };
const fold = t => t.toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/i̇/g, 'i');
function mapProduct(r, cat) {
  const imgs = (r.images || []).map(i => i.src).filter(u => /^https:\/\//.test(u)); if (!imgs.length) return null;
  const vs = r.variants || []; if (!vs.length) return null;
  const opts = r.options || []; let si = opts.findIndex(o => /size|beden|numara/i.test(o.name)); if (si < 0) si = 0;
  const ci = opts.findIndex(o => /colou?r|renk/i.test(o.name));
  const key = 'option' + (si + 1), sizes = [], av = {};
  vs.forEach(v => { const z = esc(String(v[key] == null ? 'One size' : v[key]).replace(/^Default Title$/, 'One size')); if (!sizes.includes(z)) sizes.push(z); av[z] = av[z] || !!v.available });
  sizes.sort(sizeCmp);
  let col = ci >= 0 && vs[0]['option' + (ci + 1)] ? esc(String(vs[0]['option' + (ci + 1)])) : '';
  if (!col) { const toks = fold((r.handle || '').replace(/-/g, ' ') + ' ' + (r.title || '')).split(/[^a-z0-9]+/).reverse(); const hit = toks.find(t => TRC[t]); col = hit ? TRC[hit] : '' }
  const price = Math.round(parseFloat(vs[0].price) || 0), any = vs.some(v => v.available);
  let desc = plain(r.body_html); if (desc.length > 260) desc = desc.slice(0, 257).replace(/\s+\S*$/, '') + '…';
  if (!desc) desc = 'Menswear piece from the current 4AKC collection.';
  return { id: r.id, name: esc(r.title || 'Item'), cat, price, colors: col ? [col] : [], sizes, av, stock: any ? 10 : 0, best: 0, desc: esc(desc), img: imgs[0], imgs, url: /^[a-z0-9-]+$/i.test(r.handle || '') ? HOST + '/en/products/' + r.handle : '' }
}
async function getJSON(urls) {
  let err;
  for (const u of urls) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 3500);
    try {
      const res = await fetch(u, { signal: c.signal, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      const j = await res.json();
      if (j && Array.isArray(j.products)) return j.products;
    } catch (e) { err = e } finally { clearTimeout(t) }
  }
  throw err || new Error('Product feed unavailable');
}
function pick() {
  const out = [];
  Object.keys(FEEDS).forEach(cat => {
    const all = shuffle(POOL.filter(p => p.cat == cat)), seen = new Set(), first = [];
    all.forEach(p => { if (!seen.has(p.name)) { seen.add(p.name); first.push(p) } });
    const rest = all.filter(p => !first.includes(p)); out.push(...first.concat(rest).slice(0, PER))
  });
  shuffle(out).slice(0, 4).forEach(p => p.best = 1); out.forEach(p => { if (!p.best) p.best = 0 });
  P = shuffle(out);
  MAXP = Math.max(100, Math.ceil(Math.max(...P.map(p => p.price)) / 100) * 100); F.max = MAXP;
}
async function load() {
  const res = await Promise.allSettled(Object.entries(FEEDS).map(async ([cat, h]) => {
    const raw = await getJSON([`${HOST}/en/collections/${h}/products.json?limit=250`, `${HOST}/collections/${h}/products.json?limit=250`]);
    return raw.map(r => mapProduct(r, cat)).filter(Boolean)
  }));
  POOL = res.flatMap(r => r.status == 'fulfilled' ? r.value : []);
  const hasAllCategories = Object.keys(FEEDS).every(cat => POOL.some(product => product.cat === cat));
  if (POOL.length >= 4 && hasAllCategories) { live = true; pick() } else { live = false; POOL = demoTL(); P = POOL.slice(); MAXP = 27000; F.max = MAXP; setTimeout(() => toast('Could not reach 4AKC, showing sample products'), 600) }
}
async function boot() { app.innerHTML = '<div class="wrap"><div class="empty" style="margin-top:3rem"><h3>Loading the collection…</h3><p>Fetching real products.</p></div></div>'; i18n(app); try { await load() } catch (e) { POOL = demoTL(); P = POOL.slice(); MAXP = 27000; F.max = MAXP } render() }
