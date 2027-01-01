
// ===================== Книги: подборка и поиск, покупка в Topar (партнёр, скидка 10% по промокоду LIFECHANGE) =====================
// Сами книги не продаём и процент не получаем. Подборка — только книги, которые находятся в каталоге topar.uz (проверено 14.12.2026).
(function(){
  // [название RU, название UZ (или ''), автор RU, автор UZ, категория, почему стоит прочитать RU, UZ]
  const B = [
    ['Атомные привычки', 'Atom odatlar', 'Джеймс Клир', 'Jeyms Klir', 'hab', 'Как маленькие ежедневные шаги складываются в большие перемены.', "Kichik kundalik qadamlar qanday qilib katta o'zgarishlarga aylanadi."],
    ['Магия утра', '', 'Хэл Элрод', 'Hal Elrod', 'hab', 'Утренний ритуал на час, который задаёт тон всему дню.', "Butun kunga ohang beradigan bir soatlik ertalabki marosim."],
    ['Клуб «5 часов утра»', '', 'Робин Шарма', 'Robin Sharma', 'hab', 'Ранний подъём как система: тело, ум и планирование до начала дня.', "Erta turish tizim sifatida: kun boshlanishidan oldin tana, aql va rejalashtirish."],
    ['Монах, который продал свой «феррари»', '', 'Робин Шарма', 'Robin Sharma', 'mind', 'Притча о том, как найти баланс между успехом и спокойствием.', "Muvaffaqiyat va xotirjamlik orasidagi muvozanatni topish haqida masal."],
    ['7 навыков высокоэффективных людей (краткая версия)', '', 'Стивен Кови', 'Stiven Kovi', 'mind', 'Классика о принципах, на которых держатся личная и рабочая эффективность.', "Shaxsiy va ish samaradorligi tayanadigan tamoyillar haqida klassika."],
    ['Гибкое сознание', '', 'Кэрол Дуэк', 'Kerol Duek', 'mind', 'Почему вера в рост важнее таланта и как её в себе развить.', "Nega o'sishga ishonch iste'doddan muhimroq va uni qanday rivojlantirish mumkin."],
    ['Думай медленно… решай быстро', '', 'Даниэль Канеман', 'Daniel Kaneman', 'mind', 'Как устроены ошибки мышления и как принимать решения лучше.', "Fikrlash xatolari qanday ishlaydi va qarorlarni qanday yaxshiroq qabul qilish mumkin."],
    ['Тонкое искусство пофигизма', '', 'Марк Мэнсон', 'Mark Menson', 'mind', 'Честно о том, на что стоит тратить силы, а на что нет.', "Kuchni nimaga sarflash kerak, nimaga yo'q, halol gap."],
    ['Твёрдость характера', '', 'Анджела Дакворт', 'Anjela Dakvort', 'mind', 'Почему упорство и страсть важнее способностей.', "Nega qat'iyat va ishtiyoq qobiliyatdan muhimroq."],
    ['Самый богатый человек в Вавилоне', '', 'Джордж Клейсон', 'Jorj Kleyson', 'money', 'Простые правила накоплений в форме древних притч.', "Qadimiy masallar shaklida jamg'arishning oddiy qoidalari."],
    ['Думай и богатей', '', 'Наполеон Хилл', 'Napoleon Xill', 'money', 'Классика о целях, настойчивости и мышлении успешных людей.', "Maqsadlar, qat'iyat va muvaffaqiyatli odamlarning fikrlashi haqida klassika."],
    ['Как завоёвывать друзей и оказывать влияние на людей', '', 'Дейл Карнеги', 'Deyl Karnegi', 'talk', 'Вечные правила общения, которые работают и сегодня.', "Bugun ham ishlaydigan muloqotning abadiy qoidalari."],
    ['Эмоциональный интеллект', '', 'Дэниел Гоулман', 'Daniel Goulman', 'talk', 'Как понимать свои эмоции и эмоции других людей.', "O'z his-tuyg'ularingiz va boshqalarnikini qanday tushunish."],
    ['Размышления', '', 'Марк Аврелий', 'Mark Avreliy', 'phil', 'Записи императора-стоика о спокойствии и долге.', "Stoik imperatorning xotirjamlik va burch haqidagi yozuvlari."],
    ['Нравственные письма к Луцилию', '', 'Сенека', 'Seneka', 'phil', 'Короткие письма о времени, страхе и жизни по своим правилам.', "Vaqt, qo'rquv va o'z qoidalari bilan yashash haqida qisqa maktublar."],
    ['Алхимик', 'Alkimyogar', 'Пауло Коэльо', 'Paulo Koelo', 'phil', 'Притча о мечте и о том, как идти за своей целью.', "Orzu va o'z maqsadingiz ortidan borish haqida masal."],
    ['Почему одни страны богатые, а другие бедные', '', 'Дарон Аджемоглу, Джеймс Робинсон', 'Daron Ajemoglu, Jeyms Robinson', 'mind', 'Толстая, но сильная книга: как правила и устройство общества влияют на достаток людей.', "Qalin, lekin kuchli kitob: jamiyat qoidalari va tuzilishi odamlar farovonligiga qanday ta'sir qiladi."],
  ];
  // Товар в Topar: slug страницы и обложка (обложки — материалы партнёра, п. 4.2 соглашения; проверено 14.12.2026)
  const TOV = {"Почему одни страны богатые, а другие бедные": ["pochemu-odni-strany-bogatye-a-drugie-bednye-adzhemoglu-d", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-2%2Fwc250%2F8764155038.jpg"], "Атомные привычки": ["atomnye-privychki-dzheyms-klir", "https://content.img-gorod.ru/pim/products/images/75/49/01907869-f47f-73be-a0fa-a4a362f37549.jpg?width=200&height=300"], "Магия утра": ["magiya-utra-elrod-khel", "https://topar.uz/media/uploads/main-products/ir-20.ozone.ru/ir-20.ozone.ru_000232_cd254edb7901.webp"], "Клуб «5 часов утра»": ["klub-5-chasov-utra-sharma-r-2", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-2%2Fwc250%2F7158088082.jpg"], "Монах, который продал свой «феррари»": ["monakh-kotoryy-prodal-svoy-ferrari-sharma-r-5", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-7%2Fwc250%2F8316850507.jpg"], "7 навыков высокоэффективных людей (краткая версия)": ["kratkaya-versiya-kovi-stiven-r", "https://topar.uz/media/uploads/main-products/ir.ozone.ru/ir.ozone.ru_004970_9c12bbb909b6.webp"], "Гибкое сознание": ["gibkoe-soznanie-kerol-duek", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-k%2Fwc250%2F7334967836.jpg"], "Думай медленно… решай быстро": ["dumay-medlenno-kaneman-d-2", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-9%2Fwc250%2F8652248865.jpg"], "Тонкое искусство пофигизма": ["tonkoe-iskusstvo-pofigizma-menson-mark", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-l%2Fwc250%2F7328714733.jpg"], "Твёрдость характера": ["tverdost-kharaktera-angela-dakvort", "https://topar.uz/media/uploads/main-products/cdn.eksmo.ru/cdn.eksmo.ru_006156_078fd499225c.jpg"], "Самый богатый человек в Вавилоне": ["samyy-bogatyy-chelovek-v-vavilone-dzhordzh-kleyson-2", "https://topar.uz/media/uploads/main-products/cdn.eksmo.ru/cdn.eksmo.ru_007566_892aed6aa801.jpg"], "Думай и богатей": ["dumay-i-bogatey-napoleon-khill-3", "https://topar.uz/media/uploads/main-products/ir-20.ozone.ru/ir-20.ozone.ru_001851_9f4f3327131a.webp"], "Как завоёвывать друзей и оказывать влияние на людей": ["kak-zavoevyvat-druzey-i-okazyvat-vliyanie-na-lyudey-karnegi-d-4", "https://content.img-gorod.ru/pim/products/images/5d/b5/018eeab0-f01a-7666-8c7c-7fced7f15db5.jpg?width=200&height=300"], "Эмоциональный интеллект": ["emotsionalnyy-intellekt-goulman-deniel", "https://topar.uz/media/uploads/main-products/ir-3.ozone.ru/ir-3.ozone.ru_000417_26ca8ca48f44.webp"], "Размышления": ["naedine-s-soboy-mark-avreliy-4", "https://topar.uz/media/uploads/main-products/cdn.eksmo.ru/cdn.eksmo.ru_007025_94bb77d2e0e1.jpg"], "Нравственные письма к Луцилию": ["lutsiy-anney-seneka-lutsiy-seneka", "https://content.img-gorod.ru/pim/products/images/8f/54/018f60af-0e27-791a-b8b4-ab9843a48f54.jpg?width=200&height=300"], "Алхимик": ["alkhimik-koelo-p", "https://topar.uz/media/product-image?url=https%3A%2F%2Fir.ozone.ru%2Fs3%2Fmultimedia-1-9%2Fwc250%2F7633509345.jpg"]};
  const CAT = { all: ['Все', 'Hammasi', 'All'], hab: ['Привычки', 'Odatlar', 'Habits'], focus: ['Фокус и время', 'Diqqat va vaqt', 'Focus & time'], mind: ['Мышление', 'Fikrlash', 'Mindset'], money: ['Деньги', 'Pul', 'Money'], talk: ['Общение', 'Muloqot', 'People'], health: ['Здоровье', "Sog'liq", 'Health'], phil: ['Философия', 'Falsafa', 'Philosophy'] };
  const T = {
    h: ['📚 Книги', '📚 Kitoblar', '📚 Books'],
    sub: window.LC_ANDROID ? ['Подборка лучших книг про дисциплину, привычки и рост.', "Intizom, odatlar va o'sish haqidagi eng yaxshi kitoblar to'plami.", 'The best books on discipline, habits and growth.'] : ['Подборка лучших книг про дисциплину, привычки и рост. Покупай в Topar со скидкой 10% по нашему промокоду.', "Intizom, odatlar va o'sish haqidagi eng yaxshi kitoblar to'plami. Topar'dan promokodimiz bilan 10% chegirmada xarid qiling.", 'The best books on discipline, habits and growth. Buy them at Topar with 10% off using our promo code.'],
    ph: ['Название книги или автор', 'Kitob nomi yoki muallif', 'Book title or author'],
    any: ['Искать «{q}» в Topar:', "«{q}»ni Topar'dan qidirish:", 'Search «{q}» at Topar:'],
    pick: ['Подборка LifeChange', "LifeChange to'plami", 'LifeChange picks'],
    none: ['В подборке такой книги нет, но её можно поискать в Topar выше.', "To'plamda bunday kitob yo'q, lekin uni yuqorida Topar'dan qidirish mumkin.", 'This book is not in our picks, but you can search for it at Topar above.'],
    read: ['📖 Челлендж «Чтение книг»', "📖 «Kitob o'qish» chellenji", '📖 «Reading» challenge'],
    readP: ['Купил книгу? Читай по 30 страниц в день и получай искры.', "Kitob oldingizmi? Kuniga 30 betdan o'qing va uchqun oling.", 'Bought a book? Read 30 pages a day and earn sparks.'],
    note: ['Партнёр раздела — книжный магазин Topar (ООО «GRAND BOOKSHOP»). Цена и наличие — на topar.uz. LifeChange не продаёт книги и не получает процент с покупок.', "Bo'lim hamkori — Topar kitob do'koni (\"GRAND BOOKSHOP\" MChJ). Narx va mavjudligi — topar.uz saytida. LifeChange kitob sotmaydi va xariddan foiz olmaydi.", 'Section partner: Topar bookstore (GRAND BOOKSHOP LLC). Price and stock are on topar.uz. LifeChange does not sell books or take a cut of purchases.'],
    with: ['в партнёрстве с', 'Hamkorimiz', 'in partnership with'],
    buy: ['🛒 Купить в Topar', "🛒 Topar'dan xarid qilish", '🛒 Buy at Topar'],
    promo: ['−10% по промокоду', "Promokod bo'yicha −10%", '−10% with promo code'],
    promoW: ['на сайте topar.uz, в приложении и в магазинах Topar', "topar.uz saytida, ilovada va Topar do'konlarida", 'on topar.uz, in the app and in Topar stores'],
    copy: ['Скопировать', 'Nusxalash', 'Copy'], copied: ['Скопировано ✓', 'Nusxalandi ✓', 'Copied ✓'],
    inCh: ['📚 Что почитать в этом челлендже', "📚 Bu chellenjda nima o'qish kerak", '📚 What to read in this challenge'],
    allB: ['Вся подборка книг', "Barcha kitoblar to'plami", 'All book picks'],
    menu: ['Книги', 'Kitoblar', 'Books']
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const li = () => ({ ru: 0, uz: 1, en: 2 })[lm()] || 0;
  const t = k => T[k][li()];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const U = encodeURIComponent;
  const PROMO = 'LIFECHANGE';
  const SQ = { 'Нравственные письма к Луцилию': 'Письма к Луцилию', 'Как завоёвывать друзей и оказывать влияние на людей': 'Как завоевывать друзей', 'Думай медленно… решай быстро': 'Думай медленно решай быстро' };
  const topar = q => 'https://topar.uz/catalog?search=' + U((SQ[q] || q).replace(/ё/g, 'е').replace(/[«»…]/g, ' ').replace(/\s+/g, ' ').trim()) + '&utm_source=lifechange&utm_medium=books';
  const prod = ru => TOV[ru] ? 'https://topar.uz/product/' + TOV[ru][0] + '?utm_source=lifechange&utm_medium=books' : topar(ru);
  const cover = ru => TOV[ru] ? '<img class="bk-cov" loading="lazy" alt="" src="' + TOV[ru][1] + '" onerror="this.remove()">' : '';
  const shops = (ru) => '<div class="bk-shops"><a class="bk-shop" href="' + prod(ru) + '" target="_blank" rel="noopener">' + t('buy') + '</a></div>';
  const promoBox = () => '<div class="bk-promo"><div><b>' + t('promo') + ' <span class="bk-code">' + PROMO + '</span></b><div class="bk-pw">' + t('promoW') + '</div></div>'
    + '<button type="button" class="btn btn-outline" style="width:auto;padding:6px 12px" onclick="lcBooksCopy(this)">' + t('copy') + '</button></div>';
  window.lcBooksCopy = function(btn){ const done = () => { btn.textContent = t('copied'); setTimeout(() => { btn.textContent = t('copy'); }, 1800); };
    try { navigator.clipboard.writeText(PROMO).then(done, () => { prompt('', PROMO); }); } catch(e) { try { prompt('', PROMO); } catch(_) {} } };
  const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[«»"'ʻʼ‘’`.,…!?:;()-]/g, ' ').replace(/\s+/g, ' ').trim();
  let cat = 'all', q = '';

  try { const st = document.createElement('style'); st.textContent = '.bk-wrap{max-width:720px;margin:0 auto;padding:0 2px}.bk-wrap .bk-in{width:100%;padding:13px 14px;border-radius:14px;border:1.5px solid var(--border-color);background:rgba(17,20,40,.94);color:inherit;font-size:1rem;font-family:inherit;margin:4px 0 10px}.bk-wrap .bk-in:focus{outline:none;border-color:var(--gold-color)}.bk-cats{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px}.bk-cat{flex-shrink:0;width:auto;min-height:0;border:1px solid var(--border-color);background:rgba(30,32,70,.95);color:inherit;border-radius:999px;padding:6px 12px;font-size:.84rem;cursor:pointer;font-family:inherit}.bk-cat.on{border-color:var(--gold-color);color:var(--gold-color);background:rgba(245,158,11,.12)}.bk-any{border:1.5px dashed var(--gold-color);border-radius:14px;padding:12px 14px;margin-bottom:12px;background:rgba(40,28,8,.94)}.bk-card{border:1px solid var(--border-color);border-radius:14px;padding:12px 14px;margin-bottom:10px;background:rgba(17,20,40,.94)}.bk-card h4{margin:0 0 2px;font-size:1rem}.bk-au{color:var(--gold-color);font-size:.85rem;margin-bottom:6px}.bk-why{color:var(--text-secondary);font-size:.88rem;line-height:1.45;margin-bottom:8px}.bk-shops{display:flex;gap:6px;flex-wrap:wrap}.bk-shop{flex:1;min-width:84px;text-align:center;text-decoration:none;border-radius:10px;padding:8px 6px;font-weight:700;font-size:.85rem;color:#1a1205;background:linear-gradient(135deg,#f5c84c,#f59e0b)}.bk-shop:nth-child(2){background:linear-gradient(135deg,#a78bfa,#7c3aed);color:#fff}.bk-shop:nth-child(3){background:linear-gradient(135deg,#34d399,#059669);color:#fff}.bk-promo{display:flex;gap:10px;align-items:center;justify-content:space-between;border:1.5px dashed #22c55e;border-radius:14px;padding:10px 14px;margin:6px 0 12px;background:rgba(6,40,22,.94)}.bk-code{color:#86efac;letter-spacing:.06em}.bk-pw{color:var(--text-secondary);font-size:.8rem;margin-top:2px}.bk-ch{margin-top:14px;border:1px solid var(--border-color);border-radius:14px;padding:12px;background:rgba(17,20,40,.6)}.bk-ch .bk-card{margin-bottom:8px}#tab-clinics .bk-3 button{padding:10px 4px;font-size:.82rem}#bkModal .bk-mc{max-width:560px;max-height:88vh;overflow-y:auto;padding:0 14px 16px;background:linear-gradient(180deg,#2a1f5e 0%,#17123a 55%,#110d2b 100%);border:1.5px solid rgba(255,215,120,.45);border-radius:22px;box-shadow:0 0 30px rgba(251,191,36,.18),0 12px 40px rgba(0,0,0,.6)}#bkModal .close-modal{color:#fde68a;z-index:2}#bkModal .bk-top{margin:0 -14px 12px;padding:22px 18px 16px;text-align:center;border-bottom:1px solid rgba(255,215,120,.25);background:radial-gradient(120% 90% at 50% 0%,rgba(251,191,36,.22),transparent 70%)}#bkModal .bk-ttl{font-size:1.6rem;font-weight:800;letter-spacing:.4px;background:linear-gradient(180deg,#fff 30%,#ffe2a0);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))}#bkModal .bk-with{margin-top:6px;font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;color:#cbbcff}#bkModal .bk-tlogo{display:inline-block;margin:6px auto 2px;padding:6px 14px;background:#fff;border-radius:14px;box-shadow:0 0 18px rgba(251,191,36,.25);border:1px solid rgba(255,215,120,.5)}#bkModal .bk-tlogo img{display:block;width:170px;height:auto}#bkModal .bk-top p{margin:6px auto 0;max-width:440px;color:#e6dcff;font-size:.88rem;line-height:1.4}#bkModal .bk-promo{border:1.5px dashed #d4a017;background:rgba(245,158,11,.12)}#bkModal .bk-code{color:#fbbf24}#bkModal .bk-promo button{background:linear-gradient(180deg,#fff1b8 0%,#fbbf24 42%,#d97706 100%);color:#2a1500;border:1px solid #fde68a;font-weight:800}#bkModal .bk-in{background:rgba(30,27,75,.9);border-color:rgba(255,215,120,.3)}#bkModal .bk-cat{background:linear-gradient(180deg,#3b3592 0%,#1e1b4b 100%);border:1px solid rgba(212,160,23,.55);color:#fef3c7}#bkModal .bk-cat.on{background:linear-gradient(180deg,#fff1b8 0%,#fbbf24 42%,#d97706 100%);color:#2a1500;border-color:#fde68a;font-weight:800}#bkModal .bk-sec{background:none;padding:0 2px;color:#fbbf24}#bkModal .bk-card{background:linear-gradient(180deg,rgba(59,53,146,.55),rgba(30,27,75,.85));border:1px solid rgba(255,215,120,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.08)}#bkModal .bk-card h4{color:#fff}#bkModal .bk-au{color:#fbbf24}#bkModal .bk-why{color:#d8d0ff}#bkModal .bk-shop{background:linear-gradient(180deg,#fff1b8 0%,#fbbf24 42%,#d97706 100%);color:#2a1500;border:1px solid #fde68a;box-shadow:0 0 12px rgba(251,191,36,.25)}#bkModal .bk-any{background:rgba(245,158,11,.1);border-color:#d4a017}#bkModal .note{color:#b9b0e0;font-size:.74rem!important;text-align:center}#bkModal .card{background:linear-gradient(180deg,#3b3592 0%,#1e1b4b 100%);border:1.5px solid #d4a017;border-radius:16px}.bk-row{display:flex;gap:12px;align-items:flex-start}.bk-cov{width:68px;height:102px;object-fit:cover;border-radius:6px;flex-shrink:0;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.45);border:1px solid rgba(255,215,120,.35)}.bk-bd{flex:1;min-width:0}.bk-row .bk-shop{padding:7px 6px}.bk-sec{margin:14px 0 8px;font-weight:700;color:var(--gold-color);display:inline-block;background:rgba(17,20,40,.9);padding:3px 10px;border-radius:8px}'; document.head.appendChild(st); } catch(e) {}

  function list(){
    const i = li(), nq = norm(q);
    const items = B.filter(b => (cat === 'all' || b[4] === cat) && (!nq || norm(b[0] + ' ' + b[1] + ' ' + b[2] + ' ' + b[3]).includes(nq)));
    let h = '';
    if(q.trim()) h += '<div class="bk-any"><div style="font-weight:700;margin-bottom:8px">' + esc(t('any').replace('{q}', q.trim())) + '</div>' + shops(q.trim()) + '</div>';
    h += '<div class="bk-sec">' + t('pick') + ' (' + items.length + ')</div>';
    h += items.length ? items.map(b => '<div class="bk-card bk-row">' + cover(b[0]) + '<div class="bk-bd"><h4>' + esc(i === 1 && b[1] ? b[1] : b[0]) + '</h4><div class="bk-au">' + esc(i === 0 ? b[2] : b[3]) + '</div><div class="bk-why">' + esc(i === 1 ? b[6] : b[5]) + '</div>' + shops(b[0]) + '</div></div>').join('')
      : '<p class="note">' + t('none') + '</p>';
    return h;
  }
  const TP = { site: 'https://topar.uz/?utm_source=lifechange&utm_medium=partners', br: 'https://topar.uz/branches', ios: 'https://apps.apple.com/uz/app/topar-books/id6792235360', and: 'https://play.google.com/store/apps/details?id=uz.topar.books' };
  const P = {
    nm: ['Topar — книжный магазин', 'Topar — kitob do\'koni', 'Topar bookstore'],
    ad: ['Ташкент · topar.uz · доставка по Узбекистану', 'Toshkent · topar.uz · O\'zbekiston bo\'ylab yetkazib berish', 'Tashkent · topar.uz · delivery across Uzbekistan'],
    tg: [['Книги', 'Книжный клуб', 'Доставка'], ['Kitoblar', 'Kitob klubi', 'Yetkazib berish'], ['Books', 'Book club', 'Delivery']],
    go: ['На сайт', 'Saytga', 'Website'], pk: ['Подборка', 'To\'plam', 'Picks'], br: ['Магазины', 'Do\'konlar', 'Stores'], app: ['Приложение:', 'Ilova:', 'App:']
  };
  function partnerCard(){
    const i = li();
    return '<div class="clin-card"><div class="clin-head"><img class="clin-logo" src="assets/i/77c3361a79.webp" alt="Topar" style="background:#fff;padding:6px;object-fit:contain"><div style="min-width:0"><div class="clin-name">' + esc(P.nm[i]) + '</div><div class="clin-addr">' + esc(P.ad[i]) + '</div></div></div>'
      + '<div class="clin-tags">' + P.tg[i].map(x => '<span>' + esc(x) + '</span>').join('') + '</div>'
      + '<div class="clin-disc"><b>−10% · ' + PROMO + '</b><button onclick="lcBooksCopy(this)">' + t('copy') + '</button></div>'
      + '<div class="clin-btns bk-3"><button class="clin-call" onclick="window.open(\'' + TP.site + '\',\'_blank\',\'noopener\')">' + esc(P.go[i]) + '</button><button class="clin-map" onclick="window.open(\'' + TP.br + '\',\'_blank\',\'noopener\')">' + esc(P.br[i]) + '</button><button class="clin-map" onclick="lcBooksOpen()">' + esc(P.pk[i]) + '</button></div>'
      + '<div class="clin-terms" style="margin:10px 0 0">' + esc(P.app[i]) + ' <a href="' + TP.ios + '" target="_blank" rel="noopener" style="color:var(--gold-color)">iPhone</a> · <a href="' + TP.and + '" target="_blank" rel="noopener" style="color:var(--gold-color)">Android</a></div></div>';
  }
  // Карточка Topar во вкладке «Партнёры → Книги»
  function render(){
    const so = document.getElementById('parSoon'); if(!so) return;
    so.innerHTML = '<div id="parBooks" data-notr style="margin-bottom:90px">' + partnerCard() + '</div>';
  }
  // Подборка книг — отдельное окно, открывается кнопкой «📚 Подборка» в карточке Topar и из челленджа «Чтение книг»
  function modal(){
    let m = document.getElementById('bkModal');
    if(!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'bkModal'; m.setAttribute('data-notr', '');
      m.onclick = e => { if(e.target === m) closeModal('bkModal'); };
      document.body.appendChild(m); }
    const i = li();
    m.innerHTML = '<div class="modal-content bk-mc"><span class="close-modal" onclick="closeModal(\'bkModal\')">&times;</span>'
      + '<div class="bk-top"><div class="bk-ttl">' + t('h') + '</div><div class="bk-with">' + t('with') + '</div><a class="bk-tlogo" href="' + TP.site + '" target="_blank" rel="noopener"><img src="assets/i/826c707f67.webp" alt="TOPAR.UZ" width="210" height="58"></a><p>' + t('sub') + '</p></div>' + promoBox()
      + '<div class="bk-wrap"><input class="bk-in" id="bkQ" type="search" autocomplete="off" placeholder="' + esc(t('ph')) + '" value="' + esc(q) + '">'
      + '<div class="bk-cats">' + Object.keys(CAT).filter(k => k === 'all' || B.some(b => b[4] === k)).map(k => '<button type="button" class="bk-cat' + (k === cat ? ' on' : '') + '" data-c="' + k + '">' + esc(CAT[k][i]) + '</button>').join('') + '</div>'
      + '<div id="bkList"></div>'
      + '<div class="card" style="margin-top:14px"><h3 style="margin-bottom:6px">' + t('read') + '</h3><p style="color:var(--text-secondary);font-size:.9rem;margin-bottom:10px">' + t('readP') + '</p><button class="btn lc-gold3d" onclick="closeModal(\'bkModal\');openChallengeModal(\'c4_title\')">' + ['Начать', 'Boshlash', 'Start'][i] + '</button></div>'
      + '<p class="note" style="margin:12px 0 4px;font-size:.78rem">' + t('note') + '</p></div></div>';
    const inp = m.querySelector('#bkQ'); let tm = null;
    inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { q = inp.value; m.querySelector('#bkList').innerHTML = list(); }, 200); });
    m.querySelectorAll('.bk-cat').forEach(b => b.onclick = () => { cat = b.dataset.c; m.querySelectorAll('.bk-cat').forEach(x => x.classList.toggle('on', x === b)); m.querySelector('#bkList').innerHTML = list(); });
    m.querySelector('#bkList').innerHTML = list();
    return m;
  }
  // ссылка lifechange.uz/#books (или ?open=books) открывает «Партнёры → Книги» — для сторис и постов
  (function(){ const want = () => { try { return /^#(books|kitoblar|topar)$/i.test(location.hash) || /[?&]open=books\b/.test(location.search); } catch(e) { return false; } };
    if(!want()) return; let n = 0; const t = setInterval(() => { n++; try { if(typeof switchTab === 'function' && typeof window.partnersCat === 'function' && document.getElementById('tab-clinics') && document.body.classList) { switchTab('clinics'); window.partnersCat('shops'); curCat = 'shops'; render(); if(document.getElementById('parBooks')) clearInterval(t); } } catch(e) {} if(n > 40) clearInterval(t); }, 300); })();
  window.lcBooksOpen = function(){ try { closeModal('challengeModal'); } catch(e) {} modal(); openModal('bkModal'); };
  window.lcBooksRender = render;
  const CH_PICK = { c4_title: [0, 5, 8], c4s2_title: [6, 4, 7], c4s3_title: [13, 14, 15], c47_title: [6, 16] };
  function chBlock(key){
    const m = document.getElementById('challengeModal'); if(!m) return;
    const old = m.querySelector('.bk-ch'); if(old) old.remove();
    const pick = CH_PICK[key]; if(!pick) return;
    const tl = document.getElementById('taskList'); if(!tl) return;
    const i = li(), bs = pick.map(n => B[n]).filter(Boolean);
    const d = document.createElement('div'); d.className = 'bk-ch'; d.setAttribute('data-notr', '');
    d.innerHTML = '<div style="font-weight:700;margin-bottom:8px">' + t('inCh') + '</div>' + promoBox()
      + bs.map(b => '<div class="bk-card bk-row">' + cover(b[0]) + '<div class="bk-bd"><h4>' + esc(i === 1 && b[1] ? b[1] : b[0]) + '</h4><div class="bk-au">' + esc(i === 0 ? b[2] : b[3]) + '</div>' + shops(b[0]) + '</div></div>').join('')
      + '<button type="button" class="btn btn-outline" onclick="lcBooksOpen()">' + t('allB') + '</button>';
    tl.insertAdjacentElement('afterend', d);
  }
  { const _oc = window.openChallengeModal; if(typeof _oc === 'function') window.openChallengeModal = function(k){ const r = _oc.apply(this, arguments); try { chBlock(k); } catch(e) {} return r; }; }
  let curCat = 'clinics';
  // «Партнёры» открываются сразу на вкладке «Книги» (первый партнёр — Topar); из SOS-кнопки потом явно переключается на «Клиники»
  { const _sw = switchTab; switchTab = function(id){ const r = _sw.apply(this, arguments); if(id === 'clinics' && typeof window.partnersCat === 'function') { window.partnersCat('shops'); curCat = 'shops'; render(); } return r; }; }
  // partnersCat объявляется позже (inline-скрипт), поэтому ловим клик по вкладкам партнёров на document — он срабатывает после onclick кнопки
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#parCats button'); if(!b) return; curCat = b.dataset.c; if(curCat === 'shops') render(); });
  const relang = () => setTimeout(() => { if(curCat === 'shops') render(); const m = document.getElementById('bkModal'); if(m && m.style.display === 'flex') modal(); }, 150);
  { const _tg = window.toggleLanguage; if(typeof _tg === 'function') window.toggleLanguage = function(){ const r = _tg.apply(this, arguments); relang(); return r; }; }
  { const _sl = window.setLang; if(typeof _sl === 'function') window.setLang = function(){ const r = _sl.apply(this, arguments); relang(); return r; }; }
})();
