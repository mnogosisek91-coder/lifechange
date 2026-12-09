# -*- coding: utf-8 -*-
# Порция 2: ситуационные вопросы по разным темам.
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))

# ── светофор / знаки в ситуациях ──
T = 'lights'
q(T, 'Светофор не работает, на перекрёстке стоит знак «Главная дорога». Как проезжать?', "Svetofor ishlamayapti, chorrahada «Asosiy yo'l» belgisi bor. Qanday o'tish kerak?",
  [('По знакам приоритета', "Imtiyoz belgilari bo'yicha"), ('Как перекрёсток равнозначных дорог', "Teng ahamiyatli yo'llar chorrahasi kabi"), ('Ждать, пока светофор включится', 'Svetofor yonishini kutish')], 0,
  'Если светофор выключен или мигает жёлтым, перекрёсток считается нерегулируемым и проезжается по знакам приоритета.', "Svetofor o'chiq yoki sariq miltillasa, chorraha tartibga solinmaydigan hisoblanadi va imtiyoz belgilari bo'yicha o'tiladi.", 'sign:2.1')
q(T, 'Горит зелёный, но на перекрёстке стоит регулировщик с поднятой рукой. Что делать?', "Yashil yonib turibdi, lekin chorrahada tartibga soluvchi qo'lini ko'targan. Nima qilish kerak?",
  [('Ехать на зелёный', 'Yashilda yurish'), ('Остановиться: сигнал регулировщика важнее светофора', "To'xtash: tartibga soluvchining ishorasi svetofordan ustun"), ('Ехать, посигналив', 'Signal chalib yurish')], 1,
  'Сигналы регулировщика имеют приоритет над светофором, знаками и разметкой.', "Tartibga soluvchining ishoralari svetofor, belgilar va chiziqlardan ustun.", 'tl:g', 'п. 3')
q(T, 'Что означает сочетание этих сигналов: красный и стрелка направо в дополнительной секции выключена?', "Qizil yonib turibdi, qo'shimcha seksiyadagi o'ngga strelka o'chiq. Bu nimani bildiradi?",
  [('Направо можно', "O'ngga mumkin"), ('Движение во всех направлениях запрещено', "Barcha yo'nalishlarda harakatlanish taqiqlanadi"), ('Можно только развернуться', 'Faqat qayrilib olish mumkin')], 1,
  'Выключенная дополнительная секция означает запрет движения в направлении её стрелки. При красном основном сигнале ехать никуда нельзя.', "O'chiq qo'shimcha seksiya uning strelkasi yo'nalishida harakatlanishni taqiqlaydi. Asosiy qizil signalda hech qayerga yurish mumkin emas.", 'tl:r')
q(T, 'Можно ли начинать движение на жёлтый сигнал, если перед этим горел красный?', "Avval qizil yonib, keyin sariq yonsa, harakatni boshlash mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя, нужно дождаться зелёного', "Mumkin emas, yashilni kutish kerak"), ('Можно, если нет пешеходов', "Piyodalar bo'lmasa, mumkin")], 1,
  'Жёлтый сигнал запрещает движение. Трогаться можно только на зелёный.', "Sariq signal harakatlanishni taqiqlaydi. Faqat yashilda yurishni boshlash mumkin.", 'tl:y')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Пересечение равнозначных дорог', "Teng ahamiyatli yo'llar kesishmasi"), ('Светофорное регулирование', 'Svetofor bilan tartibga solish'), ('Железнодорожный переезд', "Temir yo'l kesishmasi")], 1,
  'Знак 1.8 предупреждает о перекрёстке, переходе или участке, движение на котором регулируется светофором.', "1.8 belgisi harakati svetofor bilan tartibga solinadigan chorraha, o'tish joyi yoki qism haqida ogohlantiradi.", 'sign:1.8')
q(T, 'Мигающий красный сигнал на железнодорожном переезде. Что он значит?', "Temir yo'l kesishmasidagi miltillovchi qizil signal nimani bildiradi?",
  [('Можно ехать осторожно', "Ehtiyotkorlik bilan yurish mumkin"), ('Движение через переезд запрещено', "Kesishmadan o'tish taqiqlangan"), ('Скоро откроется шлагбаум', 'Tez orada shlagbaum ochiladi')], 1,
  'Попеременно мигающие красные сигналы на переезде запрещают въезд на него.', "Kesishmadagi navbatma-navbat miltillovchi qizil signallar unga kirishni taqiqlaydi.", 'tl:rf', 'п. 118')

# ── разметка и знаки полос ──
T = 'marks'
q(T, 'Можно ли пересечь прерывистую линию, чтобы объехать стоящий автомобиль?', "Turgan avtomobilni aylanib o'tish uchun uzuq chiziqni kesib o'tish mumkinmi?",
  [('Можно, если это безопасно', "Xavfsiz bo'lsa, mumkin"), ('Нельзя', 'Mumkin emas'), ('Только днём', 'Faqat kunduzi')], 0,
  'Прерывистую линию можно пересекать для объезда, если манёвр безопасен и не мешает встречным.', "Manyovr xavfsiz bo'lsa va qarama-qarshi transportga xalaqit bermasa, aylanib o'tish uchun uzuq chiziqni kesib o'tish mumkin.", 'mk:broken')
q(T, 'Можно ли пересечь сплошную линию, чтобы объехать стоящий автомобиль?', "Turgan avtomobilni aylanib o'tish uchun yaxlit chiziqni kesib o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно, если включить аварийку', 'Avariya signalini yoqsangiz, mumkin')], 1,
  'Сплошную линию, разделяющую встречные потоки, пересекать нельзя, даже для объезда.', "Qarama-qarshi oqimlarni ajratuvchi yaxlit chiziqni aylanib o'tish uchun ham kesib o'tish mumkin emas.", 'mk:solid')
q(T, 'Где нужно остановиться перед перекрёстком, если есть стоп-линия и горит красный?', "Chorraha oldida stop-chiziq bo'lsa va qizil yonsa, qayerda to'xtash kerak?",
  [('Перед стоп-линией', 'Stop-chiziq oldida'), ('На пешеходном переходе', "Piyodalar o'tish joyida"), ('У самого светофора', 'Svetoforning yonida')], 0,
  'При запрещающем сигнале останавливаются перед стоп-линией, а без неё — перед пересекаемой проезжей частью, не создавая помех пешеходам.', "Taqiqlovchi signalda stop-chiziq oldida, u bo'lmasa — piyodalarga xalaqit bermasdan kesib o'tiladigan qatnov qismi oldida to'xtaladi.", 'mk:stop')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Стоп-линия: место остановки при запрещающем сигнале', "Stop-chiziq: taqiqlovchi signalda to'xtash joyi"), ('Движение без остановки запрещено', "To'xtamasdan harakatlanish taqiqlangan"), ('Пункт контроля', 'Nazorat punkti')], 0,
  'Знак 5.33 «Стоп-линия» показывает место остановки ТС при запрещающем сигнале светофора или регулировщика.', "5.33 «Stop-chiziq» belgisi svetofor yoki tartibga soluvchining taqiqlovchi signalida TV to'xtash joyini ko'rsatadi.", 'sign:5.33')

# ── скорость ──
T = 'speed'
q(T, 'Знак ограничения 40 км/ч, а за ним перекрёсток без других знаков. Действует ли ограничение после перекрёстка?', "40 km/soat cheklov belgisi, undan keyin boshqa belgisiz chorraha. Cheklov chorrahadan keyin amal qiladimi?",
  [('Да, до конца населённого пункта', 'Ha, aholi punktining oxirigacha'), ('Нет, зона действия знака заканчивается на ближайшем перекрёстке', "Yo'q, belgining amal qilish hududi eng yaqin chorrahada tugaydi"), ('Да, 1 км', 'Ha, 1 km')], 1,
  'Зона действия запрещающих знаков (кроме некоторых) — от места установки до ближайшего перекрёстка за ним, а в населённом пункте без перекрёстков — до его конца.', "Taqiqlovchi belgilarning (ba'zilaridan tashqari) amal qilish hududi — o'rnatilgan joydan undan keyingi eng yaqin chorrahagacha, chorrahasiz aholi punktida — uning oxirigacha.", 'sign:3.24')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Конец зоны ограничения максимальной скорости', 'Eng yuqori tezlik cheklangan hududning oxiri'), ('Рекомендуемая скорость 40 км/ч', 'Tavsiya etilgan tezlik 40 km/soat'), ('Минимальная скорость 40 км/ч', 'Eng kam tezlik 40 km/soat')], 0,
  'Знак 3.25 отменяет ограничение максимальной скорости, введённое знаком 3.24.', "3.25 belgisi 3.24 belgisi bilan kiritilgan eng yuqori tezlik cheklovini bekor qiladi.", 'sign:3.25')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Ограничение минимальной дистанции между ТС', "TVlar orasidagi eng kam masofa cheklovi"), ('Ограничение длины', 'Uzunlik cheklovi'), ('Конец пробки через 70 м', 'Tirbandlik 70 m dan keyin tugaydi')], 0,
  'Знак 3.16 запрещает двигаться с дистанцией до впереди идущего ТС меньше указанной.', "3.16 belgisi oldingi TVgacha ko'rsatilganidan kam masofada harakatlanishni taqiqlaydi.", 'sign:3.16')
q(T, 'Какова минимальная разрешённая скорость на автомагистрали?', "Avtomagistralda ruxsat etilgan eng kam tezlik qancha?",
  [('20 км/ч', '20 km/soat'), ('40 км/ч', '40 km/soat'), ('60 км/ч', '60 km/soat')], 1,
  'На автомагистралях запрещено движение ТС, скорость которых по технической характеристике или состоянию менее 40 км/ч.', "Avtomagistrallarda texnik tavsifi yoki holatiga ko'ra tezligi 40 km/soatdan past bo'lgan TVlarning harakatlanishi taqiqlanadi.", None, 'п. 121')
q(T, 'С какой скоростью можно ехать на электросамокате по тротуару?', "Elektrosamokatda trotuarda qanday tezlikda yurish mumkin?",
  [('Не более 10 км/ч', '10 km/soatdan oshmasligi'), ('Не более 20 км/ч', '20 km/soatdan oshmasligi'), ('Не более 25 км/ч', '25 km/soatdan oshmasligi')], 0,
  'На средствах индивидуальной мобильности по тротуару — не более 10 км/ч, у правого края проезжей части при отсутствии велодорожки — не более 20 км/ч.', "Shaxsiy harakatlanish vositalarida trotuarda — 10 km/soatdan, velosiped yo'lkasi bo'lmaganda qatnov qismining o'ng chetida — 20 km/soatdan oshmasligi kerak.", None, 'п. 122')
q(T, 'С какого возраста можно ездить на электросамокате вне жилых зон и парков?', "Elektrosamokatda turar joy hududlari va bog'lardan tashqarida necha yoshdan yurish mumkin?",
  [('С 10 лет', '10 yoshdan'), ('С 14 лет', '14 yoshdan'), ('С 18 лет', '18 yoshdan')], 1,
  'Лицам младше 14 лет запрещено пользоваться средствами индивидуальной мобильности вне жилых зон и парков.', "14 yoshdan kichik shaxslarga turar joy hududlari va bog'lardan tashqarida shaxsiy harakatlanish vositalaridan foydalanish taqiqlanadi.", None, 'п. 121')

# ── обгон ──
T = 'pass'
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Обгон грузовым автомобилям массой более 3,5 т запрещён', "3,5 t dan og'ir yuk avtomobillariga quvib o'tish taqiqlangan"), ('Обгон запрещён всем', "Hammaga quvib o'tish taqiqlangan"), ('Движение грузовых запрещено', 'Yuk avtomobillari harakati taqiqlangan')], 0,
  'Знак 3.22 запрещает обгон грузовым автомобилям с разрешённой максимальной массой более 3,5 т. Легковым обгон не запрещён.', "3.22 belgisi ruxsat etilgan eng katta massasi 3,5 t dan ortiq yuk avtomobillariga quvib o'tishni taqiqlaydi. Yengil avtomobillarga taqiqlanmaydi.", 'sign:3.22')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Конец зоны запрещения обгона', "Quvib o'tish taqiqlangan hududning oxiri"), ('Обгон запрещён', "Quvib o'tish taqiqlangan"), ('Конец всех ограничений', 'Barcha cheklovlarning oxiri')], 0,
  'Знак 3.21 отменяет запрет обгона, введённый знаком 3.20.', "3.21 belgisi 3.20 belgisi bilan kiritilgan quvib o'tish taqiqini bekor qiladi.", 'sign:3.21')
q(T, 'Можно ли обгонять на пешеходном переходе, если на нём нет пешеходов?', "Piyodalar o'tish joyida piyodalar bo'lmasa, quvib o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно только мотоцикл', 'Faqat mototsiklni mumkin')], 1,
  'Обгон на пешеходных переходах запрещён независимо от наличия пешеходов.', "Piyodalar o'tish joylarida piyodalar bor-yo'qligidan qat'i nazar quvib o'tish taqiqlanadi.", 'mk:zebra', 'п. 86')
q(T, 'Разрешён ли обгон в конце подъёма?', "Ko'tarilish oxirida quvib o'tishga ruxsat beriladimi?",
  [('Разрешён', 'Ruxsat'), ('Запрещён', 'Taqiqlangan'), ('Только по прерывистой линии', "Faqat uzuq chiziq bo'yicha")], 1,
  'Обгон запрещён в конце подъёма и на других участках с ограниченной видимостью.', "Ko'tarilish oxirida va ko'rinish cheklangan boshqa qismlarda quvib o'tish taqiqlanadi.", 'sign:1.14', 'п. 86')
q(T, 'Впереди идущий автомобиль подал сигнал поворота налево. Можно ли начинать его обгон?', "Oldingi avtomobil chapga burilish signalini berdi. Uni quvib o'tishni boshlash mumkinmi?",
  [('Можно слева', 'Chapdan mumkin'), ('Нельзя слева: обогнать его можно только справа, если это безопасно', "Chapdan mumkin emas: uni faqat o'ngdan, xavfsiz bo'lsa quvib o'tish mumkin"), ('Можно, посигналив', 'Signal chalib mumkin')], 1,
  'Нельзя начинать обгон слева ТС, которое подало сигнал поворота налево. Его обгоняют справа.', "Chapga burilish signalini bergan TVni chapdan quvib o'tishni boshlash mumkin emas. U o'ngdan quvib o'tiladi.")

# ── остановка и стоянка ──
T = 'stop'
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Стоянка запрещена по нечётным числам месяца', "Oyning toq kunlarida to'xtab turish taqiqlangan"), ('Стоянка запрещена по чётным числам', "Juft kunlarda to'xtab turish taqiqlangan"), ('Остановка запрещена', "To'xtash taqiqlangan")], 0,
  'Знак 3.29 с одной вертикальной чертой запрещает стоянку по нечётным числам месяца.', "Bitta vertikal chiziqli 3.29 belgisi oyning toq kunlarida to'xtab turishni taqiqlaydi.", 'sign:3.29')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Стоянка запрещена по нечётным числам', "Toq kunlarda to'xtab turish taqiqlangan"), ('Стоянка запрещена по чётным числам месяца', "Oyning juft kunlarida to'xtab turish taqiqlangan"), ('Две полосы для стоянки', "To'xtab turish uchun ikki bo'lak")], 1,
  'Знак 3.30 с двумя вертикальными чертами запрещает стоянку по чётным числам месяца.', "Ikki vertikal chiziqli 3.30 belgisi oyning juft kunlarida to'xtab turishni taqiqlaydi.", 'sign:3.30')
q(T, 'Можно ли остановиться на мосту для фото?', "Suratga olish uchun ko'prikda to'xtash mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно с аварийкой', 'Avariya signali bilan mumkin')], 1,
  'Остановка запрещена на мостах, путепроводах, эстакадах и под ними, а также в тоннелях.', "Ko'priklarda, yo'l o'tkazgichlarda, estakadalarda va ularning ostida, shuningdek tunnellarda to'xtash taqiqlanadi.")
q(T, 'Можно ли остановиться на ж/д переезде, чтобы высадить пассажира?', "Yo'lovchini tushirish uchun temir yo'l kesishmasida to'xtash mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно, если шлагбаум открыт', "Shlagbaum ochiq bo'lsa, mumkin")], 1,
  'Остановка на железнодорожных переездах запрещена.', "Temir yo'l kesishmalarida to'xtash taqiqlanadi.", 'sign:1.1')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Место стоянки легковых такси', "Yengil taksilar to'xtab turish joyi"), ('Остановка такси запрещена', "Taksi to'xtashi taqiqlangan"), ('Платная парковка', "Pullik to'xtash joyi")], 0,
  'Знак 5.14 обозначает место стоянки легковых такси. Другим ТС останавливаться там нельзя.', "5.14 belgisi yengil taksilar to'xtab turish joyini bildiradi. Boshqa TVlar u yerda to'xtay olmaydi.", 'sign:5.14')
q(T, 'Можно ли оставить автомобиль на стоянке на остановке автобуса вечером, когда автобусы уже не ходят?', "Avtobuslar qatnamaydigan kechki vaqtda avtomobilni avtobus bekatida qoldirish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя: у остановки и ближе 15 м от неё остановка запрещена', "Mumkin emas: bekatda va undan 15 m yaqinda to'xtash taqiqlangan"), ('Можно до утра', 'Ertalabgacha mumkin')], 1,
  'Остановка запрещена у остановок маршрутных ТС и ближе 15 м от них, независимо от времени.', "Yo'nalishli TV bekatlarida va ulardan 15 m yaqinda vaqtdan qat'i nazar to'xtash taqiqlanadi.", 'sign:5.12', 'п. 91')

# ── перекрёстки ──
T = 'cross'
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Примыкание второстепенной дороги справа', "O'ngdan ikkinchi darajali yo'lning tutashishi"), ('Примыкание второстепенной дороги слева', "Chapdan ikkinchi darajali yo'lning tutashishi"), ('Сужение дороги', "Yo'lning torayishi")], 0,
  'Знак 2.3.2: вы на главной, справа примыкает второстепенная дорога. Выезжающие с неё уступают вам.', "2.3.2 belgisi: siz asosiy yo'ldasiz, o'ngdan ikkinchi darajali yo'l tutashadi. Undan chiqayotganlar sizga yo'l beradi.", 'sign:2.3.2')
q(T, 'Вы на главной дороге, впереди знак 2.3.3. Кто уступает на примыкании?', "Siz asosiy yo'ldasiz, oldinda 2.3.3 belgisi. Tutashishda kim yo'l beradi?",
  [('Вы', 'Siz'), ('Водители, выезжающие со второстепенной дороги слева', "Chapdagi ikkinchi darajali yo'ldan chiqayotgan haydovchilar"), ('Тот, кто справа', "O'ngdagi")], 1,
  'Знак 2.3.3 — слева примыкает второстепенная дорога. Выезжающие с неё уступают ТС на главной.', "2.3.3 belgisi — chapdan ikkinchi darajali yo'l tutashadi. Undan chiqayotganlar asosiy yo'ldagi TVlarga yo'l beradi.", 'sign:2.3.3')
q(T, 'На перекрёстке равнозначных дорог вы поворачиваете налево, навстречу едет машина прямо. Кто уступает?', "Teng ahamiyatli yo'llar chorrahasida siz chapga burilyapsiz, qarshingizdan mashina to'g'riga ketyapti. Kim yo'l beradi?",
  [('Встречный', 'Qarshidagi'), ('Вы', 'Siz'), ('Кто первый подъехал', 'Kim birinchi yetib kelsa')], 1,
  'На нерегулируемом перекрёстке равнозначных дорог при повороте налево уступают встречным, движущимся прямо или направо.', "Teng ahamiyatli yo'llarning tartibga solinmaydigan chorrahasida chapga burilishda to'g'riga yoki o'ngga ketayotgan qarshidagilarga yo'l beriladi.", 'sign:1.6')
q(T, 'Трамвай и автомобиль на перекрёстке равнозначных дорог. Трамвай слева. Кто проезжает первым?', "Teng ahamiyatli yo'llar chorrahasida tramvay va avtomobil. Tramvay chapda. Kim birinchi o'tadi?",
  [('Автомобиль: трамвай слева', 'Avtomobil: tramvay chapda'), ('Трамвай: у него преимущество независимо от направления', "Tramvay: yo'nalishidan qat'i nazar unda ustunlik bor"), ('Кто быстрее', 'Tezrog\'i')], 1,
  'На перекрёстке равнозначных дорог трамвай имеет преимущество перед безрельсовыми ТС независимо от направления движения.', "Teng ahamiyatli yo'llar chorrahasida tramvay harakat yo'nalishidan qat'i nazar relssiz TVlardan ustun.", 'sign:1.6', 'п. 59')
q(T, 'Можно ли развернуться на перекрёстке, если стоит знак 3.18.2 «Поворот налево запрещён»?', "Chorrahada 3.18.2 «Chapga burilish taqiqlangan» belgisi bo'lsa, qayrilib olish mumkinmi?",
  [('Можно, знак разворот не запрещает', "Mumkin, belgi qayrilib olishni taqiqlamaydi"), ('Нельзя', 'Mumkin emas'), ('Только на зелёный', 'Faqat yashilda')], 0,
  'Знак 3.18.2 запрещает поворот налево, но не запрещает разворот, если он не запрещён другими знаками или правилами.', "3.18.2 belgisi chapga burilishni taqiqlaydi, lekin boshqa belgilar yoki qoidalar taqiqlamagan bo'lsa, qayrilib olishni taqiqlamaydi.", 'sign:3.18.2')
q(T, 'Что запрещает этот знак?', 'Bu belgi nimani taqiqlaydi?',
  [('Разворот', 'Qayrilib olishni'), ('Поворот налево', 'Chapga burilishni'), ('Движение задним ходом', 'Orqaga harakatlanishni')], 0,
  'Знак 3.19 «Разворот запрещён». Поворот налево при этом не запрещён.', "3.19 «Qayrilib olish taqiqlangan» belgisi. Bunda chapga burilish taqiqlanmaydi.", 'sign:3.19')
q(T, 'Куда можно ехать по этому знаку?', "Bu belgi bo'yicha qayerga yurish mumkin?",
  [('Направо или налево', "O'ngga yoki chapga"), ('Только прямо', "Faqat to'g'riga"), ('Только направо', "Faqat o'ngga")], 0,
  'Знак 4.1.6 разрешает движение только направо или налево. Разворот при повороте налево также разрешён.', "4.1.6 belgisi faqat o'ngga yoki chapga harakatlanishga ruxsat beradi. Chapga burilishda qayrilib olish ham ruxsat etiladi.", 'sign:4.1.6')
q(T, 'К вам приближается машина с включённым синим проблесковым маячком и сиреной. Ваши действия?', "Sizga ko'k miltillovchi chiroq va sirena yoqilgan mashina yaqinlashyapti. Harakatlaringiz?",
  [('Продолжать движение как обычно', 'Odatdagidek harakatni davom ettirish'), ('Уступить дорогу, обеспечив её беспрепятственный проезд', "Uning to'siqsiz o'tishini ta'minlab, yo'l berish"), ('Ускориться', 'Tezlashish')], 1,
  'Водители обязаны уступить дорогу ТС с включёнными синим проблесковым маячком и специальным звуковым сигналом.', "Haydovchilar ko'k miltillovchi chiroq va maxsus tovush signali yoqilgan TVlarga yo'l berishi shart.")
q(T, 'Можно ли выезжать на перекрёсток, если за ним пробка и вы встанете поперёк движения?', "Chorrahadan keyin tirbandlik bo'lsa va siz ko'ndalang harakatga to'siq bo'lsangiz, chorrahaga chiqish mumkinmi?",
  [('Можно на зелёный', 'Yashilda mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно с аварийкой', 'Avariya signali bilan mumkin')], 1,
  'Запрещено выезжать на перекрёсток, если образовался затор, который вынудит остановиться и создать помеху поперечному движению.', "Ko'ndalang harakatga to'siq bo'lib to'xtashga majbur qiladigan tirbandlik bo'lsa, chorrahaga chiqish taqiqlanadi.", 'sign:1.32')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Объезд препятствия слева', "To'siqni chapdan aylanib o'tish"), ('Объезд препятствия справа', "To'siqni o'ngdan aylanib o'tish"), ('Поворот направо', "O'ngga burilish")], 1,
  'Знак 4.2.2 разрешает объезд препятствия только справа.', "4.2.2 belgisi to'siqni faqat o'ngdan aylanib o'tishga ruxsat beradi.", 'sign:4.2.2')

# ── пешеходы, переезды, магистрали ──
T = 'rail'
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Пешеходный переход (место перехода)', "Piyodalar o'tish joyi (o'tish joyi)"), ('Пешеходная дорожка', "Piyodalar yo'lkasi"), ('Движение пешеходов запрещено', 'Piyodalar harakati taqiqlangan')], 0,
  'Знак 5.16.1 устанавливают непосредственно у пешеходного перехода.', "5.16.1 belgisi bevosita piyodalar o'tish joyi yonida o'rnatiladi.", 'sign:5.16.1')
q(T, 'Чем отличаются эти два знака: треугольный с пешеходом и синий квадратный с пешеходом?', "Piyodali uchburchak va piyodali ko'k kvadrat belgilari nimasi bilan farq qiladi?",
  [('Ничем', 'Hech nimasi bilan'), ('Треугольный предупреждает о переходе впереди, синий стоит прямо у перехода', "Uchburchak oldinda o'tish joyi borligini ogohlantiradi, ko'k esa bevosita o'tish joyida turadi"), ('Синий — для детей', "Ko'k — bolalar uchun")], 1,
  'Предупреждающий знак 1.20 ставят заранее перед переходом, информационный 5.16.1 — непосредственно на переходе.', "Ogohlantiruvchi 1.20 belgisi o'tish joyidan oldin, axborot 5.16.1 belgisi — bevosita o'tish joyida qo'yiladi.", 'sign:1.20')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Дети: участок у детского учреждения', "Bolalar: bolalar muassasasi yonidagi qism"), ('Пешеходный переход', "Piyodalar o'tish joyi"), ('Пешеходная зона', 'Piyodalar hududi')], 0,
  'Знак 1.21 «Дети» предупреждает об участке у школ, детсадов, площадок, где могут появиться дети. Рядом со школой и детсадом действует ограничение 30 км/ч.', "1.21 «Bolalar» belgisi maktab, bog'cha, maydonchalar yonidagi bolalar chiqishi mumkin bo'lgan qism haqida ogohlantiradi. Maktab va bog'cha yonida 30 km/soat cheklov amal qiladi.", 'sign:1.21', 'п. 78')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Однопутная железная дорога', "Bir izli temir yo'l"), ('Перекрёсток', 'Chorraha'), ('Въезд запрещён', 'Kirish taqiqlangan')], 0,
  'Знак 1.3.1 ставят непосредственно перед переездом без шлагбаума через однопутную железную дорогу.', "1.3.1 belgisi bir izli temir yo'l orqali shlagbaumsiz kesishma oldida bevosita qo'yiladi.", 'sign:1.3.1')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Приближение к железнодорожному переезду', "Temir yo'l kesishmasiga yaqinlashish"), ('Конец дороги', "Yo'lning oxiri"), ('Ограждение ремонтных работ', "Ta'mirlash ishlari to'sig'i")], 0,
  'Знаки 1.4.1–1.4.6 с красными полосами предупреждают о приближении к железнодорожному переезду.', "Qizil yo'lakli 1.4.1–1.4.6 belgilari temir yo'l kesishmasiga yaqinlashish haqida ogohlantiradi.", 'sign:1.4.1')
q(T, 'Пешеходы на регулируемом переходе не успели закончить переход, а вам включился зелёный. Что делать?', "Tartibga solinadigan o'tish joyida piyodalar o'tib ulgurmadi, sizga esa yashil yondi. Nima qilish kerak?",
  [('Ехать, у вас зелёный', 'Yurish, sizda yashil'), ('Дать им закончить переход', "Ularga o'tishni tugatish imkonini berish"), ('Посигналить', 'Signal chalish')], 1,
  'При включении разрешающего сигнала водитель должен дать возможность закончить переход пешеходам, находящимся на проезжей части.', "Ruxsat beruvchi signal yonganda haydovchi qatnov qismidagi piyodalarga o'tishni tugatish imkonini berishi kerak.", 'tl:g')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Движение пешеходов запрещено', 'Piyodalar harakati taqiqlangan'), ('Пешеходная дорожка', "Piyodalar yo'lkasi"), ('Пешеходный переход', "Piyodalar o'tish joyi")], 0,
  'Знак 3.10 запрещает движение пешеходов. На ТС он не распространяется.', "3.10 belgisi piyodalar harakatini taqiqlaydi. U TVlarga taalluqli emas.", 'sign:3.10')
q(T, 'Можно ли ехать на автомобиле по дорожке с этим знаком?', "Bu belgi bor yo'lkada avtomobilda yurish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя: это велосипедная дорожка', "Mumkin emas: bu velosiped yo'lkasi"), ('Можно в выходные', 'Dam olish kunlari mumkin')], 1,
  'Знак 4.5 «Велосипедная дорожка»: разрешено движение только на велосипедах (и пешеходам при отсутствии тротуара).', "4.5 «Velosiped yo'lkasi» belgisi: faqat velosipedda (trotuar bo'lmasa piyodalarga ham) harakatlanish ruxsat etiladi.", 'sign:4.5')
q(T, 'Можно ли ехать на электросамокате по проезжей части, если рядом есть велодорожка?', "Yonida velosiped yo'lkasi bo'lsa, elektrosamokatda qatnov qismidan yurish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Только ночью', 'Faqat kechasi')], 1,
  'При наличии велодорожки движение на средствах индивидуальной мобильности по проезжей части запрещено.', "Velosiped yo'lkasi bo'lsa, shaxsiy harakatlanish vositalarida qatnov qismidan yurish taqiqlanadi.", 'sign:4.5', 'п. 121')
q(T, 'Можно ли разворачиваться через разрыв разделительной полосы на автомагистрали?', "Avtomagistralda ajratuvchi bo'lakdagi uzilish orqali qayrilib olish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно, если нет машин', "Mashinalar bo'lmasa, mumkin")], 1,
  'На автомагистралях запрещены разворот и въезд в технологические разрывы разделительной полосы, а также задний ход.', "Avtomagistrallarda qayrilib olish, ajratuvchi bo'lakning texnologik uzilishlariga kirish va orqaga yurish taqiqlanadi.", None, 'п. 121')

# ── свет, сигналы, перевозки ──
T = 'tow'
q(T, 'В каком случае нужно включать аварийную сигнализацию?', "Avariya signalizatsiyasini qachon yoqish kerak?",
  [('При вынужденной остановке там, где остановка запрещена, и при ДТП', "Majburan to'xtash taqiqlangan joyda to'xtaganda va YTHda"), ('При парковке у магазина', "Do'kon yonida to'xtab turganda"), ('При обгоне', "Quvib o'tishda")], 0,
  'Аварийную сигнализацию включают при ДТП, вынужденной остановке в запрещённом месте, ослеплении светом фар, при буксировке (на буксируемом ТС) и т. п.', "Avariya signalizatsiyasi YTHda, taqiqlangan joyda majburan to'xtaganda, faralar ko'zni qamashtirganda, shatakka olishda (shatakdagi TVda) va h.k. yoqiladi.")
q(T, 'Вас ослепил свет фар встречного автомобиля. Что делать?', "Qarshidagi avtomobil faralari ko'zingizni qamashtirdi. Nima qilish kerak?",
  [('Включить дальний в ответ', "Javoban uzoq yorug'likni yoqish"), ('Включить аварийку и, не меняя полосы, снизить скорость и остановиться', "Avariya signalini yoqib, bo'lakni o'zgartirmay tezlikni pasaytirib to'xtash"), ('Резко свернуть на обочину', "Keskin yo'l chetiga burilish")], 1,
  'При ослеплении водитель включает аварийную сигнализацию и, не меняя полосу, снижает скорость и останавливается.', "Ko'z qamashganda haydovchi avariya signalizatsiyasini yoqadi va bo'lakni o'zgartirmay tezlikni pasaytirib to'xtaydi.")
q(T, 'Какие внешние световые приборы должны быть включены у буксируемого автомобиля?', "Shatakka olinayotgan avtomobilda qanday tashqi yoritish asboblari yoqilgan bo'lishi kerak?",
  [('Аварийная сигнализация (а в темноте ещё и габариты)', "Avariya signalizatsiyasi (qorong'ida yana gabarit chiroqlari)"), ('Дальний свет', "Uzoq yorug'lik"), ('Ничего', 'Hech narsa')], 0,
  'На буксируемом ТС включают аварийную сигнализацию, а в тёмное время или при плохой видимости — также габаритные огни.', "Shatakdagi TVda avariya signalizatsiyasi, qorong'i vaqtda yoki yomon ko'rinishda — gabarit chiroqlari ham yoqiladi.")
q(T, 'Какая максимальная длина автопоезда при буксировке?', "Shatakka olishda avtopoyezdning eng katta uzunligi qancha?",
  [('12 м', '12 m'), ('20 м', '20 m'), ('25 м', '25 m')], 1,
  'Буксировка запрещена, если общая длина сцепки (поезда) превышает 20 м.', "Bog'lanishning (poyezdning) umumiy uzunligi 20 m dan oshsa, shatakka olish taqiqlanadi.", None, 'п. 145')
q(T, 'Можно ли буксировать мотоцикл на гибкой сцепке по гололёду?', "Mototsiklni muzlagan yo'lda egiluvchan bog'lanishda shatakka olish mumkinmi?",
  [('Можно', 'Mumkin'), ('Запрещено', 'Taqiqlangan'), ('Можно днём', 'Kunduzi mumkin')], 1,
  'Буксировка мотоциклов на гибкой сцепке на скользкой дороге запрещена.', "Sirpanchiq yo'lda mototsikllarni egiluvchan bog'lanishda shatakka olish taqiqlanadi.", None, 'п. 145')
q(T, 'Можно ли буксировать сразу два автомобиля?', "Bir vaqtda ikkita avtomobilni shatakka olish mumkinmi?",
  [('Можно', 'Mumkin'), ('Запрещено', 'Taqiqlangan'), ('Можно на жёсткой сцепке', "Qattiq bog'lanishda mumkin")], 1,
  'Запрещена буксировка двух и более ТС одновременно.', "Bir vaqtda ikki va undan ortiq TVni shatakka olish taqiqlanadi.", None, 'п. 145')
q(T, 'Какой должна быть высота борта кузова грузовика для перевозки людей?', "Odam tashish uchun yuk mashinasi kuzovi bortining balandligi qancha bo'lishi kerak?",
  [('Не менее 0,8 м', 'Kamida 0,8 m'), ('Не менее 1,3 м', 'Kamida 1,3 m'), ('Не менее 2 м', 'Kamida 2 m')], 1,
  'Кузов для перевозки людей оборудуют бортами высотой не менее 1,3 м и сиденьями на высоте 0,3–0,5 м от пола.', "Odam tashish uchun kuzov kamida 1,3 m balandlikdagi bortlar va poldan 0,3–0,5 m balandlikdagi o'rindiqlar bilan jihozlanadi.", None, 'п. 153')
q(T, 'Какая категория нужна, чтобы перевозить в кузове грузовика более 8 человек?', "Yuk mashinasi kuzovida 8 kishidan ortiq tashish uchun qaysi toifa kerak?",
  [('«C»', '«C»'), ('«D»', '«D»'), ('«BE»', '«BE»')], 1,
  'Если в кузове перевозят более 8 человек, водителю нужна категория «D».', "Kuzovda 8 kishidan ortiq tashilsa, haydovchiga «D» toifasi kerak.", None, 'п. 152')
q(T, 'При какой ширине транспортное средство считается крупногабаритным и требует согласования?', "TV qanday kenglikda katta gabaritli hisoblanadi va kelishuvni talab qiladi?",
  [('Более 2,0 м', '2,0 m dan ortiq'), ('Более 2,55 м', '2,55 m dan ortiq'), ('Более 3,5 м', '3,5 m dan ortiq')], 1,
  'Согласование с ДЙҲХХ требуется при ширине более 2,55 м (рефрижераторы — 2,6 м), высоте более 4 м, длине одиночного ТС более 12 м, автопоезда — более 20 м.', "Kenglik 2,55 m dan (refrijeratorlar — 2,6 m), balandlik 4 m dan, yakka TV uzunligi 12 m dan, avtopoyezd — 20 m dan oshsa, DYHXX bilan kelishish talab qilinadi.", None, 'п. 164')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Подача звукового сигнала запрещена', 'Tovush signali berish taqiqlangan'), ('Громкая музыка запрещена', 'Baland musiqa taqiqlangan'), ('Зона тишины для пешеходов', 'Piyodalar uchun sokinlik hududi')], 0,
  'Знак 3.26 запрещает звуковой сигнал, кроме случаев, когда без него не избежать ДТП.', "3.26 belgisi tovush signalini taqiqlaydi, usiz YTHdan qochib bo'lmaydigan holatlar bundan mustasno.", 'sign:3.26')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Ограничение ширины', 'Kenglik cheklangan'), ('Ограничение высоты', 'Balandlik cheklangan'), ('Ограничение массы', 'Vazn cheklangan')], 0,
  'Знак 3.14 запрещает движение ТС, габаритная ширина которых (с грузом или без) больше указанной.', "3.14 belgisi gabarit kengligi (yuk bilan yoki yuksiz) ko'rsatilganidan katta bo'lgan TVlarning harakatlanishini taqiqlaydi.", 'sign:3.14')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Ограничение высоты', 'Balandlik cheklangan'), ('Ограничение ширины', 'Kenglik cheklangan'), ('Минимальная дистанция', 'Eng kam masofa')], 0,
  'Знак 3.13 запрещает движение ТС, габаритная высота которых больше указанной.', "3.13 belgisi gabarit balandligi ko'rsatilganidan katta bo'lgan TVlarning harakatlanishini taqiqlaydi.", 'sign:3.13')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Движение грузовых автомобилей запрещено', 'Yuk avtomobillarining harakatlanishi taqiqlangan'), ('Обгон грузовым запрещён', "Yuk avtomobillariga quvib o'tish taqiqlangan"), ('Стоянка грузовиков', "Yuk mashinalari to'xtab turish joyi")], 0,
  'Знак 3.4 запрещает движение грузовых автомобилей (если на знаке не указана масса — с разрешённой максимальной массой более 3,5 т).', "3.4 belgisi yuk avtomobillarining (belgida massa ko'rsatilmagan bo'lsa — ruxsat etilgan eng katta massasi 3,5 t dan ortiq) harakatlanishini taqiqlaydi.", 'sign:3.4')

# ── обязанности ──
T = 'duty'
q(T, 'Можно ли перевозить ребёнка 10 лет на переднем сиденье без удерживающего устройства?', "10 yoshli bolani oldingi o'rindiqda ushlab turuvchi moslamasiz tashish mumkinmi?",
  [('Можно, пристегнув ремнём', 'Kamar bilan bog\'lab, mumkin'), ('Нельзя: детей 7–12 лет перевозят с удерживающим устройством', "Mumkin emas: 7–12 yoshli bolalar ushlab turuvchi moslama bilan tashiladi"), ('Можно днём', 'Kunduzi mumkin')], 1,
  'Детей до 7 лет перевозят в детском кресле, детей 7–12 лет — с использованием детского удерживающего устройства.', "7 yoshgacha bolalar bolalar o'rindig'ida, 7–12 yoshli bolalar — bolalar ushlab turuvchi moslamasidan foydalanib tashiladi.", None, 'п. 9')
q(T, 'Должны ли пассажиры на заднем сиденье пристёгиваться?', "Orqa o'rindiqdagi yo'lovchilar kamar taqishi shartmi?",
  [('Нет', "Yo'q"), ('Да', 'Ha'), ('Только за городом', 'Faqat shahardan tashqarida')], 1,
  'Пассажиры на заднем сиденье, оборудованном ремнями, тоже обязаны пристёгиваться.', "Kamarlar bilan jihozlangan orqa o'rindiqdagi yo'lovchilar ham kamar taqishi shart.", None, 'п. 9')
q(T, 'Можно ли смотреть видео на экране за рулём во время движения?', "Harakat paytida rulda ekranda video ko'rish mumkinmi?",
  [('Можно, если экран встроенный', "Ekran o'rnatilgan bo'lsa, mumkin"), ('Запрещено', 'Taqiqlangan'), ('Можно в пробке', 'Tirbandlikda mumkin')], 1,
  'Водителю запрещено во время движения смотреть видео и телепередачи.', "Haydovchiga harakat paytida video va teleko'rsatuvlarni ko'rish taqiqlanadi.", None, 'п. 12')
q(T, 'Можно ли управлять автомобилем, приняв лекарство, которое снижает внимание и реакцию?', "Diqqat va reaksiyani pasaytiruvchi dori ichib avtomobil boshqarish mumkinmi?",
  [('Можно', 'Mumkin'), ('Запрещено', 'Taqiqlangan'), ('Можно, если ехать медленно', 'Sekin yursangiz, mumkin')], 1,
  'Запрещено управлять ТС под воздействием лекарств, ухудшающих реакцию и внимание.', "Reaksiya va diqqatni yomonlashtiradigan dorilar ta'sirida TV boshqarish taqiqlanadi.", None, 'п. 12')
q(T, 'Кто должен уступить: водитель, выезжающий с АЗС, или автомобиль на дороге?', "Kim yo'l berishi kerak: YoQSHdan chiqayotgan haydovchimi yoki yo'ldagi avtomobilmi?",
  [('Водитель на дороге', "Yo'ldagi haydovchi"), ('Выезжающий с АЗС', 'YoQSHdan chiqayotgan'), ('Тот, кто справа', "O'ngdagi")], 1,
  'АЗС — прилегающая территория. Выезжающий с неё уступает всем участникам движения на дороге.', "YoQSH — tutash hudud. Undan chiqayotgan yo'ldagi barcha harakat qatnashchilariga yo'l beradi.", None, 'п. 6')
q(T, 'Обязан ли водитель останавливаться по требованию сотрудника ДПС?', "Haydovchi YPX xodimining talabi bilan to'xtashi shartmi?",
  [('Да, и предъявить документы', "Ha, va hujjatlarni ko'rsatishi"), ('Нет', "Yo'q"), ('Только днём', 'Faqat kunduzi')], 0,
  'Водитель обязан выполнять законные требования сотрудников ОВД, в том числе остановиться и передать документы для проверки.', "Haydovchi IIO xodimlarining qonuniy talablarini, jumladan to'xtash va tekshirish uchun hujjatlarni topshirishni bajarishi shart.", None, 'п. 7')

# ── техсостояние ──
T = 'tech'
q(T, 'Какой люфт рулевого управления допускается для автобусов (M2, M3)?', "Avtobuslar (M2, M3) uchun rul boshqaruvining qanday lyufti ruxsat etiladi?",
  [('10°', '10°'), ('20°', '20°'), ('25°', '25°')], 1,
  'Для M2, M3 и N1 допустимый суммарный люфт — не более 20°.', "M2, M3 va N1 uchun ruxsat etilgan umumiy lyuft — 20° dan oshmasligi kerak.", None, 'Прил. 3, п. 2.1')
q(T, 'Какой люфт рулевого управления допускается для тяжёлых грузовиков (N2, N3)?', "Og'ir yuk mashinalari (N2, N3) uchun rulning qanday lyufti ruxsat etiladi?",
  [('10°', '10°'), ('20°', '20°'), ('25°', '25°')], 2,
  'Для N2 и N3 допустимый суммарный люфт — не более 25°.', "N2 va N3 uchun ruxsat etilgan umumiy lyuft — 25° dan oshmasligi kerak.", None, 'Прил. 3, п. 2.1')
q(T, 'На каком уклоне стояночный тормоз должен удерживать грузовые автомобили и автопоезда?', "Turgan joy tormozi yuk avtomobillari va avtopoyezdlarni qanday qiyalikda ushlab turishi kerak?",
  [('До 16%', '16% gacha'), ('До 25%', '25% gacha'), ('До 31%', '31% gacha')], 2,
  'Грузовые автомобили и автопоезда — на уклоне до 31%.', "Yuk avtomobillari va avtopoyezdlar — 31% gacha qiyalikda.", None, 'Прил. 3, п. 1.6')
q(T, 'Можно ли ездить с неработающим манометром пневматического тормозного привода?', "Pnevmatik tormoz yuritmasining manometri ishlamasa, yurish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно летом', 'Yozda mumkin')], 1,
  'Неработающий манометр пневматического или пневмогидравлического тормозного привода — неисправность, при которой эксплуатация запрещена.', "Pnevmatik yoki pnevmogidravlik tormoz yuritmasi manometrining ishlamasligi — foydalanish taqiqlangan nosozlik.", None, 'Прил. 3, п. 1.5')
q(T, 'Что делать, если в пути возникла неисправность, при которой эксплуатация запрещена, но можно доехать?', "Yo'lda foydalanish taqiqlangan, lekin yetib borish mumkin bo'lgan nosozlik paydo bo'lsa, nima qilish kerak?",
  [('Продолжать ездить как обычно', 'Odatdagidek yurishni davom ettirish'), ('Устранить на месте, а если нельзя — следовать к месту ремонта с соблюдением мер предосторожности', "Joyida bartaraf etish, iloji bo'lmasa — ehtiyot choralariga rioya qilib ta'mirlash joyiga borish"), ('Бросить машину', 'Mashinani tashlab ketish')], 1,
  'При неисправности водитель устраняет её на месте, а если это невозможно — едет к месту стоянки или ремонта, соблюдая меры предосторожности. Исключение — тормоза, рулевое, фары в темноте и стеклоочиститель в дождь: с ними ехать нельзя.', "Nosozlikda haydovchi uni joyida bartaraf etadi, iloji bo'lmasa — ehtiyot choralariga rioya qilib to'xtab turish yoki ta'mirlash joyiga boradi. Istisno — tormoz, rul, qorong'ida faralar va yomg'irda oyna tozalagich: ular bilan yurish mumkin emas.")

# ── первая помощь ──
T = 'aid'
q(T, 'По какому номеру вызвать полицию?', 'Politsiyani qaysi raqam orqali chaqirish mumkin?',
  [('101', '101'), ('102', '102'), ('103', '103')], 1, 'Полиция — 102.', "Politsiya — 102.")
q(T, 'По какому номеру вызвать пожарную службу?', "Yong'in xizmatini qaysi raqam orqali chaqirish mumkin?",
  [('101', '101'), ('102', '102'), ('103', '103')], 0, 'Пожарная служба — 101.', "Yong'in xizmati — 101.")
q(T, 'Что первым делом проверить у пострадавшего без сознания?', "Hushsiz jabrlanuvchida birinchi navbatda nimani tekshirish kerak?",
  [('Есть ли у него документы', 'Hujjatlari bormi'), ('Дышит ли он', 'Nafas olyaptimi'), ('Цвет одежды', 'Kiyim rangi')], 1,
  'Сначала убеждаются в безопасности места, затем проверяют сознание и дыхание (не дольше 10 секунд) и вызывают 103.', "Avval joy xavfsizligiga ishonch hosil qilinadi, so'ng hush va nafas tekshiriladi (10 soniyadan ko'p emas) va 103 chaqiriladi.")
q(T, 'Как часто нужно ослаблять или контролировать наложенный жгут?', "Qo'yilgan jgutni qanday nazorat qilish kerak?",
  [('Не трогать до приезда врачей и записать время наложения', "Shifokorlar kelguncha tegmaslik va qo'yilgan vaqtni yozib qo'yish"), ('Каждые 5 минут снимать', 'Har 5 daqiqada yechish'), ('Снять через 10 минут', '10 daqiqadan keyin yechish')], 0,
  'Время наложения жгута обязательно записывают и передают врачам. Самовольно снимать жгут не нужно: им занимаются медики.', "Jgut qo'yilgan vaqt albatta yozib qo'yiladi va shifokorlarga topshiriladi. Jgutni o'zboshimchalik bilan yechish shart emas: bu bilan shifokorlar shug'ullanadi.")
q(T, 'Пострадавший в сознании, жалуется на боль в шее после ДТП. Что делать?', "YTHdan keyin hushidagi jabrlanuvchi bo'ynidagi og'riqdan shikoyat qilyapti. Nima qilish kerak?",
  [('Помочь ему встать', "Turishga yordam berish"), ('Не двигать его, фиксировать голову и шею, вызвать 103', "Uni qimirlatmaslik, bosh va bo'ynini mahkamlash, 103 chaqirish"), ('Дать обезболивающее', "Og'riq qoldiruvchi berish")], 1,
  'При подозрении на травму шеи и позвоночника пострадавшего не перемещают, удерживают голову и шею неподвижно до приезда врачей.', "Bo'yin va umurtqa jarohatiga gumon bo'lsa, jabrlanuvchi siljitilmaydi, shifokorlar kelguncha bosh va bo'yin qimirlamaydigan holda ushlab turiladi.")
q(T, 'Чем закрыть рану, если нет бинта?', "Bint bo'lmasa, jarohatni nima bilan yopish mumkin?",
  [('Чистой тканью', 'Toza mato bilan'), ('Землёй', 'Tuproq bilan'), ('Ничем', 'Hech narsa bilan')], 0,
  'При отсутствии бинта используют любую чистую ткань. Нельзя засыпать рану чем-либо.', "Bint bo'lmasa, istalgan toza matodan foydalaniladi. Jarohatga biror narsa sepish mumkin emas.")
q(T, 'Что нельзя делать при обморожении?', "Sovuq urganda nima qilish mumkin emas?",
  [('Растирать снегом', 'Qor bilan ishqalash'), ('Укрыть и согреть в тёплом помещении', "Yopib, iliq xonada isitish"), ('Дать тёплое питьё', 'Iliq ichimlik berish')], 0,
  'Обмороженные участки нельзя растирать снегом: это травмирует кожу. Человека согревают постепенно, дают тёплое питьё.', "Sovuq urgan joylarni qor bilan ishqalash mumkin emas: bu terini shikastlaydi. Odam asta-sekin isitiladi, iliq ichimlik beriladi.")
