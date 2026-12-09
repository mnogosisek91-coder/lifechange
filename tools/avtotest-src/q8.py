# -*- coding: utf-8 -*-
# Порция 5б: добивка по общим положениям, переездам, учебной езде, знакам и табличкам.
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))
YES, NO = ('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas')

T = 'duty'
q(T, 'Какое движение установлено на дорогах Узбекистана?', "O'zbekiston yo'llarida qanday harakat o'rnatilgan?",
  [('Правостороннее', "O'ng tomonlama"), ('Левостороннее', 'Chap tomonlama'), ('Зависит от дороги', "Yo'lga bog'liq")], 0,
  'На дорогах Узбекистана установлено правостороннее движение.', "O'zbekiston yo'llarida o'ng tomonlama harakat o'rnatilgan.", None, 'п. 2')
q(T, 'Что относится к предупредительным сигналам водителя?', "Haydovchining ogohlantiruvchi signallariga nima kiradi?",
  [('Указатели поворота, сигналы рукой, стоп-сигнал, звуковой сигнал и мигание фарами', "Burilish ko'rsatkichlari, qo'l ishoralari, stop-signal, tovush signali va faralarni miltillatish"), ('Только звуковой сигнал', 'Faqat tovush signali'), ('Только поворотники', "Faqat burilish chiroqlari")], 0,
  'Предупредительными сигналами считаются сигналы указателями поворота или рукой, стоп-сигнал, звуковой сигнал и переключение света фар.', "Ogohlantiruvchi signallar — burilish ko'rsatkichlari yoki qo'l bilan signallar, stop-signal, tovush signali va fara yorug'ligini almashtirish.", None, 'п. 44')
q(T, 'Что ещё водитель-участник ДТП должен сделать, кроме вызова помощи?', "YTH ishtirokchisi bo'lgan haydovchi yordam chaqirishdan tashqari yana nima qilishi kerak?",
  [('Записать данные свидетелей', "Guvohlar ma'lumotlarini yozib olish"), ('Уехать с места', 'Joydan ketish'), ('Убрать осколки до приезда полиции', 'Politsiya kelguncha siniqlarni yig\'ishtirish')], 0,
  'Участник ДТП оказывает первую помощь, вызывает скорую и записывает фамилии и адреса очевидцев.', "YTH ishtirokchisi birinchi yordam ko'rsatadi, tez yordam chaqiradi va guvohlarning familiya va manzillarini yozib oladi.", None, 'п. 13')
q(T, 'Должен ли пассажир мотоцикла надевать мотошлем?', "Mototsikl yo'lovchisi mototsikl dubulg'asini kiyishi kerakmi?",
  [('Да, застёгнутый', "Ha, bog'langan holda"), ('Нет, только водитель', "Yo'q, faqat haydovchi"), ('Только за городом', 'Faqat shahardan tashqarida')], 0,
  'Водители и пассажиры мотоциклов, мопедов и скутеров обязаны быть в застёгнутом мотошлеме.', "Mototsikl, moped va skuterlarning haydovchi va yo'lovchilari bog'langan mototsikl dubulg'asida bo'lishi shart.", None, 'п. 9')
q(T, 'С какой стороны дороги движется организованная колонна пешеходов?', "Uyushgan piyodalar kolonnasi yo'lning qaysi tomonida harakatlanadi?",
  [('По правой стороне, по ходу движения транспорта', "O'ng tomonda, transport harakati yo'nalishida"), ('По левой, навстречу транспорту', 'Chap tomonda, transportga qarshi'), ('По середине', "O'rtada")], 0,
  'Организованная колонна пешеходов движется по правой стороне проезжей части в направлении движения ТС.', "Uyushgan piyodalar kolonnasi qatnov qismining o'ng tomonida TV harakati yo'nalishida yuradi.", None, 'п. 16')
q(T, 'Что водитель автобуса обязан сделать перед началом движения с пассажирами?', "Avtobus haydovchisi yo'lovchilar bilan harakatni boshlashdan oldin nima qilishi shart?",
  [('Проинструктировать пассажиров и убедиться в безопасности перевозки', "Yo'lovchilarga yo'l-yo'riq berish va tashish xavfsizligiga ishonch hosil qilish"), ('Включить музыку', 'Musiqa yoqish'), ('Собрать документы пассажиров', "Yo'lovchilar hujjatlarini yig'ish")], 0,
  'До начала движения водитель инструктирует пассажиров и убеждается, что посадка безопасна.', "Harakatni boshlashdan oldin haydovchi yo'lovchilarga yo'l-yo'riq beradi va o'tqazish xavfsiz ekaniga ishonch hosil qiladi.", None, 'п. 157')
q(T, 'Может ли должностное лицо выпустить на линию неисправный автобус «на один рейс»?', "Mansabdor shaxs nosoz avtobusni «bitta reysga» liniyaga chiqarishi mumkinmi?", [YES, NO, ('С разрешения водителя', 'Haydovchi ruxsati bilan')], 1,
  'Должностным лицам запрещено выпускать на линию неисправные, незарегистрированные или не прошедшие техосмотр ТС.', "Mansabdor shaxslarga nosoz, ro'yxatdan o'tmagan yoki texnik ko'rikdan o'tmagan TVni liniyaga chiqarish taqiqlanadi.", None, 'п. 180')
q(T, 'Можно ли выезжать гусеничным трактором на асфальтированную дорогу?', "Zanjirli traktorda asfaltlangan yo'lga chiqish mumkinmi?", [YES, NO, ('Ночью можно', 'Tunda mumkin')], 1,
  'Запрещено выводить гусеничные тракторы на дороги с асфальтовым и бетонным покрытием.', "Zanjirli traktorlarni asfalt va beton qoplamali yo'llarga chiqarish taqiqlanadi.", 'sign:3.6', 'п. 180')
q(T, 'Можно ли работать в такси без разрешения на перевозку пассажиров?', "Yo'lovchi tashish ruxsatisiz taksida ishlash mumkinmi?", [YES, NO, ('По выходным можно', 'Dam olish kunlari mumkin')], 1,
  'Эксплуатация такси без разрешения на перевозку пассажиров запрещена.', "Yo'lovchi tashish ruxsatisiz taksini ishlatish taqiqlanadi.", 'sign:7.4.10', 'п. 179')

T = 'rail'
q(T, 'Машина заглохла на переезде. Что сделать в первую очередь?', "Mashina kesishmada o'chib qoldi. Avvalo nima qilish kerak?",
  [('Немедленно высадить людей', "Darhol odamlarni tushirish"), ('Пытаться завести до последнего', "Oxirigacha o't oldirishga urinish"), ('Звонить в сервис', 'Servisga qo\'ng\'iroq qilish')], 0,
  'При вынужденной остановке на переезде водитель немедленно высаживает людей и принимает меры к освобождению переезда.', "Kesishmada majburiy to'xtaganda haydovchi darhol odamlarni tushiradi va kesishmani bo'shatish choralarini ko'radi.", 'sign:1.1', 'п. 120')
q(T, 'Что водитель должен проверить перед въездом на переезд?', "Haydovchi kesishmaga kirishdan oldin nimani tekshirishi kerak?",
  [('Указания дежурного, сигналы, положение шлагбаума и отсутствие поезда', "Navbatchi ko'rsatmalari, signallar, shlagbaum holati va poyezd yo'qligini"), ('Только светофор', 'Faqat svetoforni'), ('Ничего', 'Hech narsani')], 0,
  'Перед переездом водитель руководствуется указаниями дежурного, сигналами, положением шлагбаума и убеждается, что поезд не приближается.', "Kesishma oldida haydovchi navbatchi ko'rsatmalari, signallar, shlagbaum holatiga amal qiladi va poyezd yaqinlashmayotganiga ishonch hosil qiladi.", 'sign:1.2', 'п. 117')
q(T, 'Что нужно, чтобы проехать переезд на машине, которая не может ехать быстрее 8 км/ч?', "8 km/soatdan tez yura olmaydigan mashinada kesishmadan o'tish uchun nima kerak?",
  [('Разрешение начальника дистанции пути', "Yo'l distansiyasi boshlig'ining ruxsati"), ('Ничего', 'Hech narsa'), ('Сопровождение ДПС', 'YPX kuzatuvi')], 0,
  'Проезд через переезд ТС со скоростью менее 8 км/ч допускается только с разрешения начальника дистанции пути.', "Tezligi 8 km/soatdan kam TVning kesishmadan o'tishi faqat yo'l distansiyasi boshlig'i ruxsati bilan.", 'sign:1.1', 'п. 118')
q(T, 'Можно ли развернуться на железнодорожном переезде?', "Temir yo'l kesishmasida qayrilib olish mumkinmi?", [YES, NO, ('Если поезда нет', "Poyezd bo'lmasa")], 1,
  'Разворот на железнодорожных переездах запрещён.', "Temir yo'l kesishmalarida qayrilib olish taqiqlanadi.", 'sign:1.2', 'п. 62')
q(T, 'Можно ли развернуться на мосту?', "Ko'prikda qayrilib olish mumkinmi?", [YES, NO, ('Если широкий', "Keng bo'lsa")], 1,
  'Разворот запрещён на мостах, путепроводах, эстакадах и под ними (кроме разрешённых мест).', "Ko'priklarda, yo'l o'tkazgichlarda, estakadalarda va ularning ostida (ruxsat etilgan joylardan tashqari) qayrilib olish taqiqlanadi.", 'sign:3.19', 'п. 62')

T = 'tow'
q(T, 'Где можно проводить учебную езду на дорогах?', "Yo'llarda o'quv haydashni qayerda o'tkazish mumkin?",
  [('Только по маршрутам, согласованным с ГАИ', "Faqat YHXX bilan kelishilgan yo'nalishlarda"), ('Где угодно', 'Istalgan joyda'), ('Только на автомагистрали', 'Faqat avtomagistralda')], 0,
  'Маршруты учебной езды согласуются с ГАИ, на других дорогах обучение запрещено.', "O'quv haydash yo'nalishlari YHXX bilan kelishiladi, boshqa yo'llarda o'qitish taqiqlanadi.", 'sign:oz.learn', 'п. 151')
q(T, 'Кого можно допустить к учебной езде на дорогах?', "Yo'llarda o'quv haydashga kimni qo'yish mumkin?",
  [('Ученика с начальными навыками вождения, знающего ПДД, вместе с инструктором', "Boshlang'ich haydash ko'nikmalariga ega, YHQni biladigan o'quvchini instruktor bilan"), ('Любого без подготовки', 'Tayyorgarliksiz har kimni'), ('Только с правами', 'Faqat guvohnomasi borni')], 0,
  'На дороги допускают обучаемого, у которого есть первоначальные навыки, который знает Правила, и только с инструктором.', "Yo'llarga dastlabki ko'nikmalari bor, Qoidalarni biladigan o'quvchi faqat instruktor bilan qo'yiladi.", 'sign:oz.learn', 'п. 147')
q(T, 'Какой ширины рефрижератор требует согласования движения с ГАИ?', "Qanday kenglikdagi refrijerator harakatini YHXX bilan kelishish talab qilinadi?",
  [('Более 2,6 м', "2,6 m dan ortiq"), ('Более 2 м', "2 m dan ortiq"), ('Более 3,5 м', "3,5 m dan ortiq")], 0,
  'Согласование нужно для ТС шире 2,55 м, а для рефрижераторов и изотермических кузовов — шире 2,6 м.', "2,55 m dan keng TV, refrijerator va izotermik kuzovlar uchun esa 2,6 m dan keng bo'lsa kelishish kerak.", 'sign:3.14', 'п. 164')

T = 'signs'
q(T, 'Кто может ехать по дороге со знаком «Дорога для автомобилей»?', "«Avtomobillar uchun yo'l» belgisi bor yo'lda kim yurishi mumkin?",
  [('Автомобили, автобусы, мотоциклы, мопеды и скутеры', 'Avtomobillar, avtobuslar, mototsikllar, mopedlar va skuterlar'), ('Велосипедисты', 'Velosipedchilar'), ('Пешеходы', 'Piyodalar')], 0,
  'Знак 5.3: дорога предназначена только для автомобилей, автобусов, мотоциклов, электромотоциклов, мопедов, скутеров и малых мототранспортных средств.', "5.3 belgisi: yo'l faqat avtomobillar, avtobuslar, mototsikllar, elektromototsikllar, mopedlar, skuterlar va kichik mototransport uchun.", 'sign:5.3', 'Прил. 1')
q(T, 'Под знаком «Стоянка запрещена» табличка со стрелкой вверх и «15 m». Что она означает?', "«To'xtab turish taqiqlangan» ostida yuqoriga strelkali «15 m» lavhasi. U nimani bildiradi?",
  [('Начало зоны действия знака', 'Belgi amal qilish hududining boshlanishi'), ('Конец зоны', 'Hudud oxiri'), ('Стоянка разрешена 15 минут', "15 daqiqa turishga ruxsat")], 0,
  'Табличка 7.2.2 обозначает начало зоны действия знаков 3.27–3.30.', "7.2.2 lavhasi 3.27–3.30 belgilari amal qilish hududining boshlanishini bildiradi.", 'sign:7.2.2', 'Прил. 1')
q(T, 'Под знаком «Остановка запрещена» табличка со стрелками вверх и вниз. Что она означает?', "«To'xtash taqiqlangan» ostida yuqori va pastga strelkali lavha. U nimani bildiradi?",
  [('Вы находитесь в зоне действия знака', 'Siz belgi amal qilish hududidasiz'), ('Можно остановиться', "To'xtash mumkin"), ('Двустороннее движение', 'Ikki tomonlama harakat')], 0,
  'Табличка 7.2.4 информирует, что ТС находится в зоне действия знаков 3.27–3.30.', "7.2.4 lavhasi TV 3.27–3.30 belgilari amal qilish hududida ekanini bildiradi.", 'sign:7.2.4', 'Прил. 1')
q(T, 'Под знаком «Место стоянки» табличка с электромобилем. Кто может там стоять?', "«To'xtab turish joyi» ostida elektromobil tasvirli lavha. U yerda kim turishi mumkin?",
  [('Только электромобили', 'Faqat elektromobillar'), ('Все, кроме электромобилей', 'Elektromobillardan tashqari hamma'), ('Только такси', 'Faqat taksi')], 0,
  'Табличка 7.4.9 распространяет действие знака только на электромобили.', "7.4.9 lavhasi belgi amalini faqat elektromobillarga tatbiq etadi.", 'sign:7.4.9', 'Прил. 1')
q(T, 'Знак «Школа» (5.46). Где его устанавливают?', "«Maktab» belgisi (5.46). U qayerga o'rnatiladi?",
  [('Перед школами и дошкольными учреждениями', "Maktablar va maktabgacha ta'lim muassasalari oldida"), ('У автошкол', 'Avtomaktablar yonida'), ('На автомагистралях', 'Avtomagistrallarda')], 0,
  'Знак 5.46 «Школа» ставится перед общеобразовательными школами и дошкольными учреждениями.', "5.46 «Maktab» belgisi umumta'lim maktablari va maktabgacha ta'lim muassasalari oldida o'rnatiladi.", 'sign:1.21', 'Прил. 1')
q(T, 'Под знаком «Поворот налево запрещён» табличка с изображением грузовика. Может ли легковой автомобиль повернуть налево?', "«Chapga burilish taqiqlangan» belgisi ostida yuk avtomobili tasvirli lavha. Yengil avtomobil chapga burilishi mumkinmi?",
  [('Может: знак касается только грузовиков более 3,5 т', "Mumkin: belgi faqat 3,5 t dan ortiq yuk avtomobillariga taalluqli"), ('Не может', 'Mumkin emas'), ('Только ночью', 'Faqat tunda')], 0,
  'С табличкой 7.4.1 знак распространяется только на грузовые ТС разрешённой массой более 3,5 т.', "7.4.1 lavhasi bilan belgi faqat ruxsat etilgan massasi 3,5 t dan ortiq yuk TVga taalluqli.", 'sign:3.18.2', 'Прил. 1')
q(T, 'Что запрещает знак «Движение механических транспортных средств запрещено»?', "«Mexanik transport vositalarining harakatlanishi taqiqlanadi» belgisi nimani taqiqlaydi?",
  [('Движение всех механических ТС (велосипеды и пешеходы могут)', "Barcha mexanik TV harakatini (velosiped va piyodalar mumkin)"), ('Только грузовики', 'Faqat yuk avtomobillarini'), ('Пешеходов', 'Piyodalarni')], 0,
  'Знак 3.3 запрещает движение всех механических транспортных средств.', "3.3 belgisi barcha mexanik transport vositalarining harakatini taqiqlaydi.", 'sign:3.3', 'Прил. 1')
q(T, 'Может ли водитель с опознавательным знаком «Инвалид» въехать под знак «Движение запрещено»?', "«Nogiron» taniqlik belgisi bor haydovchi «Harakatlanish taqiqlanadi» belgisi ostiga kirishi mumkinmi?",
  [('Может', 'Mumkin'), ('Не может', 'Mumkin emas'), ('Только с табличкой «Такси»', '«Taksi» lavhasi bilan')], 0,
  'Водители-инвалиды с опознавательным знаком «Инвалид» могут отступать от требований знаков 3.2, 3.3 и 3.28.', "«Nogiron» taniqlik belgisi bor nogiron haydovchilar 3.2, 3.3 va 3.28 belgilari talablaridan chekinishi mumkin.", 'sign:3.2', 'Прил. 1')
q(T, 'Можно ли жителю квартала въехать к своему дому под знак «Движение запрещено»?', "Mavze aholisi o'z uyiga «Harakatlanish taqiqlanadi» belgisi ostidan kirishi mumkinmi?",
  [('Можно, въезжая и выезжая через ближайший перекрёсток', "Eng yaqin chorraha orqali kirib-chiqib, mumkin"), ('Нельзя', 'Mumkin emas'), ('Только пешком', 'Faqat piyoda')], 0,
  'Знаки 3.2–3.8 не распространяются на ТС граждан, живущих в обозначенной зоне, и обслуживающих её предприятий. Въезжать и выезжать нужно на ближайшем к цели перекрёстке.', "3.2–3.8 belgilari belgilangan hududda yashovchi fuqarolar va unga xizmat ko'rsatuvchi korxonalar TVga taalluqli emas. Maqsadga eng yaqin chorrahadan kirib-chiqish kerak.", 'sign:3.2', 'Прил. 1')
