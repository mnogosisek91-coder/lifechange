
// ===================== Книги: поиск и подборка, покупка в Asaxiy / Uzum / Book.uz (сами книги не храним) =====================
(function(){
  // [название RU, название UZ (или ''), автор RU, автор UZ, категория, почему стоит прочитать RU, UZ]
  const B = [
    ['Атомные привычки', 'Atom odatlar', 'Джеймс Клир', 'Jeyms Klir', 'hab', 'Как маленькие ежедневные шаги складываются в большие перемены.', "Kichik kundalik qadamlar qanday qilib katta o'zgarishlarga aylanadi."],
    ['Сила привычки', 'Odatlar kuchi', 'Чарльз Дахигг', 'Charlz Duhigg', 'hab', 'Почему мы делаем то, что делаем, и как переписать свои привычки.', "Nega biz qilayotgan ishni qilamiz va odatlarni qanday qayta yozish mumkin."],
    ['Магия утра', '', 'Хэл Элрод', 'Hal Elrod', 'hab', 'Утренний ритуал на час, который задаёт тон всему дню.', "Butun kunga ohang beradigan bir soatlik ertalabki marosim."],
    ['Клуб «5 часов утра»', '', 'Робин Шарма', 'Robin Sharma', 'hab', 'Ранний подъём как система: тело, ум и планирование до начала дня.', "Erta turish tizim sifatida: kun boshlanishidan oldin tana, aql va rejalashtirish."],
    ['Монах, который продал свой «феррари»', '', 'Робин Шарма', 'Robin Sharma', 'mind', 'Притча о том, как найти баланс между успехом и спокойствием.', "Muvaffaqiyat va xotirjamlik orasidagi muvozanatni topish haqida masal."],
    ['Глубокая работа', '', 'Кэл Ньюпорт', 'Kal Nyuport', 'focus', 'Как работать сосредоточенно в мире уведомлений и отвлечений.', "Bildirishnomalar va chalg'ishlar dunyosida diqqat bilan ishlash."],
    ['Цифровой минимализм', '', 'Кэл Ньюпорт', 'Kal Nyuport', 'focus', 'Как вернуть контроль над телефоном и соцсетями.', "Telefon va ijtimoiy tarmoqlar ustidan nazoratni qaytarish."],
    ['Съешь лягушку', '', 'Брайан Трейси', 'Brayan Treysi', 'focus', 'Начинай день с самого трудного дела и перестань откладывать.', "Kunni eng qiyin ishdan boshlang va kechiktirishni to'xtating."],
    ['Эссенциализм', '', 'Грег МакКеон', 'Greg MakKeon', 'focus', 'Меньше, но лучше: как отказаться от лишнего и делать главное.', "Kamroq, lekin yaxshiroq: ortiqchadan voz kechib, asosiysini qilish."],
    ['7 навыков высокоэффективных людей', '', 'Стивен Кови', 'Stiven Kovi', 'mind', 'Классика о принципах, на которых держатся личная и рабочая эффективность.', "Shaxsiy va ish samaradorligi tayanadigan tamoyillar haqida klassika."],
    ['Гибкое сознание', '', 'Кэрол Дуэк', 'Kerol Duek', 'mind', 'Почему вера в рост важнее таланта и как её в себе развить.', "Nega o'sishga ishonch iste'doddan muhimroq va uni qanday rivojlantirish mumkin."],
    ['Думай медленно… решай быстро', '', 'Даниэль Канеман', 'Daniel Kaneman', 'mind', 'Как устроены ошибки мышления и как принимать решения лучше.', "Fikrlash xatolari qanday ishlaydi va qarorlarni qanday yaxshiroq qabul qilish mumkin."],
    ['Человек в поисках смысла', '', 'Виктор Франкл', 'Viktor Frankl', 'mind', 'История психолога, пережившего концлагерь, о том, что даёт силы жить.', "Konslagerdan omon qolgan psixologning yashashga kuch beradigan narsa haqidagi hikoyasi."],
    ['Тонкое искусство пофигизма', '', 'Марк Мэнсон', 'Mark Menson', 'mind', 'Честно о том, на что стоит тратить силы, а на что нет.', "Kuchni nimaga sarflash kerak, nimaga yo'q, halol gap."],
    ['Меня не сломить', '', 'Дэвид Гоггинс', 'Devid Goggins', 'mind', 'Жёсткая история о самодисциплине и умении терпеть дискомфорт.', "O'z-o'zini intizomlash va noqulaylikka chidash haqida qattiq hikoya."],
    ['Твёрдость характера', '', 'Анджела Дакворт', 'Anjela Dakvort', 'mind', 'Почему упорство и страсть важнее способностей.', "Nega qat'iyat va ishtiyoq qobiliyatdan muhimroq."],
    ['Мастерство', '', 'Роберт Грин', 'Robert Grin', 'mind', 'Путь от ученика до мастера в любом деле.', "Har qanday ishda shogirddan ustagacha bo'lgan yo'l."],
    ['Богатый папа, бедный папа', "Boy ota, kambag'al ota", 'Роберт Кийосаки', 'Robert Kiyosaki', 'money', 'Базовые идеи о деньгах, активах и финансовом мышлении.', "Pul, aktivlar va moliyaviy fikrlash haqida asosiy g'oyalar."],
    ['Самый богатый человек в Вавилоне', '', 'Джордж Клейсон', 'Jorj Kleyson', 'money', 'Простые правила накоплений в форме древних притч.', "Qadimiy masallar shaklida jamg'arishning oddiy qoidalari."],
    ['Психология денег', '', 'Морган Хаузел', 'Morgan Xauzel', 'money', 'Почему с деньгами важнее поведение, чем знания.', "Nega pul masalasida bilimdan ko'ra xulq muhimroq."],
    ['Думай и богатей', '', 'Наполеон Хилл', 'Napoleon Xill', 'money', 'Классика о целях, настойчивости и мышлении успешных людей.', "Maqsadlar, qat'iyat va muvaffaqiyatli odamlarning fikrlashi haqida klassika."],
    ['Как завоёвывать друзей и оказывать влияние на людей', '', 'Дейл Карнеги', 'Deyl Karnegi', 'talk', 'Вечные правила общения, которые работают и сегодня.', "Bugun ham ishlaydigan muloqotning abadiy qoidalari."],
    ['Эмоциональный интеллект', '', 'Дэниел Гоулман', 'Daniel Goulman', 'talk', 'Как понимать свои эмоции и эмоции других людей.', "O'z his-tuyg'ularingiz va boshqalarnikini qanday tushunish."],
    ['Почему мы спим', '', 'Мэтью Уокер', 'Metyu Uoker', 'health', 'Что сон делает с мозгом и телом и как спать лучше.', "Uyqu miya va tanaga nima qiladi va qanday yaxshiroq uxlash mumkin."],
    ['Размышления', '', 'Марк Аврелий', 'Mark Avreliy', 'phil', 'Записи императора-стоика о спокойствии и долге.', "Stoik imperatorning xotirjamlik va burch haqidagi yozuvlari."],
    ['Нравственные письма к Луцилию', '', 'Сенека', 'Seneka', 'phil', 'Короткие письма о времени, страхе и жизни по своим правилам.', "Vaqt, qo'rquv va o'z qoidalari bilan yashash haqida qisqa maktublar."],
    ['Алхимик', 'Alkimyogar', 'Пауло Коэльо', 'Paulo Koelo', 'phil', 'Притча о мечте и о том, как идти за своей целью.', "Orzu va o'z maqsadingiz ortidan borish haqida masal."],
  ];
  const CAT = { all: ['Все', 'Hammasi', 'All'], hab: ['Привычки', 'Odatlar', 'Habits'], focus: ['Фокус и время', 'Diqqat va vaqt', 'Focus & time'], mind: ['Мышление', 'Fikrlash', 'Mindset'], money: ['Деньги', 'Pul', 'Money'], talk: ['Общение', 'Muloqot', 'People'], health: ['Здоровье', "Sog'liq", 'Health'], phil: ['Философия', 'Falsafa', 'Philosophy'] };
  const T = {
    h: ['📚 Книги', '📚 Kitoblar', '📚 Books'],
    sub: ['Найди книгу и купи её в магазинах Узбекистана. Подборка лучших книг про дисциплину, привычки и рост.', "Kitobni toping va uni O'zbekiston do'konlaridan xarid qiling. Intizom, odatlar va o'sish haqidagi eng yaxshi kitoblar to'plami.", 'Find a book and buy it from stores in Uzbekistan. A selection of the best books on discipline, habits and growth.'],
    ph: ['Название книги или автор', 'Kitob nomi yoki muallif', 'Book title or author'],
    any: ['Искать «{q}» в магазинах:', "«{q}»ni do'konlardan qidirish:", 'Search «{q}» in stores:'],
    pick: ['Подборка LifeChange', "LifeChange to'plami", 'LifeChange picks'],
    none: ['В подборке такой книги нет, но её можно найти в магазинах выше.', "To'plamda bunday kitob yo'q, lekin uni yuqoridagi do'konlardan topish mumkin.", 'This book is not in our picks, but you can find it in the stores above.'],
    read: ['📖 Челлендж «Чтение книг»', "📖 «Kitob o'qish» chellenji", '📖 «Reading» challenge'],
    readP: ['Купил книгу? Читай по 30 страниц в день и получай искры.', "Kitob oldingizmi? Kuniga 30 betdan o'qing va uchqun oling.", 'Bought a book? Read 30 pages a day and earn sparks.'],
    note: ['Ссылки ведут на поиск в магазине: цена и наличие там. LifeChange не продаёт книги и не получает за ссылки денег.', "Havolalar do'kondagi qidiruvga olib boradi: narx va mavjudligi o'sha yerda. LifeChange kitob sotmaydi va havolalar uchun pul olmaydi.", 'Links open a search in the store: price and stock are shown there. LifeChange does not sell books or earn from these links.'],
    menu: ['Книги', 'Kitoblar', 'Books']
  };
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const li = () => ({ ru: 0, uz: 1, en: 2 })[lm()] || 0;
  const t = k => T[k][li()];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const U = encodeURIComponent;
  const shops = (ru, uz, au) => {
    const q = ru + (au ? ' ' + au : '');
    return '<div class="bk-shops">'
      + '<a class="bk-shop" target="_blank" rel="noopener" href="https://asaxiy.uz/product?key=' + U(ru) + '">Asaxiy</a>'
      + '<a class="bk-shop" target="_blank" rel="noopener" href="https://uzum.uz/ru/search?query=' + U(q) + '&categoryId=10011">Uzum</a>'
      + '<a class="bk-shop" target="_blank" rel="noopener" href="https://book.uz/' + (li() === 1 ? 'uz' : 'ru') + '/catalog?search=' + U(uz || ru) + '">Book.uz</a></div>';
  };
  const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[«»"'ʻʼ‘’`.,…!?:;()-]/g, ' ').replace(/\s+/g, ' ').trim();
  let cat = 'all', q = '';

  try { const st = document.createElement('style'); st.textContent = '.nvi-books{--u:url(assets/i/2d714a792d.webp)}#tab-books .bk-wrap{max-width:720px;margin:0 auto;padding:0 2px}#tab-books .bk-in{width:100%;padding:13px 14px;border-radius:14px;border:1.5px solid var(--border-color);background:rgba(17,20,40,.94);color:inherit;font-size:1rem;font-family:inherit;margin:4px 0 10px}#tab-books .bk-in:focus{outline:none;border-color:var(--gold-color)}.bk-cats{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:8px}.bk-cat{flex-shrink:0;width:auto;min-height:0;border:1px solid var(--border-color);background:rgba(30,32,70,.95);color:inherit;border-radius:999px;padding:6px 12px;font-size:.84rem;cursor:pointer;font-family:inherit}.bk-cat.on{border-color:var(--gold-color);color:var(--gold-color);background:rgba(245,158,11,.12)}.bk-any{border:1.5px dashed var(--gold-color);border-radius:14px;padding:12px 14px;margin-bottom:12px;background:rgba(40,28,8,.94)}.bk-card{border:1px solid var(--border-color);border-radius:14px;padding:12px 14px;margin-bottom:10px;background:rgba(17,20,40,.94)}.bk-card h4{margin:0 0 2px;font-size:1rem}.bk-au{color:var(--gold-color);font-size:.85rem;margin-bottom:6px}.bk-why{color:var(--text-secondary);font-size:.88rem;line-height:1.45;margin-bottom:8px}.bk-shops{display:flex;gap:6px;flex-wrap:wrap}.bk-shop{flex:1;min-width:84px;text-align:center;text-decoration:none;border-radius:10px;padding:8px 6px;font-weight:700;font-size:.85rem;color:#1a1205;background:linear-gradient(135deg,#f5c84c,#f59e0b)}.bk-shop:nth-child(2){background:linear-gradient(135deg,#a78bfa,#7c3aed);color:#fff}.bk-shop:nth-child(3){background:linear-gradient(135deg,#34d399,#059669);color:#fff}.bk-sec{margin:14px 0 8px;font-weight:700;color:var(--gold-color);display:inline-block;background:rgba(17,20,40,.9);padding:3px 10px;border-radius:8px}'; document.head.appendChild(st); } catch(e) {}

  function ensure(){
    let tab = document.getElementById('tab-books');
    if(!tab) {
      const ref = document.getElementById('tab-letter'); if(!ref) return null;
      tab = document.createElement('div'); tab.id = 'tab-books'; tab.className = 'tab-content'; tab.setAttribute('data-notr', '');
      ref.insertAdjacentElement('afterend', tab);
    }
    if(!document.querySelector('#moreModal .nvi-books')) {
      const lb = document.querySelector('#moreModal .nvi-letter');
      if(lb) { const b = document.createElement('button'); b.className = 'btn btn-outline nvi-books'; b.setAttribute('data-notr', ''); b.onclick = () => { closeModal('moreModal'); switchTab('books'); }; b.textContent = t('menu'); lb.insertAdjacentElement('afterend', b); }
    }
    return tab;
  }
  function list(){
    const i = li(), nq = norm(q);
    const items = B.filter(b => (cat === 'all' || b[4] === cat) && (!nq || norm(b[0] + ' ' + b[1] + ' ' + b[2] + ' ' + b[3]).includes(nq)));
    let h = '';
    if(q.trim()) h += '<div class="bk-any"><div style="font-weight:700;margin-bottom:8px">' + esc(t('any').replace('{q}', q.trim())) + '</div>' + shops(q.trim(), q.trim(), '') + '</div>';
    h += '<div class="bk-sec">' + t('pick') + ' (' + items.length + ')</div>';
    h += items.length ? items.map(b => '<div class="bk-card"><h4>' + esc(i === 1 && b[1] ? b[1] : b[0]) + '</h4><div class="bk-au">' + esc(i === 0 ? b[2] : b[3]) + '</div><div class="bk-why">' + esc(i === 1 ? b[6] : b[5]) + '</div>' + shops(b[0], b[1], b[2]) + '</div>').join('')
      : '<p class="note">' + t('none') + '</p>';
    return h;
  }
  function render(){
    const tab = ensure(); if(!tab) return;
    const i = li();
    if(!tab.dataset.built || tab.dataset.lang !== String(i)) {
      tab.dataset.built = '1'; tab.dataset.lang = String(i);
      tab.innerHTML = '<div class="page-banner" style="text-align:center;padding:1.2rem 1rem"><h2 style="margin-bottom:6px">' + t('h') + '</h2><p style="color:var(--text-secondary);max-width:560px;margin:0 auto">' + t('sub') + '</p></div>'
        + '<div class="bk-wrap"><input class="bk-in" id="bkQ" type="search" autocomplete="off" placeholder="' + esc(t('ph')) + '" value="' + esc(q) + '">'
        + '<div class="bk-cats">' + Object.keys(CAT).map(k => '<button type="button" class="bk-cat' + (k === cat ? ' on' : '') + '" data-c="' + k + '">' + esc(CAT[k][i]) + '</button>').join('') + '</div>'
        + '<div id="bkList"></div>'
        + '<div class="card" style="margin-top:14px"><h3 style="margin-bottom:6px">' + t('read') + '</h3><p style="color:var(--text-secondary);font-size:.9rem;margin-bottom:10px">' + t('readP') + '</p><button class="btn" onclick="openChallengeModal(\'c4_title\')">' + ['Начать', 'Boshlash', 'Start'][i] + '</button></div>'
        + '<p class="note" style="margin:12px 0 20px;font-size:.78rem">' + t('note') + '</p></div>';
      const inp = tab.querySelector('#bkQ'); let tm = null;
      inp.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { q = inp.value; tab.querySelector('#bkList').innerHTML = list(); }, 200); });
      tab.querySelectorAll('.bk-cat').forEach(b => b.onclick = () => { cat = b.dataset.c; tab.querySelectorAll('.bk-cat').forEach(x => x.classList.toggle('on', x === b)); tab.querySelector('#bkList').innerHTML = list(); });
      const mb = document.querySelector('#moreModal .nvi-books'); if(mb) mb.textContent = t('menu');
    }
    tab.querySelector('#bkList').innerHTML = list();
  }
  window.lcBooksRender = render;
  { const _sw = switchTab; switchTab = function(id){ if(id === 'books') render(); return _sw.apply(this, arguments); }; }
  { const _tg = window.toggleLanguage; if(typeof _tg === 'function') window.toggleLanguage = function(){ const r = _tg.apply(this, arguments); setTimeout(() => { if(document.getElementById('tab-books')) { document.getElementById('tab-books').dataset.built = ''; render(); } }, 120); return r; }; }
  { const _sl = window.setLang; if(typeof _sl === 'function') window.setLang = function(){ const r = _sl.apply(this, arguments); setTimeout(() => { if(document.getElementById('tab-books')) { document.getElementById('tab-books').dataset.built = ''; render(); } }, 120); return r; }; }
  render();
  try { if(sessionStorage.getItem('lc_tab') === 'books') setTimeout(() => switchTab('books'), 300); } catch(e) {}
})();
