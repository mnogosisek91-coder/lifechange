# -*- coding: utf-8 -*-
# Порция 3: ситуации по знакам и нормам ПДД РУз (сверено с lex.uz/docs/5953883).
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))

# ── знаки в ситуациях ──
T = 'signs'
q(T, 'На узком участке стоит этот знак. Встречный автомобиль уже въехал на участок. Ваши действия?', "Tor qismda shu belgi turibdi. Qarama-qarshi avtomobil allaqachon bu qismga kirgan. Nima qilasiz?",
  [('Въехать: у меня тоже есть право', 'Kirish: menda ham huquq bor'), ('Пропустить встречного, потом въехать', "Qarama-qarshi avtomobilni o'tkazib, keyin kirish"), ('Посигналить и ехать', 'Signal chalib yurish')], 1,
  'Знак 2.6 «Преимущество встречного движения»: нельзя въезжать на узкий участок, если это затруднит встречное движение. Встречный имеет преимущество.', "2.6 belgisi: qarama-qarshi harakatga qiyinchilik tug'dirsa, tor qismga kirish mumkin emas. Qarama-qarshi transport imtiyozga ega.", 'sign:2.6', 'Прил. 1')
q(T, 'Вы едете по узкому участку, перед ним стоял этот знак. Навстречу подъезжает машина. Кто проезжает первым?', "Siz tor qismda ketyapsiz, undan oldin shu belgi turgan. Qarshingizdan mashina kelyapti. Kim birinchi o'tadi?",
  [('Вы', 'Siz'), ('Встречная машина', 'Qarama-qarshi mashina'), ('Тот, кто справа', "O'ng tomondagi")], 0,
  'Знак 2.7 «Преимущество перед встречным движением» даёт вам право проехать узкий участок первым.', "2.7 belgisi tor qismdan birinchi bo'lib o'tish huquqini sizga beradi.", 'sign:2.7', 'Прил. 1')
q(T, 'Можно ли по этому знаку буксировать сломанный легковой автомобиль?', "Shu belgi ostida buzilgan yengil avtomobilni shatakka olish mumkinmi?",
  [('Можно, знак только про прицепы', 'Mumkin, belgi faqat tirkamalar haqida'), ('Нельзя: знак запрещает и буксировку механических ТС', "Mumkin emas: belgi mexanik TVni shatakka olishni ham taqiqlaydi"), ('Можно днём', 'Kunduzi mumkin')], 1,
  'Знак 3.7 запрещает движение грузовиков и тракторов с прицепами, а также буксировку механических транспортных средств.', "3.7 belgisi yuk avtomobillari va traktorlarning tirkama bilan harakatlanishini hamda mexanik TVni shatakka olishni taqiqlaydi.", 'sign:3.7', 'Прил. 1')
q(T, 'Что требует этот знак?', 'Bu belgi nimani talab qiladi?',
  [('Проехать медленно', 'Sekin o\'tish'), ('Дальнейшее движение запрещено всем ТС из-за ДТП, аварии, пожара или другой опасности', "YTH, avariya, yong'in yoki boshqa xavf tufayli barcha TV uchun keyingi harakat taqiqlanadi"), ('Объехать по обочине', "Yo'l chetidan aylanib o'tish")], 1,
  'Знак 3.17.2 «Опасность» запрещает дальнейшее движение всех транспортных средств без исключения.', "3.17.2 «Xavf» belgisi barcha transport vositalarining keyingi harakatini istisnosiz taqiqlaydi.", 'sign:3.17.2', 'Прил. 1')
q(T, 'Что требует этот знак?', 'Bu belgi nimani talab qiladi?',
  [('Проезд без остановки у таможни запрещён', "Bojxona oldidan to'xtamasdan o'tish taqiqlanadi"), ('Въезд в страну запрещён', 'Mamlakatga kirish taqiqlanadi'), ('Таможня в 1 км', 'Bojxona 1 km da')], 0,
  'Знак 3.17.1 «Таможня» запрещает проезд без остановки у таможенного поста.', "3.17.1 «Bojxona» belgisi bojxona posti oldidan to'xtamasdan o'tishni taqiqlaydi.", 'sign:3.17.1', 'Прил. 1')
q(T, 'Можно ли проехать мимо этого знака на посту без остановки?', "Postdagi shu belgi yonidan to'xtamasdan o'tish mumkinmi?",
  [('Можно, если нет инспектора', "Inspektor bo'lmasa, mumkin"), ('Нельзя: на посту контроля проверка ТС обязательна', "Mumkin emas: nazorat postida TVni tekshirish majburiy"), ('Можно днём', 'Kunduzi mumkin')], 1,
  'Знак 3.17.3 «Контроль» ставится на постах, где проверка транспортных средств обязательна. Проезд без остановки запрещён.', "3.17.3 «Nazorat» belgisi TVni tekshirish majburiy bo'lgan postlarda o'rnatiladi. To'xtamasdan o'tish taqiqlanadi.", 'sign:3.17.3', 'Прил. 1')
q(T, 'На знаке «Ограничение нагрузки на ось» написано 6 t. Кому запрещено ехать?', "«O'qqa tushadigan yukni cheklash» belgisida 6 t yozilgan. Kimga harakatlanish taqiqlanadi?",
  [('ТС, у которых полная масса больше 6 т', "To'liq massasi 6 t dan ortiq TV"), ('ТС, у которых фактическая нагрузка хотя бы на одну ось больше 6 т', "Kamida bitta o'qqa haqiqiy yuki 6 t dan ortiq TV"), ('Всем грузовикам', 'Barcha yuk avtomobillariga')], 1,
  'Знак 3.12 запрещает движение ТС, у которых фактическая нагрузка на любую ось больше указанной на знаке.', "3.12 belgisi istalgan o'qqa haqiqiy yuki belgida ko'rsatilganidan ortiq TV harakatini taqiqlaydi.", 'sign:3.12', 'Прил. 1')
q(T, 'Кому разрешено ехать по дороге с этим знаком?', "Shu belgi o'rnatilgan yo'lda kimga harakatlanishga ruxsat beriladi?",
  [('Только легковым автомобилям', 'Faqat yengil avtomobillarga'), ('Легковым, автобусам, мотоциклам, маршрутным ТС и грузовикам до 3,5 т', "Yengil avtomobillar, avtobuslar, mototsikllar, yo'nalishli TV va 3,5 t gacha yuk avtomobillariga"), ('Всем, кроме автобусов', 'Avtobuslardan tashqari hammaga')], 1,
  'Знак 4.4 разрешает движение легковых автомобилей, автобусов, мотоциклов, мопедов, маршрутных ТС и грузовиков разрешённой массой до 3,5 т.', "4.4 belgisi yengil avtomobillar, avtobuslar, mototsikllar, mopedlar, yo'nalishli TV va ruxsat etilgan massasi 3,5 t gacha yuk avtomobillari harakatiga ruxsat beradi.", 'sign:4.4', 'Прил. 1')
q(T, 'Как можно объехать препятствие по этому знаку?', "Bu belgi bo'yicha to'siqni qanday aylanib o'tish mumkin?",
  [('Только справа', "Faqat o'ngdan"), ('Только слева', 'Faqat chapdan'), ('С любой стороны', 'Istalgan tomondan')], 2,
  'Знак 4.2.3 разрешает объезд препятствия и справа, и слева.', "4.2.3 belgisi to'siqni o'ngdan ham, chapdan ham aylanib o'tishga ruxsat beradi.", 'sign:4.2.3', 'Прил. 1')
q(T, 'Кто движется по дорожке с этим знаком?', "Shu belgi bilan belgilangan yo'lkada kim harakatlanadi?",
  [('Только пешеходы', 'Faqat piyodalar'), ('Пешеходы, велосипедисты и средства индивидуальной мобильности совместно', "Piyodalar, velosipedchilar va shaxsiy harakatlanish vositalari birgalikda"), ('Мопеды и мотоциклы', 'Mopedlar va mototsikllar')], 1,
  'Знак 4.6.1 обозначает дорожку для совместного движения пешеходов, велосипедистов и СИМ.', "4.6.1 belgisi piyodalar, velosipedchilar va SHHV birgalikda harakatlanadigan yo'lkani bildiradi.", 'sign:4.6.1', 'Прил. 1')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Движение на самокатах, гироскутерах и других СИМ запрещено', 'Samokat, giroskuter va boshqa SHHVda harakatlanish taqiqlanadi'), ('Детская площадка', 'Bolalar maydonchasi'), ('Прокат самокатов', 'Samokat ijarasi')], 0,
  'Знак 3.34 запрещает управлять средствами индивидуальной мобильности.', "3.34 belgisi shaxsiy harakatlanish vositalarini boshqarishni taqiqlaydi.", 'sign:3.34', 'Прил. 1')
q(T, 'Знак «Обгон грузовым автомобилям запрещён» действует. Можно ли грузовику массой 3 т обгонять?', "«Yuk avtomobillariga quvib o'tish taqiqlangan» belgisi amal qiladi. 3 t massali yuk avtomobili quvib o'tishi mumkinmi?",
  [('Можно: знак касается грузовиков массой более 3,5 т', "Mumkin: belgi massasi 3,5 t dan ortiq yuk avtomobillariga taalluqli"), ('Нельзя', 'Mumkin emas'), ('Только легковые', 'Faqat yengil avtomobillarni')], 0,
  'Знак 3.22 запрещает обгон грузовым автомобилям разрешённой массой более 3,5 т.', "3.22 belgisi ruxsat etilgan massasi 3,5 t dan ortiq yuk avtomobillariga quvib o'tishni taqiqlaydi.", 'sign:3.22', 'Прил. 1')
q(T, 'Знак «Ограничение максимальной скорости» стоит перед въездом в населённый пункт. До какого места он действует?', "«Eng yuqori tezlikni cheklash» belgisi aholi punktiga kirishdan oldin turibdi. U qayergacha amal qiladi?",
  [('До ближайшего перекрёстка', 'Eng yaqin chorrahagacha'), ('До знака «Начало населённого пункта»', "«Aholi punktining boshlanishi» belgisigacha"), ('До конца дороги', "Yo'lning oxirigacha")], 1,
  'Знак 3.24, установленный перед населённым пунктом, действует до знака 5.22 «Начало населённого пункта».', "Aholi punktidan oldin o'rnatilgan 3.24 belgisi 5.22 «Aholi punktining boshlanishi» belgisigacha amal qiladi.", 'sign:3.24', 'Прил. 1')
q(T, 'Если за знаком «Обгон запрещён» нет перекрёстков, где заканчивается его действие в населённом пункте?', "«Quvib o'tish taqiqlangan» belgisidan keyin chorraha bo'lmasa, aholi punktida uning amali qayerda tugaydi?",
  [('Через 100 м', '100 m dan keyin'), ('В конце населённого пункта', 'Aholi punktining oxirida'), ('Через 1 км', '1 km dan keyin')], 1,
  'Зона действия знаков 3.16, 3.20, 3.22, 3.24, 3.26–3.30 — до ближайшего перекрёстка, а если его нет — до конца населённого пункта.', "3.16, 3.20, 3.22, 3.24, 3.26–3.30 belgilarining amal qilish hududi eng yaqin chorrahagacha, u bo'lmasa — aholi punktining oxirigacha.", 'sign:3.20', 'Прил. 1')
q(T, 'Распространяется ли знак «Въезд запрещён» на маршрутный автобус?', "«Kirish taqiqlangan» belgisi yo'nalishli avtobusga taalluqlimi?",
  [('Да, на всех', 'Ha, hammaga'), ('Нет, маршрутные ТС — исключение', "Yo'q, yo'nalishli TV istisno"), ('Только ночью', 'Faqat tunda')], 1,
  'Знаки 3.1–3.3, 3.18.1, 3.18.2, 3.19 и 3.27 не распространяются на маршрутные транспортные средства.', "3.1–3.3, 3.18.1, 3.18.2, 3.19 va 3.27 belgilari yo'nalishli transport vositalariga taalluqli emas.", 'sign:3.1', 'Прил. 1')
q(T, 'Такси без маршрута с пассажиром. Можно ли остановиться в зоне знака «Остановка запрещена», чтобы высадить пассажира?', "Yo'nalishsiz taksi yo'lovchi bilan. «To'xtash taqiqlangan» belgisi hududida yo'lovchini tushirish uchun to'xtash mumkinmi?",
  [('Можно: на такси при посадке и высадке пассажиров знак не распространяется', "Mumkin: belgi yo'lovchini chiqarish va tushirishda taksiga taalluqli emas"), ('Нельзя', 'Mumkin emas'), ('Только с аварийкой', 'Faqat avariya signali bilan')], 0,
  'Знак 3.27 не распространяется на такси без маршрута при посадке и высадке пассажиров.', "3.27 belgisi yo'lovchi chiqarish va tushirishda yo'nalishsiz taksiga taalluqli emas.", 'sign:3.27', 'Прил. 1')
q(T, 'На кого не распространяется знак «Стоянка запрещена»?', "«To'xtab turish taqiqlangan» belgisi kimga taalluqli emas?",
  [('На такси с включённым таксометром', 'Taksometri yoqilgan taksiga'), ('На грузовики', 'Yuk avtomobillariga'), ('На всех днём', 'Kunduzi hammaga')], 0,
  'Знаки 3.28–3.30 не распространяются на такси с включённым таксометром.', "3.28–3.30 belgilari taksometri yoqilgan taksiga taalluqli emas.", 'sign:3.28', 'Прил. 1')
q(T, 'Под знаком «Остановка запрещена» висит табличка «Работает эвакуатор». Что это значит?', "«To'xtash taqiqlangan» belgisi ostida «Evakuator ishlaydi» lavhasi bor. Bu nimani bildiradi?",
  [('Эвакуатор бесплатный', 'Evakuator bepul'), ('Машины, остановившиеся в зоне знака, будут эвакуированы', "Belgi hududida to'xtagan mashinalar evakuatsiya qilinadi"), ('Можно оставить машину на 10 минут', 'Mashinani 10 daqiqa qoldirish mumkin')], 1,
  'Табличка 7.21: транспортные средства, остановившиеся в зоне знаков 3.27–3.30, подлежат эвакуации.', "7.21 lavhasi: 3.27–3.30 belgilari hududida to'xtagan transport vositalari evakuatsiya qilinadi.", 'sign:3.27', 'Прил. 1')
q(T, 'Знак «Место стоянки» с табличкой «Инвалиды». Кто может там стоять?', "«To'xtab turish joyi» belgisi «Nogironlar» lavhasi bilan. U yerda kim turishi mumkin?",
  [('Любой, если мест много', "Joy ko'p bo'lsa, har kim"), ('ТС с опознавательным знаком «Инвалид»', "«Nogiron» taniqlik belgisi bor TV"), ('Только такси', 'Faqat taksi')], 1,
  'Табличка 7.17 со знаком 5.15: стоянка предназначена для ТС с опознавательным знаком «Инвалид».', "5.15 belgisi bilan 7.17 lavhasi: to'xtab turish joyi «Nogiron» taniqlik belgisi bor TV uchun.", 'sign:5.15', 'Прил. 1')
q(T, 'На каком расстоянии до опасного места ставят предупреждающие знаки вне населённых пунктов?', "Aholi punktlaridan tashqarida ogohlantiruvchi belgilar xavfli joydan qancha masofada o'rnatiladi?",
  [('50–100 м', '50–100 m'), ('150–300 м', '150–300 m'), ('500–1000 м', '500–1000 m')], 1,
  'Вне населённых пунктов предупреждающие знаки ставят за 150–300 м, в населённых пунктах — за 50–100 м.', "Aholi punktlaridan tashqarida ogohlantiruvchi belgilar 150–300 m oldin, aholi punktlarida — 50–100 m oldin o'rnatiladi.", 'sign:1.30', 'Прил. 1')
q(T, 'На каком расстоянии до опасного места ставят предупреждающие знаки в населённых пунктах?', "Aholi punktlarida ogohlantiruvchi belgilar xavfli joydan qancha masofada o'rnatiladi?",
  [('10–20 м', '10–20 m'), ('50–100 м', '50–100 m'), ('150–300 м', '150–300 m')], 1,
  'В населённых пунктах предупреждающие знаки ставят за 50–100 м до опасного места.', "Aholi punktlarida ogohlantiruvchi belgilar xavfli joydan 50–100 m oldin o'rnatiladi.", 'sign:1.21', 'Прил. 1')
q(T, 'Знак «Дорожные работы» стоит прямо у места работ. Почему так может быть?', "«Yo'l ishlari» belgisi ish joyining yonginasida turibdi. Nega shunday bo'lishi mumkin?",
  [('Это ошибка', 'Bu xato'), ('При краткосрочных работах знак можно ставить за 10–15 м до места работ', "Qisqa muddatli ishlarda belgini ish joyidan 10–15 m oldin qo'yish mumkin"), ('Так ставят всегда', "Doim shunday qo'yiladi")], 1,
  'При краткосрочных работах знак 1.23 может устанавливаться за 10–15 м до места работ.', "Qisqa muddatli ishlarda 1.23 belgisi ish joyidan 10–15 m oldin o'rnatilishi mumkin.", 'sign:1.23', 'Прил. 1')
q(T, 'Что обозначает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Камеры контроля за соблюдением Правил', 'Qoidalar bajarilishini nazorat qiluvchi kameralar'), ('Фотостудия', 'Fotostudiya'), ('Видеосъёмка запрещена', 'Videoga olish taqiqlangan')], 0,
  'Знак 5.41 предупреждает, что соблюдение Правил контролируется стационарными электронными устройствами.', "5.41 belgisi Qoidalar bajarilishi statsionar elektron qurilmalar bilan nazorat qilinishidan ogohlantiradi.", 'sign:5.41', 'Прил. 1')
q(T, 'Рядом с красным сигналом светофора установлен знак 5.42. Что он разрешает?', "Svetoforning qizil signali yonida 5.42 belgisi o'rnatilgan. U nimaga ruxsat beradi?",
  [('Поворот направо на красный, уступив пешеходам и другим ТС', "Piyodalar va boshqa TVga yo'l berib, qizilda o'ngga burilish"), ('Разворот на красный', 'Qizilda qayrilib olish'), ('Проезд прямо на красный ночью', "Tunda qizilda to'g'riga o'tish")], 0,
  'Знак 5.42 «Движение направо на красный сигнал» разрешает поворот направо при запрещающем сигнале. Водитель обязан уступить пешеходам и другим ТС.', "5.42 belgisi taqiqlovchi signalda o'ngga burilishga ruxsat beradi. Haydovchi piyodalar va boshqa TVga yo'l berishi shart.", 'tl:r', 'Прил. 1')
q(T, 'На каком расстоянии от контролируемого участка ставят знак «Радар» для стационарного радара?', "Statsionar radar uchun «Radar» belgisi nazorat qilinadigan joydan qancha masofada qo'yiladi?",
  [('50–100 м', '50–100 m'), ('250–500 м', '250–500 m'), ('1–2 км', '1–2 km')], 1,
  'Знак 5.43 «Радар» для стационарных радаров ставят за 250–500 м до контролируемого места.', "Statsionar radarlar uchun 5.43 «Radar» belgisi nazorat joyidan 250–500 m oldin qo'yiladi.", None, 'Прил. 1')
q(T, 'Что запрещает знак «Экологическая зона»?', "«Ekologik zona» belgisi nimani taqiqlaydi?",
  [('Мусорить', 'Axlat tashlash'), ('Въезд ТС «средней» и «вредной» экологических категорий', "«O'rta» va «zararli» ekologik toifadagi TVning kirishi"), ('Сигналить', 'Signal chalish')], 1,
  'Знак 3.35 запрещает движение ТС «средней» и «вредной» экологических категорий. Его ставят за 150–300 м до въезда в зону.', "3.35 belgisi «o'rta» va «zararli» ekologik toifadagi TV harakatini taqiqlaydi. U zonaga kirishdan 150–300 m oldin qo'yiladi.", None, 'Прил. 1')
q(T, 'Что означает табличка «Слепые пешеходы» под знаком «Пешеходный переход»?', "«Piyodalar o'tish joyi» belgisi ostidagi «Ko'zi ojiz piyodalar» lavhasi nimani bildiradi?",
  [('Переходом пользуются слепые пешеходы', "O'tish joyidan ko'zi ojiz piyodalar foydalanadi"), ('Переход плохо освещён', "O'tish joyi yomon yoritilgan"), ('Переход закрыт', "O'tish joyi yopiq")], 0,
  'Табличка 7.15 предупреждает, что переходом могут пользоваться слепые пешеходы.', "7.15 lavhasi o'tish joyidan ko'zi ojiz piyodalar foydalanishi mumkinligidan ogohlantiradi.", 'sign:5.16.1', 'Прил. 1')
q(T, 'Что означает табличка «Стоянка без работающего двигателя» под знаком «Место стоянки»?', "«To'xtab turish joyi» ostidagi «Dvigatel ishlamay turgan holda to'xtab turish» lavhasi nimani bildiradi?",
  [('Стоять можно только с выключенным двигателем', "Faqat dvigatel o'chirilgan holda turish mumkin"), ('Двигатель глушить запрещено', "Dvigatelni o'chirish taqiqlanadi"), ('Стоянка для электромобилей', 'Elektromobillar uchun joy')], 0,
  'Табличка 7.7 означает, что на стоянке с этим знаком ТС должно стоять с выключенным двигателем.', "7.7 lavhasi bu joyda TV dvigatel o'chirilgan holda turishi kerakligini bildiradi.", 'sign:5.15', 'Прил. 1')
q(T, 'Знак «Подземный пешеходный переход». Может ли пешеход перейти дорогу поверху рядом с ним?', "«Yer osti piyodalar o'tish joyi» belgisi. Piyoda yonidan yo'lni ustidan kesib o'tishi mumkinmi?",
  [('Может, если машин нет', "Mashina bo'lmasa, mumkin"), ('Нет: переходить нужно по переходу, в том числе подземному', "Yo'q: o'tish joyidan, jumladan yer osti o'tish joyidan o'tish kerak"), ('Может днём', 'Kunduzi mumkin')], 1,
  'Пешеходы обязаны переходить дорогу по пешеходным переходам, в том числе подземным и надземным, а при их отсутствии — на перекрёстках.', "Piyodalar yo'lni piyodalar o'tish joylaridan, jumladan yer osti va yer usti o'tish joylaridan, ular bo'lmasa — chorrahalardan kesib o'tishlari shart.", 'sign:5.17.1', 'п. 17')

# ── пешеходы, велосипедисты, СИМ ──
T = 'rail'
q(T, 'Где должны идти пешеходы, если нет тротуара и пешеходной дорожки?', "Trotuar va piyodalar yo'lkasi bo'lmasa, piyodalar qayerdan yurishi kerak?",
  [('По обочине', "Yo'l yoqasidan"), ('По середине дороги', "Yo'lning o'rtasidan"), ('По трамвайным путям', "Tramvay yo'lidan")], 0,
  'Пешеходы движутся по тротуарам и пешеходным дорожкам, а при их отсутствии — по обочине.', "Piyodalar trotuar va piyodalar yo'lkalaridan, ular bo'lmasa — yo'l yoqasidan yuradilar.", None, 'п. 15')
q(T, 'Пешеходная колонна идёт по дороге. Какой ширины она может быть?', "Piyodalar kolonnasi yo'ldan ketmoqda. U qanday kenglikda bo'lishi mumkin?",
  [('Не более 2 человек в ряд', 'Qatorda 2 kishidan oshmasligi'), ('Не более 4 человек в ряд', 'Qatorda 4 kishidan oshmasligi'), ('Без ограничений', 'Cheklovsiz')], 1,
  'Организованная пешеходная колонна идёт по правой стороне, не более чем по 4 человека в ряд.', "Uyushgan piyodalar kolonnasi o'ng tomondan, qatorda 4 kishidan oshmagan holda yuradi.", None, 'п. 16')
q(T, 'Колонна пешеходов идёт ночью. Какие фонари должны быть у сопровождающих?', "Piyodalar kolonnasi tunda yurmoqda. Kuzatuvchilarda qanday chiroqlar bo'lishi kerak?",
  [('Спереди белый, сзади красный', 'Oldida oq, orqada qizil'), ('Спереди красный, сзади белый', 'Oldida qizil, orqada oq'), ('Жёлтые с обеих сторон', 'Ikkala tomonda sariq')], 0,
  'В тёмное время у сопровождающих колонну спереди должен быть белый фонарь, сзади — красный.', "Qorong'ida kolonna kuzatuvchilarida oldinda oq, orqada qizil chiroq bo'lishi kerak.", None, 'п. 16')
q(T, 'Как можно водить организованные группы детей?', "Uyushgan bolalar guruhlarini qanday olib yurish mumkin?",
  [('По проезжей части в любое время', "Qatnov qismida istalgan vaqtda"), ('Только по тротуарам и пешеходным дорожкам, в светлое время, под присмотром взрослых', "Faqat trotuar va piyodalar yo'lkalarida, yorug' vaqtda, kattalar nazoratida"), ('Только ночью', 'Faqat tunda')], 1,
  'Группы детей водят только по тротуарам и пешеходным дорожкам, в светлое время суток и в сопровождении взрослых.', "Bolalar guruhlari faqat trotuar va piyodalar yo'lkalarida, kunduzi va kattalar hamrohligida olib yuriladi.", None, 'п. 16')
q(T, 'Что запрещено пешеходу на проезжей части и пешеходном переходе?', "Qatnov qismi va piyodalar o'tish joyida piyodaga nima taqiqlanadi?",
  [('Пользоваться телефоном, плеером, читать', "Telefon, pleyerdan foydalanish, o'qish"), ('Идти быстро', 'Tez yurish'), ('Смотреть по сторонам', 'Atrofga qarash')], 0,
  'Пешеходам запрещено пользоваться телефоном, плеером и читать на проезжей части и пешеходных переходах.', "Piyodalarga qatnov qismi va o'tish joylarida telefon, pleyerdan foydalanish va o'qish taqiqlanadi.", None, 'п. 19')
q(T, 'Пешеход не успел перейти дорогу с трамвайными путями. Где ему ждать?', "Piyoda tramvay yo'li bor ko'chani kesib o'tishga ulgurmadi. U qayerda kutishi kerak?",
  [('На трамвайных путях', "Tramvay yo'lida"), ('На островке безопасности или линии, разделяющей потоки', "Xavfsizlik orolchasida yoki oqimlarni ajratuvchi chiziqda"), ('Посреди полосы', "Bo'lak o'rtasida")], 1,
  'Пешеходам запрещено останавливаться на трамвайных путях. Ждать нужно на островке безопасности.', "Piyodalarga tramvay yo'lida to'xtash taqiqlanadi. Xavfsizlik orolchasida kutish kerak.", None, 'п. 20')
q(T, 'Велосипедист на тротуаре мешает пешеходам. Что он должен сделать?', "Trotuardagi velosipedchi piyodalarga xalaqit beryapti. U nima qilishi kerak?",
  [('Звонить в звонок и ехать', "Qo'ng'iroq chalib yurish"), ('Спешиться или ехать не быстрее пешехода', 'Velosipeddan tushish yoki piyodadan tez yurmaslik'), ('Объехать по газону', "Maysazordan aylanib o'tish")], 1,
  'При помехе пешеходам велосипедист или водитель СИМ должен спешиться или двигаться со скоростью пешехода. Пешеходы имеют приоритет.', "Piyodalarga xalaqit berganda velosipedchi yoki SHHV haydovchisi tushishi yoki piyoda tezligida harakatlanishi kerak. Piyodalar imtiyozga ega.", None, 'п. 123')
q(T, 'Велосипедист едет по велодорожке, которую пересекает автомобиль, выезжающий со двора. Кто уступает?', "Velosipedchi velosiped yo'lkasidan ketmoqda, uni hovlidan chiqayotgan avtomobil kesib o'tadi. Kim yo'l beradi?",
  [('Велосипедист', 'Velosipedchi'), ('Водитель автомобиля', 'Avtomobil haydovchisi'), ('Тот, кто справа', "O'ngdagi")], 1,
  'Велосипедисты и водители СИМ на своих дорожках имеют приоритет над механическими ТС.', "Velosipedchilar va SHHV haydovchilari o'z yo'lkalarida mexanik TVdan imtiyozga ega.", 'sign:4.5', 'п. 123')
q(T, 'Можно ли ехать на велосипеде по пешеходному переходу?', "Piyodalar o'tish joyidan velosipedda o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя: велосипед нужно вести рядом', "Mumkin emas: velosipedni yetaklab o'tish kerak"), ('Можно ночью', 'Tunda mumkin')], 1,
  'Запрещено пересекать дорогу по пешеходному переходу верхом на велосипеде или СИМ. Их нужно вести.', "Piyodalar o'tish joyidan velosiped yoki SHHVda minib o'tish taqiqlanadi. Ularni yetaklash kerak.", 'sign:5.16.1', 'п. 121')
q(T, 'Можно ли велосипедисту перевозить пассажира или буксировать другой велосипед?', "Velosipedchiga yo'lovchi olib yurish yoki boshqa velosipedni shatakka olish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Только ребёнка', 'Faqat bolani')], 1,
  'Велосипедистам и водителям СИМ запрещено буксировать другие средства и перевозить людей.', "Velosipedchilar va SHHV haydovchilariga boshqa vositalarni shatakka olish va odam tashish taqiqlanadi.", None, 'п. 121')
q(T, 'Какой груз нельзя перевозить на велосипеде?', 'Velosipedda qanday yukni tashish mumkin emas?',
  [('Выступающий за габариты более чем на 0,5 м по длине или ширине', "Uzunligi yoki kengligi bo'yicha gabaritdan 0,5 m dan ko'proq chiqib turgan"), ('Любой рюкзак', 'Har qanday ryukzak'), ('Пакет с продуктами', 'Oziq-ovqat paketi')], 0,
  'Запрещено перевозить груз, который выступает более чем на 0,5 м по длине или ширине или мешает управлению.', "Uzunligi yoki kengligi bo'yicha 0,5 m dan ko'proq chiqib turgan yoki boshqarishga xalaqit beradigan yukni tashish taqiqlanadi.", None, 'п. 121')
q(T, 'Можно ли ехать на велосипеде, держась за руль одной рукой?', "Velosipedda rulni bir qo'l bilan ushlab yurish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно на велодорожке', "Velosiped yo'lkasida mumkin")], 1,
  'Правила запрещают управлять велосипедом или СИМ, держась за руль одной рукой или без рук.', "Velosiped yoki SHHVni bir qo'l bilan yoki qo'lsiz boshqarish taqiqlanadi.", None, 'п. 121')

# ── спецтранспорт, сигналы ──
T = 'cross'
q(T, 'Можно ли обгонять автомобиль с включёнными синими проблесковыми маячками и сиреной?', "Ko'k miltillovchi chiroq va sirenasi yoqilgan avtomobilni quvib o'tish mumkinmi?",
  [('Можно, если он едет медленно', 'Sekin ketayotgan bo\'lsa, mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно справа', "O'ngdan mumkin")], 1,
  'Транспорту с синими маячками и спецсигналом нужно уступить дорогу, обгонять его запрещено.', "Ko'k chiroq va maxsus signalli transportga yo'l berish kerak, uni quvib o'tish taqiqlanadi.", None, 'п. 26')
q(T, 'Вы подъезжаете к стоящей машине с включённым синим маячком. Ваши действия?', "Ko'k chirog'i yoqilgan turgan mashinaga yaqinlashyapsiz. Nima qilasiz?",
  [('Проехать на прежней скорости', 'Avvalgi tezlikda o\'tish'), ('Снизить скорость, чтобы при необходимости остановиться', "Zarur bo'lsa to'xtay oladigan darajada tezlikni pasaytirish"), ('Посигналить', 'Signal chalish')], 1,
  'Приближаясь к стоящему ТС с включённым синим маячком, нужно снизить скорость, чтобы при необходимости немедленно остановиться.', "Ko'k chirog'i yoqilgan turgan TVga yaqinlashganda zarur bo'lsa darhol to'xtay oladigan darajada tezlikni pasaytirish kerak.", None, 'п. 27')
q(T, 'Даёт ли преимущество в движении жёлтый или оранжевый проблесковый маячок?', "Sariq yoki to'q sariq miltillovchi chiroq harakatda imtiyoz beradimi?",
  [('Да', 'Ha'), ('Нет, он только предупреждает об опасности', "Yo'q, u faqat xavfdan ogohlantiradi"), ('Только на перекрёстках', 'Faqat chorrahalarda')], 1,
  'Жёлтые и оранжевые маячки (дорожные работы, эвакуатор, крупногабаритный груз) преимущества в движении не дают.', "Sariq va to'q sariq chiroqlar (yo'l ishlari, evakuator, katta gabaritli yuk) harakatda imtiyoz bermaydi.", None, 'п. 29')
q(T, 'Как можно предупредить об обгоне вместо звукового сигнала?', "Quvib o'tish haqida tovush signali o'rniga qanday ogohlantirish mumkin?",
  [('Миганием дальнего света', "Uzoq yorug'likni miltillatib"), ('Включив аварийку', 'Avariya signalini yoqib'), ('Никак', 'Hech qanday')], 0,
  'Вместо звукового сигнала при обгоне можно подать световой сигнал — кратковременно переключить ближний свет на дальний.', "Quvib o'tishda tovush signali o'rniga yorug'lik signali berish mumkin — yaqin yorug'likni qisqa muddat uzoqqa almashtirish.", None, 'п. 49')
q(T, 'Когда нужно выключить указатель поворота?', "Burilish ko'rsatkichini qachon o'chirish kerak?",
  [('Сразу после окончания манёвра', 'Manyovr tugashi bilan darhol'), ('Через 100 м', '100 m dan keyin'), ('Он может гореть постоянно', 'U doim yonib turishi mumkin')], 0,
  'Сигнал подают заблаговременно до начала манёвра и прекращают сразу после его завершения.', "Signal manyovr boshlanishidan oldin beriladi va u tugashi bilan darhol to'xtatiladi.", None, 'п. 45')
q(T, 'Как подготовиться к повороту направо на дороге с несколькими полосами?', "Bir necha bo'lakli yo'lda o'ngga burilishga qanday tayyorlanish kerak?",
  [('Занять крайнее правое положение на проезжей части', "Qatnov qismida eng o'ng holatni egallash"), ('Повернуть из любой полосы', "Istalgan bo'lakdan burilish"), ('Занять левую полосу', "Chap bo'lakni egallash")], 0,
  'Перед поворотом направо водитель заблаговременно занимает крайнее правое положение на проезжей части.', "O'ngga burilishdan oldin haydovchi qatnov qismida oldindan eng o'ng holatni egallaydi.", 'sign:4.1.2', 'п. 56')
q(T, 'По какой полосе должен ехать автомобиль, который не может двигаться быстрее 40 км/ч?', "40 km/soatdan tez yura olmaydigan avtomobil qaysi bo'lakda yurishi kerak?",
  [('По крайней левой', "Eng chap bo'lakda"), ('По крайней правой', "Eng o'ng bo'lakda"), ('По любой', "Istalganida")], 1,
  'ТС, которые не могут или не должны ехать быстрее 40 км/ч, движутся по крайней правой полосе (кроме случаев объезда, обгона, перестроения для поворота).', "40 km/soatdan tez yura olmaydigan yoki yurmasligi kerak bo'lgan TV eng o'ng bo'lakda harakatlanadi.", None, 'п. 68')
q(T, 'Что запрещено водителю, кроме превышения скорости?', "Tezlikni oshirishdan tashqari haydovchiga nima taqiqlanadi?",
  [('Резко тормозить без необходимости', 'Zaruratsiz keskin tormozlash'), ('Пользоваться зеркалами', 'Ko\'zgulardan foydalanish'), ('Включать ближний свет', "Yaqin yorug'likni yoqish")], 0,
  'Водителю запрещено резко тормозить, если это не нужно для предотвращения ДТП, а также ехать излишне медленно, мешая другим.', "Haydovchiga YTHning oldini olish uchun zarur bo'lmasa keskin tormozlash, shuningdek boshqalarga xalaqit berib haddan tashqari sekin yurish taqiqlanadi.", None, 'п. 81')
q(T, 'Действуют ли сигналы пешеходного светофора на водителей?', "Piyodalar svetofori signallari haydovchilarga taalluqlimi?",
  [('Да', 'Ha'), ('Нет, только на пешеходов (и велосипедистов, если есть их символ)', "Yo'q, faqat piyodalarga (va belgisi bo'lsa velosipedchilarga)"), ('Только ночью', 'Faqat tunda')], 1,
  'Пешеходный и велосипедный сигналы светофора действуют только на пешеходов, велосипедистов и водителей СИМ.', "Piyodalar va velosiped svetofori signallari faqat piyodalar, velosipedchilar va SHHV haydovchilariga taalluqli.", None, 'п. 34')
q(T, 'Загорелся жёлтый, а вы так близко к перекрёстку, что остановиться можно только резким торможением. Что делать?', "Sariq yondi, siz chorrahaga shunchalik yaqinsizki, faqat keskin tormozlab to'xtash mumkin. Nima qilish kerak?",
  [('Резко тормозить в любом случае', 'Har qanday holatda keskin tormozlash'), ('Продолжить движение', 'Harakatni davom ettirish'), ('Сдать назад', 'Orqaga yurish')], 1,
  'Водителю, который при жёлтом сигнале не может остановиться без экстренного торможения, разрешено продолжить движение.', "Sariq signalda favqulodda tormozlashsiz to'xtay olmaydigan haydovchiga harakatni davom ettirishga ruxsat beriladi.", 'tl:y', 'п. 42')

# ── пассажиры, обязанности ──
T = 'duty'
q(T, 'Что водитель обязан сделать перед началом движения, кроме прочего?', "Haydovchi harakatni boshlashdan oldin boshqa narsalar qatori nima qilishi shart?",
  [('Убедиться, что пассажиры сели и двери закрыты', "Yo'lovchilar o'tirganiga va eshiklar yopilganiga ishonch hosil qilish"), ('Включить радио', 'Radioni yoqish'), ('Посигналить', 'Signal chalish')], 0,
  'Перед началом движения водитель обязан убедиться, что пассажиры заняли места и двери закрыты.', "Harakatni boshlashdan oldin haydovchi yo'lovchilar joy olganiga va eshiklar yopilganiga ishonch hosil qilishi shart.", None, 'п. 11')
q(T, 'С какой стороны пассажиры должны выходить из машины?', "Yo'lovchilar mashinadan qaysi tomondan tushishi kerak?",
  [('С любой', 'Istalgan tomondan'), ('Со стороны тротуара или обочины, после полной остановки', "To'liq to'xtagandan keyin trotuar yoki yo'l yoqasi tomondan"), ('Со стороны проезжей части', 'Qatnov qismi tomondan')], 1,
  'Посадка и высадка — только после полной остановки, со стороны тротуара или обочины. Если это невозможно — со стороны проезжей части, если это безопасно.', "Chiqish va tushish faqat to'liq to'xtagandan keyin, trotuar yoki yo'l yoqasi tomondan. Bu imkonsiz bo'lsa — xavfsiz bo'lsa qatnov qismi tomondan.", None, 'п. 23')
q(T, 'Можно ли пассажиру стоять в кузове едущего грузовика?', "Yo'lovchiga ketayotgan yuk avtomobili kuzovida tik turish mumkinmi?",
  [('Можно, если держится', "Ushlab tursa, mumkin"), ('Нельзя', 'Mumkin emas'), ('Можно на малой скорости', 'Past tezlikda mumkin')], 1,
  'Пассажирам запрещено стоять в кузове грузового автомобиля во время движения.', "Yo'lovchilarga harakat paytida yuk avtomobili kuzovida tik turish taqiqlanadi.", None, 'п. 24')
q(T, 'Можно ли водителю высовывать из окна голову во время движения?', "Harakat paytida haydovchiga derazadan boshini chiqarish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя: из салона можно высунуть только руку для подачи сигнала', "Mumkin emas: salondan faqat signal berish uchun qo'lni chiqarish mumkin"), ('Можно при парковке', 'Parkovkada mumkin')], 1,
  'Водителю запрещено высовываться из салона, кроме руки для подачи сигнала.', "Haydovchiga signal berish uchun qo'ldan tashqari salondan chiqish taqiqlanadi.", None, 'п. 12')
q(T, 'Можно ли управлять чужим автомобилем?', "Birovning avtomobilini boshqarish mumkinmi?",
  [('Только с согласия владельца или по доверенности, либо если полис ОСАГО без ограничения водителей', "Faqat egasining roziligi yoki ishonchnoma bilan, yoki OSAGO polisi haydovchilarni cheklamasa"), ('Да, если есть права', "Ha, guvohnoma bo'lsa"), ('Нельзя никогда', 'Hech qachon mumkin emas')], 0,
  'Управлять чужим ТС можно с согласия владельца или по доверенности, либо если страховой полис допускает неограниченное число водителей.', "Birovning TVni egasining roziligi yoki ishonchnoma bilan, yoki sug'urta polisi cheklanmagan haydovchilarga ruxsat bersa boshqarish mumkin.", None, 'п. 8')
q(T, 'Какие ТС можно водить с категорией «B»?', "«B» toifasi bilan qanday TVni boshqarish mumkin?",
  [('Автомобили с разрешённой максимальной массой до 3500 кг', "Ruxsat etilgan eng katta massasi 3500 kg gacha bo'lgan avtomobillar"), ('Любые грузовики', 'Har qanday yuk avtomobillari'), ('Автобусы', 'Avtobuslar')], 0,
  'Категория «B» — автомобили (легковые и лёгкие грузовые) с разрешённой максимальной массой не более 3500 кг.', "«B» toifasi — ruxsat etilgan eng katta massasi 3500 kg dan oshmaydigan avtomobillar.", None, 'п. 8')
q(T, 'Что делать, если вы случайно создали препятствие на дороге (например, рассыпали груз)?', "Yo'lda tasodifan to'siq yaratib qo'ysangiz (masalan, yukni sochib yuborsangiz) nima qilish kerak?",
  [('Уехать', 'Ketib qolish'), ('Убрать его, а если нельзя — предупредить других и сообщить в органы внутренних дел', "Uni olib tashlash, imkon bo'lmasa — boshqalarni ogohlantirish va ichki ishlar organlariga xabar berish"), ('Ничего', 'Hech narsa')], 1,
  'Создавший препятствие обязан его устранить, а если это невозможно — предупредить участников движения и сообщить в ОВД.', "To'siq yaratgan shaxs uni bartaraf etishi, imkonsiz bo'lsa — harakat ishtirokchilarini ogohlantirishi va IIOga xabar berishi shart.", None, 'п. 4')
q(T, 'Можно ли самому поставить у дома «искусственную неровность» (лежачий полицейский)?', "Uy oldiga o'zingiz «sun'iy notekislik» qo'yishingiz mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя без разрешения', "Ruxsatsiz mumkin emas"), ('Можно во дворе любого размера', 'Hovlida istalgan o\'lchamda mumkin')], 1,
  'Самовольно устанавливать и снимать знаки, светофоры, ограждения и искусственные неровности запрещено.', "Belgilar, svetoforlar, to'siqlar va sun'iy notekisliklarni o'zboshimchalik bilan o'rnatish va olib tashlash taqiqlanadi.", 'sign:1.31', 'п. 4')
q(T, 'Мелкое ДТП, есть полис ОСАГО, разногласий нет. Обязательно ли вызывать ДПС?', "Kichik YTH, OSAGO polisi bor, kelishmovchilik yo'q. YPXni chaqirish shartmi?",
  [('Обязательно всегда', 'Doim shart'), ('Можно оформить европротокол без вызова', "Chaqirmasdan yevroprotokol rasmiylashtirish mumkin"), ('Нужно ехать в суд', 'Sudga borish kerak')], 1,
  'Если оформляется европротокол по ОСАГО, вызывать сотрудников ДПС не обязательно.', "OSAGO bo'yicha yevroprotokol rasmiylashtirilsa, YPX xodimlarini chaqirish shart emas.", None, 'п. 14')
q(T, 'Какие документы, кроме прав и техпаспорта, водитель обязан иметь при себе?', "Haydovchi guvohnoma va texpasportdan tashqari qanday hujjatni o'zi bilan olib yurishi shart?",
  [('Полис ОСАГО', 'OSAGO polisi'), ('Паспорт', 'Pasport'), ('Медицинскую книжку', 'Tibbiy daftarcha')], 0,
  'Водитель обязан иметь при себе водительское удостоверение, регистрационное свидетельство и полис обязательного страхования (ОСАГО).', "Haydovchi haydovchilik guvohnomasi, qayd etish guvohnomasi va majburiy sug'urta polisini (OSAGO) olib yurishi shart.", None, 'п. 7')

# ── перевозка, остановка, буксировка ──
T = 'tow'
q(T, 'Груз на крыше легкового автомобиля выступает сзади. Насколько он может выходить за габарит?', "Yengil avtomobil tomidagi yuk orqadan chiqib turibdi. U gabaritdan qancha chiqishi mumkin?",
  [('Не более 0,5 м', '0,5 m dan oshmasligi'), ('Не более 2 м', '2 m dan oshmasligi'), ('Сколько угодно', 'Xohlagancha')], 0,
  'Груз на легковом автомобиле не должен выступать за габариты более чем на 0,5 м (велосипеды на креплениях — исключение).', "Yengil avtomobildagi yuk gabaritdan 0,5 m dan ko'proq chiqmasligi kerak (mahkamlagichdagi velosipedlar bundan mustasno).", None, 'Пост. №172')
q(T, 'У буксируемой машины не работает аварийная сигнализация. Что сделать?', "Shatakdagi mashinaning avariya signali ishlamayapti. Nima qilish kerak?",
  [('Ничего', 'Hech narsa'), ('Закрепить знак аварийной остановки сзади', "Orqasiga avariya to'xtash belgisini mahkamlash"), ('Включить дальний свет', "Uzoq yorug'likni yoqish")], 1,
  'Если на буксируемом ТС не работает аварийная сигнализация, сзади на нём закрепляют знак аварийной остановки.', "Shatakdagi TVda avariya signali ishlamasa, uning orqasiga avariya to'xtash belgisi mahkamlanadi.", 'sign:1.30', 'п. 52')
q(T, 'По какой стороне дороги должны ехать грузовые автомобили?', "Yuk avtomobillari yo'lning qaysi tomonidan yurishi kerak?",
  [('По правой (крайней правой полосе), кроме случаев, предусмотренных Правилами', "O'ng tomondan (eng o'ng bo'lakdan), Qoidalarda nazarda tutilgan hollardan tashqari"), ('По любой полосе', "Istalgan bo'lakdan"), ('По левой', 'Chap tomondan')], 0,
  'Грузовые автомобили движутся по правой стороне дороги, за исключением случаев, указанных в Правилах.', "Yuk avtomobillari Qoidalarda ko'rsatilgan hollardan tashqari yo'lning o'ng tomonidan harakatlanadi.", 'sign:3.4', 'Пост. №172')
q(T, 'Ближе какого расстояния до поворота и после него запрещены остановка и стоянка?', "Burilishdan oldin va keyin qanday masofadan yaqinroqda to'xtash va to'xtab turish taqiqlanadi?",
  [('10 м', '10 m'), ('30 м', '30 m'), ('100 м', '100 m')], 1,
  'Остановка и стоянка запрещены ближе 30 м до поворота и после него.', "Burilishdan oldin va keyin 30 m dan yaqinroqda to'xtash va to'xtab turish taqiqlanadi.", None, 'Пост. №172')
q(T, 'Где устанавливают знаки 1.3.1 и 1.3.2 у железнодорожного переезда?', "1.3.1 va 1.3.2 belgilari temir yo'l kesishmasida qayerga o'rnatiladi?",
  [('Не ближе 20 м от ближайшего рельса', "Eng yaqin relsdan 20 m dan yaqin emas"), ('Прямо на рельсах', 'Relslarning ustida'), ('За 300 м', '300 m oldin')], 0,
  'Знаки 1.3.1 и 1.3.2 ставят непосредственно перед переездом, не ближе 20 м от ближайшего рельса.', "1.3.1 va 1.3.2 belgilari kesishma oldida, eng yaqin relsdan 20 m dan yaqin bo'lmagan joyga qo'yiladi.", 'sign:1.3.2', 'Прил. 1')

# ── скорость ──
T = 'speed'
q(T, 'Вы едете по дороге с этим знаком. Какая максимальная скорость для легкового автомобиля (если других знаков нет)?', "Siz shu belgi o'rnatilgan yo'lda ketyapsiz. Yengil avtomobil uchun eng yuqori tezlik qancha (boshqa belgi bo'lmasa)?",
  [('70 км/ч', '70 km/soat'), ('100 км/ч', '100 km/soat'), ('20 км/ч', '20 km/soat')], 2,
  'Знак 5.38 «Жилая зона»: здесь действует порядок движения жилых зон, скорость — не более 20 км/ч, пешеходы имеют преимущество.', "5.38 «Turar-joy zonasi» belgisi: bu yerda turar-joy zonalari tartibi amal qiladi, tezlik — 20 km/soatdan oshmaydi, piyodalar imtiyozga ega.", 'sign:5.38', 'Прил. 1')
q(T, 'Скользкая дорога (знак 1.15). Что нужно сделать в первую очередь?', "Sirpanchiq yo'l (1.15 belgisi). Avvalo nima qilish kerak?",
  [('Заранее снизить скорость и избегать резких манёвров', "Oldindan tezlikni pasaytirish va keskin manyovrlardan qochish"), ('Ехать по встречной', "Qarama-qarshi bo'lakdan yurish"), ('Резко тормозить', 'Keskin tormozlash')], 0,
  'Водитель выбирает скорость с учётом состояния дороги. На скользком покрытии нужно снизить скорость заранее и избегать резкого торможения и поворотов.', "Haydovchi tezlikni yo'l holatini hisobga olib tanlaydi. Sirpanchiq qoplamada tezlikni oldindan pasaytirib, keskin tormozlash va burilishlardan qochish kerak.", 'sign:1.15', 'п. 77')
