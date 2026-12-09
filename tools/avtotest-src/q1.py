# -*- coding: utf-8 -*-
# Вопросы: светофор, регулировщик, разметка, скорость, дистанция, обгон, остановка и стоянка.
# Формат: (тема, вопрос_ru, вопрос_uz, [(ответ_ru, ответ_uz), ...], индекс_верного, пояснение_ru, пояснение_uz, картинка, пункт_ПДД)
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))

# ───────── СВЕТОФОР И РЕГУЛИРОВЩИК ─────────
T = 'lights'
q(T, 'Что означает этот сигнал светофора?', 'Svetoforning bu signali nimani bildiradi?',
  [('Движение разрешено', 'Harakatlanish ruxsat etiladi'), ('Движение запрещено', 'Harakatlanish taqiqlanadi'), ('Скоро включится зелёный, можно трогаться', "Tez orada yashil yonadi, yurish mumkin")], 1,
  'Красный сигнал, в том числе мигающий, запрещает движение.', "Qizil signal, shu jumladan miltillovchisi ham, harakatlanishni taqiqlaydi.", 'tl:r')
q(T, 'Что означает этот сигнал светофора?', 'Svetoforning bu signali nimani bildiradi?',
  [('Движение разрешено', 'Harakatlanish ruxsat etiladi'), ('Движение запрещено, скоро включится зелёный', 'Harakatlanish taqiqlanadi, tez orada yashil yonadi'), ('Можно ехать, если нет пешеходов', "Piyodalar bo'lmasa, yurish mumkin")], 1,
  'Красный вместе с жёлтым запрещает движение и предупреждает, что сейчас включится зелёный. Трогаться можно только на зелёный.', "Qizil va sariq birga harakatlanishni taqiqlaydi va hozir yashil yonishini ogohlantiradi. Faqat yashilda yurish mumkin.", 'tl:ry')
q(T, 'Что означает этот сигнал светофора?', 'Svetoforning bu signali nimani bildiradi?',
  [('Движение разрешено', 'Harakatlanish ruxsat etiladi'), ('Движение запрещено, кроме тех, кто не может остановиться без экстренного торможения', "Harakatlanish taqiqlanadi, favqulodda tormozlanmasdan to'xtay olmaydiganlar bundan mustasno"), ('Нерегулируемый перекрёсток', 'Tartibga solinmaydigan chorraha')], 1,
  'Жёлтый запрещает движение. Продолжить можно, только если остановиться без экстренного торможения уже нельзя.', "Sariq harakatlanishni taqiqlaydi. Favqulodda tormozlanmasdan to'xtashning iloji bo'lmasagina harakatni davom ettirish mumkin.", 'tl:y')
q(T, 'Что означает мигающий жёлтый сигнал светофора?', 'Svetoforning miltillovchi sariq signali nimani bildiradi?',
  [('Движение запрещено', 'Harakatlanish taqiqlanadi'), ('Движение разрешено, перекрёсток нерегулируемый, нужно быть осторожным', "Harakatlanish ruxsat etiladi, chorraha tartibga solinmaydi, ehtiyot bo'lish kerak"), ('Скоро включится красный', 'Tez orada qizil yonadi')], 1,
  'Мигающий жёлтый разрешает движение и сообщает, что перекрёсток (переход) нерегулируемый. Проезжаете по знакам приоритета или правилу помехи справа.', "Miltillovchi sariq harakatlanishga ruxsat beradi va chorraha (o'tish joyi) tartibga solinmasligini bildiradi. Imtiyoz belgilari yoki o'ngdagi to'siq qoidasi bo'yicha o'tasiz.", 'tl:yf')
q(T, 'Что означает мигающий зелёный сигнал?', 'Miltillovchi yashil signal nimani bildiradi?',
  [('Движение разрешено, но время его действия истекает, скоро включится запрещающий сигнал', "Harakatlanish ruxsat etiladi, lekin vaqti tugayapti, tez orada taqiqlovchi signal yonadi"), ('Движение запрещено', 'Harakatlanish taqiqlanadi'), ('Можно ехать только направо', "Faqat o'ngga yurish mumkin")], 0,
  'Мигающий зелёный разрешает движение и предупреждает, что скоро включится жёлтый.', "Miltillovchi yashil harakatlanishga ruxsat beradi va tez orada sariq yonishini ogohlantiradi.", 'tl:gf')
q(T, 'Горит красный и зелёная стрелка направо в дополнительной секции. Что можно?', "Qizil va qo'shimcha seksiyada o'ngga yashil strelka yonib turibdi. Nima qilish mumkin?",
  [('Только стоять', 'Faqat turish'), ('Ехать направо, уступив дорогу всем, кто движется с других направлений', "Boshqa yo'nalishlardan harakatlanayotganlarning barchasiga yo'l berib, o'ngga yurish"), ('Ехать прямо и направо', "To'g'riga va o'ngga yurish")], 1,
  'Включённая стрелка в дополнительной секции разрешает движение в её направлении. При этом нужно уступить ТС, движущимся с других направлений.', "Qo'shimcha seksiyadagi yongan strelka uning yo'nalishida harakatlanishga ruxsat beradi. Bunda boshqa yo'nalishlardan harakatlanayotgan TVlarga yo'l berish kerak.", 'tl:rR')
q(T, 'Что важнее, если сигнал регулировщика противоречит светофору и знакам?', "Tartibga soluvchining ishorasi svetofor va belgilarga zid bo'lsa, qaysi biri ustun?",
  [('Светофор', 'Svetofor'), ('Знаки', 'Belgilar'), ('Сигнал регулировщика', "Tartibga soluvchining ishorasi")], 2,
  'Участники движения обязаны безоговорочно выполнять указания регулировщика, они важнее светофора, знаков и разметки.', "Harakat qatnashchilari tartibga soluvchining ko'rsatmalarini so'zsiz bajarishi shart, ular svetofor, belgilar va chiziqlardan ustun.", None, 'п. 3')
q(T, 'Регулировщик поднял руку вверх. Что это значит?', "Tartibga soluvchi qo'lini yuqoriga ko'tardi. Bu nimani bildiradi?",
  [('Движение разрешено всем', 'Hammaga harakatlanish ruxsat'), ('Движение запрещено всем, кроме тех, кто не может остановиться без экстренного торможения', "Favqulodda tormozlanmasdan to'xtay olmaydiganlardan tashqari hammaga harakatlanish taqiqlanadi"), ('Можно ехать только прямо', "Faqat to'g'riga yurish mumkin")], 1,
  'Поднятая вверх рука означает то же, что жёлтый сигнал: движение запрещено всем, кроме тех, кто не успевает безопасно остановиться.', "Yuqoriga ko'tarilgan qo'l sariq signal bilan bir xil: xavfsiz to'xtashga ulgurmaydiganlardan tashqari hammaga harakat taqiqlanadi.")
q(T, 'Регулировщик стоит к вам боком, руки вытянуты в стороны. Куда можно ехать?', "Tartibga soluvchi sizga yon tomoni bilan turibdi, qo'llari yonga cho'zilgan. Qayerga yurish mumkin?",
  [('Прямо и направо', "To'g'riga va o'ngga"), ('Только налево', 'Faqat chapga'), ('Никуда, нужно стоять', "Hech qayerga, turish kerak")], 0,
  'Когда руки вытянуты в стороны или опущены, со стороны левого и правого бока регулировщика разрешено движение прямо и направо.', "Qo'llar yonga cho'zilgan yoki tushirilgan bo'lsa, tartibga soluvchining chap va o'ng yonidan to'g'riga va o'ngga harakatlanish ruxsat etiladi.")
q(T, 'Регулировщик стоит к вам грудью, руки вытянуты в стороны. Что делать?', "Tartibga soluvchi sizga ko'kragi bilan turibdi, qo'llari yonga cho'zilgan. Nima qilish kerak?",
  [('Ехать прямо', "To'g'riga yurish"), ('Остановиться: со стороны груди и спины движение запрещено', "To'xtash: ko'krak va orqa tomondan harakatlanish taqiqlangan"), ('Повернуть направо', "O'ngga burilish")], 1,
  'Со стороны груди и спины регулировщика при вытянутых в стороны или опущенных руках движение запрещено.', "Qo'llar yonga cho'zilgan yoki tushirilgan bo'lsa, tartibga soluvchining ko'kragi va orqasi tomonidan harakatlanish taqiqlanadi.")
q(T, 'Регулировщик вытянул правую руку вперёд и стоит к вам левым боком. Куда можно ехать?', "Tartibga soluvchi o'ng qo'lini oldinga cho'zgan va sizga chap yoni bilan turibdi. Qayerga yurish mumkin?",
  [('Во всех направлениях', "Barcha yo'nalishlarda"), ('Только направо', "Faqat o'ngga"), ('Движение запрещено', 'Harakatlanish taqiqlangan')], 0,
  'При вытянутой вперёд правой руке со стороны левого бока регулировщика разрешено движение во всех направлениях.', "O'ng qo'l oldinga cho'zilganda tartibga soluvchining chap yonidan barcha yo'nalishlarda harakatlanish ruxsat etiladi.")
q(T, 'Регулировщик вытянул правую руку вперёд и стоит к вам грудью. Куда можно ехать?', "Tartibga soluvchi o'ng qo'lini oldinga cho'zgan va sizga ko'kragi bilan turibdi. Qayerga yurish mumkin?",
  [('Прямо', "To'g'riga"), ('Только направо', "Faqat o'ngga"), ('Налево и на разворот', 'Chapga va qayrilib olishga')], 1,
  'Со стороны груди регулировщика при вытянутой вперёд правой руке разрешено движение только направо.', "O'ng qo'l oldinga cho'zilganda tartibga soluvchining ko'kragi tomonidan faqat o'ngga harakatlanish ruxsat etiladi.")
q(T, 'Регулировщик вытянул правую руку вперёд и стоит к вам спиной. Что делать?', "Tartibga soluvchi o'ng qo'lini oldinga cho'zgan va sizga orqasi bilan turibdi. Nima qilish kerak?",
  [('Ехать прямо', "To'g'riga yurish"), ('Остановиться', "To'xtash"), ('Ехать направо', "O'ngga yurish")], 1,
  'Со стороны спины и правого бока регулировщика при вытянутой вперёд правой руке движение запрещено.', "O'ng qo'l oldinga cho'zilganda tartibga soluvchining orqasi va o'ng yonidan harakatlanish taqiqlanadi.")
q(T, 'Вы подъехали на зелёный, но перекрёсток впереди забит машинами. Можно ли въехать?', "Yashil chiroqda yetib keldingiz, lekin oldindagi chorraha mashinalar bilan to'lgan. Kirish mumkinmi?",
  [('Да, ведь горит зелёный', 'Ha, axir yashil yonib turibdi'), ('Нет, если придётся остановиться на перекрёстке и помешать поперечному движению', "Yo'q, agar chorrahada to'xtab, ko'ndalang harakatga xalaqit berishga to'g'ri kelsa"), ('Да, если включить аварийку', 'Ha, avariya signalini yoqsangiz')], 1,
  'Даже на разрешающий сигнал нельзя въезжать на перекрёсток, если образовался затор и вы вынуждены будете остановиться, создав препятствие поперечному движению.', "Ruxsat beruvchi signalda ham, tirbandlik bo'lsa va to'xtab qolib ko'ndalang harakatga to'siq bo'lsangiz, chorrahaga kirish mumkin emas.")
q(T, 'Какой знак предупреждает о светофоре впереди?', 'Qaysi belgi oldinda svetofor borligini ogohlantiradi?',
  [('', ''), ('', ''), ('', '')], 0, 'Знак 1.8 «Светофорное регулирование» — треугольный, с изображением светофора.', "1.8 «Svetofor bilan tartibga solish» belgisi — uchburchak, svetofor tasviri bilan.", None, None)
Q[-1] = Q[-1][:3] + ([('sign:1.8', 'sign:1.8'), ('sign:1.6', 'sign:1.6'), ('sign:1.30', 'sign:1.30')],) + Q[-1][4:]

# ───────── РАЗМЕТКА ─────────
T = 'marks'
q(T, 'Можно ли пересекать такую линию разметки?', 'Bunday chiziqni kesib o\'tish mumkinmi?',
  [('Можно, если нет встречных', "Qarama-qarshi transport bo'lmasa, mumkin"), ('Нельзя', 'Mumkin emas'), ('Можно только для обгона', "Faqat quvib o'tish uchun mumkin")], 1,
  'Сплошную линию, разделяющую потоки противоположных направлений, пересекать запрещено.', "Qarama-qarshi yo'nalishdagi oqimlarni ajratib turuvchi yaxlit chiziqni kesib o'tish taqiqlanadi.", 'mk:solid')
q(T, 'Можно ли пересекать прерывистую линию разметки?', "Uzuq chiziqni kesib o'tish mumkinmi?",
  [('Можно с любой стороны', 'Istalgan tomondan mumkin'), ('Нельзя', 'Mumkin emas'), ('Только с разрешения регулировщика', 'Faqat tartibga soluvchining ruxsati bilan')], 0,
  'Прерывистую линию пересекать разрешено с любой стороны, если манёвр безопасен и не запрещён другими правилами.', "Manyovr xavfsiz bo'lsa va boshqa qoidalar bilan taqiqlanmagan bo'lsa, uzuq chiziqni istalgan tomondan kesib o'tish mumkin.", 'mk:broken')
q(T, 'Двойная сплошная линия. Можно ли её пересечь для разворота?', "Ikki qator yaxlit chiziq. Qayrilib olish uchun uni kesib o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно, если нет встречных машин', "Qarama-qarshi mashinalar bo'lmasa, mumkin")], 1,
  'Двойную сплошную пересекать запрещено, в том числе для разворота и поворота налево.', "Ikki qator yaxlit chiziqni kesib o'tish, jumladan qayrilib olish va chapga burilish uchun ham taqiqlanadi.", 'mk:double')
q(T, 'Сплошная и прерывистая рядом, прерывистая с вашей стороны. Можно ли пересечь?', "Yaxlit va uzuq chiziq yonma-yon, uzuq chiziq sizning tomoningizda. Kesib o'tish mumkinmi?",
  [('Нельзя', 'Mumkin emas'), ('Можно, с вашей стороны прерывистая', 'Mumkin, sizning tomoningizda uzuq chiziq'), ('Только при обгоне трамвая', "Faqat tramvayni quvib o'tishda")], 1,
  'Такую линию можно пересекать со стороны прерывистой и нельзя со стороны сплошной.', "Bunday chiziqni uzuq tomondan kesib o'tish mumkin, yaxlit tomondan esa mumkin emas.", 'mk:combo_broken')
q(T, 'Сплошная и прерывистая рядом, сплошная с вашей стороны. Можно ли пересечь для обгона?', "Yaxlit va uzuq chiziq yonma-yon, yaxlit chiziq sizning tomoningizda. Quvib o'tish uchun kesib o'tish mumkinmi?",
  [('Нельзя', 'Mumkin emas'), ('Можно', 'Mumkin'), ('Можно, если включить поворотник', "Burilish chirog'ini yoqsangiz, mumkin")], 0,
  'Со стороны сплошной линии пересекать её нельзя. Вернуться после обгона через такую линию можно только со стороны прерывистой.', "Yaxlit chiziq tomonidan uni kesib o'tish mumkin emas. Quvib o'tgandan keyin bunday chiziq orqali faqat uzuq tomondan qaytish mumkin.", 'mk:combo_solid')
q(T, 'Что обозначает эта разметка?', 'Bu chiziq nimani bildiradi?',
  [('Пешеходный переход', "Piyodalar o'tish joyi"), ('Место стоянки', "To'xtab turish joyi"), ('Искусственную неровность', "Sun'iy notekislik")], 0,
  'Широкие полосы поперёк дороги («зебра») обозначают пешеходный переход.', "Yo'l bo'ylab ko'ndalang keng yo'laklar («zebra») piyodalar o'tish joyini bildiradi.", 'mk:zebra')
q(T, 'Что обозначает поперечная сплошная линия перед перекрёстком?', 'Chorraha oldidagi ko\'ndalang yaxlit chiziq nimani bildiradi?',
  [('Место, где нужно остановиться при запрещающем сигнале', "Taqiqlovchi signalda to'xtash kerak bo'lgan joy"), ('Пешеходный переход', "Piyodalar o'tish joyi"), ('Начало главной дороги', "Asosiy yo'lning boshlanishi")], 0,
  'Стоп-линия показывает, где водитель останавливается при запрещающем сигнале светофора или регулировщика, или перед знаком «Движение без остановки запрещено».', "Stop-chiziq svetofor yoki tartibga soluvchining taqiqlovchi signalida yoki «To'xtamasdan harakatlanish taqiqlangan» belgisi oldida haydovchi qayerda to'xtashini ko'rsatadi.", 'mk:stop')
q(T, 'Знаки и разметка противоречат друг другу. Чем руководствоваться?', "Belgilar va chiziqlar bir-biriga zid. Nimaga amal qilish kerak?",
  [('Разметкой', 'Chiziqlarga'), ('Знаками', 'Belgilarga'), ('Как удобнее', "Qulayiga")], 1,
  'При противоречии между знаками (в том числе временными) и разметкой водитель руководствуется знаками.', "Belgilar (jumladan vaqtinchalik belgilar) va chiziqlar o'rtasida ziddiyat bo'lsa, haydovchi belgilarga amal qiladi.")
q(T, 'Можно ли разворачиваться на пешеходном переходе?', "Piyodalar o'tish joyida qayrilib olish mumkinmi?",
  [('Можно, если нет пешеходов', "Piyodalar bo'lmasa, mumkin"), ('Нельзя', 'Mumkin emas'), ('Можно ночью', 'Kechasi mumkin')], 1,
  'Разворот запрещён на пешеходных переходах, в тоннелях, на мостах и под ними, на ж/д переездах и при видимости менее 100 м.', "Piyodalar o'tish joylarida, tunnellarda, ko'priklarda va ularning ostida, temir yo'l kesishmalarida va ko'rinish 100 m dan kam bo'lganda qayrilib olish taqiqlanadi.", 'mk:zebra', 'п. 62')

# ───────── СКОРОСТЬ ─────────
T = 'speed'
def sp(ru, uz, opts, c, er, eu, ref):
    q(T, ru, uz, [(f'{o} км/ч', f'{o} km/soat') for o in opts], c, er, eu, None, ref)
sp('Какая максимальная скорость разрешена легковому автомобилю в населённом пункте (если знаки не устанавливают иное)?', "Aholi punktida yengil avtomobil uchun eng yuqori ruxsat etilgan tezlik qancha (belgilar boshqacha belgilamagan bo'lsa)?",
   [60, 70, 80, 90], 1, 'В населённых пунктах — не более 70 км/ч. В Ташкенте, Нукусе, областных и районных центрах может действовать ограничение 60 км/ч.', "Aholi punktlarida — 70 km/soatdan oshmasligi kerak. Toshkent, Nukus, viloyat va tuman markazlarida 60 km/soat cheklov amal qilishi mumkin.", 'п. 78')
sp('Какая скорость разрешена у школ и детских садов (в пределах 300 м от них)?', "Maktab va bog'chalar yonida (ulardan 300 m gacha) qanday tezlik ruxsat etiladi?",
   [20, 30, 40, 50], 1, 'В радиусе 300 м от школ и детских садов — не более 30 км/ч.', "Maktab va bog'chalardan 300 m radiusda — 30 km/soatdan oshmasligi kerak.", 'п. 78')
sp('Какая скорость разрешена в жилой зоне и на дворовых территориях?', "Turar joy hududida va hovli hududlarida qanday tezlik ruxsat etiladi?",
   [10, 20, 30, 40], 1, 'В жилых зонах и на прилегающих территориях — не более 20 км/ч.', "Turar joy hududlarida va tutash hududlarda — 20 km/soatdan oshmasligi kerak.", 'п. 78')
sp('Какая максимальная скорость разрешена легковому автомобилю вне населённого пункта?', "Aholi punktidan tashqarida yengil avtomobil uchun eng yuqori tezlik qancha?",
   [80, 90, 100, 110], 2, 'Вне населённых пунктов легковым и грузовым до 3,5 т — не более 100 км/ч.', "Aholi punktlaridan tashqarida yengil va 3,5 t gacha bo'lgan yuk avtomobillari uchun — 100 km/soatdan oshmasligi kerak.", 'п. 79')
sp('Какая максимальная скорость вне населённого пункта для легкового автомобиля с прицепом?', "Aholi punktidan tashqarida tirkamali yengil avtomobil uchun eng yuqori tezlik qancha?",
   [70, 80, 90, 100], 1, 'Легковым автомобилям с прицепом, мотоциклам, грузовым свыше 3,5 т и некоторым автобусам вне населённых пунктов — не более 80 км/ч.', "Tirkamali yengil avtomobillar, mototsikllar, 3,5 t dan og'ir yuk avtomobillari va ayrim avtobuslar uchun aholi punktlaridan tashqarida — 80 km/soatdan oshmasligi kerak.", 'п. 79')
sp('Какая максимальная скорость вне населённого пункта для мотоцикла?', "Aholi punktidan tashqarida mototsikl uchun eng yuqori tezlik qancha?",
   [70, 80, 90, 100], 1, 'Мотоциклам вне населённых пунктов — не более 80 км/ч.', "Mototsikllar uchun aholi punktlaridan tashqarida — 80 km/soatdan oshmasligi kerak.", 'п. 79')
sp('Какая максимальная скорость вне населённого пункта для междугородних автобусов и микроавтобусов?', "Aholi punktidan tashqarida shaharlararo avtobus va mikroavtobuslar uchun eng yuqori tezlik qancha?",
   [70, 80, 90, 100], 2, 'Междугородним автобусам и микроавтобусам — не более 90 км/ч.', "Shaharlararo avtobus va mikroavtobuslar uchun — 90 km/soatdan oshmasligi kerak.", 'п. 79')
sp('Какая максимальная скорость вне населённого пункта для грузового автомобиля с прицепом?', "Aholi punktidan tashqarida tirkamali yuk avtomobili uchun eng yuqori tezlik qancha?",
   [60, 70, 80, 90], 1, 'Грузовым автомобилям с прицепом — не более 70 км/ч.', "Tirkamali yuk avtomobillari uchun — 70 km/soatdan oshmasligi kerak.", 'п. 79')
sp('С какой скоростью можно буксировать механическое транспортное средство?', "Mexanik transport vositasini qanday tezlikda shatakka olish mumkin?",
   [40, 50, 60, 70], 1, 'При буксировке механических ТС — не более 50 км/ч на любой дороге.', "Mexanik TVlarni shatakka olganda — har qanday yo'lda 50 km/soatdan oshmasligi kerak.", 'п. 80')
sp('Какая максимальная скорость при перевозке организованной группы детей?', "Bolalarning uyushgan guruhini tashishda eng yuqori tezlik qancha?",
   [50, 60, 70, 80], 1, 'При перевозке групп детей — не более 60 км/ч.', "Bolalar guruhini tashishda — 60 km/soatdan oshmasligi kerak.", 'п. 80')
sp('Какая максимальная скорость грузового автомобиля, перевозящего людей в кузове?', "Kuzovda odam tashiyotgan yuk avtomobilining eng yuqori tezligi qancha?",
   [50, 60, 70, 80], 1, 'Грузовым автомобилям, перевозящим людей в кузове, — не более 60 км/ч.', "Kuzovda odam tashiyotgan yuk avtomobillari uchun — 60 km/soatdan oshmasligi kerak.", 'п. 80')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Рекомендуемая скорость 40 км/ч', 'Tavsiya etilgan tezlik 40 km/soat'), ('Запрещено двигаться со скоростью выше 40 км/ч', "40 km/soatdan yuqori tezlikda harakatlanish taqiqlanadi"), ('Минимальная скорость 40 км/ч', 'Eng kam tezlik 40 km/soat')], 1,
  'Знак 3.24 запрещает движение со скоростью, превышающей указанную на знаке.', "3.24 belgisi belgida ko'rsatilgandan yuqori tezlikda harakatlanishni taqiqlaydi.", 'sign:3.24', None)
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Двигаться со скоростью не менее 50 км/ч', 'Kamida 50 km/soat tezlikda harakatlanish'), ('Двигаться не быстрее 50 км/ч', '50 km/soatdan tez harakatlanmaslik'), ('Рекомендуемая скорость 50 км/ч', 'Tavsiya etilgan tezlik 50 km/soat')], 0,
  'Знак 4.7 «Ограничение минимальной скорости» обязывает ехать не медленнее указанной скорости.', "4.7 «Eng kam tezlik cheklangan» belgisi ko'rsatilgan tezlikdan sekin yurmaslikni majburiy qiladi.", 'sign:4.7', None)
q(T, 'Знак рекомендуемой скорости (синий квадрат с цифрой). Обязателен ли он?', "Tavsiya etilgan tezlik belgisi (raqamli ko'k kvadrat). U majburiymi?",
  [('Да, это ограничение', 'Ha, bu cheklov'), ('Нет, это рекомендация для данного участка', "Yo'q, bu shu qism uchun tavsiya"), ('Только для грузовиков', 'Faqat yuk mashinalari uchun')], 1,
  'Знак 5.18 «Рекомендуемая скорость» — информационный, он не запрещает ехать быстрее, но указывает безопасную скорость на участке.', "5.18 «Tavsiya etilgan tezlik» belgisi axborot belgisi bo'lib, tezroq yurishni taqiqlamaydi, lekin qismdagi xavfsiz tezlikni ko'rsatadi.", 'sign:5.18')
q(T, 'Какую скорость должен выбирать водитель?', 'Haydovchi qanday tezlikni tanlashi kerak?',
  [('Всегда максимально разрешённую', 'Har doim eng yuqori ruxsat etilganini'), ('С учётом дороги, погоды, видимости и груза, не выше разрешённой', "Yo'l, ob-havo, ko'rinish va yukni hisobga olib, ruxsat etilganidan oshirmay"), ('Как едет поток', 'Oqim qanday yursa, shunday')], 1,
  'Скорость выбирают с учётом дорожных и метеоусловий, видимости, состояния ТС и груза, чтобы сохранять постоянный контроль над движением. Максимум — по правилам и знакам.', "Tezlik harakatni doimiy nazorat qilish uchun yo'l va ob-havo sharoiti, ko'rinish, TV va yuk holatini hisobga olib tanlanadi. Eng yuqorisi — qoidalar va belgilar bo'yicha.")
q(T, 'Что такое «недостаточная видимость» по Правилам?', "Qoidalar bo'yicha «yetarli bo'lmagan ko'rinish» nima?",
  [('Видимость дороги менее 300 м из-за тумана, дождя, снега или сумерек', "Tuman, yomg'ir, qor yoki g'ira-shira sababli yo'lning ko'rinishi 300 m dan kam"), ('Видимость менее 50 м', "Ko'rinish 50 m dan kam"), ('Любое тёмное время суток', 'Sutkaning har qanday qorong\'i vaqti')], 0,
  'Недостаточная видимость — видимость дороги менее 300 м в тумане, дождь, снегопад, в сумерках и т. п.', "Yetarli bo'lmagan ko'rinish — tuman, yomg'ir, qor yog'ishi, g'ira-shira vaqtda va h.k. yo'lning ko'rinishi 300 m dan kam bo'lishi.", None, 'п. 6')

# ───────── ОБГОН ─────────
T = 'pass'
OB = [('на регулируемых перекрёстках', 'tartibga solinadigan chorrahalarda'), ('на мостах, путепроводах, эстакадах и под ними', "ko'priklar, yo'l o'tkazgichlar, estakadalarda va ularning ostida"),
      ('на пешеходных переходах', "piyodalar o'tish joylarida"), ('на ж/д переездах и ближе 100 м перед ними', "temir yo'l kesishmalarida va ulardan 100 m yaqinda"),
      ('в конце подъёма и на участках с ограниченной видимостью', "ko'tarilish oxirida va ko'rinish cheklangan qismlarda")]
q(T, 'Где обгон запрещён?', "Quvib o'tish qayerda taqiqlanadi?",
  [('На пешеходных переходах', "Piyodalar o'tish joylarida"), ('На прямом участке за городом', "Shahardan tashqaridagi to'g'ri qismda"), ('На дороге с четырьмя полосами в одну сторону', "Bir tomonga to'rt bo'lakli yo'lda")], 0,
  'Обгон запрещён на пешеходных переходах, регулируемых перекрёстках, мостах и под ними, на ж/д переездах и ближе 100 м перед ними, в конце подъёма и при ограниченной видимости.', "Quvib o'tish piyodalar o'tish joylarida, tartibga solinadigan chorrahalarda, ko'priklarda va ularning ostida, temir yo'l kesishmalarida va ulardan 100 m yaqinda, ko'tarilish oxirida va ko'rinish cheklanganda taqiqlanadi.", None, 'п. 86')
q(T, 'За сколько метров до железнодорожного переезда запрещён обгон?', "Temir yo'l kesishmasidan necha metr oldin quvib o'tish taqiqlanadi?",
  [('50 м', '50 m'), ('100 м', '100 m'), ('150 м', '150 m'), ('300 м', '300 m')], 1,
  'Обгон запрещён на ж/д переездах и ближе 100 м перед ними.', "Quvib o'tish temir yo'l kesishmalarida va ulardan 100 m yaqinda taqiqlanadi.", None, 'п. 86')
q(T, 'Разрешён ли обгон на мосту?', "Ko'prikda quvib o'tishga ruxsat beriladimi?",
  [('Разрешён, если мост широкий', "Ko'prik keng bo'lsa, ruxsat"), ('Запрещён', 'Taqiqlangan'), ('Разрешён только мотоциклам', 'Faqat mototsikllarga ruxsat')], 1,
  'Обгон запрещён на мостах, путепроводах, эстакадах и под ними.', "Ko'priklarda, yo'l o'tkazgichlarda, estakadalarda va ularning ostida quvib o'tish taqiqlanadi.", None, 'п. 86')
q(T, 'Разрешён ли обгон на нерегулируемом перекрёстке при движении по второстепенной дороге?', "Ikkinchi darajali yo'lda harakatlanayotganda tartibga solinmaydigan chorrahada quvib o'tishga ruxsat beriladimi?",
  [('Разрешён', 'Ruxsat'), ('Запрещён', 'Taqiqlangan'), ('Разрешён только справа', "Faqat o'ngdan ruxsat")], 1,
  'На нерегулируемых перекрёстках обгон запрещён при движении по дороге, не являющейся главной.', "Tartibga solinmaydigan chorrahalarda asosiy bo'lmagan yo'lda harakatlanayotganda quvib o'tish taqiqlanadi.", None, 'п. 86')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Обгон запрещён', "Quvib o'tish taqiqlangan"), ('Встречный разъезд запрещён', "Qarama-qarshi o'tish taqiqlangan"), ('Конец зоны запрещения обгона', "Quvib o'tish taqiqlangan hududning oxiri")], 0,
  'Знак 3.20 запрещает обгон всех ТС, кроме тихоходных, гужевых, мопедов и двухколёсных мотоциклов без коляски.', "3.20 belgisi sekin yuruvchi, ot-arava, moped va yon aravasiz ikki g'ildirakli mototsikllardan tashqari barcha TVlarni quvib o'tishni taqiqlaydi.", 'sign:3.20')
q(T, 'Вас обгоняют. Что вам запрещено?', "Sizni quvib o'tishyapti. Sizga nima taqiqlanadi?",
  [('Снижать скорость', 'Tezlikni pasaytirish'), ('Повышать скорость или иными действиями мешать обгону', "Tezlikni oshirish yoki boshqa harakatlar bilan quvib o'tishga xalaqit berish"), ('Ехать у правого края', "O'ng chetdan yurish")], 1,
  'Водителю обгоняемого ТС запрещено препятствовать обгону повышением скорости или иными действиями.', "Quvib o'tilayotgan TV haydovchisiga tezlikni oshirish yoki boshqa harakatlar bilan quvib o'tishga to'sqinlik qilish taqiqlanadi.")
q(T, 'Длинный автомобиль (более 7 м) едет со скоростью до 50 км/ч по двухполосной дороге вне населённого пункта. Что он должен делать?', "Uzun avtomobil (7 m dan ortiq) aholi punktidan tashqarida ikki bo'lakli yo'lda 50 km/soatgacha tezlikda ketyapti. U nima qilishi kerak?",
  [('Ехать по центру дороги', "Yo'l o'rtasidan yurish"), ('Держать такую дистанцию, чтобы обгоняющие могли вернуться в полосу', "Quvib o'tuvchilar o'z bo'lagiga qaytishi uchun yetarli masofani saqlash"), ('Включить аварийную сигнализацию', 'Avariya signalizatsiyasini yoqish')], 1,
  'Такие ТС должны держать дистанцию, позволяющую обгоняющим безопасно перестроиться обратно.', "Bunday TVlar quvib o'tayotganlar xavfsiz qayta bo'lak almashtira oladigan masofani saqlashi kerak.", None, 'п. 74')
q(T, 'Как правильно выбрать дистанцию до впереди идущего автомобиля?', 'Oldingi avtomobilgacha masofani qanday to\'g\'ri tanlash kerak?',
  [('Не менее 1 м', 'Kamida 1 m'), ('Такую, чтобы успеть остановиться, если он резко затормозит', "U keskin tormozlasa, to'xtashga ulgurish uchun yetarli"), ('Чтобы между машинами не втиснулся никто', "Mashinalar orasiga hech kim kirmasligi uchun")], 1,
  'Дистанция должна позволять избежать столкновения при внезапном торможении впереди идущего ТС.', "Masofa oldingi TV to'satdan tormozlaganda to'qnashuvdan qochish imkonini berishi kerak.")

# ───────── ОСТАНОВКА И СТОЯНКА ─────────
T = 'stop'
def dq(ru, uz, opts, c, er, eu, ref, img=None):
    q(T, ru, uz, [(f'{o} м', f'{o} m') for o in opts], c, er, eu, img, ref)
dq('Ближе скольких метров до пешеходного перехода запрещена остановка?', "Piyodalar o'tish joyiga necha metrdan yaqin to'xtash taqiqlanadi?", [5, 10, 15, 20], 1,
   'Остановка запрещена на пешеходных переходах и ближе 10 м перед ними, а также ближе 10 м до пересечения с велодорожкой.', "Piyodalar o'tish joylarida va ulardan 10 m dan yaqinroqda, shuningdek velosiped yo'lkasi bilan kesishmaga 10 m dan yaqin to'xtash taqiqlanadi.", 'п. 91', 'mk:zebra')
dq('Ближе скольких метров к краю перекрёстка запрещена остановка?', "Chorraha chetiga necha metrdan yaqin to'xtash taqiqlanadi?", [5, 15, 30, 50], 2,
   'Остановка запрещена на перекрёстке и ближе 30 м от его края.', "Chorrahada va uning chetidan 30 m dan yaqinroqda to'xtash taqiqlanadi.", 'п. 91')
dq('Ближе скольких метров к остановке общественного транспорта запрещена остановка?', "Jamoat transporti bekatiga necha metrdan yaqin to'xtash taqiqlanadi?", [5, 10, 15, 30], 2,
   'Остановка запрещена у остановок маршрутных ТС и ближе 15 м от них.', "Yo'nalishli TV bekatlarida va ulardan 15 m dan yaqinroqda to'xtash taqiqlanadi.", 'п. 91')
dq('Остановка запрещена, если между автомобилем и сплошной линией остаётся меньше…', "Avtomobil va yaxlit chiziq o'rtasida ... dan kam qolsa, to'xtash taqiqlanadi", [1, 2, 3, 5], 2,
   'Нельзя останавливаться, если расстояние до сплошной линии, разделительной полосы или противоположного края проезжей части меньше 3 м.', "Yaxlit chiziq, ajratuvchi bo'lak yoki qatnov qismining qarama-qarshi chetigacha masofa 3 m dan kam bo'lsa, to'xtash mumkin emas.", 'п. 91', 'mk:solid')
dq('Ближе скольких метров к ж/д переезду запрещена стоянка?', "Temir yo'l kesishmasiga necha metrdan yaqin to'xtab turish taqiqlanadi?", [20, 30, 50, 100], 2,
   'Стоянка запрещена ближе 50 м к железнодорожному переезду с обеих сторон.', "Temir yo'l kesishmasiga ikkala tomondan 50 m dan yaqin to'xtab turish taqiqlanadi.", 'п. 92')
dq('Ближе скольких метров к месту разворота запрещена остановка?', "Qayrilib olish joyiga necha metrdan yaqin to'xtash taqiqlanadi?", [10, 15, 30, 50], 2,
   'Остановка запрещена в местах разворота и ближе 30 м от них.', "Qayrilib olish joylarida va ulardan 30 m dan yaqinroqda to'xtash taqiqlanadi.", 'п. 91')
q(T, 'Чем остановка отличается от стоянки?', "To'xtash to'xtab turishdan nimasi bilan farq qiladi?",
  [('Ничем', 'Hech nimasi bilan'), ('Остановка — до 10 минут или для посадки/высадки и погрузки; стоянка — дольше 10 минут по другим причинам', "To'xtash — 10 daqiqagacha yoki chiqish/tushish va yuklash uchun; to'xtab turish — boshqa sabablarga ko'ra 10 daqiqadan uzoq"), ('Стоянка — только на платной парковке', "To'xtab turish — faqat pullik to'xtash joyida")], 1,
  'Остановка — прекращение движения до 10 минут (или дольше для посадки, высадки, погрузки). Стоянка — дольше 10 минут по причинам, не связанным с этим.', "To'xtash — harakatni 10 daqiqagacha to'xtatish (yoki chiqish, tushish, yuklash uchun uzoqroq). To'xtab turish — bular bilan bog'liq bo'lmagan sabablarga ko'ra 10 daqiqadan uzoq.", None, 'п. 6')
q(T, 'Где разрешена остановка на дороге с двусторонним движением?', "Ikki tomonlama harakatlanadigan yo'lda qayerda to'xtash ruxsat etiladi?",
  [('На правой стороне дороги', "Yo'lning o'ng tomonida"), ('На любой стороне', 'Istalgan tomonida'), ('Только на левой стороне', 'Faqat chap tomonida')], 0,
  'Остановка разрешена на правой стороне дороги. На левой — только в населённых пунктах на дорогах с одной полосой в каждую сторону без трамвайных путей посередине и на дорогах с односторонним движением.', "To'xtash yo'lning o'ng tomonida ruxsat etiladi. Chap tomonda — faqat aholi punktlarida, har tomonga bitta bo'lakli, o'rtasida tramvay yo'li bo'lmagan yo'llarda va bir tomonlama yo'llarda.", None, 'п. 88')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Стоянка запрещена', "To'xtab turish taqiqlangan"), ('Остановка и стоянка запрещены', "To'xtash va to'xtab turish taqiqlangan"), ('Въезд запрещён', 'Kirish taqiqlangan')], 1,
  'Знак 3.27 «Остановка запрещена» запрещает и остановку, и стоянку.', "3.27 «To'xtash taqiqlangan» belgisi to'xtashni ham, to'xtab turishni ham taqiqlaydi.", 'sign:3.27')
q(T, 'Под знаком «Стоянка запрещена» можно ли высадить пассажира?', "«To'xtab turish taqiqlangan» belgisi ostida yo'lovchini tushirish mumkinmi?",
  [('Можно, остановка разрешена', "Mumkin, to'xtash ruxsat etilgan"), ('Нельзя', 'Mumkin emas'), ('Можно только такси', 'Faqat taksiga mumkin')], 0,
  'Знак 3.28 запрещает только стоянку. Остановиться для посадки или высадки пассажира можно.', "3.28 belgisi faqat to'xtab turishni taqiqlaydi. Yo'lovchini chiqarish yoki tushirish uchun to'xtash mumkin.", 'sign:3.28')
q(T, 'Можно ли оставлять автомобиль на длительную стоянку на обочине вне населённого пункта?', "Aholi punktidan tashqarida yo'l chetida avtomobilni uzoq muddatga qoldirish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя: только на специальных площадках или за пределами дороги', "Mumkin emas: faqat maxsus maydonchalarda yoki yo'ldan tashqarida"), ('Можно, если включить аварийку', 'Avariya signalini yoqsangiz, mumkin')], 1,
  'Вне населённых пунктов длительная стоянка разрешена только на специально отведённых площадках или за пределами дороги.', "Aholi punktlaridan tashqarida uzoq muddatli to'xtab turish faqat maxsus ajratilgan maydonchalarda yoki yo'ldan tashqarida ruxsat etiladi.", None, 'п. 90')
q(T, 'Где запрещена остановка из-за видимости?', "Ko'rinish sababli qayerda to'xtash taqiqlanadi?",
  [('Где видимость дороги хотя бы в одном направлении меньше 100 м', "Yo'lning ko'rinishi kamida bir yo'nalishda 100 m dan kam bo'lgan joyda"), ('Только ночью', 'Faqat kechasi'), ('Только в тумане', 'Faqat tumanda')], 0,
  'Остановка запрещена на участках с видимостью меньше 100 м: у вершин подъёмов, на опасных поворотах.', "Ko'rinish 100 m dan kam bo'lgan qismlarda: ko'tarilish cho'qqisida, xavfli burilishlarda to'xtash taqiqlanadi.", None, 'п. 91')
q(T, 'Синий круг с красной каймой и одной красной полосой — это знак…', "Qizil hoshiyali va bitta qizil chiziqli ko'k doira — bu qaysi belgi?",
  [('Стоянка запрещена', "To'xtab turish taqiqlangan"), ('Остановка запрещена', "To'xtash taqiqlangan"), ('Конец всех ограничений', 'Barcha cheklovlarning oxiri')], 0,
  'Синий круг с красной каймой и одной красной полосой — знак 3.28 «Стоянка запрещена». С двумя полосами крестом — 3.27 «Остановка запрещена».', "Qizil hoshiyali va bitta qizil chiziqli ko'k doira — 3.28 «To'xtab turish taqiqlangan» belgisi. Ikki chiziq xoch shaklida — 3.27 «To'xtash taqiqlangan».", 'sign:3.28')
