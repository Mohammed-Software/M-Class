/* M CLASS - core: constants, sample products, helpers, bag/account state, product card, price calculation */
const COL = { Ink: '#06141B', Navy: '#253745', Slate: '#4A5C6A', Mist: '#9BA8AB', Bone: '#CCD0CF' }, CAT = { shoes: 'Shoes', shirts: 'Shirts', suits: 'Formalwear' };
const S6 = ['XS', 'S', 'M', 'L', 'XL'], S4 = [40, 41, 42, 43, 44, 45], SS = [46, 48, 50, 52, 54, 56];
const DEMO = [[1, 'Oxford Cap-Toe', 'shoes', 240, ['Ink', 'Slate'], S4, 12, 1, 'Hand-finished leather with a cap toe and a slim, stitched sole. The shoe to wear when the room matters.'],
[2, 'Suede Chelsea Boot', 'shoes', 260, ['Navy', 'Slate', 'Ink'], S4, 4, 0, 'Soft suede, elastic side panels and a low heel. Easy to pull on, sharp enough for evenings.'],
[3, 'Minimal Leather Sneaker', 'shoes', 180, ['Bone', 'Ink'], [39, ...S4], 20, 1, 'A clean court shape in smooth leather. Wears as well with a suit as with jeans.'],
[4, 'Penny Loafer', 'shoes', 210, ['Ink', 'Mist'], S4, 0, 0, 'A classic slip-on with a flexible leather lining and a supple sole.'],
[5, 'Poplin Dress Shirt', 'shirts', 95, ['Bone', 'Mist', 'Navy'], S6, 25, 1, 'Crisp cotton poplin with a structured collar that holds its shape all day.'],
[6, 'Oxford Button-Down', 'shirts', 85, ['Mist', 'Bone'], S6, 18, 0, 'Textured oxford cotton with a soft roll collar. Relaxed, never sloppy.'],
[7, 'Linen Camp Shirt', 'shirts', 90, ['Bone', 'Slate'], S6, 9, 0, 'Light, breathable linen with an open collar for warm days.'],
[8, 'Mandarin Collar Shirt', 'shirts', 105, ['Ink', 'Bone'], S6, 3, 0, 'A collarless neckline in fine cotton. Quietly modern under a jacket.'],
[9, 'Two-Piece Wool Suit', 'suits', 620, ['Navy', 'Ink', 'Slate'], SS, 8, 1, 'Half-canvassed wool jacket and trousers, cut for a clean, natural shoulder.'],
[10, 'Double-Breasted Suit', 'suits', 740, ['Ink', 'Navy'], SS, 5, 0, 'A six-button jacket with peak lapels and a strong, confident line.'],
[11, 'Tuxedo Evening Suit', 'suits', 880, ['Ink'], SS, 6, 0, 'Satin-faced lapels on fine wool. Made for black-tie evenings.'],
[12, 'Linen Summer Suit', 'suits', 560, ['Mist', 'Bone'], SS, 7, 0, 'Unlined linen that stays cool and softens beautifully with wear.']].map(a => ({ id: a[0], name: a[1], cat: a[2], price: a[3], colors: a[4], sizes: a[5], stock: a[6], best: a[7], desc: a[8] })); let P = DEMO.slice();
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], app = $('#app');
const money = n => Math.round(n).toLocaleString('en-US') + ' TL', ld = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch (e) { return d } }, sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } };
let bag = ld('mc_bag', []), user = ld('mc_user', null), orders = ld('mc_orders', []), F = { q: '', cat: 'all', size: 'all', color: 'all', max: 900, sort: 'featured' }, cur = { color: null, size: null, qty: 1 };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function art(c, col, l) {
    const f = COL[col] || COL.Ink, s = 'stroke="#9BA8AB" stroke-width="1.5" stroke-linejoin="round"'; let g;
    if (c == 'shoes') g = `<path d="M26 138V108q32-4 54-26l22 12q22 16 62 22 12 3 12 16v6z" fill="${f}" ${s}/><path d="M24 144h158v9H24z" fill="#06141B" ${s}/><path d="M90 98l10 8M102 104l10 8M114 110l10 8" fill="none" ${s}/>`;
    else if (c == 'shirts') g = `<path d="M70 38l30 14 30-14 40 24-18 30-12-8v79H60V84l-12 8-18-30z" fill="${f}" ${s}/><path d="M70 38l30 26 30-26M100 64v102" fill="none" ${s}/><g fill="#CCD0CF"><circle cx="100" cy="86" r="2"/><circle cx="100" cy="108" r="2"/><circle cx="100" cy="130" r="2"/><circle cx="100" cy="152" r="2"/></g>`;
    else g = `<path d="M66 34l34 16 34-16 32 26-8 118H42L34 60z" fill="${f}" ${s}/><path d="M100 50L76 100l24 22M100 50l24 50-24 22M100 122v56" fill="none" ${s}/><g fill="#CCD0CF"><circle cx="96" cy="142" r="2.5"/><circle cx="96" cy="160" r="2.5"/></g>`;
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(l || '')}">${g}</svg>`
}
const stockTxt = p => p.stock == 0 ? 'Sold out' : p.stock <= 5 ? `Only ${p.stock} left` : 'In stock';
const card = (p, i = 0) => `<a class="card" href="#product-${p.id}" style="--i:${i}"><div class="ph">${pic(p, p.colors[0])}${p.stock == 0 ? '<span class="badge">Sold out</span>' : p.stock <= 5 ? '<span class="badge">Low stock</span>' : p.best ? '<span class="badge">Best seller</span>' : ''}</div><div class="ci"><h3>${p.name}</h3><span>${money(p.price)}</span></div><small class="mut">${CAT[p.cat]}${p.colors.length > 1 ? ` · ${p.colors.length} colours` : p.colors.length ? ` · ${p.colors[0]}` : ''}</small></a>`;
function toast(m) { const t = $('#toast'); t.textContent = tx(m); t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400) }
function upd() { const n = bag.reduce((a, b) => a + b.qty, 0), c = $('#cnt'); c.textContent = n; sv('mc_bag', bag); snapSave(); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump') }
const calc = (ship = 0) => { const sub = bag.reduce((a, l) => a + gp(l.id).price * l.qty, 0); return { sub, ship: sub == 0 ? 0 : sub >= 3000 && ship < 300 ? 0 : ship || 150, } };
const sumHtml = (ship) => { const c = calc(ship); return `<div class="r"><span>Subtotal</span><span>${money(c.sub)}</span></div><div class="r"><span>Delivery</span><span>${c.ship ? money(c.ship) : 'Free'}</span></div><div class="r t"><span>Total</span><span>${money(c.sub + c.ship)}</span></div>` };
