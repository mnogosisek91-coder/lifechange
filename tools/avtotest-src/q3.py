# -*- coding: utf-8 -*-
# Обязанности водителя, техсостояние, первая помощь.
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))

# ───────── ОБЯЗАННОСТИ ВОДИТЕЛЯ ─────────
T = 'duty'
q(T, 'Какие документы водитель обязан иметь при себе?', "Haydovchi o'zi bilan qanday hujjatlarga ega bo'lishi shart?",
  [('Водительское удостоверение, регистрационное свидетельство ТС и полис ОСАГО', "Haydovchilik guvohnomasi, TVni ro'yxatdan o'tkazish guvohnomasi va OSAGO polisi"), ('Только паспорт', 'Faqat pasport'), ('Только водительское удостоверение', 'Faqat haydovchilik guvohnomasi')], 0,
  'Водитель обязан иметь при себе и передавать по требованию сотрудника ОВД водительское удостоверение, регистрационное свидетельство ТС, страховой полис ОСАГО и другие документы, предусмотренные Правилами.', "Haydovchi o'zi bilan haydovchilik guvohnomasi, TVni ro'yxatdan o'tkazish guvohnomasi, OSAGO sug'urta polisi va Qoidalarda nazarda tutilgan boshqa hujjatlarga ega bo'lishi va IIO xodimi talabi bilan topshirishi shart.", None, 'п. 7')
q(T, 'Когда водитель должен пристегнуться ремнём безопасности?', "Haydovchi qachon xavfsizlik kamarini taqishi kerak?",
  [('До начала движения', 'Harakatni boshlashdan oldin'), ('Только за городом', 'Faqat shahardan tashqarida'), ('Только при скорости выше 60 км/ч', '60 km/soatdan yuqori tezlikda')], 0,
  'Водитель пристёгивается ремнём безопасности до начала движения и не перевозит непристёгнутых пассажиров.', "Haydovchi harakatni boshlashdan oldin xavfsizlik kamarini taqadi va kamar taqmagan yo'lovchilarni tashimaydi.", None, 'п. 9')
q(T, 'Что обязательно для водителя мотоцикла, мопеда или скутера?', "Mototsikl, moped yoki skuter haydovchisi uchun nima majburiy?",
  [('Застёгнутый мотошлем', 'Taqilgan motoshlem'), ('Перчатки', "Qo'lqop"), ('Светлая одежда', 'Och rangli kiyim')], 0,
  'При езде на мотоцикле, мопеде и скутере обязательно быть в застёгнутом мотошлеме.', "Mototsikl, moped va skuterda yurishda taqilgan motoshlemda bo'lish majburiy.", None, 'п. 9')
q(T, 'Как перевозить ребёнка младше 7 лет в легковом автомобиле?', "7 yoshgacha bo'lgan bolani yengil avtomobilda qanday tashish kerak?",
  [('В детском удерживающем кресле', "Bolalar ushlab turuvchi o'rindig'ida"), ('На руках у взрослого', "Kattalarning qo'lida"), ('На переднем сиденье с ремнём', "Oldingi o'rindiqda kamar bilan")], 0,
  'Детей до 7 лет перевозят в детском удерживающем устройстве (кресле), соответствующем их весу и росту.', "7 yoshgacha bo'lgan bolalar vazni va bo'yiga mos bolalar ushlab turuvchi moslamasida (o'rindig'ida) tashiladi.", None, 'п. 9')
q(T, 'Можно ли водителю говорить по телефону за рулём?', "Haydovchi rulda telefonda gaplashishi mumkinmi?",
  [('Можно, держа телефон в руке', "Telefonni qo'lda ushlab mumkin"), ('Только через гарнитуру или громкую связь, без рук', "Faqat garnitura yoki baland ovozli aloqa orqali, qo'lsiz"), ('Можно на светофоре', 'Svetoforda mumkin')], 1,
  'Пользоваться телефоном за рулём запрещено, кроме разговора через устройство, позволяющее говорить без использования рук.', "Rulda telefondan foydalanish taqiqlanadi, qo'llarni ishlatmasdan gaplashish imkonini beruvchi qurilma orqali gaplashish bundan mustasno.", None, 'п. 12')
q(T, 'Можно ли управлять автомобилем в утомлённом или болезненном состоянии?', "Charchagan yoki kasal holatda avtomobil boshqarish mumkinmi?",
  [('Можно, если ехать медленно', 'Sekin yursangiz, mumkin'), ('Нельзя, если это угрожает безопасности движения', "Harakat xavfsizligiga tahdid solsa, mumkin emas"), ('Можно в городе', 'Shaharda mumkin')], 1,
  'Запрещено управлять ТС в состоянии опьянения, под действием лекарств, снижающих реакцию, а также в болезненном или утомлённом состоянии, ставящем под угрозу безопасность.', "Mast holatda, reaksiyani pasaytiruvchi dorilar ta'sirida, shuningdek xavfsizlikka tahdid soluvchi kasal yoki charchagan holatda TV boshqarish taqiqlanadi.", None, 'п. 12')
q(T, 'Можно ли передать управление автомобилем человеку в состоянии опьянения?', "Avtomobil boshqaruvini mast odamga berish mumkinmi?",
  [('Можно, если у него есть права', "Guvohnomasi bo'lsa, mumkin"), ('Запрещено', 'Taqiqlangan'), ('Можно на короткое расстояние', 'Qisqa masofaga mumkin')], 1,
  'Запрещено передавать управление лицам в состоянии опьянения, без прав или в болезненном состоянии.', "Boshqaruvni mast, guvohnomasiz yoki kasal holatdagi shaxslarga berish taqiqlanadi.", None, 'п. 12')
q(T, 'Что запрещено водителю в населённом пункте, кроме прочего?', "Aholi punktida haydovchiga boshqa narsalar qatori nima taqiqlanadi?",
  [('Слушать музыку на большой громкости, мешающую окружающим', "Atrofdagilarga xalaqit beradigan baland ovozda musiqa tinglash"), ('Включать ближний свет', 'Yaqin yorug\'likni yoqish'), ('Пользоваться навигатором', 'Navigatordan foydalanish')], 0,
  'В населённых пунктах запрещено использовать аудиосистемы на громкости, мешающей окружающим, а за рулём — смотреть видео.', "Aholi punktlarida atrofdagilarga xalaqit beradigan ovozda audiotizimlardan foydalanish, rulda esa video ko'rish taqiqlanadi.", None, 'п. 12')
q(T, 'Вы стали участником ДТП. Что делать в первую очередь?', "Siz YTH ishtirokchisi bo'ldingiz. Birinchi navbatda nima qilish kerak?",
  [('Сразу убрать машину с дороги', "Darhol mashinani yo'ldan olib chiqish"), ('Остановиться, включить аварийку, выставить знак аварийной остановки', "To'xtash, avariya signalini yoqish, avariya to'xtash belgisini qo'yish"), ('Уехать, если повреждений нет', "Shikast bo'lmasa, ketib qolish")], 1,
  'При ДТП водитель немедленно останавливается, включает аварийную сигнализацию, выставляет знак, не перемещает ТС и предметы, оказывает первую помощь и вызывает экстренные службы.', "YTHda haydovchi darhol to'xtaydi, avariya signalizatsiyasini yoqadi, belgi qo'yadi, TV va buyumlarni siljitmaydi, birinchi yordam ko'rsatadi va favqulodda xizmatlarni chaqiradi.", None, 'п. 13')
q(T, 'Можно ли после ДТП перемещать автомобиль и предметы, связанные с происшествием?', "YTHdan keyin avtomobil va voqea bilan bog'liq buyumlarni siljitish mumkinmi?",
  [('Можно всегда', 'Har doim mumkin'), ('Нельзя, пока это не разрешено, кроме случаев, когда нужно спасать людей или освободить дорогу по правилам', "Ruxsat berilmaguncha mumkin emas, odamlarni qutqarish yoki qoidalar bo'yicha yo'lni bo'shatish holatlari bundan mustasno"), ('Можно, если нет пострадавших', "Jabrlanganlar bo'lmasa, mumkin")], 1,
  'Водитель не должен перемещать ТС и предметы, имеющие отношение к происшествию, кроме предусмотренных Правилами случаев.', "Haydovchi voqeaga aloqador TV va buyumlarni Qoidalarda nazarda tutilgan holatlardan tashqari siljitmasligi kerak.", None, 'п. 13')
q(T, 'Как пешеход должен переходить дорогу при отсутствии перехода?', "Piyodalar o'tish joyi bo'lmaganda piyoda yo'lni qanday kesib o'tishi kerak?",
  [('Под любым углом', 'Istalgan burchak ostida'), ('Под прямым углом к краю проезжей части, где дорога хорошо видна в обе стороны', "Qatnov qismi chetiga to'g'ri burchak ostida, yo'l ikki tomonga yaxshi ko'rinadigan joyda"), ('Бегом', 'Yugurib')], 1,
  'При отсутствии перехода пешеход переходит под прямым углом к краю проезжей части на участке, где она хорошо просматривается в обе стороны.', "O'tish joyi bo'lmaganda piyoda qatnov qismi chetiga to'g'ri burchak ostida, u ikki tomonga yaxshi ko'rinadigan qismda kesib o'tadi.")
q(T, 'Что обязан сделать пассажир?', "Yo'lovchi nima qilishi shart?",
  [('Не отвлекать водителя и не открывать двери на ходу', "Haydovchini chalg'itmaslik va harakat paytida eshiklarni ochmaslik"), ('Следить за скоростью', 'Tezlikni kuzatish'), ('Подавать сигналы другим водителям', 'Boshqa haydovchilarga signal berish')], 0,
  'Пассажирам запрещено отвлекать водителя, открывать двери на ходу, ехать стоя в кузове и высовываться из окна.', "Yo'lovchilarga haydovchini chalg'itish, harakat paytida eshiklarni ochish, kuzovda tik turib yurish va derazadan chiqib turish taqiqlanadi.", None, 'п. 24')
q(T, 'Велосипедист едет в темноте по дороге без велодорожки. Что он должен надеть?', "Velosipedchi qorong'ida velosiped yo'lkasi bo'lmagan yo'lda ketyapti. U nima kiyishi kerak?",
  [('Светоотражающий жилет или одежду со световозвращателями', "Nur qaytaruvchi jilet yoki nur qaytargichli kiyim"), ('Шлем', "Dubulg'a"), ('Ничего', 'Hech narsa')], 0,
  'В тёмное время или при плохой видимости вне велодорожек велосипедист должен быть в светоотражающем жилете или одежде со световозвращающими элементами.', "Qorong'i vaqtda yoki yomon ko'rinishda velosiped yo'lkasidan tashqarida velosipedchi nur qaytaruvchi jiletda yoki nur qaytaruvchi elementli kiyimda bo'lishi kerak.")
q(T, 'С какого возраста разрешено управлять мопедом или скутером?', "Moped yoki skuterni necha yoshdan boshqarish mumkin?",
  [('С 14 лет', '14 yoshdan'), ('С 16 лет', '16 yoshdan'), ('С 18 лет', '18 yoshdan')], 1,
  'Велосипедом можно управлять с 14 лет, мопедом и скутером — с 16 лет.', "Velosipedni 14 yoshdan, moped va skuterni 16 yoshdan boshqarish mumkin.", None, 'п. 165')
q(T, 'С какого возраста можно управлять велосипедом на дорогах?', "Yo'llarda velosipedni necha yoshdan boshqarish mumkin?",
  [('С 10 лет', '10 yoshdan'), ('С 14 лет', '14 yoshdan'), ('С 16 лет', '16 yoshdan')], 1,
  'Управлять велосипедом на дорогах разрешено с 14 лет.', "Yo'llarda velosiped boshqarishga 14 yoshdan ruxsat etiladi.", None, 'п. 165')
AGE = [('A', 16), ('B', 18), ('C', 18), ('BE', 19), ('CE', 19), ('D', 21)]
for cat, age in AGE:
    opts = [16, 18, 19, 21]
    q(T, f'С какого возраста допускают к экзамену на категорию «{cat}»?', f"«{cat}» toifasi imtihoniga necha yoshdan qo'yiladi?",
      [(f'С {o} лет', f'{o} yoshdan') for o in opts], opts.index(age),
      'По окончании обучения к экзаменам допускают: на «A» — с 16 лет, на «B» и «C» — с 18, на «BE» и «CE» — с 19, на «D», «DE», трамвай и троллейбус — с 21 года.',
      "O'qish tugagach imtihonlarga: «A» — 16 yoshdan, «B» va «C» — 18 yoshdan, «BE» va «CE» — 19 yoshdan, «D», «DE», tramvay va trolleybus — 21 yoshdan qo'yiladi.", None, 'п. 149')

# ───────── ТЕХСОСТОЯНИЕ ─────────
T = 'tech'
TR = [('легковых автомобилей (M1, N1)', 'yengil avtomobillar (M1, N1)', '1,6'), ('автобусов (M2, M3)', 'avtobuslar (M2, M3)', '2,0'),
      ('грузовых автомобилей (N2, N3)', 'yuk avtomobillari (N2, N3)', '1,0'), ('мотоциклов, мопедов и скутеров', 'mototsikl, moped va skuterlar', '0,8')]
for ru, uz, mm in TR:
    opts = ['0,8', '1,0', '1,6', '2,0']
    q(T, f'Какая минимальная остаточная глубина протектора шин для {ru}?', f"{uz} uchun shina protektorining eng kam qoldiq chuqurligi qancha?",
      [(f'{o} мм', f'{o} mm') for o in opts], opts.index(mm),
      'Минимальная остаточная глубина протектора: легковые (M1, N1) — 1,6 мм, автобусы (M2, M3) — 2,0 мм, грузовые (N2, N3) — 1,0 мм, мототранспорт — 0,8 мм.',
      "Protektorning eng kam qoldiq chuqurligi: yengil (M1, N1) — 1,6 mm, avtobuslar (M2, M3) — 2,0 mm, yuk (N2, N3) — 1,0 mm, mototransport — 0,8 mm.", None, 'Прил. 3, п. 5.1')
q(T, 'Какой максимальный суммарный люфт рулевого управления допускается для легкового автомобиля (M1)?', "Yengil avtomobil (M1) uchun rul boshqaruvining eng katta umumiy lyufti qancha bo'lishi mumkin?",
  [('5°', '5°'), ('10°', '10°'), ('20°', '20°'), ('25°', '25°')], 1,
  'Допустимый суммарный люфт рулевого: M1 — 10°, M2, M3 и N1 — 20°, N2 и N3 — 25°.', "Rul boshqaruvining ruxsat etilgan umumiy lyufti: M1 — 10°, M2, M3 va N1 — 20°, N2 va N3 — 25°.", None, 'Прил. 3, п. 2.1')
q(T, 'Можно ли ехать, если подтекает тормозная жидкость из гидропривода?', "Gidravlik yuritmadan tormoz suyuqligi oqayotgan bo'lsa, yurish mumkinmi?",
  [('Можно до ближайшего сервиса', 'Eng yaqin servisgacha mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно днём', 'Kunduzi mumkin')], 1,
  'Нарушение герметичности гидравлического тормозного привода — неисправность, при которой эксплуатация запрещена.', "Gidravlik tormoz yuritmasi germetikligining buzilishi — foydalanish taqiqlangan nosozlik.", None, 'Прил. 3, п. 1.3')
q(T, 'На каком уклоне стояночный тормоз должен удерживать легковой автомобиль?', "Turgan joy tormozi yengil avtomobilni qanday qiyalikda ushlab turishi kerak?",
  [('До 16%', '16% gacha'), ('До 25%', '25% gacha'), ('До 31%', '31% gacha')], 1,
  'Стояночный тормоз должен удерживать легковые автомобили и автобусы на уклоне до 25%, грузовые и автопоезда — до 31%, ТС с полной нагрузкой — до 16%.', "Turgan joy tormozi yengil avtomobillar va avtobuslarni 25% gacha, yuk avtomobillari va avtopoyezdlarni 31% gacha, to'liq yuklangan TVlarni 16% gacha qiyalikda ushlab turishi kerak.", None, 'Прил. 3, п. 1.6')
q(T, 'Можно ли ставить на одну ось шины разных типов (например, шипованные и нешипованные)?', "Bitta o'qqa turli turdagi shinalarni (masalan, tikanli va tikansiz) qo'yish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно летом', 'Yozda mumkin')], 1,
  'Установка на одну ось шин разных размеров, конструкции, моделей, с разным рисунком протектора или шипованных вместе с нешипованными запрещена.', "Bitta o'qqa turli o'lchamdagi, tuzilishdagi, modeldagi, protektor naqshi turlicha yoki tikanli va tikansiz shinalarni qo'yish taqiqlanadi.", None, 'Прил. 3, п. 5')
q(T, 'Можно ли ездить на шине с местным повреждением, обнажающим корд?', "Kordni ochib qo'ygan mahalliy shikastli shinada yurish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно на заднем колесе', "Orqa g'ildirakda mumkin")], 1,
  'Шины с местными повреждениями (порезы, пробои), обнажающими корд, а также с расслоением каркаса эксплуатировать запрещено.', "Kordni ochib qo'ygan mahalliy shikastlar (kesilish, teshilish), shuningdek karkasi qatlamlangan shinalardan foydalanish taqiqlanadi.", None, 'Прил. 3, п. 5')
q(T, 'Можно ли эксплуатировать автомобиль, если отсутствует болт крепления колеса?', "G'ildirak mahkamlash bolti bo'lmasa, avtomobildan foydalanish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно, если болтов больше четырёх', "Boltlar to'rttadan ko'p bo'lsa, mumkin")], 1,
  'Отсутствие болта (гайки) крепления или трещины диска колеса — неисправность, при которой эксплуатация запрещена.', "G'ildirak mahkamlash boltining (gaykasining) yo'qligi yoki diskdagi yoriqlar — foydalanish taqiqlangan nosozlik.", None, 'Прил. 3, п. 5')
q(T, 'В пути отказал стеклоочиститель со стороны водителя во время дождя. Что делать?', "Yo'lda yomg'ir paytida haydovchi tomondagi oyna tozalagich ishlamay qoldi. Nima qilish kerak?",
  [('Продолжить движение', 'Harakatni davom ettirish'), ('Не продолжать движение, пока неисправность не устранена', "Nosozlik bartaraf etilmaguncha harakatni davom ettirmaslik"), ('Ехать с аварийкой', 'Avariya signali bilan yurish')], 1,
  'При неработающем в дождь или снегопад стеклоочистителе со стороны водителя дальнейшее движение запрещено.', "Yomg'ir yoki qor yog'ayotganda haydovchi tomondagi oyna tozalagich ishlamasa, keyingi harakat taqiqlanadi.")
q(T, 'В тёмное время отказали фары. Что делать?', "Qorong'i vaqtda faralar ishlamay qoldi. Nima qilish kerak?",
  [('Ехать дальше с аварийкой', 'Avariya signali bilan davom etish'), ('Дальнейшее движение запрещено', 'Keyingi harakat taqiqlanadi'), ('Ехать по обочине', "Yo'l chetidan yurish")], 1,
  'При негорящих фарах в тёмное время суток или при недостаточной видимости дальнейшее движение запрещено.', "Qorong'i vaqtda yoki yetarli bo'lmagan ko'rinishda faralar yonmasa, keyingi harakat taqiqlanadi.")
q(T, 'В пути отказала рабочая тормозная система. Можно ли продолжать движение?', "Yo'lda ishchi tormoz tizimi ishlamay qoldi. Harakatni davom ettirish mumkinmi?",
  [('Можно до гаража', 'Garajgacha mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно на низкой скорости', 'Past tezlikda mumkin')], 1,
  'При неисправной рабочей тормозной системе или рулевом управлении дальнейшее движение запрещено.', "Ishchi tormoz tizimi yoki rul boshqaruvi nosoz bo'lsa, keyingi harakat taqiqlanadi.")

# ───────── ПЕРВАЯ ПОМОЩЬ ─────────
T = 'aid'
q(T, 'По какому номеру вызвать скорую помощь в Узбекистане?', "O'zbekistonda tez yordamni qaysi raqam orqali chaqirish mumkin?",
  [('101', '101'), ('102', '102'), ('103', '103'), ('104', '104')], 2,
  'Скорая помощь — 103, полиция — 102, пожарная служба — 101.', "Tez yordam — 103, politsiya — 102, yong'in xizmati — 101.")
q(T, 'Пострадавший без сознания, но дышит. Как его положить?', "Jabrlanuvchi hushsiz, lekin nafas olyapti. Uni qanday yotqizish kerak?",
  [('На спину, под голову подушку', "Chalqancha, boshi ostiga yostiq"), ('В устойчивое боковое положение', 'Barqaror yon holatga'), ('Посадить', "O'tqazish")], 1,
  'Человека без сознания, который дышит, переводят в устойчивое боковое положение: так он не задохнётся рвотой или запавшим языком.', "Nafas olayotgan hushsiz odam barqaror yon holatga o'tkaziladi: shunda u qusuq yoki ichiga tushgan tili bilan bo'g'ilmaydi.")
q(T, 'Пострадавший не дышит. Что делать до приезда скорой?', "Jabrlanuvchi nafas olmayapti. Tez yordam kelguncha nima qilish kerak?",
  [('Ждать скорую', 'Tez yordamni kutish'), ('Начать сердечно-лёгочную реанимацию: 30 нажатий на грудь и 2 вдоха', "Yurak-o'pka reanimatsiyasini boshlash: ko'krakka 30 marta bosish va 2 marta nafas berish"), ('Дать воды', 'Suv berish')], 1,
  'При отсутствии дыхания вызывают 103 и начинают СЛР: 30 надавливаний на центр грудной клетки и 2 вдоха, без перерыва до приезда врачей.', "Nafas bo'lmasa, 103 ga qo'ng'iroq qilinadi va YO'R boshlanadi: ko'krak qafasi markaziga 30 marta bosish va 2 marta nafas berish, shifokorlar kelguncha to'xtatmasdan.")
q(T, 'Как надавливать на грудную клетку при реанимации взрослого?', "Kattalarni reanimatsiya qilishda ko'krak qafasiga qanday bosish kerak?",
  [('Слабо, 1 раз в 10 секунд', "Kuchsiz, 10 soniyada 1 marta"), ('На глубину 5–6 см с частотой 100–120 в минуту', "5–6 sm chuqurlikka, daqiqasiga 100–120 marta"), ('Только на живот', 'Faqat qoringa')], 1,
  'Компрессии делают прямыми руками на центр грудной клетки, на глубину около 5–6 см, с частотой 100–120 в минуту.', "Bosishlar to'g'ri qo'llar bilan ko'krak qafasi markaziga, taxminan 5–6 sm chuqurlikka, daqiqasiga 100–120 marta qilinadi.")
q(T, 'Как остановить сильное артериальное кровотечение из конечности?', "Qo'l-oyoqdan kuchli arterial qon ketishini qanday to'xtatish kerak?",
  [('Промыть водой', 'Suv bilan yuvish'), ('Прижать артерию и наложить жгут выше раны, записать время наложения', "Arteriyani bosib, jarohatdan yuqoriroqqa jgut qo'yish, qo'yilgan vaqtni yozib qo'yish"), ('Приложить холод', 'Sovuq qo\'yish')], 1,
  'При артериальном кровотечении (алая кровь бьёт струёй) артерию прижимают и накладывают жгут выше раны. Под жгут кладут записку со временем наложения.', "Arterial qon ketishida (qip-qizil qon otilib chiqadi) arteriya bosiladi va jarohatdan yuqoriroqqa jgut qo'yiladi. Jgut ostiga qo'yilgan vaqt yozilgan qog'oz qo'yiladi.")
q(T, 'Как остановить венозное кровотечение?', "Vena qon ketishini qanday to'xtatish kerak?",
  [('Давящей повязкой на рану', "Jarohatga bosuvchi bog'lam bilan"), ('Жгутом на шею', "Bo'yinga jgut bilan"), ('Никак', 'Hech qanday')], 0,
  'Венозное кровотечение (тёмная кровь течёт равномерно) останавливают давящей повязкой.', "Vena qon ketishi (to'q qon bir tekis oqadi) bosuvchi bog'lam bilan to'xtatiladi.")
q(T, 'Что делать при подозрении на перелом конечности?', "Qo'l-oyoq singaniga gumon bo'lsa, nima qilish kerak?",
  [('Вправить кость', 'Suyakni joyiga solish'), ('Обездвижить конечность шиной, захватив два соседних сустава', "Ikki qo'shni bo'g'imni qamrab, qo'l-oyoqni shina bilan qimirlatmaydigan qilish"), ('Растереть место перелома', 'Singan joyni ishqalash')], 1,
  'При переломе конечность обездвиживают (шина, подручные средства), фиксируя суставы выше и ниже перелома. Кость не вправляют.', "Sinishda qo'l-oyoq sinishdan yuqori va pastdagi bo'g'imlarni mahkamlab qimirlatmaydigan qilinadi (shina, qo'l ostidagi vositalar). Suyak joyiga solinmaydi.")
q(T, 'Что делать при термическом ожоге?', "Termik kuyishda nima qilish kerak?",
  [('Смазать маслом', "Moy surtish"), ('Охладить прохладной водой 15–20 минут и закрыть чистой повязкой', "15–20 daqiqa salqin suv bilan sovutish va toza bog'lam bilan yopish"), ('Вскрыть пузыри', 'Pufakchalarni yorish')], 1,
  'Ожог охлаждают прохладной проточной водой, затем закрывают чистой сухой повязкой. Масло не используют, пузыри не вскрывают.', "Kuyishni salqin oqar suv bilan sovutib, so'ng toza quruq bog'lam bilan yopiladi. Moy ishlatilmaydi, pufakchalar yorilmaydi.")
q(T, 'Когда можно перемещать пострадавшего с места ДТП?', "Jabrlanuvchini YTH joyidan qachon siljitish mumkin?",
  [('Всегда, чтобы ему было удобнее', "Har doim, unga qulayroq bo'lishi uchun"), ('Только при угрозе жизни: пожар, опасность взрыва, движение транспорта', "Faqat hayotga xavf bo'lganda: yong'in, portlash xavfi, transport harakati"), ('Никогда', 'Hech qachon')], 1,
  'Без крайней необходимости пострадавшего не перемещают: можно усугубить травму позвоночника. Переносят только при угрозе жизни.', "Zarurat bo'lmasa jabrlanuvchi siljitilmaydi: umurtqa jarohatini og'irlashtirish mumkin. Faqat hayotga xavf bo'lganda ko'chiriladi.")
q(T, 'Как помочь при носовом кровотечении?', "Burundan qon ketganda qanday yordam berish kerak?",
  [('Запрокинуть голову назад', 'Boshni orqaga tashlash'), ('Наклонить голову вперёд и прижать крылья носа, на переносицу холод', "Boshni oldinga egish va burun qanotlarini bosish, burun ustiga sovuq qo'yish"), ('Лечь на спину', 'Chalqancha yotish')], 1,
  'Голову наклоняют вперёд, чтобы кровь не стекала в горло, прижимают крылья носа на 10–15 минут, прикладывают холод.', "Qon tomoqqa oqmasligi uchun bosh oldinga egiladi, burun qanotlari 10–15 daqiqa bosiladi, sovuq qo'yiladi.")
q(T, 'У пострадавшего признаки шока: бледность, холодный пот, слабость. Что делать?', "Jabrlanuvchida shok belgilari: rangparlik, sovuq ter, holsizlik. Nima qilish kerak?",
  [('Посадить и дать кофе', "O'tqazib, qahva berish"), ('Уложить, приподнять ноги (если нет травмы ног), укрыть, вызвать скорую', "Yotqizish, oyoqlarini ko'tarish (oyoq jarohati bo'lmasa), ustini yopish, tez yordam chaqirish"), ('Заставить ходить', 'Yurishga majburlash')], 1,
  'При шоке пострадавшего укладывают, приподнимают ноги, если нет травм, согревают и вызывают 103.', "Shokda jabrlanuvchi yotqiziladi, jarohat bo'lmasa oyoqlari ko'tariladi, isitiladi va 103 chaqiriladi.")
q(T, 'Можно ли давать пить пострадавшему с подозрением на травму живота?', "Qorin jarohatiga gumon bo'lgan jabrlanuvchiga suv berish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Только сладкий чай', 'Faqat shirin choy')], 1,
  'При травме живота пострадавшему нельзя давать пить и есть.', "Qorin jarohatida jabrlanuvchiga ichish va ovqat berish mumkin emas.")
q(T, 'Что должно быть в автомобиле обязательно для оказания помощи?', "Yordam ko'rsatish uchun avtomobilda majburiy ravishda nima bo'lishi kerak?",
  [('Медицинская аптечка', "Tibbiy dori qutisi"), ('Термос', 'Termos'), ('Запасной телефон', 'Zaxira telefon')], 0,
  'В автомобиле должны быть медицинская аптечка, огнетушитель и знак аварийной остановки.', "Avtomobilda tibbiy dori qutisi, o't o'chirgich va avariya to'xtash belgisi bo'lishi kerak.")
