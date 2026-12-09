# -*- coding: utf-8 -*-
# Порция 4: остановка, перекрёстки, разметка, переезды, автомагистрали, жилые зоны,
# световые приборы, буксировка, учебная езда, перевозки, опознавательные знаки.
# Сверено с текстом ПДД РУз (lex.uz/docs/5953883).
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))
YES, NO = ('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas')

# ── остановка и стоянка ──
T = 'stop'
q(T, 'Где в населённом пункте разрешена стоянка на левой стороне дороги?', "Aholi punktida yo'lning chap tomonida qayerda to'xtab turishga ruxsat beriladi?",
  [('На дорогах с односторонним движением и на двухполосных без трамвайных путей посередине', "Bir tomonlama harakatli yo'llarda va o'rtasida tramvay yo'li bo'lmagan ikki bo'lakli yo'llarda"), ('На любой дороге', "Har qanday yo'lda"), ('Нигде', 'Hech qayerda')], 0,
  'Слева стоять можно в населённых пунктах на дорогах с односторонним движением и на двухполосных дорогах без трамвайных путей посередине.', "Chap tomonda aholi punktlarida bir tomonlama harakatli yo'llarda va o'rtasida tramvay yo'li bo'lmagan ikki bo'lakli yo'llarda turish mumkin.", 'sign:5.5', 'п. 88')
q(T, 'Грузовик массой более 3,5 т на дороге с односторонним движением. Зачем ему можно остановиться у левого края?', "Bir tomonlama harakatli yo'ldagi 3,5 t dan ortiq yuk avtomobili. U chap chetda nima uchun to'xtashi mumkin?",
  [('Только для погрузки или разгрузки', 'Faqat yuk ortish yoki tushirish uchun'), ('Для ночёвки', 'Tunash uchun'), ('Для любой стоянки', "Har qanday to'xtab turish uchun")], 0,
  'Грузовики разрешённой массой более 3,5 т на левой стороне односторонних дорог могут останавливаться только для погрузки и разгрузки.', "Ruxsat etilgan massasi 3,5 t dan ortiq yuk avtomobillari bir tomonlama yo'llarning chap tomonida faqat yuk ortish va tushirish uchun to'xtashi mumkin.", None, 'п. 88')
q(T, 'Какие ТС можно ставить у края проезжей части в два ряда?', "Qatnov qismi chetida qanday TVni ikki qator qilib qo'yish mumkin?",
  [('Только двухколёсные без бокового прицепа', "Faqat yon tirkamasiz ikki g'ildirakli TV"), ('Легковые автомобили', 'Yengil avtomobillar'), ('Любые на 5 минут', 'Har qanday TV 5 daqiqaga')], 0,
  'В два ряда допускается ставить только двухколёсные ТС без бокового прицепа.', "Ikki qator qilib faqat yon tirkamasiz ikki g'ildirakli TV qo'yilishi mumkin.", None, 'п. 89')
q(T, 'Можно ли поставить легковой автомобиль на тротуаре у края проезжей части?', "Yengil avtomobilni qatnov qismi chetidagi trotuarga qo'yish mumkinmi?",
  [('Можно всегда', 'Doim mumkin'), ('Только там, где стоит знак 5.15 с табличкой о способе постановки', "Faqat qo'yish usuli lavhasi bilan 5.15 belgisi bor joyda"), ('Нельзя никогда', 'Hech qachon mumkin emas')], 1,
  'На тротуаре у края проезжей части могут стоять легковые автомобили, мотоциклы, мопеды и велосипеды только в местах со знаком 5.15 и табличками 7.6.x.', "Qatnov qismi chetidagi trotuarda yengil avtomobillar, mototsikl, moped va velosipedlar faqat 5.15 belgisi va 7.6.x lavhalari bor joylarda turishi mumkin.", 'sign:5.15', 'п. 89')
q(T, 'Можно ли остановиться в тоннеле?', "Tunnelda to'xtash mumkinmi?", [YES, NO, ('Только с аварийкой', 'Faqat avariya signali bilan')], 1,
  'Остановка в тоннелях запрещена.', "Tunnellarda to'xtash taqiqlanadi.", 'sign:1.29', 'п. 91')
q(T, 'Можно ли остановиться на трамвайных путях, чтобы высадить пассажира?', "Yo'lovchini tushirish uchun tramvay yo'lida to'xtash mumkinmi?", [YES, NO, ('Если трамвая не видно', "Tramvay ko'rinmasa")], 1,
  'Остановка на трамвайных путях запрещена.', "Tramvay yo'lida to'xtash taqiqlanadi.", None, 'п. 91')
q(T, 'Можно ли остановиться под мостом или эстакадой?', "Ko'prik yoki estakada ostida to'xtash mumkinmi?", [('Можно всегда', 'Doim mumkin'), ('Нельзя, кроме специально разрешённых мест', "Maxsus ruxsat etilgan joylardan tashqari mumkin emas"), ('Только ночью', 'Faqat tunda')], 1,
  'Под мостами остановка запрещена, кроме мест, где она специально разрешена.', "Ko'priklar ostida maxsus ruxsat etilgan joylardan tashqari to'xtash taqiqlanadi.", None, 'п. 91')
q(T, 'Ближе скольких метров до пересечения с велосипедной дорожкой запрещена остановка?', "Velosiped yo'lkasi bilan kesishmaga necha metrdan yaqinroqda to'xtash taqiqlanadi?",
  [('5 м', '5 m'), ('10 м', '10 m'), ('25 м', '25 m')], 1,
  'Остановка запрещена ближе 10 м до пешеходного перехода и до велосипедной дорожки.', "Piyodalar o'tish joyi va velosiped yo'lkasiga 10 m dan yaqinroqda to'xtash taqiqlanadi.", 'sign:1.22', 'п. 91')
q(T, 'Можно ли остановиться на полосе для велосипедистов?', "Velosipedchilar bo'lagida to'xtash mumkinmi?", [YES, NO, ('На 5 минут', '5 daqiqaga')], 1,
  'Остановка на велосипедной полосе запрещена.', "Velosiped bo'lagida to'xtash taqiqlanadi.", None, 'п. 91')
q(T, 'Можно ли вне населённого пункта поставить машину на стоянку на проезжей части дороги со знаком «Главная дорога»?', "Aholi punktidan tashqarida «Asosiy yo'l» belgisi bor yo'lning qatnov qismida mashinani to'xtatib qo'yish mumkinmi?",
  [YES, NO, ('Можно днём', 'Kunduzi mumkin')], 1,
  'Стоянка запрещена вне населённых пунктов на проезжей части дорог, обозначенных знаком 2.1.', "Aholi punktlaridan tashqarida 2.1 belgisi bilan belgilangan yo'llarning qatnov qismida to'xtab turish taqiqlanadi.", 'sign:2.1', 'п. 92')
q(T, 'Машина сломалась там, где остановка запрещена. Что делать?', "Mashina to'xtash taqiqlangan joyda buzildi. Nima qilish kerak?",
  [('Оставить и уйти', 'Qoldirib ketish'), ('Принять меры, чтобы как можно скорее убрать машину с этого места', "Mashinani bu joydan imkon qadar tezroq olib ketish choralarini ko'rish"), ('Ждать до утра', 'Ertalabgacha kutish')], 1,
  'При вынужденной остановке в запрещённом месте водитель обязан принять меры, чтобы убрать ТС оттуда.', "Taqiqlangan joyda majburiy to'xtaganda haydovchi TVni u yerdan olib ketish choralarini ko'rishi shart.", None, 'п. 93')
q(T, 'Можно ли открыть дверь, если сзади подъезжает велосипедист?', "Orqadan velosipedchi kelayotgan bo'lsa, eshikni ochish mumkinmi?",
  [YES, ('Нельзя: открывать двери можно, только если это не создаёт помех и опасности', "Mumkin emas: eshikni faqat xalaqit va xavf tug'dirmasa ochish mumkin"), ('Можно, если быстро', 'Tez bo\'lsa, mumkin')], 1,
  'Запрещено открывать двери ТС, если это создаёт помехи или опасность другим участникам движения.', "Boshqa harakat ishtirokchilariga xalaqit yoki xavf tug'dirsa, TV eshiklarini ochish taqiqlanadi.", None, 'п. 94')
q(T, 'Что нужно сделать, прежде чем выйти из машины?', "Mashinadan chiqishdan oldin nima qilish kerak?",
  [('Принять меры, исключающие самопроизвольное движение машины', "Mashinaning o'z-o'zidan harakatlanishini istisno qiluvchi choralar ko'rish"), ('Включить фары', 'Faralarni yoqish'), ('Посигналить', 'Signal chalish')], 0,
  'Водитель может покинуть своё место только после того, как принял меры против самопроизвольного движения ТС.', "Haydovchi TVning o'z-o'zidan harakatlanishiga qarshi choralar ko'rgandan keyingina joyini tark etishi mumkin.", None, 'п. 95')
q(T, 'Что означает жёлтая сплошная линия у края проезжей части?', "Qatnov qismi chetidagi sariq yaxlit chiziq nimani bildiradi?",
  [('Остановка запрещена', "To'xtash taqiqlanadi"), ('Край автомагистрали', 'Avtomagistral cheti'), ('Место для такси', 'Taksi joyi')], 0,
  'Разметка 1.4 (жёлтая сплошная у края проезжей части) запрещает остановку. Может дополнять знак 3.27.', "1.4 chizig'i (qatnov qismi chetidagi sariq yaxlit) to'xtashni taqiqlaydi. 3.27 belgisini to'ldirishi mumkin.", 'mk:yellow', 'Прил. 2')
q(T, 'Что обозначает такая жёлтая зигзагообразная разметка?', "Bunday sariq zigzag chiziq nimani bildiradi?",
  [('Остановку маршрутных ТС и стоянку такси', "Yo'nalishli TV bekati va taksi to'xtab turish joyi"), ('Опасный поворот', 'Xavfli burilish'), ('Искусственную неровность', "Sun'iy notekislik")], 0,
  'Разметка 1.17 обозначает остановки маршрутных транспортных средств и стоянки такси.', "1.17 chizig'i yo'nalishli transport vositalari bekatlari va taksi to'xtab turish joylarini bildiradi.", 'mk:zig', 'Прил. 2')
q(T, 'Что запрещает разметка 1.10 (жёлтая линия у края проезжей части)?', "1.10 chizig'i (qatnov qismi chetidagi sariq chiziq) nimani taqiqlaydi?",
  [('Стоянку', "To'xtab turishni"), ('Обгон', "Quvib o'tishni"), ('Разворот', 'Qayrilib olishni')], 0,
  'Разметка 1.10 запрещает стоянку и применяется вместе со знаком 3.28.', "1.10 chizig'i to'xtab turishni taqiqlaydi va 3.28 belgisi bilan qo'llaniladi.", 'sign:3.28', 'Прил. 2')

# ── разметка ──
T = 'marks'
q(T, 'Что показывают стрелки на полосах перед перекрёстком?', "Chorraha oldidagi bo'laklardagi strelkalar nimani ko'rsatadi?",
  [('Разрешённые направления движения по полосе', "Bo'lak bo'yicha ruxsat etilgan harakat yo'nalishlari"), ('Рекомендуемую скорость', 'Tavsiya etilgan tezlik'), ('Объезд', "Aylanib o'tish")], 0,
  'Разметка 1.18 показывает разрешённые на перекрёстке направления движения по полосам.', "1.18 chizig'i chorrahada bo'laklar bo'yicha ruxsat etilgan yo'nalishlarni ko'rsatadi.", 'mk:arrows', 'Прил. 2')
q(T, 'Что обозначает линия из треугольников поперёк полосы?', "Bo'lak bo'ylab ko'ndalang uchburchaklar chizig'i nimani bildiradi?",
  [('Место, где при необходимости нужно остановиться, уступая дорогу', "Zarur bo'lsa yo'l berib to'xtash kerak bo'lgan joy"), ('Искусственную неровность', "Sun'iy notekislik"), ('Пешеходный переход', "Piyodalar o'tish joyi")], 0,
  'Разметка 1.13 показывает место остановки, когда нужно уступить дорогу на пересекаемой дороге.', "1.13 chizig'i kesib o'tiladigan yo'lda yo'l berish kerak bo'lganda to'xtash joyini ko'rsatadi.", 'mk:tri', 'Прил. 2')
q(T, 'Надпись «STOP» на дороге. С каким знаком она применяется?', "Yo'ldagi «STOP» yozuvi. U qaysi belgi bilan qo'llaniladi?",
  [('sign:2.5', 'sign:2.5'), ('sign:2.4', 'sign:2.4'), ('sign:3.27', 'sign:3.27')], 0,
  'Разметка 1.21 «STOP» применяется со знаком 2.5 и предупреждает о стоп-линии 1.12.', "1.21 «STOP» chizig'i 2.5 belgisi bilan qo'llaniladi va 1.12 stop-chizig'idan ogohlantiradi.", 'mk:stoptext', 'Прил. 2')
q(T, 'Красно-белая «зебра». Что она обозначает?', "Qizil-oq «zebra». U nimani bildiradi?",
  [('Пешеходный переход у школы или детского сада', "Maktab yoki bolalar bog'chasi yonidagi piyodalar o'tish joyi"), ('Опасный участок', 'Xavfli qism'), ('Начало ремонта', "Ta'mirlash boshlanishi")], 0,
  'Разметка 1.14.4 (бело-красная) обозначает пешеходный переход возле школ и детских садов.', "1.14.4 chizig'i (oq-qizil) maktablar va bolalar bog'chalari yonidagi piyodalar o'tish joyini bildiradi.", 'mk:school', 'Прил. 2')
q(T, 'Широкая сплошная линия у края проезжей части на автомагистрали. Можно ли её пересекать?', "Avtomagistralda qatnov qismi chetidagi keng yaxlit chiziq. Uni kesib o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Только грузовикам', 'Faqat yuk avtomobillariga')], 0,
  'Разметка 1.2 обозначает край проезжей части на автомагистралях. Её пересекать разрешается.', "1.2 chizig'i avtomagistrallarda qatnov qismi chetini bildiradi. Uni kesib o'tishga ruxsat beriladi.", 'mk:edge', 'Прил. 2')
q(T, 'Что означает прерывистая линия с длинными штрихами (разметка 1.6)?', "Uzun shtrixli uzuq chiziq (1.6) nimani bildiradi?",
  [('Предупреждает о приближении к сплошной линии', 'Yaxlit chiziqqa yaqinlashishdan ogohlantiradi'), ('Запрещает обгон', "Quvib o'tishni taqiqlaydi"), ('Обозначает стоянку', "To'xtab turish joyini bildiradi")], 0,
  'Линия приближения 1.6 предупреждает о приближении к разметке 1.1 или 1.11. Пересекать её можно.', "1.6 yaqinlashish chizig'i 1.1 yoki 1.11 chiziqlariga yaqinlashishdan ogohlantiradi. Uni kesib o'tish mumkin.", None, 'Прил. 2')
q(T, 'Что обозначает широкая прерывистая линия (разметка 1.8)?', "Keng uzuq chiziq (1.8) nimani bildiradi?",
  [('Границу между полосой разгона или торможения и основной полосой', "Tezlanish yoki tormozlash bo'lagi bilan asosiy bo'lak orasidagi chegara"), ('Край тротуара', 'Trotuar cheti'), ('Велодорожку', "Velosiped yo'lkasi")], 0,
  'Разметка 1.8 отделяет полосу разгона или торможения от основной проезжей части. Пересекать можно.', "1.8 chizig'i tezlanish yoki tormozlash bo'lagini asosiy qatnov qismidan ajratadi. Kesib o'tish mumkin.", None, 'Прил. 2')
q(T, 'Реверсивный светофор выключен. Когда можно пересекать разметку 1.9?', "Reversiv svetofor o'chiq. 1.9 chizig'ini qachon kesib o'tish mumkin?",
  [('Когда она находится справа от водителя', "U haydovchidan o'ngda bo'lganda"), ('Когда она слева', 'U chapda bo\'lganda'), ('Никогда', 'Hech qachon')], 0,
  'При выключенных реверсивных светофорах линию 1.9 можно пересекать, только если она справа от водителя.', "Reversiv svetoforlar o'chiq bo'lsa, 1.9 chizig'ini faqat u haydovchidan o'ngda bo'lsa kesib o'tish mumkin.", None, 'Прил. 2')
q(T, 'Можно ли пересекать сплошную линию 1.3, разделяющую встречные потоки на дороге с 4 и более полосами?', "4 va undan ortiq bo'lakli yo'lda qarama-qarshi oqimlarni ajratuvchi 1.3 yaxlit chizig'ini kesib o'tish mumkinmi?",
  [YES, NO, ('Только для разворота', 'Faqat qayrilib olish uchun')], 1,
  'Разметку 1.3 пересекать запрещено.', "1.3 chizig'ini kesib o'tish taqiqlanadi.", 'mk:double', 'Прил. 2')
q(T, 'Синий квадрат на асфальте с жёлтым изображением инвалидной коляски. Что это?', "Asfaltdagi sariq nogironlar aravachasi tasvirli ko'k kvadrat. Bu nima?",
  [('Место стоянки для инвалидов', "Nogironlar uchun to'xtab turish joyi"), ('Место отдыха', 'Dam olish joyi'), ('Пешеходный переход', "Piyodalar o'tish joyi")], 0,
  'Разметка 1.24 обозначает место стоянки для ТС инвалидов.', "1.24 chizig'i nogironlar TVlari uchun to'xtab turish joyini bildiradi.", 'sign:7.17', 'Прил. 2')
q(T, 'Для чего наносят «шумовые полосы» (разметка 1.31)?', "«Shovqin chiziqlari» (1.31) nima uchun chiziladi?",
  [('Чтобы привлечь внимание водителя перед опасным местом', "Xavfli joy oldida haydovchi diqqatini jalb qilish uchun"), ('Для разметки парковки', 'Parkovkani belgilash uchun'), ('Для украшения', 'Bezak uchun')], 0,
  'Шумовые полосы наносят на опасных поворотах вне населённых пунктов и перед переходами, чтобы привлечь внимание водителя.', "Shovqin chiziqlari aholi punktlaridan tashqaridagi xavfli burilishlarda va o'tish joylari oldida haydovchi diqqatini jalb qilish uchun chiziladi.", None, 'Прил. 2')
q(T, 'Разметка 1.32 перед перекрёстком. Что она требует?', "Chorraha oldidagi 1.32 chizig'i nimani talab qiladi?",
  [('Не въезжать на перекрёсток при заторе', "Tirbandlikda chorrahaga kirmaslik"), ('Остановиться всегда', "Doim to'xtash"), ('Ехать только прямо', "Faqat to'g'riga yurish")], 0,
  'Разметка 1.32 предупреждает, что при заторе въезд на перекрёсток запрещён.', "1.32 chizig'i tirbandlikda chorrahaga kirish taqiqlanganidan ogohlantiradi.", None, 'Прил. 2')
q(T, 'Что обозначают чередующиеся чёрно-белые полосы на опорах мостов и столбах?', "Ko'prik tayanchlari va ustunlardagi navbatma-navbat qora-oq chiziqlar nimani bildiradi?",
  [('Вертикальная разметка: опасные для движения элементы', "Vertikal chiziqlar: harakat uchun xavfli elementlar"), ('Рекламу', 'Reklama'), ('Место остановки', "To'xtash joyi")], 0,
  'Вертикальная разметка 2.1 обозначает элементы сооружений (опоры мостов, столбы), опасные для движения.', "2.1 vertikal chiziqlari harakat uchun xavfli inshoot elementlarini (ko'prik tayanchlari, ustunlar) bildiradi.", None, 'Прил. 2')

# ── перекрёстки, маршрутные ТС ──
T = 'cross'
q(T, 'Вы поворачиваете направо, а прямо справа от вас по велополосе едет велосипедист. Кто уступает?', "Siz o'ngga burilyapsiz, o'ng tomoningizda velosiped bo'lagida velosipedchi to'g'riga ketmoqda. Kim yo'l beradi?",
  [('Велосипедист', 'Velosipedchi'), ('Вы', 'Siz'), ('Тот, кто быстрее', 'Kim tezroq bo\'lsa')], 1,
  'При повороте водитель уступает пешеходам, велосипедистам и пользователям СИМ, пересекающим проезжую часть, на которую он поворачивает.', "Burilishda haydovchi o'zi burilayotgan qatnov qismini kesib o'tayotgan piyodalar, velosipedchilar va SHHV foydalanuvchilariga yo'l beradi.", None, 'п. 96')
q(T, 'На регулируемом перекрёстке одновременно разрешено движение вам и трамваю. Кто проезжает первым?', "Tartibga solinadigan chorrahada sizga va tramvayga bir vaqtda ruxsat berildi. Kim birinchi o'tadi?",
  [('Вы', 'Siz'), ('Трамвай', 'Tramvay'), ('Тот, кто справа', "O'ngdagi")], 1,
  'Если сигналы разрешают движение одновременно трамваю и безрельсовым ТС, трамвай имеет преимущество.', "Signallar tramvay va relssiz TVga bir vaqtda ruxsat bersa, tramvay imtiyozga ega.", None, 'п. 99–103')
q(T, 'Вы въехали на перекрёсток на зелёный, а на выезде с перекрёстка горит красный. Что делать?', "Siz chorrahaga yashilda kirdingiz, chorrahadan chiqishda esa qizil yonmoqda. Nima qilish kerak?",
  [('Выехать в намеченном направлении', "Mo'ljallangan yo'nalishda chiqib ketish"), ('Остановиться посреди перекрёстка', "Chorraha o'rtasida to'xtash"), ('Сдать назад', 'Orqaga yurish')], 0,
  'Водитель, въехавший на перекрёсток на разрешающий сигнал, должен выехать в намеченном направлении независимо от сигналов на выезде.', "Chorrahaga ruxsat beruvchi signalda kirgan haydovchi chiqishdagi signallardan qat'i nazar mo'ljallangan yo'nalishda chiqib ketishi kerak.", 'tl:r', 'п. 99–103')
q(T, 'Вам загорелся зелёный, но на перекрёстке ещё заканчивают проезд другие машины. Ваши действия?', "Sizga yashil yondi, lekin chorrahada boshqa mashinalar hali o'tishni tugatmoqda. Nima qilasiz?",
  [('Трогаться сразу', 'Darhol yurish'), ('Уступить им дорогу', "Ularga yo'l berish"), ('Посигналить', 'Signal chalish')], 1,
  'При включении разрешающего сигнала водитель обязан уступить ТС, завершающим движение через перекрёсток.', "Ruxsat beruvchi signal yonganda haydovchi chorrahadan o'tishni tugatayotgan TVga yo'l berishi shart.", 'tl:g', 'п. 99–103')
q(T, 'Ночью вы не можете понять, есть ли покрытие на вашей дороге (а знаков приоритета нет). Как себя считать?', "Tunda yo'lingizda qoplama bor-yo'qligini aniqlay olmayapsiz (imtiyoz belgilari yo'q). O'zingizni qanday hisoblash kerak?",
  [('На главной дороге', "Asosiy yo'lda"), ('На второстепенной дороге', "Ikkinchi darajali yo'lda"), ('На равнозначной', "Teng ahamiyatli yo'lda")], 1,
  'Если водитель не может определить наличие покрытия, он должен считать, что находится на второстепенной дороге.', "Haydovchi qoplama borligini aniqlay olmasa, o'zini ikkinchi darajali yo'lda deb hisoblashi kerak.", None, 'п. 108')
q(T, 'Трамвай и автомобиль вне перекрёстка: трамвай выезжает на ваши пути. Кто имеет преимущество?', "Chorrahadan tashqarida tramvay va avtomobil: tramvay sizning yo'lingizga chiqmoqda. Kim imtiyozga ega?",
  [('Трамвай (кроме выезда из депо)', 'Tramvay (depodan chiqishdan tashqari)'), ('Автомобиль', 'Avtomobil'), ('Тот, кто справа', "O'ngdagi")], 0,
  'Вне перекрёстков трамвай имеет преимущество перед безрельсовыми ТС, кроме случаев выезда из депо.', "Chorrahalardan tashqarida tramvay relssiz TVdan imtiyozga ega, depodan chiqish hollari bundan mustasno.", None, 'п. 131')
q(T, 'В населённом пункте автобус отъезжает от остановки и подал сигнал поворота. Ваши действия?', "Aholi punktida avtobus bekatdan jo'nab, burilish signalini berdi. Nima qilasiz?",
  [('Уступить ему дорогу', "Unga yo'l berish"), ('Ускориться и проехать', 'Tezlashib o\'tib ketish'), ('Посигналить', 'Signal chalish')], 0,
  'В населённых пунктах водители обязаны уступать дорогу автобусам и троллейбусам, начинающим движение от остановки.', "Aholi punktlarida haydovchilar bekatdan harakatni boshlayotgan avtobus va trolleybuslarga yo'l berishi shart.", 'sign:5.12', 'п. 133')
q(T, 'Можно ли ехать на легковом автомобиле по полосе с этим знаком?', "Shu belgi bor bo'lakda yengil avtomobilda yurish mumkinmi?",
  [YES, ('Нельзя: это полоса для маршрутных ТС', "Mumkin emas: bu yo'nalishli TV bo'lagi"), ('Можно в час пик', 'Tig\'iz soatda mumkin')], 1,
  'На полосе для маршрутных ТС запрещены движение и остановка других транспортных средств.', "Yo'nalishli TV bo'lagida boshqa transport vositalarining harakatlanishi va to'xtashi taqiqlanadi.", 'sign:5.9', 'п. 132')
q(T, 'Полоса для маршрутных ТС отделена прерывистой линией, вам нужно повернуть направо. Как поступить?', "Yo'nalishli TV bo'lagi uzuq chiziq bilan ajratilgan, sizga o'ngga burilish kerak. Qanday harakat qilish kerak?",
  [('Перестроиться на эту полосу перед поворотом', "Burilishdan oldin shu bo'lakka o'tish"), ('Повернуть из своей полосы через неё', "O'z bo'lagingizdan u orqali burilish"), ('Поворот запрещён', 'Burilish taqiqlangan')], 0,
  'Если полоса для маршрутных ТС отделена прерывистой линией, при повороте направо нужно перестроиться на неё, не мешая маршрутным ТС.', "Yo'nalishli TV bo'lagi uzuq chiziq bilan ajratilgan bo'lsa, o'ngga burilishda yo'nalishli TVga xalaqit bermay unga o'tish kerak.", 'sign:5.9', 'п. 132')
q(T, 'Табличка «Направление главной дороги» под знаком «Главная дорога». Что она показывает?', "«Asosiy yo'l» belgisi ostidagi «Asosiy yo'lning yo'nalishi» lavhasi nimani ko'rsatadi?",
  [('Куда на перекрёстке поворачивает главная дорога', "Chorrahada asosiy yo'l qayerga burilishini"), ('Объезд', "Aylanib o'tishni"), ('Направление к центру', "Markazga yo'nalishni")], 0,
  'Табличка 7.13 указывает направление главной дороги на перекрёстке.', "7.13 lavhasi chorrahada asosiy yo'lning yo'nalishini ko'rsatadi.", 'sign:7.13', 'Прил. 1')

# ── пешеходы, переезды, автомагистраль, жилая зона ──
T = 'rail'
q(T, 'Машина в соседней полосе остановилась перед нерегулируемым переходом. Можно ли вам продолжить движение?', "Qo'shni bo'lakdagi mashina tartibga solinmagan o'tish joyi oldida to'xtadi. Siz harakatni davom ettirishingiz mumkinmi?",
  [('Да, не снижая скорости', 'Ha, tezlikni pasaytirmasdan'), ('Только убедившись, что перед ней нет пешеходов', "Faqat uning oldida piyodalar yo'qligiga ishonch hosil qilib"), ('Нет, ждать зелёного', "Yo'q, yashilni kutish")], 1,
  'Если перед переходом остановилась машина в соседней полосе, продолжать движение можно, только убедившись, что пешеходов нет.', "O'tish joyi oldida qo'shni bo'lakdagi mashina to'xtasa, faqat piyodalar yo'qligiga ishonch hosil qilib harakatni davom ettirish mumkin.", 'sign:5.16.1', 'п. 110')
q(T, 'За пешеходным переходом пробка, вы остановитесь прямо на «зебре». Можно ли въезжать?', "Piyodalar o'tish joyidan keyin tirbandlik, siz «zebra» ustida to'xtab qolasiz. Kirish mumkinmi?",
  [YES, NO, ('Можно, если включить аварийку', 'Avariya signalini yoqsangiz, mumkin')], 1,
  'Запрещено въезжать на пешеходный переход, если из-за затора придётся на нём остановиться.', "Tirbandlik tufayli o'tish joyida to'xtashga to'g'ri kelsa, unga kirish taqiqlanadi.", 'mk:zebra', 'п. 112')
q(T, 'Трамвай остановился на остановке посреди улицы, люди идут к дверям через проезжую часть. Ваши действия?', "Tramvay ko'cha o'rtasidagi bekatda to'xtadi, odamlar qatnov qismi orqali eshiklarga ketmoqda. Nima qilasiz?",
  [('Уступить пешеходам, идущим к трамваю или от него', "Tramvayga yoki undan ketayotgan piyodalarga yo'l berish"), ('Посигналить и проехать', 'Signal chalib o\'tish'), ('Объехать трамвай слева', 'Tramvayni chapdan aylanib o\'tish')], 0,
  'На остановке нужно уступать пешеходам, идущим к дверям маршрутного ТС или от них.', "Bekatda yo'nalishli TV eshiklariga yoki ulardan ketayotgan piyodalarga yo'l berish kerak.", 'sign:5.13', 'п. 114')
q(T, 'Где можно пересекать железнодорожные пути на автомобиле?', "Avtomobilda temir yo'lni qayerda kesib o'tish mumkin?",
  [('Только по железнодорожным переездам', "Faqat temir yo'l kesishmalaridan"), ('Где удобно', 'Qayerda qulay bo\'lsa'), ('В любом месте, если поезда нет', "Poyezd bo'lmasa, istalgan joyda")], 0,
  'Пересекать железнодорожные пути можно только по переездам, уступая дорогу поезду.', "Temir yo'lni faqat kesishmalardan, poyezdga yo'l berib kesib o'tish mumkin.", 'sign:1.1', 'п. 116')
q(T, 'Перед закрытым переездом стоит очередь. Можно ли объехать её по встречной полосе?', "Yopiq kesishma oldida navbat bor. Uni qarama-qarshi bo'lakdan aylanib o'tish mumkinmi?",
  [YES, NO, ('Если встречных нет', "Qarama-qarshi transport bo'lmasa")], 1,
  'Запрещено объезжать стоящие перед переездом ТС с выездом на полосу встречного движения.', "Kesishma oldida turgan TVni qarama-qarshi bo'lakka chiqib aylanib o'tish taqiqlanadi.", 'sign:1.1', 'п. 118')
q(T, 'Можно ли самому поднять шлагбаум на переезде, если поезда не видно?', "Poyezd ko'rinmasa, kesishmadagi shlagbaumni o'zingiz ko'tarishingiz mumkinmi?",
  [YES, NO, ('Можно, если дежурного нет', "Navbatchi bo'lmasa, mumkin")], 1,
  'Самовольно открывать шлагбаум запрещено.', "Shlagbaumni o'zboshimchalik bilan ochish taqiqlanadi.", 'sign:1.1', 'п. 118')
q(T, 'Переезд без шлагбаума, сигнализация не работает, но вы видите приближающийся поезд. Можно ли проскочить?', "Shlagbaumsiz kesishma, signalizatsiya ishlamayapti, lekin yaqinlashayotgan poyezdni ko'ryapsiz. O'tib olish mumkinmi?",
  [YES, NO, ('Если быстро', "Tez bo'lsa")], 1,
  'Въезд на переезд запрещён, если в пределах видимости приближается поезд.', "Ko'rinish chegarasida poyezd yaqinlashayotgan bo'lsa, kesishmaga kirish taqiqlanadi.", 'sign:1.2', 'п. 118')
q(T, 'Как подать машинисту сигнал остановки при вынужденной остановке на переезде?', "Kesishmada majburiy to'xtaganda mashinistga to'xtash signalini qanday berish kerak?",
  [('Круговыми движениями руки: днём с яркой тканью, ночью с фонарём', "Qo'lni aylantirib: kunduzi yorqin mato bilan, tunda fonar bilan"), ('Махать руками вверх-вниз', "Qo'llarni yuqoriga-pastga silkitish"), ('Включить дальний свет', "Uzoq yorug'likni yoqish")], 0,
  'Сигнал остановки — круговое движение руки: днём с куском яркой материи, в тёмное время — с фонарём.', "To'xtash signali — qo'lni aylanma harakati: kunduzi yorqin mato bilan, qorong'ida — fonar bilan.", 'sign:1.1', 'п. 120')
q(T, 'Какой звуковой сигнал общей тревоги подают у машины, застрявшей на переезде?', "Kesishmada qolib ketgan mashina yonida qanday umumiy xavotir tovush signali beriladi?",
  [('Один длинный и три коротких', 'Bitta uzun va uchta qisqa'), ('Три длинных', 'Uchta uzun'), ('Непрерывный', 'Uzluksiz')], 0,
  'Сигнал общей тревоги — серия из одного длинного и трёх коротких сигналов.', "Umumiy xavotir signali — bitta uzun va uchta qisqa signallar seriyasi.", None, 'п. 120')
q(T, 'Машина застряла на переезде. В какие стороны отправить людей навстречу поезду?', "Mashina kesishmada qolib ketdi. Poyezdga qarshi odamlarni qaysi tomonlarga yuborish kerak?",
  [('В обе стороны вдоль путей', "Yo'l bo'ylab ikkala tomonga"), ('Только в одну', 'Faqat bitta tomonga'), ('Никуда, ждать', 'Hech qayerga, kutish')], 0,
  'Двух человек отправляют вдоль путей в обе стороны от переезда на 1000 м.', "Ikki kishi kesishmadan yo'l bo'ylab ikkala tomonga 1000 m ga yuboriladi.", 'sign:1.1', 'п. 120')
q(T, 'Можно ли проводить учебную езду на автомагистрали?', "Avtomagistralda o'quv haydashni o'tkazish mumkinmi?", [YES, NO, ('С инструктором можно', 'Instruktor bilan mumkin')], 1,
  'На автомагистралях учебная езда запрещена.', "Avtomagistrallarda o'quv haydash taqiqlanadi.", 'sign:5.1', 'п. 121')
q(T, 'Можно ли ехать по автомагистрали на мопеде или велосипеде?', "Avtomagistralda moped yoki velosipedda yurish mumkinmi?", [YES, NO, ('По обочине можно', "Yo'l yoqasidan mumkin")], 1,
  'На автомагистралях запрещено движение пешеходов, животных, велосипедов, СИМ, мопедов, скутеров и тракторов.', "Avtomagistrallarda piyodalar, hayvonlar, velosipedlar, SHHV, mopedlar, skuterlar va traktorlar harakatlanishi taqiqlanadi.", 'sign:5.1', 'п. 121')
q(T, 'Где можно поставить машину на стоянку на автомагистрали?', "Avtomagistralda mashinani qayerda to'xtatib qo'yish mumkin?",
  [('Только на площадках со знаками 5.15 или 6.11', "Faqat 5.15 yoki 6.11 belgilari bor maydonchalarda"), ('На обочине', "Yo'l yoqasida"), ('Где угодно', 'Istalgan joyda')], 0,
  'Стоянка на автомагистрали разрешена только на площадках, обозначенных знаками 5.15 или 6.11.', "Avtomagistralda to'xtab turishga faqat 5.15 yoki 6.11 belgilari bilan belgilangan maydonchalarda ruxsat beriladi.", 'sign:6.11', 'п. 121')
q(T, 'Вынужденная остановка на автомагистрали. Где поставить машину?', "Avtomagistralda majburiy to'xtash. Mashinani qayerga qo'yish kerak?",
  [('На полосе справа от края проезжей части', "Qatnov qismi chetidan o'ngdagi bo'lakka"), ('В левой полосе', "Chap bo'lakda"), ('На разделительной полосе', "Ajratuvchi bo'lakda")], 0,
  'При вынужденной остановке на автомагистрали нужно съехать на полосу справа от края проезжей части.', "Avtomagistralda majburiy to'xtaganda qatnov qismi chetidan o'ngdagi bo'lakka chiqish kerak.", 'sign:5.1', 'п. 122')
q(T, 'Может ли пешеход в жилой зоне идти по проезжей части?', "Turar-joy zonasida piyoda qatnov qismidan yurishi mumkinmi?",
  [('Может, но не должен без необходимости мешать машинам', "Mumkin, lekin zaruratsiz mashinalarga xalaqit bermasligi kerak"), ('Нет', "Yo'q"), ('Только по краю', 'Faqat chetidan')], 0,
  'В жилой зоне пешеходы могут двигаться по проезжей части и имеют преимущество, но не должны необоснованно мешать ТС.', "Turar-joy zonasida piyodalar qatnov qismidan yurishi mumkin va imtiyozga ega, lekin TVga asossiz xalaqit bermasligi kerak.", 'sign:5.38', 'п. 123')
q(T, 'Что запрещено в жилой зоне?', 'Turar-joy zonasida nima taqiqlanadi?',
  [('Стоянка с работающим двигателем', "Dvigatel ishlab turgan holda to'xtab turish"), ('Движение со скоростью 10 км/ч', '10 km/soat tezlikda yurish'), ('Включать ближний свет', "Yaqin yorug'likni yoqish")], 0,
  'В жилой зоне запрещены учебная езда, стоянка с работающим двигателем и стоянка грузовиков более 3,5 т вне отведённых мест.', "Turar-joy zonasida o'quv haydash, dvigatel ishlab turgan holda to'xtab turish va 3,5 t dan ortiq yuk avtomobillarining belgilanmagan joylarda turishi taqiqlanadi.", 'sign:5.38', 'п. 124')
q(T, 'Можно ли проводить учебную езду в жилой зоне?', "Turar-joy zonasida o'quv haydash mumkinmi?", [YES, NO, ('Только днём', 'Faqat kunduzi')], 1,
  'Учебная езда в жилых зонах запрещена.', "Turar-joy zonalarida o'quv haydash taqiqlanadi.", 'sign:5.38', 'п. 124')
q(T, 'Где может стоять грузовик массой более 3,5 т в жилой зоне?', "3,5 t dan ortiq yuk avtomobili turar-joy zonasida qayerda turishi mumkin?",
  [('Только в специально выделенных и обозначенных местах', 'Faqat maxsus ajratilgan va belgilangan joylarda'), ('У любого подъезда', "Istalgan podyezd yonida"), ('Нигде и никогда', 'Hech qayerda va hech qachon')], 0,
  'Стоянка грузовиков разрешённой массой более 3,5 т в жилой зоне — только в специально выделенных и обозначенных местах.', "Turar-joy zonasida 3,5 t dan ortiq yuk avtomobillari faqat maxsus ajratilgan va belgilangan joylarda turadi.", 'sign:5.38', 'п. 124')
q(T, 'Вы выезжаете из жилой зоны на дорогу. Кому уступаете?', "Turar-joy zonasidan yo'lga chiqyapsiz. Kimga yo'l berasiz?",
  [('Всем участникам движения', 'Barcha harakat ishtirokchilariga'), ('Только пешеходам', 'Faqat piyodalarga'), ('Никому', 'Hech kimga')], 0,
  'При выезде из жилой зоны водитель уступает дорогу всем участникам движения.', "Turar-joy zonasidan chiqishda haydovchi barcha harakat ishtirokchilariga yo'l beradi.", 'sign:5.39', 'п. 126')
q(T, 'Действуют ли правила жилой зоны во дворах?', "Turar-joy zonasi qoidalari hovlilarda amal qiladimi?", [('Да', 'Ha'), ('Нет', "Yo'q"), ('Только ночью', 'Faqat tunda')], 0,
  'Требования для жилых зон распространяются и на дворовые территории.', "Turar-joy zonalari talablari hovli hududlariga ham tatbiq etiladi.", None, 'п. 127')

# ── световые приборы ──
T = 'lights'
q(T, 'Днём вы въезжаете в тоннель. Что нужно включить?', "Kunduzi tunnelga kiryapsiz. Nimani yoqish kerak?",
  [('Ближний или дальний свет', "Yaqin yoki uzoq yorug'lik"), ('Ничего', 'Hech narsa'), ('Аварийку', 'Avariya signali')], 0,
  'В тоннелях, как и в тёмное время и при недостаточной видимости, на механических ТС должны быть включены фары ближнего или дальнего света.', "Tunnellarda, qorong'ida va yetarlicha ko'rinmaganda bo'lgani kabi, mexanik TVda yaqin yoki uzoq yorug'lik faralari yoqilgan bo'lishi kerak.", 'sign:1.29', 'п. 134')
q(T, 'Ночью едете по хорошо освещённой улице. Какой свет включить?', "Tunda yaxshi yoritilgan ko'chada ketyapsiz. Qanday yorug'likni yoqish kerak?",
  [('Ближний', 'Yaqin'), ('Дальний', 'Uzoq'), ('Только габариты', 'Faqat gabarit chiroqlari')], 0,
  'На освещённых участках дорог дальний свет нужно переключить на ближний.', "Yoritilgan yo'l qismlarida uzoq yorug'likni yaqinga almashtirish kerak.", None, 'п. 135')
q(T, 'Вы остановились ночью на неосвещённом участке дороги. Какие огни должны гореть?', "Tunda yoritilmagan yo'l qismida to'xtadingiz. Qanday chiroqlar yonib turishi kerak?",
  [('Габаритные огни', 'Gabarit chiroqlari'), ('Никакие', 'Hech qanday'), ('Дальний свет', "Uzoq yorug'lik")], 0,
  'При остановке и стоянке в тёмное время на неосвещённых участках дороги должны быть включены габаритные огни.', "Qorong'ida yoritilmagan yo'l qismlarida to'xtaganda va to'xtab turganda gabarit chiroqlari yoqilgan bo'lishi kerak.", None, 'п. 136')
q(T, 'Нужно ли днём включать ближний свет на мотоцикле?', "Kunduzi mototsiklda yaqin yorug'likni yoqish kerakmi?", [('Да, всегда', 'Ha, doim'), ('Нет', "Yo'q"), ('Только за городом', 'Faqat shahardan tashqarida')], 0,
  'Мотоциклы, мопеды и скутеры в светлое время суток должны ехать с включённым ближним светом.', "Mototsikl, moped va skuterlar kunduzi yaqin yorug'lik yoqilgan holda yurishi kerak.", None, 'п. 138')
q(T, 'В каком случае днём обязательно включать ближний свет на легковом автомобиле?', "Qaysi holatda kunduzi yengil avtomobilda yaqin yorug'likni yoqish majburiy?",
  [('При буксировке и при движении в колонне', "Shatakka olganda va kolonnada harakatlanganda"), ('Всегда в городе', 'Shaharda doim'), ('Никогда', 'Hech qachon')], 0,
  'Днём ближний свет обязателен при движении в колонне, при буксировке, при перевозке детей, опасных и крупногабаритных грузов, при сильных осадках.', "Kunduzi yaqin yorug'lik kolonnada harakatlanganda, shatakka olganda, bolalarni, xavfli va katta gabaritli yuklarni tashiganda, kuchli yog'ingarchilikda majburiy.", None, 'п. 138')
q(T, 'Когда можно включать задние противотуманные фонари?', "Orqa tumanga qarshi chiroqlarni qachon yoqish mumkin?",
  [('Только при недостаточной видимости', "Faqat yetarlicha ko'rinmaganda"), ('Всегда ночью', 'Tunda doim'), ('Вместе со стоп-сигналами', 'Stop-signallar bilan birga')], 0,
  'Задние противотуманные фонари включают только при недостаточной видимости. Подключать их к стоп-сигналам запрещено.', "Orqa tumanga qarshi chiroqlar faqat yetarlicha ko'rinmaganda yoqiladi. Ularni stop-signallarga ulash taqiqlanadi.", None, 'п. 140')
q(T, 'Можно ли подключить задние противотуманные фонари к стоп-сигналам?', "Orqa tumanga qarshi chiroqlarni stop-signallarga ulash mumkinmi?", [YES, NO, ('Только на грузовиках', 'Faqat yuk avtomobillarida')], 1,
  'Подключать задние противотуманные фонари к стоп-сигналам запрещено.', "Orqa tumanga qarshi chiroqlarni stop-signallarga ulash taqiqlanadi.", None, 'п. 140')
q(T, 'Какие огни должны гореть у буксируемого автомобиля в тёмное время?', "Qorong'ida shatakdagi avtomobilda qanday chiroqlar yonishi kerak?",
  [('Габаритные огни (и аварийка)', 'Gabarit chiroqlari (va avariya signali)'), ('Дальний свет', "Uzoq yorug'lik"), ('Никакие', 'Hech qanday')], 0,
  'У прицепов и буксируемых ТС в тёмное время включают габаритные огни. Кроме того, на буксируемом включают аварийную сигнализацию.', "Qorong'ida tirkama va shatakdagi TVda gabarit chiroqlari yoqiladi. Bundan tashqari shatakdagida avariya signali yoqiladi.", None, 'п. 134')
q(T, 'Вас ослепил встречный автомобиль. Можно ли при этом перестраиваться в другую полосу?', "Sizni qarama-qarshi avtomobil ko'zingizni qamashtirdi. Bunda boshqa bo'lakka o'tish mumkinmi?",
  [YES, ('Нельзя: включить аварийку, снижать скорость и остановиться, не меняя полосы', "Mumkin emas: avariya signalini yoqish, tezlikni pasaytirish va bo'lakni o'zgartirmasdan to'xtash"), ('Нужно съехать на обочину', "Yo'l yoqasiga chiqish kerak")], 1,
  'При ослеплении водитель включает аварийную сигнализацию и, не меняя полосы, снижает скорость и останавливается.', "Ko'zi qamashganda haydovchi avariya signalini yoqadi va bo'lakni o'zgartirmasdan tezlikni pasaytirib to'xtaydi.", None, 'п. 135')

# ── буксировка, учебная езда ──
T = 'tow'
q(T, 'Должен ли кто-то находиться за рулём буксируемого автомобиля на гибкой сцепке?', "Egiluvchan ilgakda shatakdagi avtomobil rulida kimdir bo'lishi kerakmi?",
  [('Да, водитель', 'Ha, haydovchi'), ('Нет', "Yo'q"), ('Любой пассажир старше 14 лет', "14 yoshdan katta istalgan yo'lovchi")], 0,
  'На гибкой или жёсткой сцепке за рулём буксируемого ТС должен находиться водитель (исключение — жёсткая сцепка, при которой буксируемое ТС идёт по следу буксирующего).', "Egiluvchan yoki qattiq ilgakda shatakdagi TV rulida haydovchi bo'lishi kerak (istisno — shatakdagi TV shatakka oluvchining izidan yuradigan qattiq ilgak).", None, 'п. 142')
q(T, 'У буксируемого автомобиля не работают тормоза, его масса больше половины массы буксирующего. Можно ли его буксировать?', "Shatakdagi avtomobilning tormozlari ishlamayapti, uning massasi shatakka oluvchining yarmidan ko'p. Uni shatakka olish mumkinmi?",
  [YES, NO, ('Только на гибкой сцепке', 'Faqat egiluvchan ilgakda')], 1,
  'Запрещено буксировать ТС с неработающей рабочей тормозной системой, если его масса больше половины массы буксирующего. При меньшей массе — только на жёсткой сцепке или методом частичной погрузки.', "Ish tormoz tizimi ishlamaydigan TVni, uning massasi shatakka oluvchining yarmidan ko'p bo'lsa, shatakka olish taqiqlanadi. Kamroq bo'lsa — faqat qattiq ilgakda yoki qisman ortish usulida.", None, 'п. 145')
q(T, 'Можно ли находиться людям в буксируемом автобусе?', "Shatakdagi avtobusda odamlar bo'lishi mumkinmi?", [YES, NO, ('Не больше 5 человек', "5 kishidan ko'p emas")], 1,
  'Запрещено перевозить людей в буксируемых автобусах и троллейбусах.', "Shatakdagi avtobus va trolleybuslarda odam tashish taqiqlanadi.", None, 'п. 143')
q(T, 'Можно ли буксировать мотоцикл?', "Mototsiklni shatakka olish mumkinmi?", [YES, NO, ('Только днём', 'Faqat kunduzi')], 1,
  'Буксировка мотоциклов, мопедов и скутеров запрещена.', "Mototsikl, moped va skuterlarni shatakka olish taqiqlanadi.", None, 'п. 145')
q(T, 'Где проходит первоначальное обучение вождению?', "Haydashga dastlabki o'qitish qayerda o'tkaziladi?",
  [('На закрытых площадках или автодромах', 'Yopiq maydonchalarda yoki avtodromlarda'), ('На центральных улицах', "Markaziy ko'chalarda"), ('На автомагистрали', 'Avtomagistralda')], 0,
  'Первоначальное обучение вождению проводится на закрытых площадках или автодромах.', "Haydashga dastlabki o'qitish yopiq maydonchalarda yoki avtodromlarda o'tkaziladi.", None, 'п. 146')
q(T, 'Кто может проводить учебную езду на дорогах?', "Yo'llarda o'quv haydashni kim o'tkazishi mumkin?",
  [('Инструктор с документом на право обучения и правами нужной категории', "O'qitish huquqi hujjati va tegishli toifadagi guvohnomasi bor instruktor"), ('Любой водитель со стажем', "Stajli har qanday haydovchi"), ('Родственник ученика', "O'quvchining qarindoshi")], 0,
  'Учебную езду на дорогах проводит инструктор, у которого есть документ на право обучения и водительское удостоверение соответствующей категории.', "Yo'llarda o'quv haydashni o'qitish huquqi hujjati va tegishli toifadagi haydovchilik guvohnomasi bor instruktor o'tkazadi.", 'sign:oz.learn', 'п. 147–148')
q(T, 'Чем должно быть оборудовано учебное транспортное средство?', "O'quv transport vositasi nima bilan jihozlangan bo'lishi kerak?",
  [('Дополнительными педалями тормоза и сцепления, зеркалом для инструктора и знаком «Учебное ТС»', "Qo'shimcha tormoz va ilashish pedallari, instruktor ko'zgusi va «O'quv TV» belgisi"), ('Только наклейкой', 'Faqat yopishtirma'), ('Ничем особым', 'Hech qanday maxsus narsa')], 0,
  'Учебные ТС оборудуются знаком «Учебное ТС», дополнительными педалями сцепления и тормоза и дополнительным зеркалом заднего вида.', "O'quv TV «O'quv TV» belgisi, qo'shimcha ilashish va tormoz pedallari va qo'shimcha orqani ko'rish ko'zgusi bilan jihozlanadi.", 'sign:oz.learn', 'п. 150')
q(T, 'С какого возраста допускают к обучению вождению трамвая и троллейбуса?', "Tramvay va trolleybus haydashga o'qitishga necha yoshdan qo'yiladi?",
  [('С 18 лет', '18 yoshdan'), ('С 21 года', '21 yoshdan'), ('С 25 лет', '25 yoshdan')], 1,
  'К обучению на категории «D», «DE», трамвай и троллейбус допускают с 21 года.', "«D», «DE», tramvay va trolleybus toifalariga 21 yoshdan o'qitishga qo'yiladi.", None, 'п. 149')

# ── перевозка людей и грузов ──
q(T, 'На какой высоте от пола крепят сиденья в кузове грузовика для перевозки людей?', "Odam tashish uchun yuk avtomobili kuzovida o'rindiqlar poldan qanday balandlikda mahkamlanadi?",
  [('0,3–0,5 м', '0,3–0,5 m'), ('0,8–1 м', '0,8–1 m'), ('На полу', 'Polda')], 0,
  'Сиденья в кузове крепятся на высоте 0,3–0,5 м от пола, борт должен быть не ниже 1,3 м.', "Kuzovdagi o'rindiqlar poldan 0,3–0,5 m balandlikda mahkamlanadi, bort 1,3 m dan past bo'lmasligi kerak.", None, 'п. 153')
q(T, 'Кто может ехать в кузове грузовика, не оборудованного для перевозки людей?', "Odam tashish uchun jihozlanmagan yuk avtomobili kuzovida kim ketishi mumkin?",
  [('Только сопровождающие груз, на сиденьях ниже уровня борта', "Faqat yukni kuzatuvchilar, bort darajasidan past o'rindiqlarda"), ('Любые пассажиры', "Har qanday yo'lovchilar"), ('Дети с родителями', 'Ota-onasi bilan bolalar')], 0,
  'В кузове грузовика, не приспособленного для людей, могут ехать только лица, сопровождающие груз или едущие за его получением, на сиденьях ниже уровня борта.', "Odamlar uchun moslashtirilmagan yuk avtomobili kuzovida faqat yukni kuzatuvchi yoki uni olishga ketayotgan shaxslar bort darajasidan past o'rindiqlarda ketishi mumkin.", None, 'п. 154')
q(T, 'Что означает этот опознавательный знак на автобусе?', "Avtobusdagi bu taniqlik belgisi nimani bildiradi?",
  [('Перевозка группы детей', 'Bolalar guruhini tashish'), ('Школа рядом', 'Yaqinda maktab'), ('Детский сад', "Bolalar bog'chasi")], 0,
  'Знак «Перевозка детей» ставится спереди и сзади при организованной перевозке группы детей. В автобусе обязателен взрослый сопровождающий.', "«Bolalar guruhini tashish» belgisi bolalar guruhini uyushgan holda tashishda oldinga va orqaga qo'yiladi. Avtobusda katta yoshli kuzatuvchi bo'lishi shart.", 'sign:oz.child', 'п. 156, 176')
q(T, 'Можно ли посадить ребёнка 10 лет на заднее сиденье мотоцикла?', "10 yoshli bolani mototsiklning orqa o'rindig'iga o'tqazish mumkinmi?", [YES, NO, ('В шлеме можно', 'Dubulg\'ada mumkin')], 1,
  'Детей младше 12 лет запрещено перевозить на заднем сиденье мотоцикла, мопеда или скутера.', "12 yoshgacha bolalarni mototsikl, moped yoki skuterning orqa o'rindig'ida tashish taqiqlanadi.", None, 'п. 159')
q(T, 'Можно ли перевозить людей больше, чем указано в техпаспорте?', "Texpasportda ko'rsatilganidan ko'p odam tashish mumkinmi?", [YES, NO, ('Если это дети', "Agar bolalar bo'lsa")], 1,
  'Запрещено перевозить людей сверх количества, указанного в регистрационном документе ТС.', "TV qayd hujjatida ko'rsatilgan sondan ortiq odam tashish taqiqlanadi.", None, 'п. 159')
q(T, 'Можно ли перевозить людей в прицепе трактора?', "Traktor tirkamasida odam tashish mumkinmi?", [YES, NO, ('Летом можно', 'Yozda mumkin')], 1,
  'Запрещено перевозить людей в кузовах тракторов, самоходных машин, в прицепах вне мест, предусмотренных конструкцией.', "Traktorlar, o'ziyurar mashinalar kuzovlarida, tirkamalarda konstruksiyada nazarda tutilmagan joylarda odam tashish taqiqlanadi.", None, 'п. 159')
q(T, 'Когда водитель автобуса может открыть двери?', "Avtobus haydovchisi eshiklarni qachon ochishi mumkin?",
  [('Только после полной остановки', "Faqat to'liq to'xtagandan keyin"), ('При скорости до 5 км/ч', '5 km/soatgacha tezlikda'), ('В любой момент', 'Istalgan paytda')], 0,
  'Двери открывают только после полной остановки, а начинать движение можно лишь с закрытыми дверями.', "Eshiklar faqat to'liq to'xtagandan keyin ochiladi, harakatni esa faqat yopiq eshiklar bilan boshlash mumkin.", None, 'п. 158')
q(T, 'Что водитель обязан делать с грузом в пути?', "Haydovchi yo'lda yuk bilan nima qilishi shart?",
  [('Контролировать размещение и крепление груза', "Yukning joylashuvi va mahkamlanishini nazorat qilish"), ('Ничего, если груз проверили на складе', "Omborda tekshirilgan bo'lsa, hech narsa"), ('Проверять раз в сутки', 'Sutkada bir marta tekshirish')], 0,
  'До начала движения водитель проверяет размещение и крепление груза, а в пути контролирует его.', "Harakatdan oldin haydovchi yukning joylashuvi va mahkamlanishini tekshiradi, yo'lda esa uni nazorat qiladi.", None, 'п. 161')
q(T, 'Груз закрывает задний номер и фонари. Можно ли так ехать?', "Yuk orqa raqam va chiroqlarni to'sib qo'ygan. Shunday yurish mumkinmi?", [YES, NO, ('Днём можно', 'Kunduzi mumkin')], 1,
  'Груз не должен закрывать световые приборы, световозвращатели, номерные и опознавательные знаки. Если это нарушено — устранить, а если нельзя — прекратить движение.', "Yuk yorug'lik asboblari, nur qaytargichlar, raqam va taniqlik belgilarini to'smasligi kerak. Buzilgan bo'lsa — bartaraf etish, imkon bo'lmasa — harakatni to'xtatish.", None, 'п. 162')
q(T, 'Как перевозить сыпучий груз (песок, щебень) в самосвале?', "Sochiluvchan yukni (qum, shag'al) o'ziag'darda qanday tashish kerak?",
  [('Накрыв тентом', 'Tent bilan yopib'), ('Без укрытия', 'Yopmasdan'), ('Только ночью', 'Faqat tunda')], 0,
  'Сыпучие грузы в бортовых машинах и самосвалах должны быть накрыты тентом, заходящим на борта.', "Bortli mashinalar va o'ziag'darlardagi sochiluvchan yuklar bortga tushadigan tent bilan yopilishi kerak.", None, 'п. 162')
q(T, 'Груз ночью выступает за габариты машины. Какие огни на нём нужны?', "Tunda yuk mashina gabaritidan chiqib turibdi. Unda qanday chiroqlar kerak?",
  [('Спереди белый, сзади красный (фонарь или световозвращатель)', 'Oldida oq, orqada qizil (chiroq yoki nur qaytargich)'), ('Жёлтые с обеих сторон', 'Ikkala tomonda sariq'), ('Не нужны', 'Kerak emas')], 0,
  'В тёмное время выступающий груз дополнительно обозначают: спереди белым фонарём или световозвращателем, сзади — красным.', "Qorong'ida chiqib turgan yuk qo'shimcha belgilanadi: oldida oq chiroq yoki nur qaytargich, orqada — qizil.", 'sign:oz.big', 'п. 163')
q(T, 'При какой высоте ТС с грузом движение нужно согласовывать с ГАИ?', "Yukli TV balandligi qancha bo'lganda harakatni YHXX bilan kelishish kerak?",
  [('Более 4 м', '4 m dan ortiq'), ('Более 3 м', '3 m dan ortiq'), ('Более 5 м', '5 m dan ortiq')], 0,
  'Согласование нужно, если высота ТС с грузом более 4 м.', "Yukli TV balandligi 4 m dan ortiq bo'lsa, kelishish kerak.", 'sign:3.13', 'п. 164')
q(T, 'При какой длине одиночного ТС движение нужно согласовывать с ГАИ?', "Yakka TV uzunligi qancha bo'lganda harakatni YHXX bilan kelishish kerak?",
  [('Более 12 м', '12 m dan ortiq'), ('Более 8 м', '8 m dan ortiq'), ('Более 20 м', '20 m dan ortiq')], 0,
  'Согласование нужно для одиночного ТС длиннее 12 м и автопоезда длиннее 20 м.', "12 m dan uzun yakka TV va 20 m dan uzun avtopoyezd uchun kelishish kerak.", 'sign:3.15', 'п. 164')
q(T, 'Груз выступает за задний габарит на 2,5 м. Что нужно?', "Yuk orqa gabaritdan 2,5 m chiqib turibdi. Nima kerak?",
  [('Согласовать маршрут с ГАИ', "Yo'nalishni YHXX bilan kelishish"), ('Ничего, хватит флажка', 'Hech narsa, bayroqcha yetarli'), ('Ехать ночью', 'Tunda yurish')], 0,
  'Если груз выступает более чем на 2 м спереди или сзади, движение согласуется с ГАИ.', "Yuk oldidan yoki orqasidan 2 m dan ko'proq chiqib tursa, harakat YHXX bilan kelishiladi.", None, 'п. 164')
q(T, 'Можно ли установить багажник для груза на крышу автобуса?', "Avtobus tomiga yuk uchun bagajnik o'rnatish mumkinmi?", [YES, NO, ('Для туристов можно', 'Sayyohlar uchun mumkin')], 1,
  'Запрещено устанавливать на крышу автобусов и микроавтобусов приспособления для перевозки груза.', "Avtobus va mikroavtobuslar tomiga yuk tashish moslamalarini o'rnatish taqiqlanadi.", None, 'п. 164')

# ── опознавательные знаки ──
T = 'duty'
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('Глухой водитель', 'Kar haydovchi'), ('Перевозка опасного груза', 'Xavfli yuk tashish'), ('Начинающий водитель', 'Yangi haydovchi')], 0,
  'Жёлтый круг с тремя чёрными кругами — «Глухой водитель». Ставится спереди и сзади.', "Uchta qora doirali sariq doira — «Kar haydovchi». Oldinga va orqaga qo'yiladi.", 'sign:oz.deaf', 'п. 176')
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('Начинающий водитель (стаж менее 2 лет)', "Yangi haydovchi (stajı 2 yildan kam)"), ('Опасность', 'Xavf'), ('Глухой водитель', 'Kar haydovchi')], 0,
  'Жёлтый квадрат с чёрным восклицательным знаком — «Начинающий водитель». Ставится сзади, для водителей со стажем менее 2 лет.', "Qora undov belgili sariq kvadrat — «Yangi haydovchi». Orqaga qo'yiladi, stajı 2 yildan kam haydovchilar uchun.", 'sign:oz.novice', 'п. 176')
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('Учебное транспортное средство', "O'quv transport vositasi"), ('Опасный поворот', 'Xavfli burilish'), ('Шипованные шины', 'Shipli shinalar')], 0,
  'Треугольник с красной каймой и буквой «O‘» — «Учебное транспортное средство». Ставится спереди и сзади.', "Qizil hoshiyali va «O‘» harfli uchburchak — «O'quv transport vositasi». Oldinga va orqaga qo'yiladi.", 'sign:oz.learn', 'п. 176')
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('ТС с шипованными шинами', 'Shipli shinali TV'), ('Тихоходное ТС', 'Sekin yuradigan TV'), ('Учебное ТС', "O'quv TV")], 0,
  'Треугольник с красной каймой и буквой «T» сзади — ТС с шипованными шинами.', "Orqadagi qizil hoshiyali va «T» harfli uchburchak — shipli shinali TV.", 'sign:oz.spikes', 'п. 176')
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('Крупногабаритный груз', 'Katta gabaritli yuk'), ('Дорожные работы', "Yo'l ishlari"), ('Опасный груз', 'Xavfli yuk')], 0,
  'Квадрат с красно-белыми диагональными полосами — «Крупногабаритный груз».', "Qizil-oq diagonal chiziqli kvadrat — «Katta gabaritli yuk».", 'sign:oz.big', 'п. 176')
q(T, 'Что означает этот опознавательный знак сзади на автопоезде?', 'Avtopoyezd orqasidagi bu taniqlik belgisi nimani bildiradi?',
  [('Длинномерное ТС (длиннее 20 м или с двумя и более прицепами)', "Uzun o'lchamli TV (20 m dan uzun yoki ikki va undan ortiq tirkamali)"), ('Тихоходное ТС', 'Sekin yuradigan TV'), ('Буксировка', 'Shatakka olish')], 0,
  'Жёлтый прямоугольник с красной каймой — «Длинномерное ТС». Ставится сзади на ТС длиннее 20 м или автопоезда с двумя и более прицепами.', "Qizil hoshiyali sariq to'g'ri to'rtburchak — «Uzun o'lchamli TV». 20 m dan uzun TV yoki ikki va undan ortiq tirkamali avtopoyezdlarga orqadan qo'yiladi.", 'sign:oz.long', 'п. 176')
q(T, 'Что означает этот опознавательный знак?', 'Bu taniqlik belgisi nimani bildiradi?',
  [('Врач', 'Shifokor'), ('Скорая помощь', 'Tez yordam'), ('Аптека', 'Dorixona')], 0,
  'Синий квадрат с белым кругом и красным крестом — «Врач». Ставится по желанию водителя-врача.', "Oq doira va qizil xochli ko'k kvadrat — «Shifokor». Shifokor-haydovchining xohishiga ko'ra qo'yiladi.", 'sign:oz.doctor', 'п. 176')
q(T, 'Кто может установить на машину этот опознавательный знак?', "Mashinaga bu taniqlik belgisini kim o'rnatishi mumkin?",
  [('Водители-инвалиды I и II групп или перевозящие инвалидов и детей-инвалидов', "I va II guruh nogiron haydovchilar yoki nogironlar va nogiron bolalarni tashuvchilar"), ('Любой водитель', 'Har qanday haydovchi'), ('Только такси', 'Faqat taksi')], 0,
  'Знак «Инвалид» могут ставить водители-инвалиды I и II групп, а также те, кто перевозит инвалидов или детей-инвалидов.', "«Nogiron» belgisini I va II guruh nogiron haydovchilar, shuningdek nogironlar yoki nogiron bolalarni tashuvchilar qo'yishi mumkin.", 'sign:oz.disabled', 'п. 176')
q(T, 'Что означает такая оранжево-белая табличка на грузовике?', "Yuk avtomobilidagi bunday to'q sariq-oq lavha nimani bildiradi?",
  [('Перевозка опасного груза', 'Xavfli yuk tashish'), ('Крупногабаритный груз', 'Katta gabaritli yuk'), ('Номер маршрута', "Yo'nalish raqami")], 0,
  'Знак «Опасный груз» (оранжевая и белая части) ставится спереди и сзади на ТС с опасными грузами.', "«Xavfli yuk» belgisi (to'q sariq va oq qismlar) xavfli yuk tashiydigan TVga oldidan va orqasidan qo'yiladi.", 'sign:oz.danger', 'п. 176')
q(T, 'Где на машине размещают знак «Начинающий водитель»?', "«Yangi haydovchi» belgisi mashinaning qayeriga qo'yiladi?",
  [('Сзади', 'Orqaga'), ('Спереди', 'Oldiga'), ('На крыше', 'Tomga')], 0,
  'Знак «Начинающий водитель» ставится сзади ТС.', "«Yangi haydovchi» belgisi TV orqasiga qo'yiladi.", 'sign:oz.novice', 'п. 176')
q(T, 'Знак «Ограничение скорости» (3.24) на задней стенке грузовика. Что он означает?', "Yuk avtomobilining orqa devoridagi «Tezlik cheklangan» belgisi (3.24) nimani bildiradi?",
  [('Это ТС не может ехать быстрее указанной скорости', "Bu TV ko'rsatilgan tezlikdan tez yura olmaydi"), ('Всем, кто сзади, нельзя ехать быстрее', "Orqadagi hammaga tezroq yurish mumkin emas"), ('Рекомендация для обгона', "Quvib o'tish uchun tavsiya")], 0,
  'Опознавательный знак «Ограничение скорости» ставят на ТС, которым по правилам или техпаспорту нельзя ехать быстрее указанной скорости (дети, тяжёлые, опасные, крупногабаритные грузы).', "«Tezlik cheklangan» taniqlik belgisi qoidalar yoki texpasport bo'yicha ko'rsatilgan tezlikdan tez yura olmaydigan TVga qo'yiladi (bolalar, og'ir, xavfli, katta gabaritli yuklar).", 'sign:3.24', 'п. 176')
q(T, 'Можно ли наносить на автомобиль рекламу и надписи без разрешения?', "Avtomobilga ruxsatsiz reklama va yozuvlar tushirish mumkinmi?", [YES, NO, ('Если это ваша фирма', "Agar bu sizning firmangiz bo'lsa")], 1,
  'Запрещено наносить на ТС знаки и надписи, кроме установленных, и рекламу без установленного порядка.', "TVga belgilanganlardan tashqari belgi va yozuvlarni, shuningdek belgilangan tartibsiz reklamani tushirish taqiqlanadi.", None, 'п. 176')

# ── техсостояние ──
T = 'tech'
q(T, 'Можно ли ездить на машине, которая не прошла техосмотр?', "Texnik ko'rikdan o'tmagan mashinada yurish mumkinmi?", [YES, NO, ('Месяц можно', 'Bir oy mumkin')], 1,
  'Эксплуатация ТС, не прошедших технический осмотр, запрещена.', "Texnik ko'rikdan o'tmagan TVni ishlatish taqiqlanadi.", None, 'п. 179')
q(T, 'Можно ли поставить на личную машину жёлтый проблесковый маячок без регистрации в ГАИ?', "Shaxsiy mashinaga YHXXda ro'yxatdan o'tkazmasdan sariq miltillovchi chiroq o'rnatish mumkinmi?", [YES, NO, ('Если не включать', 'Yoqmasa')], 1,
  'Запрещено эксплуатировать ТС с маячками и спецсигналами, установленными без согласования с ГАИ.', "YHXX bilan kelishilmasdan o'rnatilgan chiroq va maxsus signalli TVni ishlatish taqiqlanadi.", None, 'п. 179')
q(T, 'Что обязательно должно быть исправно у велосипеда?', "Velosipedda nima albatta soz bo'lishi kerak?",
  [('Тормоза и звуковой сигнал', "Tormozlar va tovush signali"), ('Только руль', 'Faqat rul'), ('Багажник', 'Bagajnik')], 0,
  'Велосипед должен иметь исправные тормоза и звуковой сигнал.', "Velosipedda soz tormozlar va tovush signali bo'lishi kerak.", None, 'п. 167')
q(T, 'Можно ли ездить с поддельными или изменёнными номерами?', "Soxta yoki o'zgartirilgan raqamlar bilan yurish mumkinmi?", [YES, NO, ('Временно можно', 'Vaqtincha mumkin')], 1,
  'Эксплуатация ТС с поддельными или изменёнными номерами запрещена.', "Soxta yoki o'zgartirilgan raqamli TVni ishlatish taqiqlanadi.", None, 'п. 179')

# ── таблички в ситуациях ──
T = 'signs'
q(T, 'Под знаком «Скользкая дорога» висит табличка «200 m» со стрелками вверх-вниз. Что это значит?', "«Sirpanchiq yo'l» belgisi ostida yuqori-past strelkali «200 m» lavhasi bor. Bu nimani bildiradi?",
  [('Опасный участок длиной 200 м', "200 m uzunlikdagi xavfli qism"), ('Опасность через 200 м', '200 m dan keyin xavf'), ('Ехать 200 км/ч', '200 km/soat yurish')], 0,
  'Табличка 7.2.1 «Зона действия» показывает протяжённость опасного участка.', "7.2.1 «Amal qilish hududi» lavhasi xavfli qism uzunligini ko'rsatadi.", 'sign:7.2.1', 'Прил. 1')
q(T, 'Под предупреждающим знаком висит табличка «150 m». Что она означает?', "Ogohlantiruvchi belgi ostida «150 m» lavhasi bor. U nimani bildiradi?",
  [('Расстояние от знака до опасного места', 'Belgidan xavfli joygacha masofa'), ('Длина опасного участка', "Xavfli qism uzunligi"), ('Ограничение скорости', 'Tezlik cheklovi')], 0,
  'Табличка 7.1.1 «Расстояние до объекта» указывает расстояние от знака до начала опасного участка или места ограничения.', "7.1.1 «Obyektgacha masofa» lavhasi belgidan xavfli qism boshlanishi yoki cheklov joyigacha masofani ko'rsatadi.", 'sign:7.1.1', 'Прил. 1')
q(T, 'Знак «Стоянка запрещена» с табличкой с изображением грузовика. На кого он действует?', "Yuk avtomobili tasvirli lavha bilan «To'xtab turish taqiqlangan» belgisi. U kimga taalluqli?",
  [('Только на грузовые ТС более 3,5 т', 'Faqat 3,5 t dan ortiq yuk TVga'), ('На всех', 'Hammaga'), ('На всех, кроме грузовиков', 'Yuk avtomobillaridan tashqari hammaga')], 0,
  'Табличка 7.4.1 ограничивает действие знака грузовыми ТС (в том числе с прицепом) разрешённой массой более 3,5 т.', "7.4.1 lavhasi belgi amalini ruxsat etilgan massasi 3,5 t dan ortiq yuk TVga (shu jumladan tirkamali) cheklaydi.", 'sign:7.4.1', 'Прил. 1')
q(T, 'Под знаком «Остановка запрещена» табличка «8:00–17:00». Можно ли остановиться в 19:00?', "«To'xtash taqiqlangan» belgisi ostida «8:00–17:00» lavhasi. Soat 19:00 da to'xtash mumkinmi?",
  [('Можно: знак действует только в указанное время', "Mumkin: belgi faqat ko'rsatilgan vaqtda amal qiladi"), ('Нельзя', 'Mumkin emas'), ('Только по выходным', 'Faqat dam olish kunlari')], 0,
  'Табличка 7.5.4 «Время действия» означает, что знак действует только в указанное время суток.', "7.5.4 «Amal qilish vaqti» lavhasi belgi faqat sutkaning ko'rsatilgan vaqtida amal qilishini bildiradi.", 'sign:7.5.4', 'Прил. 1')
q(T, 'Под знаком «Место стоянки» табличка с часами и «2 h». Что это значит?', "«To'xtab turish joyi» belgisi ostida soat va «2 h» lavhasi. Bu nimani bildiradi?",
  [('Стоять можно не дольше 2 часов', "2 soatdan ko'p turish mumkin emas"), ('Стоянка открыта 2 часа в день', 'Joy kuniga 2 soat ochiq'), ('Стоянка платная через 2 часа', '2 soatdan keyin pullik')], 0,
  'Табличка 7.9 ограничивает максимальное время стоянки в зоне знака 5.15.', "7.9 lavhasi 5.15 belgisi hududida eng ko'p to'xtab turish vaqtini cheklaydi.", 'sign:7.9', 'Прил. 1')
q(T, 'Табличка над полосой со стрелкой вниз под знаком. Что она означает?', "Bo'lak ustidagi pastga strelkali lavha. U nimani bildiradi?",
  [('Знак или светофор действует только на эту полосу', "Belgi yoki svetofor faqat shu bo'lakka taalluqli"), ('Конец полосы', "Bo'lakning oxiri"), ('Полоса для грузовиков', "Yuk avtomobillari bo'lagi")], 0,
  'Табличка 7.14 «Полоса движения» указывает полосу, на которую распространяется действие знака или светофора.', "7.14 «Harakat bo'lagi» lavhasi belgi yoki svetofor amali tatbiq etiladigan bo'lakni ko'rsatadi.", 'sign:7.14', 'Прил. 1')
q(T, 'Табличка «Мокрое покрытие» под знаком ограничения скорости. Когда действует ограничение?', "Tezlik cheklovi belgisi ostida «Ho'l qoplama» lavhasi. Cheklov qachon amal qiladi?",
  [('Только когда покрытие мокрое', "Faqat qoplama ho'l bo'lganda"), ('Всегда', 'Doim'), ('Только зимой', 'Faqat qishda')], 0,
  'Табличка 7.16 означает, что знак действует только в период, когда покрытие проезжей части мокрое.', "7.16 lavhasi belgi faqat qatnov qismi qoplamasi ho'l bo'lgan davrda amal qilishini bildiradi.", 'sign:3.24', 'Прил. 1')
q(T, 'Табличка «Кроме инвалидов» под запрещающим знаком. Что она означает?', "Taqiqlovchi belgi ostida «Nogironlardan tashqari» lavhasi. U nimani bildiradi?",
  [('Знак не распространяется на ТС с опознавательным знаком «Инвалид»', "Belgi «Nogiron» taniqlik belgisi bor TVga taalluqli emas"), ('Знак касается только инвалидов', 'Belgi faqat nogironlarga taalluqli'), ('Вход для инвалидов', 'Nogironlar uchun kirish')], 0,
  'Табличка 7.18 означает, что действие знака не распространяется на ТС с опознавательным знаком «Инвалид».', "7.18 lavhasi belgi amali «Nogiron» taniqlik belgisi bor TVga taalluqli emasligini bildiradi.", 'sign:oz.disabled', 'Прил. 1')
q(T, 'Под знаком «Ограничение массы» табличка «7 t». К кому относится?', "Massa cheklovi belgisi ostida «7 t» lavhasi. Kimga taalluqli?",
  [('К ТС, у которых разрешённая максимальная масса больше 7 т', "Ruxsat etilgan eng katta massasi 7 t dan ortiq TVga"), ('К ТС легче 7 т', '7 t dan yengil TVga'), ('Ко всем', 'Hammaga')], 0,
  'Табличка 7.11 означает, что знак действует только на ТС с разрешённой максимальной массой больше указанной.', "7.11 lavhasi belgi faqat ruxsat etilgan eng katta massasi ko'rsatilganidan ortiq TVga amal qilishini bildiradi.", 'sign:7.11', 'Прил. 1')
q(T, 'Табличка «Фото- и видеофиксация» под знаком. Что она означает?', "Belgi ostidagi «Foto va video qayd etish» lavhasi nimani bildiradi?",
  [('Нарушение требований знака фиксируется камерами', "Belgi talablarining buzilishi kameralar bilan qayd etiladi"), ('Можно фотографировать', 'Suratga olish mumkin'), ('Место для селфи', 'Selfi joyi')], 0,
  'Табличка 7.19 информирует, что нарушения фиксируются средствами фото- и видеофиксации.', "7.19 lavhasi qoidabuzarliklar foto va video qayd etish vositalari bilan qayd etilishini bildiradi.", 'sign:7.19', 'Прил. 1')
q(T, 'Что значит синий фон на знаке-указателе направлений?', "Yo'nalish ko'rsatkichi belgisidagi ko'k fon nimani bildiradi?",
  [('Объект за пределами населённого пункта, по обычной дороге', "Obyekt aholi punktidan tashqarida, oddiy yo'l bo'ylab"), ('Объект внутри населённого пункта', 'Obyekt aholi punkti ichida'), ('Платная дорога', "Pullik yo'l")], 0,
  'На знаках 5.20.x зелёный или синий фон означает, что объект достижим по автомагистрали или другой дороге за пределами населённого пункта; белый — что объект в этом населённом пункте.', "5.20.x belgilarida yashil yoki ko'k fon obyektga avtomagistral yoki aholi punktidan tashqaridagi boshqa yo'l orqali borish mumkinligini, oq — obyekt shu aholi punktida ekanini bildiradi.", None, 'Прил. 1')
