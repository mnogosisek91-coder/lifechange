/* LifeChange · Гороскоп — интерфейс */
(function () {
  'use strict';
  var H = window.LCHoro, C = window.HC;
  var SB_URL = 'https://eknhitligfpoqmoxaect.supabase.co', SB_KEY = 'sb_publishable_qGOiIts0uyg9xjU0QC_AWg_OEJ1ElOB';
  var TOKEN_KEY = 'sb-eknhitligfpoqmoxaect-auth-token';
  var DEMO = !/(^|\.)lifechange\.uz$|^localhost$|^127\.0\.0\.1$/.test(location.hostname);
  var LS = 'lc_horo_v1', LSD = 'lc_horo_done';
  var L = 'ru';
  try { var qL = new URLSearchParams(location.search).get('lang'); L = (qL || localStorage.getItem('lc_lang') || 'ru') === 'uz' ? 'uz' : 'ru'; } catch (e) {}
  var I = function () { return L === 'uz' ? 1 : 0; };
  function t(pair) { return pair ? (pair[I()] || pair[0]) : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  var GLYPH = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  var PGLYPH = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄', Uranus: '♅', Neptune: '♆', Pluto: '♇' };
  var VS = '\uFE0E';
  function ico(s) { return 'i/' + H.SIGNS[s] + '.webp?v=1'; }
  function icoImg(s, cls) { return '<img class="' + cls + '" src="' + ico(s) + '" alt="" loading="lazy">'; }
  var EL_COL = { fire: '#ff8a5c', earth: '#7dd36f', air: '#7cc7ff', water: '#8f8bff' };

  // упрощённые созвездия (x,y в 0..100) и линии
  var CONST = [
    { s: [[12, 52], [38, 38], [62, 34], [86, 46]], e: [[0, 1], [1, 2], [2, 3]] },
    { s: [[8, 18], [30, 40], [44, 52], [56, 46], [70, 36], [92, 14], [50, 70], [36, 84]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 6], [6, 7]] },
    { s: [[22, 12], [30, 34], [34, 58], [28, 86], [66, 14], [64, 36], [68, 60], [76, 88], [12, 46]], e: [[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [6, 7], [1, 5], [1, 8]] },
    { s: [[50, 40], [44, 62], [20, 84], [70, 82], [52, 14]], e: [[4, 0], [0, 1], [1, 2], [1, 3]] },
    { s: [[78, 20], [64, 14], [52, 22], [54, 38], [66, 46], [42, 58], [20, 66], [12, 84], [36, 80]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [6, 7], [5, 8]] },
    { s: [[12, 20], [28, 32], [42, 42], [56, 52], [72, 58], [88, 70], [46, 70], [60, 86], [30, 56]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7], [2, 8]] },
    { s: [[50, 14], [24, 40], [76, 40], [20, 74], [80, 74], [50, 52]], e: [[0, 1], [0, 2], [1, 5], [2, 5], [1, 3], [2, 4]] },
    { s: [[10, 30], [22, 36], [34, 40], [44, 50], [52, 64], [62, 76], [76, 82], [88, 74], [92, 60], [16, 18]], e: [[9, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] },
    { s: [[20, 80], [38, 62], [52, 48], [70, 30], [86, 16], [60, 66], [44, 34], [76, 46]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [2, 6], [2, 7]] },
    { s: [[14, 30], [36, 44], [58, 52], [82, 40], [90, 22], [66, 76], [40, 72]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [6, 1]] },
    { s: [[10, 34], [26, 44], [42, 34], [58, 44], [74, 34], [90, 44], [26, 70], [50, 76], [74, 70]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [6, 7], [7, 8]] },
    { s: [[14, 22], [26, 36], [36, 52], [48, 66], [60, 56], [74, 44], [88, 36], [80, 20], [92, 16]], e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]] }
  ];

  // главная звезда каждого созвездия (номер в s): крупнее остальных и загорается последней
  var CMAIN = [1, 1, 4, 2, 4, 7, 0, 3, 5, 4, 2, 3];

  var CITIES = [
    ['Ташкент', 'Toshkent', 41.311, 69.279, 'Asia/Tashkent'], ['Самарканд', 'Samarqand', 39.654, 66.975, 'Asia/Samarkand'], ['Бухара', 'Buxoro', 39.775, 64.428, 'Asia/Samarkand'],
    ['Наманган', 'Namangan', 40.998, 71.672, 'Asia/Tashkent'], ['Андижан', 'Andijon', 40.783, 72.344, 'Asia/Tashkent'], ['Фергана', "Farg'ona", 40.389, 71.784, 'Asia/Tashkent'],
    ['Коканд', "Qo'qon", 40.528, 70.943, 'Asia/Tashkent'], ['Маргилан', "Marg'ilon", 40.471, 71.725, 'Asia/Tashkent'], ['Чирчик', 'Chirchiq', 41.469, 69.582, 'Asia/Tashkent'],
    ['Ангрен', 'Angren', 41.017, 70.144, 'Asia/Tashkent'], ['Алмалык', 'Olmaliq', 40.844, 69.598, 'Asia/Tashkent'], ['Гулистан', 'Guliston', 40.489, 68.784, 'Asia/Tashkent'],
    ['Джизак', 'Jizzax', 40.116, 67.842, 'Asia/Samarkand'], ['Навои', 'Navoiy', 40.103, 65.374, 'Asia/Samarkand'], ['Карши', 'Qarshi', 38.861, 65.789, 'Asia/Samarkand'],
    ['Шахрисабз', 'Shahrisabz', 39.058, 66.834, 'Asia/Samarkand'], ['Термез', 'Termiz', 37.224, 67.278, 'Asia/Samarkand'], ['Ургенч', 'Urganch', 41.550, 60.631, 'Asia/Samarkand'],
    ['Хива', 'Xiva', 41.378, 60.364, 'Asia/Samarkand'], ['Нукус', 'Nukus', 42.460, 59.603, 'Asia/Samarkand'],
    ['Алматы', 'Olmaota', 43.238, 76.889, 'Asia/Almaty'], ['Астана', 'Ostona', 51.169, 71.449, 'Asia/Almaty'], ['Шымкент', 'Chimkent', 42.342, 69.590, 'Asia/Almaty'],
    ['Бишкек', 'Bishkek', 42.875, 74.570, 'Asia/Bishkek'], ['Ош', "O'sh", 40.513, 72.816, 'Asia/Bishkek'], ['Душанбе', 'Dushanbe', 38.560, 68.774, 'Asia/Dushanbe'],
    ['Худжанд', 'Xo\'jand', 40.283, 69.622, 'Asia/Dushanbe'], ['Нурек', 'Norak', 38.389, 69.326, 'Asia/Dushanbe'], ['Куляб', "Ko'lob", 37.914, 69.785, 'Asia/Dushanbe'], ['Бохтар (Курган-Тюбе)', "Bo'xtar", 37.836, 68.780, 'Asia/Dushanbe'], ['Истаравшан', 'Istaravshan', 39.911, 69.000, 'Asia/Dushanbe'],
    ['Турсунзаде', 'Tursunzoda', 38.511, 68.231, 'Asia/Dushanbe'], ['Вахдат', 'Vahdat', 38.556, 69.014, 'Asia/Dushanbe'], ['Гиссар', 'Hisor', 38.525, 68.551, 'Asia/Dushanbe'], ['Пенджикент', 'Panjakent', 39.495, 67.609, 'Asia/Dushanbe'], ['Ашхабад', 'Ashxobod', 37.960, 58.326, 'Asia/Ashgabat'], ['Москва', 'Moskva', 55.756, 37.617, 'Europe/Moscow'],
    ['Санкт-Петербург', 'Sankt-Peterburg', 59.939, 30.316, 'Europe/Moscow'], ['Казань', 'Qozon', 55.796, 49.106, 'Europe/Moscow'], ['Екатеринбург', 'Yekaterinburg', 56.838, 60.597, 'Asia/Yekaterinburg'],
    ['Новосибирск', 'Novosibirsk', 55.008, 82.935, 'Asia/Novosibirsk'], ['Киев', 'Kiyev', 50.450, 30.523, 'Europe/Kyiv'], ['Минск', 'Minsk', 53.904, 27.562, 'Europe/Minsk'],
    ['Стамбул', 'Istanbul', 41.008, 28.978, 'Europe/Istanbul'], ['Дубай', 'Dubay', 25.205, 55.271, 'Asia/Dubai'], ['Сеул', 'Seul', 37.567, 126.978, 'Asia/Seoul']
  ];

  var TX = {
    title: ['Гороскоп LifeChange', 'LifeChange munajjimnomasi'],
    back: ['← LifeChange', '← LifeChange'],
    intro: ['Узнай свой знак, асцендент, Луну, камень, дерево и восточный год — и получи совет, который ведёт в привычку.', "Burjingni, ascendentingni, Oyingni, toshingni, daraxtingni va sharqiy yilingni bil — va odatga yetaklovchi maslahat ol."],
    name: ['Как тебя зовут', 'Isming'], namePh: ['Имя (необязательно)', 'Ism (ixtiyoriy)'],
    date: ['Дата рождения', "Tug'ilgan sana"], time: ['Время рождения', "Tug'ilgan vaqt"],
    noTime: ['Не знаю точное время', 'Aniq vaqtni bilmayman'],
    timeHint: ['Время нужно для асцендента и точной Луны. Можно добавить потом.', 'Vaqt ascendent va aniq Oy uchun kerak. Keyin qo\'shish mumkin.'],
    city: ['Город рождения', "Tug'ilgan shahar"], other: ['Нет моего города — ввести координаты', "Shahrim yo'q — koordinatalarni kiritish"], backList: ['← Выбрать город из списка', "← Ro'yxatdan shahar tanlash"],
    cityPh: ['Начни вводить: Ташкент, Нурек…', 'Yozishni boshla: Toshkent, Norak…'], cityNone: ['Не нашли. Попробуй иначе или введи координаты.', "Topilmadi. Boshqacha yoz yoki koordinatalarni kirit."], cityLoad: ['Загружаю города…', 'Shaharlar yuklanmoqda…'], cityErr: ['Выбери город из подсказок.', "Tavsiyalardan shaharni tanla."],
    lat: ['Широта', 'Kenglik'], lon: ['Долгота', 'Uzunlik'], off: ['Часовой пояс (UTC±)', 'Vaqt mintaqasi (UTC±)'],
    go: ['Узнать всё о себе', "O'zim haqimda hammasini bilish"],
    errDate: ['Укажи правильную дату рождения.', "To'g'ri tug'ilgan sanani kiriting."],
    edit: ['Изменить данные', "Ma'lumotlarni o'zgartirish"],
    energy: ['Энергия дня', 'Kun energiyasi'], task: ['Мини-задание', 'Mini-topshiriq'],
    done: ['Выполнено ✓', 'Bajarildi ✓'], doneQ: ['Отметить выполненным', 'Bajarildi deb belgilash'],
    doneN: ['Заданий выполнено подряд: ', 'Ketma-ket bajarilgan topshiriqlar: '],
    luckyN: ['Число дня', 'Kun soni'], luckyC: ['Цвет', 'Rang'], luckyD: ['Твой день недели', 'Haftadagi kuning'],
    constT: ['Твои созвездия', "Sening yulduz turkumlaring"],
    constSub: ['Звёзды не решают — ты их зажигаешь. Каждый день с отчётом по челленджу зажигает одну звезду.', "Yulduzlar hal qilmaydi — ularni sen yoqasan. Chellenj bo'yicha hisobot bergan har bir kun bitta yulduzni yoqadi."],
    constLit: ['Зажжено звёзд: ', 'Yoqilgan yulduzlar: '], constFull: ['Собрано созвездий: ', "Yig'ilgan turkumlar: "],
    pathT: ['Звёздный путь', "Yulduzli yo'l"], pathSub: ['Начинаешь со своего созвездия. Собрал его — открывается следующий знак. Пройди все 12 — и станешь Хранителем зодиака.', "O'z turkumingdan boshlaysan. Uni yig'sang — keyingi burj ochiladi. 12 tasini o't — Zodiak qo'riqchisiga aylanasan."],
    constCred: ['Твои дни с отчётами уже зачтены: ', "Hisobotli kunlaring allaqachon hisobga olingan: "], constCol: ['Собрано: ', "Yig'ilgan: "], constFin: ['{s}: созвездие собрано!', "{s}: turkum yig'ildi!"],
    cvDone: ['Собрано', "Yig'ildi"], cvLock: ['Откроется через ', 'Ochilishiga: '], cvBack: ['К текущему созвездию', 'Joriy turkumga'], cvHint: ['Нажми на знак, чтобы посмотреть созвездие.', "Turkumni ko'rish uchun burjni bos."], cvPrev: ['Предыдущее созвездие', 'Oldingi turkum'], cvNext: ['Следующее созвездие', 'Keyingi turkum'],
    constOf: ['Созвездие: ', 'Turkum: '], constRew: ['+50 искр за каждое собранное созвездие', "Har bir yig'ilgan turkum uchun +50 uchqun"],
    pathDone: ['Звёздный путь пройден! Ты — Хранитель зодиака. Путь начинается заново, награды продолжаются.', "Yulduzli yo'l o'tildi! Sen — Zodiak qo'riqchisi. Yo'l qaytadan boshlanadi, mukofotlar davom etadi."],
    pathLeft: ['До следующего созвездия: ', 'Keyingi turkumgacha: '], days: [' дн. с отчётом', ' hisobotli kun'], round: ['Круг ', 'Aylana '],
    constGuest: ['Войди в LifeChange, чтобы зажигать звёзды своими отчётами.', "Hisobotlaring bilan yulduz yoqish uchun LifeChange'ga kir."],
    login: ['Войти', 'Kirish'], toCh: ['К челленджам', 'Chellenjlarga'],
    charT: ['Характер', 'Xarakter'], powerT: ['Суперсила', 'Superkuch'], trapT: ['Ловушка', 'Tuzoq'], habitT: ['Как превратить в привычку', 'Qanday qilib odatga aylantirish'],
    loveT: ['В паре', 'Juftlikda'], recT: ['Челленджи для твоего знака', 'Burjing uchun chellenjlar'],
    natalT: ['Натальная карта', 'Natal karta'], natalNo: ['Добавь время рождения — и мы рассчитаем асцендент и точную карту.', "Tug'ilgan vaqtni qo'sh — ascendent va aniq kartani hisoblaymiz."],
    addTime: ['Добавить время', "Vaqt qo'shish"],
    ascT: ['Асцендент (восходящий знак)', 'Ascendent (ko\'tariluvchi burj)'], moonT: ['Луна', 'Oy'], mcT: ['MC — твой путь и призвание', 'MC — yo\'ling va da\'vating'],
    moonAlt: ['В твой день рождения Луна сменила знак: ', "Tug'ilgan kuningda Oy burjini o'zgartirgan: "], moonAlt2: [' — точно покажет время рождения.', " — aniq vaqt ko'rsatadi."],
    cusp: ['Ты родился на стыке знаков. Чтобы определить точно, укажи время рождения.', "Sen burjlar chegarasida tug'ilgansan. Aniq bilish uchun tug'ilgan vaqtni kirit."],
    retro: ['ретроградный', 'retrograd'],
    stoneT: ['Твой камень', 'Toshing'], treeT: ['Твоё дерево', 'Daraxting'], treeSub: ['Друидский гороскоп', 'Druidlar munajjimnomasi'],
    eastT: ['Восточный гороскоп', 'Sharq munajjimnomasi'], yearOf: ['Год', 'Yil'], lifeT: ['Число судьбы', 'Taqdir soni'],
    elT: ['Стихия', 'Unsur'], planetT: ['Планета-покровитель', 'Homiy sayyora'],
    compT: ['Совместимость', 'Moslik'], compSub: ['Введи дату рождения партнёра, друга или кого угодно.', "Sherigingning, do'stingning yoki istalgan odamning tug'ilgan sanasini kirit."],
    compName: ['Его/её имя', 'Uning ismi'], compGo: ['Проверить', 'Tekshirish'],
    compGrow: ['Над чем расти вместе', 'Birga nima ustida o\'sish kerak'], compCh: ['Пройдите вместе', "Birga o'ting"],
    you: ['Ты', 'Sen'],
    storyT: ['Карточка для сторис', 'Stories uchun karta'], storyGo: ['Сделать карточку', 'Kartani yaratish'],
    share: ['Поделиться', 'Ulashish'], download: ['Скачать', 'Yuklab olish'],
    note: ['Раздел для вдохновения и самопознания. Он не предсказывает будущее — его строишь ты.', "Bo'lim ilhom va o'zini anglash uchun. U kelajakni bashorat qilmaydi — uni sen qurasan."],
    sign: ['Знак', 'Burj'], degShort: ['°', '°'],
    gotSp: ['+{n} искр!', '+{n} uchqun!'], spLogin: ['Войди в LifeChange, чтобы получать искры за задания.', "Topshiriqlar uchun uchqun olish uchun LifeChange'ga kir."],
    spErr: ['Не получилось начислить. Попробуй ещё раз.', "Hisoblab bo'lmadi. Yana urinib ko'r."], constGot: ['Созвездие собрано! +{n} искр', "Turkum yig'ildi! +{n} uchqun"],
    tgNoTg: ['Чтобы бот присылал гороскоп, войди в LifeChange через Telegram.', "Bot munajjimnoma yuborishi uchun LifeChange'ga Telegram orqali kir."], tgOk: ['Готово: гороскоп будет приходить каждое утро в 8:00.', "Tayyor: munajjimnoma har kuni ertalab 8:00 da keladi."], tgOff: ['Утренний гороскоп выключен.', "Ertalabki munajjimnoma o'chirildi."],
    forYou: ['Лично для тебя', 'Shaxsan sen uchun'], skyAll: ['Небо сегодня · общее для всех', 'Bugungi osmon · hamma uchun umumiy'], forYouMean: ['А для тебя это значит:', 'Sen uchun bu degani:'],
    ldN: ['-й лунный день', '-oy kuni'], toFull: ['до полнолуния', "to'lin oygacha"], toNew: ['до новолуния', 'yangi oygacha'], dShort: [' дн.', ' kun'],
    mrT: ['Ретроградный Меркурий', 'Retrograd Merkuriy'], mrNow: ['Меркурий сейчас «пятится» по небу: ', 'Merkuriy hozir osmonda «orqaga yurmoqda»: '],
    mrSoon: ['Скоро ретроградный Меркурий: ', 'Tez orada retrograd Merkuriy: '],
    mrTxt: ['Это не «плохое время», а время перепроверять. Перечитывай сообщения перед отправкой, делай резервные копии, доделывай старые дела и возвращайся к брошенным привычкам — сейчас для этого лучший момент.', "Bu «yomon vaqt» emas, balki qayta tekshirish vaqti. Xabarlarni yuborishdan oldin qayta o'qi, zaxira nusxa ol, eski ishlarni tugat va tashlab qo'ygan odatlaringga qayt — hozir buning uchun eng yaxshi payt."],
    mrCh: ['Лучший челлендж на это время', 'Shu vaqt uchun eng yaxshi chellenj'],
    bdT: ['С днём рождения', "Tug'ilgan kuning bilan"], bdSub: ['Сегодня тебе исполняется {n} — начинается новый солнечный год.', "Bugun senga {n} yosh to'ladi — yangi quyosh yili boshlanadi."],
    bdGift: ['Забрать подарок: +100 искр', "Sovg'ani olish: +100 uchqun"], bdGot: ['Подарок получен ✓', "Sovg'a olindi ✓"], bdDemo: ['На сайте здесь начислятся искры.', 'Saytda bu yerda uchqunlar beriladi.'],
    bdSoon: ['До твоего дня рождения: ', "Tug'ilgan kuningacha: "], bdAge: ['-й солнечный год', '-quyosh yili'],
    invBtn: ['Отправить ссылку партнёру', 'Sherigingga havola yuborish'], invBtnS: ['Отправить ссылку', 'Havola yuborish'], invTxt: ['Проверим нашу совместимость по гороскопу? ', "Munajjimnoma bo'yicha mosligimizni tekshiramizmi? "],
    invCopied: ['Ссылка скопирована — отправь её в любой мессенджер.', "Havola nusxalandi — uni istalgan messenjerga yubor."],
    invT: [' зовёт проверить вашу совместимость', ' mosligingizni tekshirishga chaqirmoqda'], invSub: ['Введи свою дату рождения — увидишь результат вашей пары.', "Tug'ilgan sanangni kirit — juftligingiz natijasini ko'rasan."],
    invGo: ['Показать нашу совместимость', "Mosligimizni ko'rsatish"], invMe: ['Узнать всё о себе', "O'zim haqimda hammasini bilish"],
    tgT: ['Утренний гороскоп в Telegram', 'Telegramda ertalabki munajjimnoma'], tgSub: ['Каждое утро бот пришлёт «Энергию дня» и мини-задание — с кнопкой «Выполнено».', "Har kuni ertalab bot «Kun energiyasi» va mini-topshiriqni yuboradi — «Bajarildi» tugmasi bilan."],
    tgOn: ['Присылать каждое утро в 8:00', 'Har kuni ertalab 8:00 da yuborish'], tgPrev: ['Так будет выглядеть сообщение:', "Xabar shunday ko'rinadi:"],
    tgNeed: ['Нужен вход через Telegram в LifeChange.', "LifeChange'ga Telegram orqali kirish kerak."], spark10: ['+10 искр', '+10 uchqun']
  };

  var root = document.getElementById('app');
  var prof = ls(LS);

  function todayTk() { var d = new Date(Date.now() + 5 * 3600000); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), n: Math.floor(d.getTime() / 86400000) }; }

  /* ---------- форма ---------- */
  // база городов (cities.json): [ru, uz, lat, lon, tzIdx, ccIdx, 'ключи|поиска'], по убыванию населения
  var CDB = null, cdbP = null;
  function loadCities() {
    if (!cdbP) cdbP = fetch('cities.json?v=63f81d35').then(function (r) { return r.json(); }).then(function (j) { CDB = j; return j; }).catch(function () { return null; });
    return cdbP;
  }
  var CC = { UZ: ['Узбекистан', "O'zbekiston"], TJ: ['Таджикистан', 'Tojikiston'], KZ: ['Казахстан', "Qozog'iston"], KG: ['Кыргызстан', "Qirg'iziston"], TM: ['Туркменистан', 'Turkmaniston'],
    RU: ['Россия', 'Rossiya'], UA: ['Украина', 'Ukraina'], BY: ['Беларусь', 'Belarus'], AZ: ['Азербайджан', 'Ozarbayjon'], AM: ['Армения', 'Armaniston'], GE: ['Грузия', 'Gruziya'], MD: ['Молдова', 'Moldova'],
    TR: ['Турция', 'Turkiya'], AE: ['ОАЭ', 'BAA'], KR: ['Корея', 'Koreya'], US: ['США', 'AQSH'], DE: ['Германия', 'Germaniya'], GB: ['Великобритания', 'Buyuk Britaniya'], CN: ['Китай', 'Xitoy'],
    IN: ['Индия', 'Hindiston'], SA: ['Саудовская Аравия', 'Saudiya Arabistoni'], EG: ['Египет', 'Misr'], IL: ['Израиль', 'Isroil'], JP: ['Япония', 'Yaponiya'], IR: ['Иран', 'Eron'], AF: ['Афганистан', "Afg'oniston"], PK: ['Пакистан', 'Pokiston'],
    EE: ['Эстония', 'Estoniya'], LT: ['Литва', 'Litva'], LV: ['Латвия', 'Latviya'], PL: ['Польша', 'Polsha'], FR: ['Франция', 'Fransiya'], IT: ['Италия', 'Italiya'], ES: ['Испания', 'Ispaniya'], NL: ['Нидерланды', 'Niderlandiya'],
    CZ: ['Чехия', 'Chexiya'], AT: ['Австрия', 'Avstriya'], CH: ['Швейцария', 'Shveytsariya'], FI: ['Финляндия', 'Finlandiya'], SE: ['Швеция', 'Shvetsiya'], GR: ['Греция', 'Gretsiya'], BG: ['Болгария', 'Bolgariya'],
    HU: ['Венгрия', 'Vengriya'], RO: ['Румыния', 'Ruminiya'], RS: ['Сербия', 'Serbiya'], CA: ['Канада', 'Kanada'], MY: ['Малайзия', 'Malayziya'], ID: ['Индонезия', 'Indoneziya'], TH: ['Таиланд', 'Tailand'], CY: ['Кипр', 'Kipr'] };
  function ccName(cc) { return CC[cc] ? t(CC[cc]) : cc; }
  function cityFromRow(r) { return { n: r[0], u: r[1] || r[0], lat: r[2], lon: r[3], tz: CDB.tz[r[4]], cc: CDB.cc[r[5]] }; }
  function cityLabel(c) { return (L === 'uz' ? c.u || c.n : c.n) + (c.cc ? ', ' + ccName(c.cc) : ''); }
  function searchCities(q) {
    q = q.toLowerCase().replace(/ё/g, 'е').trim(); if (q.length < 2 || !CDB) return [];
    var r0 = [], r1 = [], r2 = [];
    for (var i = 0; i < CDB.c.length && r0.length < 8; i++) {
      var row = CDB.c[i], nm = (L === 'uz' ? (row[1] || row[0]) : row[0]).toLowerCase().replace(/ё/g, 'е');
      if (nm.indexOf(q) === 0) { r0.push(row); continue; }
      var ks = row[6].split('|'), hit = 0;
      for (var j = 0; j < ks.length; j++) { if (ks[j].indexOf(q) === 0) { hit = 1; break; } if (ks[j].indexOf(q) > 0) hit = 2; }
      if (hit === 1 && r1.length < 8) r1.push(row); else if (hit === 2 && r2.length < 8) r2.push(row);
    }
    return r0.concat(r1, r2).slice(0, 8).map(cityFromRow);
  }
  var TASHKENT = { n: 'Ташкент', u: 'Toshkent', lat: 41.311, lon: 69.279, tz: 'Asia/Tashkent', cc: 'UZ' };
  function renderForm(focusTime) {
    try { delete document.body.dataset.el; } catch (e) {}
    var p = prof || {};
    var ds = p.y ? p.y + '-' + pad(p.m) + '-' + pad(p.d) : '';
    var ts = p.hh != null ? pad(p.hh) + ':' + pad(p.mm) : '';
    var manual = p.city === 'x';
    var picked = manual ? null : (p.city && typeof p.city === 'object' ? p.city : (typeof p.city === 'number' && CITIES[p.city] ? { n: CITIES[p.city][0], u: CITIES[p.city][1], lat: CITIES[p.city][2], lon: CITIES[p.city][3], tz: CITIES[p.city][4] } : TASHKENT));
    root.innerHTML = '<div class="hero-in"><img class="medal sec" src="i/section.webp?v=1" alt=""><h1>' + esc(t(TX.title)) + '</h1><p class="sub">' + esc(t(TX.intro)) + '</p></div>'
      + '<form class="card form" id="hf" autocomplete="off">'
      + '<label>' + esc(t(TX.name)) + '<input id="fName" maxlength="24" placeholder="' + esc(t(TX.namePh)) + '" value="' + esc(p.name || '') + '"></label>'
      + '<label>' + esc(t(TX.date)) + '<input id="fDate" type="date" required min="1900-01-01" max="2099-12-31" value="' + ds + '"></label>'
      + '<label>' + esc(t(TX.time)) + '<input id="fTime" type="time" value="' + ts + '"' + (p.y && p.hh == null && !focusTime ? ' disabled' : '') + '></label>'
      + '<label class="chk"><input id="fNoTime" type="checkbox"' + (p.y && p.hh == null && !focusTime ? ' checked' : '') + '> ' + esc(t(TX.noTime)) + '</label>'
      + '<p class="hint">' + esc(t(TX.timeHint)) + '</p>'
      + '<div class="cityw"><label>' + esc(t(TX.city)) + '<input id="fCityQ" type="search" enterkeyhint="search" autocomplete="off" placeholder="' + esc(t(TX.cityPh)) + '" value="' + esc(picked ? cityLabel(picked) : '') + '"' + (manual ? ' disabled' : '') + '></label><div id="fSug" class="sug" hidden></div></div>'
      + '<button type="button" class="linkb" id="fManual">' + esc(t(manual ? TX.backList : TX.other)) + '</button>'
      + '<div id="fOther" class="grid3"' + (manual ? '' : ' hidden') + '><label>' + esc(t(TX.lat)) + '<input id="fLat" type="number" step="0.01" value="' + (manual ? p.lat : '') + '"></label><label>' + esc(t(TX.lon)) + '<input id="fLon" type="number" step="0.01" value="' + (manual ? p.lon : '') + '"></label><label>' + esc(t(TX.off)) + '<input id="fOff" type="number" step="0.5" value="' + (manual ? p.off / 60 : 5) + '"></label></div>'
      + '<p class="err" id="fErr"></p><button class="btn gold" type="submit">' + si('wand') + esc(t(TX.go)) + '</button></form>'
      + '<p class="note">' + esc(t(TX.note)) + '</p>';
    var nt = document.getElementById('fNoTime'), ti = document.getElementById('fTime');
    var q = document.getElementById('fCityQ'), sug = document.getElementById('fSug'), oth = document.getElementById('fOther');
    nt.onchange = function () { ti.disabled = nt.checked; if (nt.checked) ti.value = ''; };
    loadCities();
    var list = [];
    function drawSug() {
      list = searchCities(q.value);
      if (!q.value.trim() || q.value.trim().length < 2) { sug.hidden = true; return; }
      sug.innerHTML = list.length ? list.map(function (c, i) { return '<button type="button" data-i="' + i + '"><b>' + esc(L === 'uz' ? c.u : c.n) + '</b><span>' + esc(ccName(c.cc)) + '</span></button>'; }).join('')
        : '<p>' + esc(t(CDB ? TX.cityNone : TX.cityLoad)) + '</p>';
      sug.hidden = false;
    }
    q.oninput = function () { if (picked) picked = null; if (CDB) drawSug(); else loadCities().then(drawSug); };
    q.onfocus = function () { if (picked) { q.value = ''; sug.hidden = true; } };
    q.addEventListener('blur', function () { if (!q.value.trim() && picked) q.value = cityLabel(picked); });
    sug.onmousedown = function (e) { e.preventDefault(); };
    sug.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; picked = list[+b.dataset.i]; q.value = cityLabel(picked); sug.hidden = true; document.getElementById('fErr').textContent = ''; };
    q.onblur = function () { setTimeout(function () { sug.hidden = true; }, 150); };
    document.getElementById('fManual').onclick = function () {
      var on = oth.hidden; oth.hidden = !on; q.disabled = on; this.textContent = t(on ? TX.backList : TX.other);
      if (on) { sug.hidden = true; document.getElementById('fLat').focus(); }
    };
    if (focusTime) setTimeout(function () { ti.focus(); }, 50);
    document.getElementById('hf').onsubmit = function (e) {
      e.preventDefault();
      var dv = document.getElementById('fDate').value.split('-');
      var y = +dv[0], m = +dv[1], d = +dv[2];
      var err = document.getElementById('fErr');
      if (!y || !m || !d || y < 1900 || y > 2099) { err.textContent = t(TX.errDate); return; }
      var np = { name: document.getElementById('fName').value.trim().slice(0, 24), y: y, m: m, d: d, hh: null, mm: null };
      if (!nt.checked && ti.value) { var tv = ti.value.split(':'); np.hh = +tv[0]; np.mm = +tv[1]; }
      if (!oth.hidden) {
        np.city = 'x'; np.lat = clamp(+document.getElementById('fLat').value || 41.31, -66, 66); np.lon = clamp(+document.getElementById('fLon').value || 69.28, -180, 180);
        np.off = Math.round((+document.getElementById('fOff').value || 5) * 60);
      } else {
        if (!picked) { if (list.length) picked = list[0]; else { err.textContent = t(TX.cityErr); q.focus(); return; } }
        np.city = picked;
      }
      prof = np; ls(LS, np); track('horo_calc'); SAVE_AFTER = true;
      renderProfile(); window.scrollTo(0, 0);
    };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function placeOf(p) {
    if (p.city === 'x') return { lat: p.lat, lon: p.lon, off: p.off };
    if (p.city && typeof p.city === 'object') return { lat: p.city.lat, lon: p.city.lon, tz: p.city.tz };
    var c = CITIES[p.city] || CITIES[0]; return { lat: c[2], lon: c[3], tz: c[4] };
  }

  /* ---------- профиль ---------- */
  var ch, GO = null; // ?go=compat: открыть сразу на совместимости (кнопка в группе «Вдвоём»)
  try { GO = new URLSearchParams(location.search).get('go'); } catch (e) {}
  function renderProfile() {
    var p = prof;
    ch = H.chart({ y: p.y, m: p.m, d: p.d, hh: p.hh, mm: p.mm, place: placeOf(p) });
    var s = ch.sun, S = C.SIGN[s], el = H.elementOf(s);
    document.body.dataset.el = el;
    if (SAVE_AFTER) { SAVE_AFTER = false; setTimeout(saveRemote, 0); }
    if (p._sun !== s) { p._sun = s; ls(LS, p); saveRemote(); }
    // число из C.daily (hseed): по нему главная страница показывает ту же фразу дня в приветствии, не загружая расчёты
    var hs = ((p.y || 0) * 37 + (p.m || 0) * 31 + (p.d || 0) * 7 + (ch.moon || 0) * 5 + (ch.asc != null ? ch.asc : 6)) % 997;
    if (p._hs !== hs) { p._hs = hs; ls(LS, p); }
    if (GO === 'compat') { GO = null; setTimeout(function () { var c = document.getElementById('compCard'); if (c) c.scrollIntoView({ block: 'start' }); }, 350); }
    var nm = p.name ? esc(p.name) + ', ' : '';
    var html = '';
    // герой
    html += bdayHtml(s);
    html += '<section class="card hero el-' + el + '"><img class="medal" src="' + ico(s) + '" alt="' + esc(t(S.n)) + '">'
      + '<div class="hero-t"><div class="kicker">' + esc(t(TX.sign)) + '</div><h1>' + nm + esc(t(S.n)) + '</h1><div class="dates">' + esc(t(S.d)) + '</div>'
      + '<div class="chips"><span class="chip" style="--c:' + EL_COL[el] + '"><img class="ci" src="i/el-' + el + '.webp?v=1" alt="">' + esc(t(C.EL[el])) + '</span><span class="chip"><img class="ci" src="' + pico(S.pl) + '" alt="">' + esc(t(C.PL[S.pl])) + '</span>'
      + (ch.asc != null ? '<span class="chip"><img class="ci" src="' + ico(ch.asc) + '" alt="">ASC ' + esc(t(C.SIGN[ch.asc].n)) + '</span>' : '') + '<span class="chip"><img class="ci" src="' + pico('Moon') + '" alt="">' + esc(t(TX.moonT)) + ': ' + esc(t(C.SIGN[ch.moon].n)) + '</span></div></div>'
      + (function () { var b = bdayInfo(); return b && b.days > 0 && b.days <= 14 ? '<p class="bdsoon">' + xi('x-cake', 'i/s-luck.webp?v=1') + esc(t(TX.bdSoon)) + '<b>' + b.days + esc(t(TX.dShort)) + '</b></p>' : ''; })()
      + '<p class="motto">' + esc(t(C.MOTTO)) + '</p></section>';
    if (ch.sunCusp) html += '<p class="warn">' + esc(t(TX.cusp)) + '</p>';
    html += energyHtml(s);
    html += mercuryHtml();
    html += '<section class="card" id="constCard"><h2>' + hd('const') + esc(t(TX.constT)) + '</h2><p class="sub">' + esc(t(TX.constSub)) + '</p><div id="constBox" class="cbox">' + constSvg(s, 0) + '</div><div id="constInfo" class="sub"></div></section>';
    // характер
    html += '<section class="card"><h2>' + hd('char') + esc(t(TX.charT)) + '</h2><p>' + esc(t(S.about)) + '</p>'
      + '<div class="kv"><b>' + si('power') + esc(t(TX.powerT)) + '</b><span>' + esc(t(S.power)) + '</span></div>'
      + '<div class="kv"><b>' + si('trap') + esc(t(TX.trapT)) + '</b><span>' + esc(t(S.trap)) + '</span></div>'
      + '<div class="habit"><b>' + si('habit') + esc(t(TX.habitT)) + '</b><p>' + esc(t(S.habit)) + '</p></div>'
      + '<div class="kv"><b>' + si('pair') + esc(t(TX.loveT)) + '</b><span>' + esc(t(S.love)) + '</span></div>'
      + '<h3>' + si('cup') + esc(t(TX.recT)) + '</h3><div class="chl">' + S.ch.map(chBtn).join('') + '</div>'
      + '<p class="motto sm">' + esc(t(C.MOTTO)) + '</p></section>';
    // натальная карта
    html += natalHtml();
    // камень, дерево, восток, число, стихия
    var tr = C.TREE[ch.tree], ea = C.EA[ch.eastern.animal];
    html += '<div class="duo">'
      + '<section class="card mini"><div class="mi">' + mimg('i/st-' + H.SIGNS[s] + '.webp?v=1') + '</div><h3>' + esc(t(TX.stoneT)) + '</h3><b class="big2">' + esc(t(S.st)) + '</b><p>' + esc(t(C.STONE[s])) + '</p></section>'
      + '<section class="card mini"><div class="mi">' + mimg('i/t-' + ch.tree + '.webp?v=1') + '</div><h3>' + esc(t(TX.treeT)) + '</h3><b class="big2">' + esc(t(tr[0])) + '</b><p>' + esc(t(tr[1])) + '</p><small>' + esc(t(TX.treeSub)) + '</small></section>'
      + '<section class="card mini"><div class="mi">' + mimg('i/e-' + ch.eastern.animal + '.webp?v=1') + '</div><h3>' + esc(t(TX.eastT)) + '</h3><b class="big2">' + esc(t(ea.n)) + '</b><p>' + esc(t(TX.yearOf)) + ' ' + ch.eastern.year + ' · ' + esc(t(C.E5[ch.eastern.element])) + ' (' + esc(t(C.E5D[ch.eastern.element])) + '). ' + esc(t(ea.t)) + '</p></section>'
      + '<section class="card mini"><div class="mi"><span class="num">' + ch.life + '</span></div><h3>' + esc(t(TX.lifeT)) + '</h3><b class="big2">' + esc(t(C.LIFE[ch.life]).split('. ')[0]) + '</b><p>' + esc(t(C.LIFE[ch.life]).split('. ').slice(1).join('. ')) + '</p></section>'
      + '<section class="card mini"><div class="mi">' + mimg('i/el-' + el + '.webp?v=1') + '</div><h3>' + esc(t(TX.elT)) + '</h3><b class="big2">' + esc(t(C.EL[el])) + '</b><p>' + esc(t(C.ELD[el])) + ' ' + esc(t(C.MODE[H.modeOf(s)])) + '.</p></section>'
      + '<section class="card mini"><div class="mi">' + mimg(pico(S.pl)) + '</div><h3>' + esc(t(TX.planetT)) + '</h3><b class="big2">' + esc(t(C.PL[S.pl])) + '</b><p>' + esc(t(TX.luckyD)) + ': ' + esc(t(S.day)) + '. ' + esc(t(TX.luckyC)) + ': ' + esc(t(S.col)) + '.</p></section>'
      + '</div>';
    // совместимость
    html += '<section class="card" id="compCard"><h2>' + hd('compat') + esc(t(TX.compT)) + '</h2><p class="sub">' + esc(t(TX.compSub)) + '</p>'
      + '<div class="grid2"><label>' + esc(t(TX.compName)) + '<input id="cName" maxlength="20"></label><label>' + esc(t(TX.date)) + '<input id="cDate" type="date" min="1900-01-01" max="2099-12-31"></label></div>'
      + '<div class="btn2"><button class="btn" id="cGo">' + esc(t(TX.compGo)) + '</button><button class="btn gold" id="cInv">' + xi('x-link', 'i/h-compat.webp?v=1') + esc(t(TX.invBtnS)) + '</button></div><p class="sub sm" id="cInvOk"></p><div id="cRes"></div></section>';
    // сторис
    html += tgHtml(s);
    html += '<section class="card"><h2>' + hd('story') + esc(t(TX.storyT)) + '</h2><button class="btn gold" id="stGo">' + esc(t(TX.storyGo)) + '</button><div id="stBox"></div></section>';
    html += '<div class="row-c"><button class="btn ghost" id="edit">' + esc(t(TX.edit)) + '</button></div><p class="note">' + esc(t(TX.note)) + '</p>';
    root.innerHTML = html;
    bindProfile();
    loadConstellation(s);
  }

  function chBtn(k) {
    var c = C.CH[k]; if (!c) return '';
    return '<a class="chb" href="/?ch=' + k + '&lang=' + L + '"><span>' + esc(t(c)) + '</span><i>→</i></a>';
  }

  var USER_CH = [], LAST_EN = null; // ключи челленджей пользователя (заполняются на сайте из get_state)
  function energyHtml(s) {
    var td = todayTk(), S = C.SIGN[s], p = prof || {};
    var D = C.daily(H, { y: p.y, m: p.m, d: p.d, sun: s, moon: ch.moon, asc: ch.asc, userCh: USER_CH, td: td });
    var th = D.th, tk = D.tk, tkCh = D.tkCh, num = D.num, ms = D.ms, acc = D.acc; LAST_EN = { th: th, tk: tk };
    var dn = ls(LSD) || {}, key = td.y + '-' + pad(td.m) + '-' + pad(td.d), done = dn.last === key;
    return '<section class="card energy" id="energyCard"><div class="row-b"><h2>' + hd('energy') + esc(t(TX.energy)) + '</h2><span class="date">' + pad(td.d) + '.' + pad(td.m) + '</span></div>'
      + '<div class="eblk"><div class="elab">' + esc(t(TX.forYou)) + ', ' + esc(t(S.n)) + '</div>'
      + '<p class="lead">' + esc(cap(t(th))) + '</p>'
      + '<p class="pw">' + si('power') + esc(t(TX.powerT)) + ': ' + esc(t(S.power)) + '</p>'
      + '<div class="task' + (tkCh ? ' tch' : '') + '"><b>' + si('task') + esc(t(TX.task)) + ':</b> ' + esc(t(tk)) + '</div>'
      + '<button class="btn ' + (done ? 'ok' : 'gold') + '" id="eDone"' + (done ? ' disabled' : '') + '>' + esc(t(done ? TX.done : TX.doneQ)) + '</button>'
      + (dn.streak ? '<p class="sub sm">' + esc(t(TX.doneN)) + '<b>' + dn.streak + '</b></p>' : '')
      + '<div class="lucky"><span>' + si('luck') + esc(t(TX.luckyN)) + ': <b>' + num + '</b></span><span>' + esc(t(TX.luckyC)) + ': <b>' + esc(t(S.col)) + '</b></span></div></div>'
      + '<div class="eblk sky"><div class="elab">' + esc(t(TX.skyAll)) + '</div>'
      + '<div class="moond"><img class="ii" src="' + pico('Moon') + '" alt=""><span>' + esc(t(C.MD[ms])) + '</span></div>'
      + lunarHtml()
      + '<div class="acc">' + si('luck') + '<span><b>' + esc(t(TX.forYouMean)) + '</b> ' + esc(t(acc)) + '</span></div></div>'
      + '<p class="motto sm">' + esc(t(C.MOTTO)) + '</p></section>';
  }
  var LUN = null;
  function lunarHtml() {
    try { if (!LUN) LUN = H.lunar(new Date()); } catch (e) { return ''; }
    var u = LUN, rest = u.waxing ? (u.toFull != null ? ' · ' + t(TX.toFull) + ' ' + u.toFull + t(TX.dShort) : '') : (u.toNew != null ? ' · ' + t(TX.toNew) + ' ' + u.toNew + t(TX.dShort) : '');
    return '<div class="lunar">' + xi('ph-' + u.phase, 'i/p-moon.webp?v=1', 'lph') + '<div><b>' + esc(L === 'uz' ? 'Oy taqvimi: ' + u.day + '-kun' : u.day + '-й лунный день') + '</b><small>' + esc(t(C.PH[u.phase])) + esc(rest) + '</small><span>' + esc(t(C.LD[u.day - 1])) + ' ' + esc(t(C.PHT[u.phase])) + '</span></div></div>';
  }
  function mercuryHtml() {
    var r; try { r = H.mercuryRetro(new Date()); } catch (e) { return ''; }
    if (!r.now && !(r.startsIn && r.startsIn <= 7)) return '';
    function dm(d) { var x = new Date(d.getTime() + 5 * 3600000); return pad(x.getUTCDate()) + '.' + pad(x.getUTCMonth() + 1); }
    var head = r.now ? t(TX.mrNow) + dm(r.start) + ' – ' + dm(r.end) : t(TX.mrSoon) + dm(r.start);
    return '<section class="card merc">' + '<h2>' + xi('x-retro', 'i/p-mercury.webp?v=1', 'hi') + esc(t(TX.mrT)) + '</h2><p class="lead2">' + esc(head) + '</p><p>' + esc(t(TX.mrTxt)) + '</p>'
      + '<h3>' + si('cup') + esc(t(TX.mrCh)) + '</h3><div class="chl">' + chBtn('c34_title') + chBtn('c35_title') + '</div><p class="motto sm">' + esc(t(C.MOTTO)) + '</p></section>';
  }
  function bdayInfo() {
    var p = prof, td = todayTk(); if (!p || !p.m) return null;
    var bm = p.m, bd = p.d; if (bm === 2 && bd === 29 && !((td.y % 4 === 0 && td.y % 100) || td.y % 400 === 0)) bd = 28;
    var today = Date.UTC(td.y, td.m - 1, td.d), next = Date.UTC(td.y, bm - 1, bd); if (next < today) next = Date.UTC(td.y + 1, bm - 1, bd);
    return { days: Math.round((next - today) / 86400000), age: td.y - p.y + (next > today && new Date(next).getUTCFullYear() > td.y ? 1 : 0) };
  }
  function bdayHtml(s) {
    var b = bdayInfo(); if (!b || b.days !== 0) return '';
    var got = (ls('lc_horo_bd') || '') === String(todayTk().y);
    return '<section class="card bday"><div class="bdtop">' + xi('x-cake', 'i/s-luck.webp?v=1', 'bdi') + '<h2>' + esc(t(TX.bdT)) + (prof.name ? ', ' + esc(prof.name) : '') + '!</h2></div><div class="bdin">'
      + '<p class="sub">' + esc(t(TX.bdSub).replace('{n}', b.age)) + '</p><p class="lead">' + esc(t(C.BD[s])) + '</p>'
      + '<button class="btn ' + (got ? 'ok' : 'gold') + '" id="bdGift"' + (got ? ' disabled' : '') + '>' + xi('x-gift', 'i/s-luck.webp?v=1') + esc(t(got ? TX.bdGot : TX.bdGift)) + '</button>'
      + (DEMO ? '<p class="sub sm">' + esc(t(TX.bdDemo)) + '</p>' : '') + '<p class="motto sm">' + esc(t(C.MOTTO)) + '</p></div></section>';
  }
  function tgHtml(s) {
    var td = todayTk(), S = C.SIGN[s], on = !!ls('lc_horo_tg');
    var th = LAST_EN ? LAST_EN.th : C.THEME[0], tk = LAST_EN ? LAST_EN.tk : C.TASK[0];
    return '<section class="card"><h2>' + xi('x-plane', 'i/h-energy.webp?v=1', 'hi') + esc(t(TX.tgT)) + '</h2><p class="sub">' + esc(t(TX.tgSub)) + '</p>'
      + '<label class="tgl"><input type="checkbox" id="tgOn"' + (on ? ' checked' : '') + '><span></span>' + xi('x-bell', 'i/s-luck.webp?v=1') + esc(t(TX.tgOn)) + '</label>'
      + '<p class="sub sm">' + esc(t(TX.tgPrev)) + '</p><div class="tgmsg"><b>☀️ ' + esc(t(S.n)) + ' · ' + pad(td.d) + '.' + pad(td.m) + '</b><br>' + esc(t(th)) + '<br><br>📝 ' + esc(t(TX.task)) + ': ' + esc(t(tk)) + '<div class="tgbtn">✅ ' + esc(t(TX.done)).replace(' ✓', '') + ' · ' + esc(t(TX.spark10)) + '</div></div>'
      + '<p class="sub sm">' + esc(t(TX.tgNeed)) + '</p></section>';
  }
  function compatHtml(a, an, b, bn) {
    var r = compat(a, b);
    return '<div class="comp"><div class="pair"><div>' + icoImg(a, 'pi') + '<small>' + esc(an || '—') + '</small><b>' + esc(t(C.SIGN[a].n)) + '</b></div>'
      + '<div class="score"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="3"/><circle cx="18" cy="18" r="15.9" fill="none" stroke="#f5c84c" stroke-width="3" stroke-dasharray="' + r.score + ' 100" transform="rotate(-90 18 18)" stroke-linecap="round"/></svg><b>' + r.score + '%</b></div>'
      + '<div>' + icoImg(b, 'pi') + '<small>' + esc(bn || '—') + '</small><b>' + esc(t(C.SIGN[b].n)) + '</b></div></div>'
      + '<p>' + esc(t(r.c.t)) + '</p><div class="kv"><b>' + si('grow') + esc(t(TX.compGrow)) + '</b><span>' + esc(t(r.c.g)) + '</span></div>'
      + '<h3>' + si('cup') + esc(t(TX.compCh)) + '</h3><div class="chl">' + chBtn(r.c.ch) + '</div><p class="motto sm">' + esc(t(C.MOTTO)) + '</p></div>';
  }
  // ссылка-приглашение: имя и знак (без даты рождения — она остаётся у человека)
  function b64e(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(x) { try { x = x.replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(x)))); } catch (e) { return null; } }
  function inviteUrl() {
    var base = DEMO ? 'https://lifechange.uz/goroskop/' : location.origin + location.pathname;
    return base + '?pair=' + b64e({ n: (prof.name || '').slice(0, 20), s: ch.sun }) + '&lang=' + L;
  }
  var PAIR = null;
  try { var pq = new URLSearchParams(location.search).get('pair'); if (pq) { PAIR = b64d(pq); if (!PAIR || !(PAIR.s >= 0 && PAIR.s < 12)) PAIR = null; } } catch (e) {}
  function renderInvite() {
    var nm = PAIR.n ? esc(PAIR.n) : (L === 'uz' ? "Do'sting" : 'Твой друг');
    var mine = prof && prof.y;
    root.innerHTML = '<div class="hero-in">' + icoImg(PAIR.s, 'medal') + '<h1>' + nm + esc(t(TX.invT)) + '</h1><p class="sub">' + esc(t(TX.invSub)) + '</p></div>'
      + '<section class="card" id="invCard">' + (mine ? '' : '<label class="fl">' + esc(t(TX.name)) + '<input id="iName" maxlength="20" placeholder="' + esc(t(TX.namePh)) + '"></label><label class="fl">' + esc(t(TX.date)) + '<input id="iDate" type="date" min="1900-01-01" max="2099-12-31"></label><button class="btn gold" id="iGo">' + esc(t(TX.invGo)) + '</button>')
      + '<div id="iRes"></div></section><div class="row-c"><button class="btn ghost" id="iMe">' + esc(t(TX.invMe)) + '</button></div><p class="note">' + esc(t(TX.note)) + '</p>';
    function show(sign, myName) { document.getElementById('iRes').innerHTML = compatHtml(PAIR.s, PAIR.n, sign, myName); track('horo_pair_open'); }
    if (mine) { var mc = H.chart({ y: prof.y, m: prof.m, d: prof.d, hh: prof.hh, mm: prof.mm, place: placeOf(prof) }); show(mc.sun, prof.name || t(TX.you)); }
    else document.getElementById('iGo').onclick = function () {
      var v = document.getElementById('iDate').value.split('-'); if (!+v[0]) { document.getElementById('iRes').innerHTML = '<p class="err">' + esc(t(TX.errDate)) + '</p>'; return; }
      var n = document.getElementById('iName').value.trim(); show(H.sunSignByDate(+v[0], +v[1], +v[2]), n || t(TX.you));
      if (!prof) { prof = { name: n.slice(0, 24), y: +v[0], m: +v[1], d: +v[2], hh: null, mm: null, city: TASHKENT }; }
    };
    document.getElementById('iMe').onclick = function () { PAIR = null; try { history.replaceState(null, '', location.pathname + '?lang=' + L); } catch (e) {} if (prof && prof.y && ls(LS)) renderProfile(); else renderForm(false); window.scrollTo(0, 0); };
  }
  function lower1(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  function natalHtml() {
    var h = '<section class="card"><h2>' + hd('natal') + esc(t(TX.natalT)) + '</h2>';
    h += '<div class="wheel">' + wheelSvg() + '</div>';
    if (ch.timeKnown) {
      h += '<div class="big3"><div><small>' + esc(t(TX.ascT)) + '</small><b>' + icoImg(ch.asc, 'si') + esc(t(C.SIGN[ch.asc].n)) + ' ' + Math.floor(ch.ascLon % 30) + '°</b><p>' + esc(t(C.ASC[ch.asc])) + '</p><p class="sub sm">' + esc(t(C.ASCTIP)) + '</p></div>'
        + '<div><small>' + esc(t(TX.moonT)) + '</small><b>' + icoImg(ch.moon, 'si') + esc(t(C.SIGN[ch.moon].n)) + '</b><p>' + esc(t(C.MOON[ch.moon])) + '</p><p class="sub sm">' + esc(t(C.MOONTIP)) + '</p></div>'
        + '<div><small>' + esc(t(TX.mcT)) + '</small><b>' + icoImg(ch.mc, 'si') + esc(t(C.SIGN[ch.mc].n)) + '</b><p>' + esc(t(C.SIGN[ch.mc].power)) + ' — ' + esc(t(C.SIGN[ch.mc].style)) + '.</p></div></div>';
    } else {
      h += '<div class="big3"><div><small>' + esc(t(TX.moonT)) + '</small><b>' + icoImg(ch.moon, 'si') + esc(t(C.SIGN[ch.moon].n)) + '</b><p>' + esc(t(C.MOON[ch.moon])) + '</p>'
        + (ch.moonAlt ? '<p class="warn sm">' + esc(t(TX.moonAlt)) + esc(t(C.SIGN[ch.moonAlt[0]].n)) + ' / ' + esc(t(C.SIGN[ch.moonAlt[1]].n)) + esc(t(TX.moonAlt2)) + '</p>' : '') + '</div></div>'
        + '<p class="sub">' + esc(t(TX.natalNo)) + '</p><button class="btn" id="addTime">' + esc(t(TX.addTime)) + '</button>';
    }
    h += '<ul class="pl">' + H.PLANETS.map(function (k) {
      var x = ch.planets[k];
      return '<li><img class="pg" src="' + pico(k) + '" alt="" loading="lazy"><div><b>' + esc(t(C.PL[k])) + ' — ' + esc(t(C.SIGN[x.sign].n)) + ' ' + Math.floor(x.deg) + '°' + (x.retro ? ' <em>℞ ' + esc(t(TX.retro)) + '</em>' : '') + '</b><span>'
        + esc(cap(t(C.PLS[k]))) + ': ' + esc(t(C.SIGN[x.sign].style)) + '.</span></div></li>';
    }).join('') + '</ul></section>';
    return h;
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var PIMG = { Sun: 'sun', Moon: 'moon', Mercury: 'mercury', Venus: 'venus', Mars: 'mars', Jupiter: 'jupiter', Saturn: 'saturn', Uranus: 'uranus', Neptune: 'neptune', Pluto: 'pluto' };
  function hd(n) { return '<img class="hi" src="i/h-' + n + '.webp?v=1" alt="">'; }
  function mimg(src) { return '<img class="mimg" src="' + src + '" alt="" loading="lazy">'; }
  function si(n) { return '<img class="ii" src="i/s-' + n + '.webp?v=1" alt="">'; }
  function xi(name, fb, cls) { return '<img class="' + (cls || 'ii') + '" src="i/' + name + '.webp?v=1" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">'; }
  function pico(k) { return 'i/p-' + PIMG[k] + '.webp?v=1'; }
  function wheelSvg() {
    // фон wheel-bg.webp: тёмный пояс знаков = 0.305…0.378 ширины картинки, рамка до 0.455
    var R = 150, Ri = 120, cx = 160, cy = 160, W = 397, rot = ch.timeKnown ? ch.ascLon : 0; // асцендент — слева
    function pt(lon, r) { var a = (180 + (lon - rot)) * Math.PI / 180; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; }
    function f(n) { return Math.round(n * 10) / 10; }
    var g = '<svg viewBox="-24 -24 368 368" role="img" aria-label="natal chart">';
    g += '<image href="i/wheel-bg.webp?v=1" x="' + f(cx - W / 2) + '" y="' + f(cy - W / 2) + '" width="' + W + '" height="' + W + '"/>';
    for (var i = 0; i < 12; i++) {
      var a = pt(i * 30, R - 2), b = pt(i * 30, Ri + 2), m = pt(i * 30 + 15, (R + Ri) / 2), el = H.elementOf(i);
      g += '<line x1="' + f(a[0]) + '" y1="' + f(a[1]) + '" x2="' + f(b[0]) + '" y2="' + f(b[1]) + '" stroke="rgba(233,185,73,.5)" stroke-width="1"/>';
      g += '<text x="' + f(m[0]) + '" y="' + f(m[1]) + '" fill="' + EL_COL[el] + '" font-size="17" text-anchor="middle" dominant-baseline="central" class="gl" style="paint-order:stroke" stroke="#0c0822" stroke-width="2">' + GLYPH[i] + VS + '</text>';
    }
    if (ch.timeKnown) {
      var A1 = pt(ch.ascLon, Ri), A2 = pt(ch.ascLon + 180, Ri), M1 = pt(ch.mcLon, Ri), M2 = pt(ch.mcLon + 180, Ri);
      g += '<line x1="' + f(A1[0]) + '" y1="' + f(A1[1]) + '" x2="' + f(A2[0]) + '" y2="' + f(A2[1]) + '" stroke="#f5c84c" stroke-width="1.4" stroke-dasharray="4 3" opacity=".75"/>';
      g += '<line x1="' + f(M1[0]) + '" y1="' + f(M1[1]) + '" x2="' + f(M2[0]) + '" y2="' + f(M2[1]) + '" stroke="#a78bfa" stroke-width="1.2" stroke-dasharray="3 3" opacity=".7"/>';
    }
    // планеты: иконки; если близко по долготе — уходят на внутренний уровень
    var LV = [100, 74, 48];
    var arr = H.PLANETS.map(function (k) { return { k: k, lon: ch.planets[k].lon }; }).sort(function (a, b) { return a.lon - b.lon; });
    var placed = [];
    arr.forEach(function (p) {
      for (var l = 0; l < LV.length; l++) {
        var need = 28 / LV[l] * 180 / Math.PI, ok = placed.every(function (q) { var d = Math.abs(q.lon - p.lon); d = Math.min(d, 360 - d); return q.l !== l || d >= need; });
        if (ok || l === LV.length - 1) { p.l = l; break; }
      }
      placed.push(p);
    });
    arr.forEach(function (p) {
      var r = LV[p.l], q = pt(p.lon, r), t1 = pt(p.lon, Ri), t2 = pt(p.lon, Ri - 7);
      g += '<line x1="' + f(t1[0]) + '" y1="' + f(t1[1]) + '" x2="' + f(t2[0]) + '" y2="' + f(t2[1]) + '" stroke="#f6dc9a" stroke-width="2"/>';
      g += '<image href="' + pico(p.k) + '" x="' + f(q[0] - 14) + '" y="' + f(q[1] - 14) + '" width="28" height="28"/>';
    });
    if (ch.timeKnown) {
      var aL = pt(ch.ascLon, Ri - 12), mL = pt(ch.mcLon, Ri - 12);
      g += '<g font-size="10" font-weight="800" text-anchor="middle" dominant-baseline="central"><rect x="' + f(aL[0] - 14) + '" y="' + f(aL[1] - 7) + '" width="28" height="14" rx="7" fill="#0c0822" stroke="#f5c84c" stroke-width=".8"/><text x="' + f(aL[0]) + '" y="' + f(aL[1]) + '" fill="#f5c84c">ASC</text>'
        + '<rect x="' + f(mL[0] - 12) + '" y="' + f(mL[1] - 7) + '" width="24" height="14" rx="7" fill="#0c0822" stroke="#a78bfa" stroke-width=".8"/><text x="' + f(mL[0]) + '" y="' + f(mL[1]) + '" fill="#a78bfa">MC</text></g>';
    }
    return g + '</svg>';
  }

  function constSvg(s, lit) {
    var c = CONST[s], main = CMAIN[s], ord = [], on = {}, g = '<svg viewBox="0 0 100 100" class="cst" role="img" aria-label="constellation">';
    c.s.forEach(function (p, i) { if (i !== main) ord.push(i); }); ord.push(main);
    ord.forEach(function (i, k) { on[i] = k < lit; });
    c.e.forEach(function (e) {
      var a = c.s[e[0]], b = c.s[e[1]], o = on[e[0]] && on[e[1]];
      g += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (o ? '#f5c84c' : 'rgba(167,139,250,.28)') + '" stroke-width="' + (o ? 0.8 : 0.5) + '"/>';
    });
    ord.forEach(function (i, k) {
      var p = c.s[i], o = on[i], m = i === main, z = m ? (o ? 25 : 17) : (o ? 16 : 10);
      g += '<image href="i/st-' + (m ? (o ? 'main' : 'main-off') : (o ? 'on' : 'off')) + '.webp?v=1" data-k="' + k + '" x="' + (p[0] - z / 2) + '" y="' + (p[1] - z / 2) + '" width="' + z + '" height="' + z + '"' + (o ? ' class="tw"' : '') + '/>';
    });
    return g + '</svg>';
  }

  /* ---------- созвездие из отчётов (Supabase get_state) ---------- */
  function hasToken() { try { var o = JSON.parse(localStorage.getItem(TOKEN_KEY) || 'null'); return !!(o && (o.access_token || (o.currentSession && o.currentSession.access_token))); } catch (e) { return false; } }
  function starPath(s, n) {
    var done = [], i = 0, left = n, round = 1;
    while (true) {
      var sg = (s + i) % 12, N = CONST[sg].s.length;
      if (left >= N) { done.push(sg); left -= N; i++; if (i % 12 === 0) round++; if (i > 600) break; continue; }
      return { cur: sg, lit: left, N: N, done: done, round: round, total: i };
    }
  }
  function pathHtml(s, P) {
    var seen = {}; P.done.forEach(function (x) { seen[x] = 1; });
    var row = '';
    for (var k = 0; k < 12; k++) { var sg = (s + k) % 12, st = seen[sg] ? 'on' : (sg === P.cur ? 'cur' : 'off'); row += '<button type="button" class="pth ' + st + '" data-sg="' + sg + '" aria-label="' + esc(t(C.SIGN[sg].n)) + '">' + icoImg(sg, 'pti') + '</button>'; }
    return '<div class="pathw"><div class="row-b"><b>' + si('cup') + esc(t(TX.pathT)) + '</b><span class="sub sm">' + (P.round > 1 ? esc(t(TX.round)) + P.round + ' · ' : '') + (P.total % 12) + ' / 12</span></div>'
      + '<p class="sub sm">' + esc(t(TX.pathSub)) + ' ' + esc(t(TX.cvHint)) + '</p><div class="pthr">' + row + '</div>'
      + (P.total >= 12 ? '<p class="acc">' + esc(t(TX.pathDone)) + '</p>' : '') + '<p class="sub sm">' + si('luck') + esc(t(TX.constRew)) + '</p></div>';
  }
  /* просмотр созвездий: медальоны, стрелки, свайп. CV — что сейчас нарисовано, DAYS — даты отчётов (для «собрано 12.12.2026») */
  var CV = null, DAYS = [], PLAYING = false;
  function doneDate(s, n, sg) {
    if (DAYS.length !== n) return ''; // get_state отдаёт не больше 120 дней — тогда дату не угадываем
    var P = starPath(s, n), need = 0, at = 0;
    P.done.forEach(function (x) { need += CONST[x].s.length; if (x === sg) at = need; });
    var d = at && DAYS[at - 1]; return d ? d.slice(8, 10) + '.' + d.slice(5, 7) + '.' + d.slice(0, 4) : '';
  }
  function headHtml(s, n, sg) {
    var P = starPath(s, n), N = CONST[sg].s.length, txt;
    if (sg === P.cur) txt = esc(t(TX.constLit)) + '<b id="constLitN">' + P.lit + ' / ' + P.N + '</b> · ' + esc(t(TX.pathLeft)) + '<b id="constLeftN">' + (P.N - P.lit) + '</b>' + esc(t(TX.days));
    else if (P.done.indexOf(sg) >= 0) { var dd = doneDate(s, n, sg); txt = '<b>✓ ' + esc(t(TX.cvDone)) + (dd ? ' ' + dd : '') + '</b> · <span style="white-space:nowrap">' + N + ' / ' + N + ' ★</span>'; }
    else { var w = P.N - P.lit; for (var q = (P.cur + 1) % 12; q !== sg; q = (q + 1) % 12) w += CONST[q].s.length; txt = esc(t(TX.cvLock)) + '<b>' + w + '</b>' + esc(t(TX.days)); }
    return '<div class="cvh"><button type="button" class="cva" data-go="-1" aria-label="' + esc(t(TX.cvPrev)) + '">‹</button><b class="cname">' + esc(t(TX.constOf)) + esc(t(C.SIGN[sg].n)) + '</b><button type="button" class="cva" data-go="1" aria-label="' + esc(t(TX.cvNext)) + '">›</button></div><div class="cvt">' + txt + '</div>'
      + (sg === P.cur ? '' : '<button type="button" class="linkb" data-sg="' + P.cur + '">' + esc(t(TX.cvBack)) + '</button>');
  }
  function viewConst(sg) {
    if (!CV || PLAYING) return;
    var P = starPath(CV.s, CV.n), info = document.getElementById('constInfo');
    CV.sg = sg;
    document.getElementById('constBox').innerHTML = constSvg(sg, sg === P.cur ? P.lit : (P.done.indexOf(sg) >= 0 ? CONST[sg].s.length : 0));
    document.getElementById('constHead').innerHTML = headHtml(CV.s, CV.n, sg);
    info.querySelectorAll('.pth').forEach(function (b) { var v = +b.dataset.sg === sg; b.classList.toggle('view', v); b.setAttribute('aria-pressed', v); });
  }
  function goConst(d) { if (CV) viewConst((CV.sg + d + 12) % 12); }
  function drawPath(s, n, extra) {
    var P = starPath(s, n), info = document.getElementById('constInfo'), box = document.getElementById('constBox'), x0 = null, y0 = 0;
    var keep = CV && CV.s === s && CV.n === n && info.querySelector('#constHead') ? CV.sg : P.cur; // повторная отрисовка не сбивает просмотр
    CV = { s: s, n: n, sg: P.cur };
    info.innerHTML = '<div id="constHead"></div>' + credHtml(P, n) + pathHtml(s, P) + (extra || '');
    box.innerHTML = constSvg(P.cur, P.lit); document.getElementById('constHead').innerHTML = headHtml(s, n, P.cur);
    viewConst(keep);
    info.onclick = function (e) {
      var b = e.target.closest('[data-sg],[data-go]'); if (!b) return;
      if (b.dataset.go) { goConst(+b.dataset.go); var a = info.querySelector('[data-go="' + b.dataset.go + '"]'); if (a) a.focus({ preventScroll: true }); return; }
      viewConst(+b.dataset.sg);
      if (b.classList.contains('pth')) { var r = box.getBoundingClientRect(); if (r.top < 0) box.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    };
    box.ontouchstart = function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; };
    box.ontouchend = function (e) { if (x0 == null) return; var q = e.changedTouches[0], dx = q.clientX - x0, dy = q.clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) goConst(dx < 0 ? 1 : -1); };
  }
  // «дни уже зачтены»: объясняет, почему у давнего участника созвездия собраны сразу
  function credHtml(P, n) {
    if (!n) return '';
    var got = P.total > 12 ? String(P.total) : P.done.map(function (x) { return t(C.SIGN[x].n); }).join(', ');
    return '<p class="cred">' + esc(t(TX.constCred)) + '<b>' + n + '</b>' + (got ? '. ' + esc(t(TX.constCol)) + '<b>' + esc(got) + '</b>' : '') + '</p>';
  }
  /* первый вход: звёзды загораются по одной за каждый прошлый день (один раз на аккаунт, тап по созвездию — пропустить) */
  var PLAY = 0;
  function seenKey() { try { var o = JSON.parse(localStorage.getItem(TOKEN_KEY)), u = o.user || (o.currentSession && o.currentSession.user); return 'lc_horo_path_' + ((u && u.id) || 'x'); } catch (e) { return 'lc_horo_path_x'; } }
  function needPlay() {
    if (ls(seenKey())) return false;
    return !!window.IntersectionObserver && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function playPath(s, n, extra) {
    var id = ++PLAY, box = document.getElementById('constBox'), k = 0, over = false, io;
    var stars = Math.max(1, Math.ceil(n / 90)), dt = Math.max(45, Math.min(260, 4500 / n)), hold = Math.max(350, Math.min(1100, 4500 / Math.max(1, starPath(s, n).total)));
    function alive() { return id === PLAY && document.body.contains(box); }
    function finish() { if (over) return; over = true; if (id === PLAY) PLAYING = false; box.onclick = null; if (io) io.disconnect(); if (!alive()) return; ls(seenKey(), 1); drawPath(s, n, extra); }
    function step() {
      if (over || !alive()) return;
      if (k >= n) { finish(); return; }
      var P = starPath(s, k), add = Math.min(stars, P.N - P.lit, n - k), lit = P.lit + add;
      k += add;
      box.innerHTML = constSvg(P.cur, lit);
      var c = box.querySelector('[data-k="' + (lit - 1) + '"]'); if (c) c.setAttribute('class', 'tw pop');
      var b = document.getElementById('constLitN'); if (b) b.textContent = lit + ' / ' + P.N; b = document.getElementById('constLeftN'); if (b) b.textContent = P.N - lit;
      if (lit < P.N) { setTimeout(step, dt); return; }
      box.classList.add('full');
      box.insertAdjacentHTML('beforeend', '<span class="cfin">' + esc(t(TX.constFin).replace('{s}', t(C.SIGN[P.cur].n))) + '</span>');
      setTimeout(function () { box.classList.remove('full'); if (over || !alive()) return; PLAYING = false; drawPath(s, k, extra); PLAYING = true; setTimeout(step, dt); }, hold);
    }
    PLAYING = false; drawPath(s, 0, extra); PLAYING = true;
    io = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect(); if (!alive()) return;
      box.onclick = finish; setTimeout(step, 500);
    }, { threshold: 0.6 });
    io.observe(box);
  }
  var SBP = null, SRV = null, SAVE_AFTER = false; // SRV — ответ horo_state
  function getSb() { if (!SBP) SBP = loadScript('/js/supabase.js?v=a43eae34').then(function () { return window.supabase.createClient(SB_URL, SB_KEY); }); return SBP; }
  function rpc(name, args) { return getSb().then(function (sb) { return sb.rpc(name, args || {}); }).then(function (r) { if (r.error) throw r.error; return r.data; }); }
  function profPayload(p) {
    var o = { name: p.name || '', y: p.y, m: p.m, d: p.d, hh: p.hh, mm: p.mm, _sun: p._sun, lang: L };
    if (p.city === 'x') { o.lat = p.lat; o.lon = p.lon; o.off = p.off; } else { var pl = placeOf(p); o.lat = pl.lat; o.lon = pl.lon; o.tz = pl.tz; if (p.city && typeof p.city === 'object') o.city = p.city; }
    return o;
  }
  function saveRemote() { if (DEMO || !hasToken() || !prof || !prof.y || prof._sun == null) return; rpc('horo_save', { p: profPayload(prof) }).then(function (d) { SRV = d; }).catch(function () {}); }
  function fromServer(sp) {
    var p = { name: sp.name || '', y: sp.y, m: sp.m, d: sp.d, hh: sp.hh, mm: sp.mm, _sun: sp._sun };
    if (sp.city && typeof sp.city === 'object' && sp.city.lat != null) p.city = sp.city;
    else if (sp.tz) p.city = { n: '', u: '', lat: sp.lat, lon: sp.lon, tz: sp.tz };
    else { p.city = 'x'; p.lat = sp.lat; p.lon = sp.lon; p.off = sp.off; }
    return p;
  }
  function toast(msg) { var e = document.createElement('div'); e.className = 'toast'; e.textContent = msg; document.body.appendChild(e); setTimeout(function () { e.classList.add('on'); }, 20); setTimeout(function () { e.classList.remove('on'); setTimeout(function () { e.remove(); }, 400); }, 2800); }
  // при входе: подтягиваем профиль с сервера (другое устройство) или отправляем локальный на сервер
  function syncStart() {
    if (DEMO || !hasToken()) return Promise.resolve(null);
    return rpc('horo_state').then(function (d) {
      SRV = d;
      if (d && d.profile && (!prof || !prof.y)) { prof = fromServer(d.profile); ls(LS, prof); if (!PAIR) renderProfile(); }
      else if (prof && prof.y && !d.profile) saveRemote();
      else if (d && d.profile && prof && prof.y && document.getElementById('energyCard')) applySrv();
      return d;
    }).catch(function () { return null; });
  }
  // отметки с сервера: задание уже выполнено, подарок получен, бот включён
  function applySrv() {
    if (!SRV) return;
    var ed = document.getElementById('eDone'); if (ed && SRV.task_today) { ed.disabled = true; ed.className = 'btn ok'; ed.textContent = t(TX.done); }
    var bg = document.getElementById('bdGift'); if (bg && SRV.bday_got) { bg.disabled = true; bg.className = 'btn ok'; bg.textContent = t(TX.bdGot); }
    var tg = document.getElementById('tgOn'); if (tg && SRV.profile) tg.checked = !!SRV.profile.tg;
  }
  function loadConstellation(s) {
    var info = document.getElementById('constInfo'), N = CONST[s].s.length;
    if (DEMO) { // макет вне сайта: показываем, как выглядят зажжённые звёзды
      drawPath(s, CONST[s].s.length + CONST[(s + 1) % 12].s.length + 3); return;
    }
    CV = null; PLAYING = false; PLAY++;
    if (!hasToken()) {
      info.innerHTML = esc(t(TX.constGuest)) + '<br><a class="btn" href="/?auth=goroskop&lang=' + L + '">' + esc(t(TX.login)) + '</a>';
      return;
    }
    getSb().then(function (sb) {
      return sb.rpc('get_state').then(function (r) {
        if (r.error) throw r.error;
        var days = (r.data && r.data.days) || [], n = days.length;
        DAYS = days.map(String).filter(function (d) { return /^\d{4}-\d\d-\d\d/.test(d); }).sort();
        try {
          var keys = [].concat((r.data && r.data.free_challenges) || [], (r.data && r.data.reported_today) || [], r.data && r.data.free_challenge ? [r.data.free_challenge] : []);
          USER_CH = keys.filter(function (k, i) { return k && keys.indexOf(k) === i; });
          // боту: какие челленджи у человека (для утреннего гороскопа в Telegram)
          syncP.then(function () { if (SRV && SRV.profile) rpc('horo_set_ch', { p_ch: USER_CH.slice(0, 12) }).catch(function () {}); });
          if (USER_CH.length) { var ec = document.getElementById('energyCard'); if (ec) { ec.outerHTML = energyHtml(s); bindEnergy(); } }
        } catch (e) {}
        var btn = '<a class="btn" href="/?tab=challenges&lang=' + L + '">' + esc(t(TX.toCh)) + '</a>', first = needPlay();
        var draw = function (nn) { drawPath(s, nn, btn); };
        if (!first) draw(SRV && SRV.days != null ? SRV.days : n);
        // если созвездие собрано — сервер начислит +50 искр (один раз за каждое)
        syncP.then(function () {
          var nn = SRV && SRV.days != null ? SRV.days : n;
          if (first && nn > 0 && needPlay()) playPath(s, nn, btn); else { if (first) ls(seenKey(), 1); draw(nn); }
          if (!SRV || !SRV.profile) return;
          return rpc('horo_const_claim').then(function (r) { if (r && r.gain > 0) { toast(t(TX.constGot).replace('{n}', r.gain)); track('horo_const'); } });
        }).catch(function () {});
      });
    }).catch(function () {
      info.innerHTML = esc(t(TX.constGuest)) + '<br><a class="btn" href="/?auth=goroskop&lang=' + L + '">' + esc(t(TX.login)) + '</a>';
    });
  }
  function loadScript(src) { return new Promise(function (ok, no) { if (window.supabase && window.supabase.createClient) return ok(); var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }

  /* ---------- совместимость ---------- */
  function compat(a, b) {
    var ea = H.elementOf(a), eb = H.elementOf(b);
    var key = [ea, eb].sort().join('-'), c = C.COMP[key];
    var sc = c.s; if (a === b) sc += 3; if (Math.abs(a - b) === 6) sc += 4;
    if (H.modeOf(a) === H.modeOf(b) && a !== b) sc -= 3;
    return { c: c, score: clamp(sc, 62, 99) };
  }
  function runCompat() {
    var v = document.getElementById('cDate').value.split('-'), res = document.getElementById('cRes');
    if (!+v[0]) { res.innerHTML = '<p class="err">' + esc(t(TX.errDate)) + '</p>'; return; }
    var b = H.sunSignByDate(+v[0], +v[1], +v[2]), a = ch.sun, r = compat(a, b);
    var nm = document.getElementById('cName').value.trim().slice(0, 20);
    res.innerHTML = compatHtml(a, prof.name || t(TX.you), b, nm);
    track('horo_compat');
  }

  /* ---------- карточка для сторис ---------- */
  var medalImg = null, storyImgs = {};
  var STAR_IMG = {}; ['on', 'main'].forEach(function (k) { STAR_IMG[k] = new Image(); STAR_IMG[k].src = 'i/st-' + k + '.webp?v=1'; });
  function makeStory() {
    var cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
    var x = cv.getContext('2d'), s = ch.sun, S = C.SIGN[s];
    var g = x.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#2a1a63'); g.addColorStop(.55, '#170f3a'); g.addColorStop(1, '#0c0822');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1920);
    var rnd = mulberry(s * 97 + prof.d);
    for (var i = 0; i < 160; i++) { x.fillStyle = 'rgba(255,240,200,' + (0.15 + rnd() * 0.6) + ')'; x.beginPath(); x.arc(rnd() * 1080, rnd() * 1920, rnd() * 2.6 + 0.4, 0, 7); x.fill(); }
    // созвездие
    var c = CONST[s]; x.save(); x.translate(240, 210); x.scale(6, 6);
    x.strokeStyle = 'rgba(245,200,76,.55)'; x.lineWidth = 0.35; c.e.forEach(function (e) { x.beginPath(); x.moveTo(c.s[e[0]][0], c.s[e[0]][1]); x.lineTo(c.s[e[1]][0], c.s[e[1]][1]); x.stroke(); });
    c.s.forEach(function (p, i) {
      var m = i === CMAIN[s], im = STAR_IMG[m ? 'main' : 'on'], z = m ? 22 : 14;
      if (im.complete && im.naturalWidth) { x.drawImage(im, p[0] - z / 2, p[1] - z / 2, z, z); return; }
      x.fillStyle = 'rgba(245,200,76,.25)'; x.beginPath(); x.arc(p[0], p[1], 2.2, 0, 7); x.fill(); x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(p[0], p[1], 1, 0, 7); x.fill(); });
    x.restore();
    x.textAlign = 'center';
    x.font = '800 64px Inter, Arial, sans-serif'; x.textAlign = 'left'; var w1 = x.measureText('Life').width, w2 = x.measureText('Change').width, lx = 540 - (w1 + w2) / 2; x.fillStyle = '#ffffff'; x.fillText('Life', lx, 150); x.fillStyle = '#f5c84c'; x.fillText('Change', lx + w1, 150); x.textAlign = 'center';
    if (medalImg && medalImg.complete && medalImg.naturalWidth) { x.save(); x.shadowColor = 'rgba(245,200,76,.55)'; x.shadowBlur = 60; x.drawImage(medalImg, 330, 820, 420, 420); x.restore(); }
    else { x.fillStyle = '#f5c84c'; x.font = '200px "Segoe UI Symbol","Noto Sans Symbols","DejaVu Sans",serif'; x.fillText(GLYPH[s] + VS, 540, 1110); }
    x.fillStyle = '#fff3cf'; x.font = '800 104px Inter, Arial, sans-serif'; x.fillText(t(S.n), 540, 1340);
    x.fillStyle = '#c9bfff'; x.font = '500 40px Inter, Arial, sans-serif'; x.fillText((prof.name ? prof.name + ' · ' : '') + t(S.d), 540, 1400);
    var rows = [[t(TX.stoneT), t(S.st), 'stone'], [t(TX.treeT), t(C.TREE[ch.tree][0]), 'tree'], [t(TX.eastT), t(C.EA[ch.eastern.animal].n) + ' · ' + t(C.E5[ch.eastern.element]), 'east']];
    if (ch.asc != null) rows.push([t(TX.ascT).split(' (')[0], t(C.SIGN[ch.asc].n), 'asc']);
    rows.push([t(TX.moonT), t(C.SIGN[ch.moon].n), 'moon']);
    var y0 = 1475; rows.forEach(function (r, i) {
      x.fillStyle = 'rgba(255,255,255,.07)'; roundRect(x, 150, y0 + i * 74 - 50, 780, 66, 20); x.fill();
      var im = storyImgs[r[2]], tx = 185; if (im && im.complete && im.naturalWidth) { x.drawImage(im, 160, y0 + i * 74 - 47, 60, 60); tx = 232; }
      x.textAlign = 'left'; x.fillStyle = '#b6a9f5'; x.font = '700 36px Inter, Arial, sans-serif'; var room = 895 - tx - 24 - x.measureText(r[1]).width;
      x.font = '500 34px Inter, Arial, sans-serif'; var lw = x.measureText(r[0]).width; if (lw > room) x.font = '500 ' + Math.max(20, Math.floor(34 * room / lw)) + 'px Inter, Arial, sans-serif';
      x.fillText(r[0], tx, y0 + i * 74 - 6);
      x.textAlign = 'right'; x.fillStyle = '#ffe08a'; x.font = '700 36px Inter, Arial, sans-serif'; x.fillText(r[1], 895, y0 + i * 74 - 6);
    });
    x.textAlign = 'center'; x.fillStyle = '#f6dc9a'; x.font = 'italic 500 38px Inter, Arial, sans-serif'; x.fillText(t(C.MOTTO), 540, 1840);
    x.fillStyle = '#8f86c9'; x.font = '600 34px Inter, Arial, sans-serif'; x.fillText('lifechange.uz', 540, 1888);
    return cv;
  }
  function roundRect(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; }

  window.LCHoroSetCh = function (keys) { USER_CH = keys || []; var ec = document.getElementById('energyCard'); if (ec && ch) { ec.outerHTML = energyHtml(ch.sun); bindEnergy(); } };
  function bindEnergy() {
    var ed = document.getElementById('eDone');
    if (ed && !ed.disabled) ed.onclick = function () {
      var td = todayTk(), key = td.y + '-' + pad(td.m) + '-' + pad(td.d), dn = ls(LSD) || {};
      var y = new Date(Date.UTC(td.y, td.m - 1, td.d - 1)), yk = y.getUTCFullYear() + '-' + pad(y.getUTCMonth() + 1) + '-' + pad(y.getUTCDate());
      var mark = function () { dn.streak = dn.last === yk ? (dn.streak || 0) + 1 : 1; dn.last = key; ls(LSD, dn); track('horo_task'); ed.disabled = true; ed.className = 'btn ok'; ed.textContent = t(TX.done); };
      if (DEMO) return mark();
      if (!hasToken()) { mark(); toast(t(TX.spLogin)); return; }
      ed.disabled = true;
      rpc('horo_task_claim').then(function (r) { mark(); toast(t(TX.gotSp).replace('{n}', r.gain)); if (SRV) SRV.task_today = true; })
        .catch(function (e) { if (/already_claimed/.test(String(e && e.message))) mark(); else { ed.disabled = false; toast(t(TX.spErr)); } });
    };
  }
  function bindProfile() {
    document.getElementById('edit').onclick = function () { renderForm(false); window.scrollTo(0, 0); };
    var at = document.getElementById('addTime'); if (at) at.onclick = function () { renderForm(true); window.scrollTo(0, 0); };
    document.getElementById('cGo').onclick = runCompat;
    document.getElementById('cInv').onclick = function () {
      var u = inviteUrl(), txt = t(TX.invTxt) + (prof.name ? prof.name + ' · ' : '') + t(C.SIGN[ch.sun].n);
      track('horo_pair_share');
      if (navigator.share) { navigator.share({ title: 'LifeChange', text: txt, url: u }).catch(function () {}); return; }
      try { navigator.clipboard.writeText(txt + '\n' + u).then(function () { document.getElementById('cInvOk').textContent = t(TX.invCopied); }); } catch (e) { document.getElementById('cInvOk').textContent = u; }
    };
    var bg = document.getElementById('bdGift');
    if (bg && !bg.disabled) bg.onclick = function () {
      var done = function () { ls('lc_horo_bd', String(todayTk().y)); track('horo_bday'); bg.disabled = true; bg.className = 'btn ok'; bg.textContent = t(TX.bdGot); };
      if (DEMO) return done();
      if (!hasToken()) { toast(t(TX.spLogin)); return; }
      bg.disabled = true;
      rpc('horo_bday_claim').then(function (r) { done(); toast(t(TX.gotSp).replace('{n}', r.gain)); })
        .catch(function (e) { if (/already_claimed/.test(String(e && e.message))) done(); else { bg.disabled = false; toast(t(TX.spErr)); } });
    };
    var tg = document.getElementById('tgOn'); if (tg) tg.onchange = function () {
      var on = tg.checked; ls('lc_horo_tg', on ? 1 : 0); track(on ? 'horo_tg_on' : 'horo_tg_off');
      if (DEMO) return;
      if (!hasToken()) { tg.checked = false; ls('lc_horo_tg', 0); toast(t(TX.tgNoTg)); return; }
      if (on && SRV && SRV.has_tg === false) { tg.checked = false; ls('lc_horo_tg', 0); toast(t(TX.tgNoTg)); return; }
      rpc('horo_set_tg', { p_on: on }).then(function () { toast(t(on ? TX.tgOk : TX.tgOff)); if (SRV && SRV.profile) SRV.profile.tg = on; })
        .catch(function () { tg.checked = !on; toast(t(TX.spErr)); });
    };
    applySrv();
    bindEnergy();
    function li(src) { var im = new Image(); im.src = src; return im; }
    medalImg = li(ico(ch.sun));
    storyImgs = { stone: li('i/st-' + H.SIGNS[ch.sun] + '.webp?v=1'), tree: li('i/t-' + ch.tree + '.webp?v=1'), east: li('i/e-' + ch.eastern.animal + '.webp?v=1'), moon: li(ico(ch.moon)) };
    if (ch.asc != null) storyImgs.asc = li(ico(ch.asc));
    document.getElementById('stGo').onclick = function () {
      var all = [medalImg].concat(Object.keys(storyImgs).map(function (k) { return storyImgs[k]; }));
      Promise.all(all.map(function (im) { return im.complete ? 1 : new Promise(function (ok) { im.onload = im.onerror = ok; }); })).then(buildStory);
    };
    function buildStory() {
      var cv = makeStory(), box = document.getElementById('stBox');
      cv.toBlob(function (blob) {
        var url = URL.createObjectURL(blob), fn = 'lifechange-' + H.SIGNS[ch.sun] + '.png';
        box.innerHTML = '<img class="story" src="' + url + '" alt=""><div class="grid2"><button class="btn gold" id="stSh">' + esc(t(TX.share)) + '</button><a class="btn" download="' + fn + '" href="' + url + '">' + esc(t(TX.download)) + '</a></div>';
        var file = new File([blob], fn, { type: 'image/png' });
        var sh = document.getElementById('stSh');
        if (!(navigator.canShare && navigator.canShare({ files: [file] }))) sh.style.display = 'none';
        sh.onclick = function () { navigator.share({ files: [file], text: 'lifechange.uz' }).catch(function () {}); track('horo_share'); };
      }, 'image/png');
    }
  }

  function decoWheel() {
    var g = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="rgba(233,185,73,.6)" stroke-width="1.5"/><circle cx="100" cy="100" r="66" fill="none" stroke="rgba(233,185,73,.35)"/>';
    for (var i = 0; i < 12; i++) { var a = (i * 30 + 15) * Math.PI / 180, b = i * 30 * Math.PI / 180; g += '<line x1="' + (100 + 66 * Math.cos(b)) + '" y1="' + (100 + 66 * Math.sin(b)) + '" x2="' + (100 + 92 * Math.cos(b)) + '" y2="' + (100 + 92 * Math.sin(b)) + '" stroke="rgba(233,185,73,.45)"/><text x="' + (100 + 79 * Math.cos(a)) + '" y="' + (100 + 79 * Math.sin(a)) + '" fill="#f5c84c" font-size="14" text-anchor="middle" dominant-baseline="central" class="gl">' + GLYPH[i] + VS + '</text>'; }
    return g + '<text x="100" y="100" fill="#ffe08a" font-size="34" text-anchor="middle" dominant-baseline="central">✦</text></svg>';
  }

  function track(ev) { try { if (window.ym) ym(window.YM_ID || 0, 'reachGoal', ev); } catch (e) {} }

  // шапка
  var lb = document.getElementById('langBtn'), bk = document.getElementById('backA');
  function head() { lb.textContent = L === 'uz' ? 'RU' : 'UZ'; bk.textContent = t(TX.back); bk.href = '/?lang=' + L; document.documentElement.lang = L; document.title = t(TX.title); }
  lb.onclick = function () { L = L === 'uz' ? 'ru' : 'uz'; try { localStorage.setItem('lc_lang', L); } catch (e) {} head(); if (PAIR) renderInvite(); else if (prof && prof.y) renderProfile(); else renderForm(false); };
  head();
  (function () { // мерцающие звёзды
    var b = document.getElementById('tws'); if (!b) return; var h = '';
    for (var i = 0; i < 45; i++) { var big = Math.random() < .18; h += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 100).toFixed(1) + '%;--d:' + (3 + Math.random() * 5).toFixed(1) + 's;--w:' + (-Math.random() * 8).toFixed(1) + 's;--o:' + (big ? 1 : .55 + Math.random() * .3).toFixed(2) + (big ? ';width:3px;height:3px' : '') + '"></i>'; }
    b.innerHTML = h;
  })();
  var syncP = Promise.resolve(null);
  if (PAIR) renderInvite(); else if (prof && prof.y) renderProfile(); else renderForm(false);
  syncP = syncStart();
  // заставка: держим 2,5 с с момента открытия (как в «Хранителе привычек» и автотесте), потом плавно убираем
  (function () { var sp = document.getElementById('splash'); if (!sp) return; var wait = Math.max(0, 2500 - (Date.now() - (window.LC_T0 || Date.now())));
    setTimeout(function () { sp.classList.add('out'); setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 500); }, wait); })();
})();
