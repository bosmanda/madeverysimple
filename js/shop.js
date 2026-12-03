/* Made Very Simple – colouring book shop (catalogue + cart).
   The real prices are checked again on the payment server, so this list is only for display. */
const PAY_URL = 'https://pay.madeverysimple.co.za/checkout.php';
const PRICE = 100;
const AMAZON_TAG = 'madeverysimpl-20';
// Amazon series pages (paperbacks). Add the Made Very Sweet series link here once it is live on Amazon.
const AMAZON_SERIES = {
  boys: 'https://www.amazon.com/dp/B0HP7V2BKH?binding=paperback&tag=' + AMAZON_TAG,
  girls: 'https://www.amazon.com/dp/B0HPP6FDPB?binding=paperback&tag=' + AMAZON_TAG,
};

const BOOKS = [
  { key: 'dinosaurs', title: 'My Dinosaur Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 friendly dinosaurs and prehistoric creatures, from the mighty T. rex to a baby dinosaur hatching from its egg.',
    amazon: 'https://www.amazon.com/dp/B0HP7CRQTD' },
  { key: 'african-safari', title: 'My African Safari Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 African animals – lion, elephant, giraffe, meerkat, dassie, secretary bird and many more.',
    amazon: 'https://www.amazon.com/dp/B0HP7D78YM' },
  { key: 'tractors', title: 'My Tractor Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 busy tractors and farm machines, from an old steam engine to a giant combine harvester.' },
  { key: 'cars', title: 'My Car Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: 'From old to modern: 36 cars from the first horseless carriage to the flying car of the future.',
    amazon: 'https://www.amazon.com/dp/B0HQ2M1MWS' },
  { key: 'construction-vehicles', title: 'My Construction Vehicles Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 busy diggers, dump trucks, cranes and bulldozers – build a house, a bridge and a brand-new road.',
    amazon: 'https://www.amazon.com/dp/B0HQ2LYXQ1' },
  { key: 'army-vehicles', title: 'My Army Vehicles Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 friendly army vehicles on land, in the air and at sea – tanks, trucks, helicopters, hovercraft and a giant aircraft carrier.' },
  { key: 'rescue-vehicles', title: 'My Rescue Vehicles Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 brave rescue vehicles and friendly heroes – fire engines, police cars, ambulances, a lifeboat, helicopters and a kitten rescue.' },
  { key: 'ocean-animals', title: 'My Ocean Animals Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 amazing ocean animals – friendly sharks, whales, dolphins, an octopus, sea turtles, African penguins and a sunken shipwreck.' },
  { key: 'north-american-wildlife', title: 'My North American Wildlife Colouring Book', brand: 'Made Very Simple', line: 'boys',
    blurb: '36 amazing animals – grizzly bear, moose, bald eagle, raccoon, polar bear and humpback whale.',
    amazon: 'https://www.amazon.com/dp/B0HP7GBYSJ' },
  { key: 'christmas-animals', title: 'My Christmas Animals Colouring Book', brand: 'Made Very Simple', line: 'boys', season: 'Christmas',
    blurb: '36 festive animals – a reindeer with jingle bells, a penguin ice-skating and a puppy in a Santa hat.',
    amazon: 'https://www.amazon.com/dp/B0HP828ZFB' },
  { key: 'little-princess', title: 'My Little Princess Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 sweet princess pictures – tea parties, ponies, unicorns, a baby dragon and happily ever after.' },
  { key: 'unicorns', title: 'My Unicorn Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 adorable unicorns having tea parties, flying over rainbows, dancing and making wishes.' },
  { key: 'mermaids', title: 'My Mermaid Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 little mermaids and their sea friends – dolphins, turtles, seahorses, treasure and tea parties under the sea.' },
  { key: 'butterflies', title: 'My Butterfly Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 beautiful butterflies, from the Monarch and Blue Morpho to the giant Birdwing, plus a caterpillar who grows wings.' },
  { key: 'kittens-puppies', title: 'My Kittens and Puppies Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 adorable kittens and puppies – a puppy in a teacup, bubble baths, tea parties, a princess kitten and lots of cuddles.' },
  { key: 'sweet-treats', title: 'My Sweet Treats Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 happy cupcakes, doughnuts, ice creams and lollipops – plus a tea party, baking with mom and a trip to Candy Land.' },
  { key: 'horses-ponies', title: 'My Horses and Ponies Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 sweet horses and ponies – a mommy and foal, pony rides, bath time, a horse show, a carousel horse and a unicorn pony.' },
  { key: 'fairies', title: 'My Fairy Colouring Book', brand: 'Made Very Sweet', line: 'girls',
    blurb: '36 sweet fairies and their magical friends – flower fairies, the tooth fairy, a fairy tea party, a baby dragon and a sparkly fairy castle.' },
  { key: 'easter-bunnies', title: 'My Easter Bunnies Colouring Book', brand: 'Made Very Sweet', line: 'girls', season: 'Easter',
    blurb: '36 cute Easter and spring pictures – smiling bunnies, fluffy chicks, little lambs, an egg hunt and the Easter parade.' },
  { key: 'dinosaur-activity', title: 'My Dinosaur Activity Book', brand: 'Made Very Simple', line: 'boys', kind: 'activity',
    blurb: '57 dino puzzles and games for ages 6–9 – mazes, word searches, dot-to-dots, secret codes, sudoku, dino maths and 6 realistic dinosaur colouring pages.' },
  { key: 'space-activity', title: 'My Space Adventure Activity Book', brand: 'Made Very Simple', line: 'boys', kind: 'activity',
    blurb: '57 out-of-this-world puzzles for ages 6–9 – rocket mazes, planet word searches, dot-to-dots, secret alien codes, space sudoku and space maths.' },
  { key: 'unicorn-activity', title: 'My Unicorn Activity Book', brand: 'Made Very Sweet', line: 'girls', kind: 'activity',
    blurb: '57 magical puzzles and games for girls 6–9 – rainbow mazes, word searches, dot-to-dots, secret unicorn codes, sudoku and 6 sweet colouring pages.' },
  { key: 'mermaid-activity', title: 'My Mermaid Activity Book', brand: 'Made Very Sweet', line: 'girls', kind: 'activity',
    blurb: '57 ocean puzzles and games for girls 6–9 – sea mazes, word searches, dot-to-dots, secret mermaid codes, sudoku and 6 sweet colouring pages.' },
  { key: 'sweet-christmas', title: 'My Sweet Christmas Colouring Book', brand: 'Made Very Sweet', line: 'girls', season: 'Christmas',
    blurb: '36 cosy Christmas pictures – baking gingerbread, ice skating, the Sugar Plum Fairy and waiting for Santa.' },
];
const SLUGS = {"dinosaurs": "dinosaur-colouring-book", "african-safari": "african-safari-colouring-book", "tractors": "tractor-colouring-book", "cars": "car-colouring-book", "construction-vehicles": "construction-vehicles-colouring-book", "north-american-wildlife": "north-american-wildlife-colouring-book", "christmas-animals": "christmas-animals-colouring-book", "little-princess": "princess-colouring-book", "unicorns": "unicorn-colouring-book", "mermaids": "mermaid-colouring-book", "sweet-christmas": "girls-christmas-colouring-book", "army-vehicles": "army-vehicles-colouring-book", "butterflies": "butterfly-colouring-book", "kittens-puppies": "kittens-and-puppies-colouring-book", "sweet-treats": "sweet-treats-colouring-book", "horses-ponies": "horses-and-ponies-colouring-book", "rescue-vehicles": "rescue-vehicles-colouring-book", "ocean-animals": "ocean-animals-colouring-book", "fairies": "fairy-colouring-book", "easter-bunnies": "easter-bunnies-colouring-book", "dinosaur-activity": "dinosaur-activity-book", "space-activity": "space-adventure-activity-book", "unicorn-activity": "unicorn-activity-book", "mermaid-activity": "mermaid-activity-book"};
BOOKS.forEach(b => { b.url = '/colouring-books/' + SLUGS[b.key] + '/'; });
// Other digital products (not colouring books). Each needs the same key and price on the payment server.
const EXTRAS = [
  { key: 'ai-prompts', title: '101 Copy-and-Paste AI Prompts', brand: 'Made Very Simple', price: 99, url: '/ai-prompts.html' },
];
// Switch to true once pay.madeverysimple.co.za sells 'ai-prompts' (price list + PDF on the server).
const AI_PROMPTS_ON_SALE = true;
const byKey = Object.fromEntries([...BOOKS, ...EXTRAS].map(b => [b.key, b]));
function priceOf(key) { return (byKey[key] && byKey[key].price) || PRICE; }

/* ---- cart (kept in this browser; falls back to memory if storage is blocked) ---- */
let memCart = [];
function readCart() {
  try { const c = JSON.parse(localStorage.getItem('mvs_cart') || '[]'); return Array.isArray(c) ? c.filter(k => byKey[k]) : []; }
  catch (e) { return memCart; }
}
function writeCart(c) {
  memCart = c;
  try { localStorage.setItem('mvs_cart', JSON.stringify(c)); } catch (e) {}
  updateBadge();
}
function inCart(key) { return readCart().includes(key); }
function addToCart(key) { const c = readCart(); if (!c.includes(key)) { c.push(key); writeCart(c); } }
function removeFromCart(key) { writeCart(readCart().filter(k => k !== key)); }
function rand(n) { return 'R' + n.toFixed(0); }

function updateBadge() {
  const n = readCart().length;
  document.querySelectorAll('[data-cart-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
}

/* ---- book cards ---- */
function cardHTML(b) {
  const added = inCart(b.key);
  return `<article class="book" id="${b.key}">
    <a class="book-cover" href="${b.url}" aria-label="See inside ${b.title}">
      <img src="/books/${b.key}.jpg" alt="${b.title} cover" width="600" height="776" loading="lazy">
      ${b.season ? `<span class="ribbon">${b.season}</span>` : ''}
    </a>
    <div class="book-body">
      <div class="book-brand">by ${b.brand}</div>
      <h3><a href="${b.url}">${b.title}</a></h3>
      <p>${b.blurb}</p>
      <div class="book-buy">
        <span class="price">${rand(PRICE)}</span>
        <button class="btn add ${added ? 'added' : ''}" data-add="${b.key}" type="button">${added ? 'In cart ✓' : 'Add to cart'}</button>
      </div>
      <a class="see" href="${b.url}">See inside →</a>
    </div>
  </article>`;
}

function wireAddButtons(root = document) {
  root.querySelectorAll('[data-add]').forEach(btn => {
    if (inCart(btn.dataset.add)) { btn.textContent = 'In cart ✓'; btn.classList.add('added'); }
    btn.addEventListener('click', () => {
      const key = btn.dataset.add;
      if (inCart(key)) { location.href = '/cart.html'; return; }
      addToCart(key);
      btn.textContent = 'In cart ✓'; btn.classList.add('added');
      const toast = document.getElementById('toast');
      if (toast) {
        toast.innerHTML = `Added to cart · <a href="/cart.html">View cart (${readCart().length})</a>`;
        toast.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('show'), 3500);
      }
    });
  });
}

// After a successful payment the thank-you page links back with ?paid=1 – empty the cart.
if (new URLSearchParams(location.search).get('paid')) { writeCart([]); }
document.addEventListener('DOMContentLoaded', updateBadge);

/* ---- boys / girls filter on the home page (?for=boys or ?for=girls can be linked to) ---- */
function wireFilter() {
  const bar = document.querySelector('.filter'); if (!bar) return;
  const cards = [...document.querySelectorAll('#all-books .book')];
  const count = bar.querySelector('.filter-count');
  function apply(which, push) {
    if (!['all', 'boys', 'girls'].includes(which)) which = 'all';
    let n = 0;
    cards.forEach(c => { const show = which === 'all' || c.dataset.line === which; c.hidden = !show; if (show) n++; });
    bar.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === which)));
    if (count) count.textContent = n + (n === 1 ? ' book' : ' books');
    if (push) {
      const u = new URL(location.href);
      if (which === 'all') u.searchParams.delete('for'); else u.searchParams.set('for', which);
      history.replaceState(null, '', u);
    }
  }
  bar.addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (b) apply(b.dataset.filter, true); });
  apply(new URLSearchParams(location.search).get('for') || 'all', false);
}
