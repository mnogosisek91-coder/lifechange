# -*- coding: utf-8 -*-
# Порция 5: техсостояние (Прил. 3), манёвры и обгон (п. 53–87), разметка, первая помощь и др.
# Сверено с текстом ПДД РУз (lex.uz/docs/5953883).
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))
YES, NO = ('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas')
def forbid(t, ru, uz, er, eu, img=None, ref='Прил. 3', third=('Можно, если ехать медленно', "Sekin yursa, mumkin")):
    q(t, ru, uz, [YES, NO, third], 1, er, eu, img, ref)

# ── техническое состояние ──
T = 'tech'
forbid(T, 'Можно ли ездить, если светопропускание передних боковых стёкол меньше 70% (без разрешения на тонировку)?', "Old yon oynalarning yorug'lik o'tkazuvchanligi 70% dan kam bo'lsa (tonirovka ruxsatisiz) yurish mumkinmi?",
  'Эксплуатация запрещена, если светопропускание ветрового и передних боковых стёкол меньше 70% (кроме разрешённого затемнения).', "Old va old yon oynalarning yorug'lik o'tkazuvchanligi 70% dan kam bo'lsa (ruxsat etilgan qoraytirishdan tashqari) ishlatish taqiqlanadi.")
forbid(T, 'Не работает звуковой сигнал. Можно ли эксплуатировать автомобиль?', "Tovush signali ishlamayapti. Avtomobilni ishlatish mumkinmi?",
  'Неработающий звуковой сигнал — неисправность, при которой эксплуатация запрещена.', "Ishlamaydigan tovush signali — ishlatish taqiqlanadigan nosozlik.")
forbid(T, 'Нет зеркала заднего вида, предусмотренного конструкцией. Можно ли ехать?', "Konstruksiyada nazarda tutilgan orqani ko'rish ko'zgusi yo'q. Yurish mumkinmi?",
  'Эксплуатация запрещена, если количество, расположение или класс зеркал не соответствуют требованиям.', "Ko'zgular soni, joylashuvi yoki sinfi talablarga mos kelmasa, ishlatish taqiqlanadi.")
forbid(T, 'На лобовом стекле висят предметы, ограничивающие обзор водителю. Можно ли ехать?', "Old oynada haydovchi ko'rinishini cheklovchi narsalar osilgan. Yurish mumkinmi?",
  'Запрещено, если установлены дополнительные предметы или нанесены покрытия, ограничивающие обзор с места водителя.', "Haydovchi o'rnidan ko'rinishni cheklovchi qo'shimcha narsalar o'rnatilgan yoki qoplamalar surtilgan bo'lsa, taqiqlanadi.")
forbid(T, 'Ремень безопасности водителя имеет видимые надрывы. Можно ли ехать?', "Haydovchi xavfsizlik kamarida ko'rinadigan yirtiqlar bor. Yurish mumkinmi?",
  'Эксплуатация запрещена, если ремни безопасности неисправны или имеют видимые надрывы на лямке.', "Xavfsizlik kamarlari nosoz yoki tasmada ko'rinadigan yirtiqlar bo'lsa, ishlatish taqiqlanadi.")
forbid(T, 'Сняты подголовники, предусмотренные конструкцией. Можно ли ехать?', "Konstruksiyada nazarda tutilgan bosh tayanchlari olib qo'yilgan. Yurish mumkinmi?",
  'Эксплуатация запрещена при отсутствии предусмотренных конструкцией ремней безопасности или подголовников.', "Konstruksiyada nazarda tutilgan xavfsizlik kamarlari yoki bosh tayanchlari bo'lmasa, ishlatish taqiqlanadi.")
forbid(T, 'Номерной знак закрыт рамкой с затемнением. Можно ли ехать?', "Raqam belgisi qoraytirilgan ramka bilan yopilgan. Yurish mumkinmi?",
  'Запрещено, если номер закрыт предметами или покрытиями, мешающими его прочтению, или установлен не по требованиям.', "Raqam o'qilishiga xalaqit beradigan narsalar yoki qoplamalar bilan yopilgan yoki talablarga mos o'rnatilmagan bo'lsa, taqiqlanadi.")
forbid(T, 'Двигатель сильно подтекает маслом через сальники. Можно ли эксплуатировать машину?', "Dvigateldan salniklar orqali moy kuchli oqmoqda. Mashinani ishlatish mumkinmi?",
  'Эксплуатация запрещена при негерметичности соединений и уплотнений двигателя, коробки передач, мостов и других агрегатов.', "Dvigatel, uzatmalar qutisi, ko'priklar va boshqa agregatlar ulanish va zichlagichlari germetik bo'lmasa, ishlatish taqiqlanadi.")
forbid(T, 'Можно ли без разрешения ГАИ полностью оклеить машину плёнкой другого цвета?', "YHXX ruxsatisiz mashinani boshqa rangdagi plyonka bilan to'liq qoplash mumkinmi?",
  'Запрещено, если кузов оклеен плёнкой или изменил цвет без заводского предусмотрения и без разрешения.', "Kuzov zavod nazarda tutmagan holda va ruxsatsiz plyonka bilan qoplangan yoki rangi o'zgartirilgan bo'lsa, taqiqlanadi.")
forbid(T, 'Можно ли без разрешения внести изменения в конструкцию автомобиля?', "Ruxsatsiz avtomobil konstruksiyasiga o'zgartirish kiritish mumkinmi?",
  'Эксплуатация ТС с изменениями конструкции без разрешения ГАИ запрещена.', "YHXX ruxsatisiz konstruksiyasi o'zgartirilgan TVni ishlatish taqiqlanadi.")
forbid(T, 'Можно ли установить на машину сирену и рацию, не предусмотренные заводом, без разрешения?', "Zavod nazarda tutmagan sirena va ratsiyani ruxsatsiz o'rnatish mumkinmi?",
  'Запрещено устанавливать не предусмотренные заводом сирены, рации, звукоизлучающие устройства без разрешения.', "Zavod nazarda tutmagan sirena, ratsiya, tovush chiqaruvchi qurilmalarni ruxsatsiz o'rnatish taqiqlanadi.")
q(T, 'Что обязательно должно быть в легковом автомобиле?', "Yengil avtomobilda albatta nima bo'lishi kerak?",
  [('Аптечка, огнетушитель, знак аварийной остановки и светоотражающий жилет', "Dori qutisi, o't o'chirgich, avariya to'xtash belgisi va nur qaytaruvchi jilet"), ('Только аптечка', 'Faqat dori qutisi'), ('Буксировочный трос и домкрат', 'Shatak arqoni va domkrat')], 0,
  'Для M1, N1–N3: аптечка, огнетушитель, знак аварийной остановки (или мигающий красный фонарь) и светоотражающий жилет.', "M1, N1–N3 uchun: dori qutisi, o't o'chirgich, avariya to'xtash belgisi (yoki miltillovchi qizil chiroq) va nur qaytaruvchi jilet.", None, 'Прил. 3')
q(T, 'Сколько огнетушителей должно быть в автобусе?', "Avtobusda nechta o't o'chirgich bo'lishi kerak?",
  [('Один', 'Bitta'), ('Два: в кабине водителя и в салоне', "Ikkita: haydovchi kabinasida va salonda"), ('Не обязательно', 'Shart emas')], 1,
  'В автобусах M2 и M3 — два огнетушителя (в кабине и в салоне), молоток для разбивания стекла, аптечка, знак аварийной остановки и жилет.', "M2 va M3 avtobuslarda — ikkita o't o'chirgich (kabinada va salonda), oyna sindirish bolg'achasi, dori qutisi, avariya belgisi va jilet.", None, 'Прил. 3')
q(T, 'Что должно быть в автобусе для аварийной эвакуации пассажиров?', "Avtobusda yo'lovchilarni avariyaviy evakuatsiya qilish uchun nima bo'lishi kerak?",
  [('Молоток для разбивания стекла', "Oyna sindirish bolg'achasi"), ('Лестница', 'Narvon'), ('Канат', 'Arqon')], 0,
  'В автобусах M2 и M3 обязателен молоток для разбивания стекла.', "M2 va M3 avtobuslarda oyna sindirish bolg'achasi bo'lishi shart.", None, 'Прил. 3')
q(T, 'Что обязательно должно быть в тяжёлом грузовике (N2, N3) и большом автобусе (M3)?', "Og'ir yuk avtomobili (N2, N3) va katta avtobusda (M3) albatta nima bo'lishi kerak?",
  [('Противооткатные упоры, не менее двух', "Kamida ikkita g'ildirak tirgagi"), ('Запасной аккумулятор', 'Zaxira akkumulyator'), ('Лопата', 'Belkurak')], 0,
  'Для M3, N2, N3 обязательны не менее двух противооткатных упоров по размеру колёс.', "M3, N2, N3 uchun g'ildirak o'lchamiga mos kamida ikkita g'ildirak tirgagi majburiy.", None, 'Прил. 3')
q(T, 'Что обязательно должно быть у мотоциклиста?', "Mototsiklchida albatta nima bo'lishi kerak?",
  [('Аптечка и знак аварийной остановки', "Dori qutisi va avariya to'xtash belgisi"), ('Огнетушитель', "O't o'chirgich"), ('Ничего', 'Hech narsa')], 0,
  'На мотоциклах и электромотоциклах обязательны аптечка и знак аварийной остановки.', "Mototsikl va elektromototsikllarda dori qutisi va avariya to'xtash belgisi majburiy.", None, 'Прил. 3')
forbid(T, 'У мотоцикла нет подножек для пассажира. Можно ли везти пассажира?', "Mototsiklda yo'lovchi oyoq tayanchlari yo'q. Yo'lovchini olib yurish mumkinmi?",
  'Эксплуатация запрещена, если у мотоцикла, мопеда или скутера нет подножек или поперечного поручня для пассажира.', "Mototsikl, moped yoki skuterda yo'lovchi uchun oyoq tayanchlari yoki ko'ndalang tutqich bo'lmasa, ishlatish taqiqlanadi.")
q(T, 'При каком падении давления в пневмоприводе тормозов эксплуатация запрещена (двигатель не работает, за 30 минут)?', "Tormozlarning pnevmoyuritmasida bosim qancha tushsa ishlatish taqiqlanadi (dvigatel ishlamaydi, 30 daqiqada)?",
  [('Более 0,05 МПа', "0,05 MPa dan ko'p"), ('Более 0,5 МПа', "0,5 MPa dan ko'p"), ('Любое падение допустимо', 'Har qanday tushish joiz')], 0,
  'Запрещено, если при неработающем двигателе давление падает более чем на 0,05 МПа за 30 мин (за 15 мин при включённых органах управления).', "Dvigatel ishlamaganda bosim 30 daqiqada (boshqaruv organlari yoqilganda 15 daqiqada) 0,05 MPa dan ko'proq tushsa, taqiqlanadi.", None, 'Прил. 3')
q(T, 'На каком уклоне стояночный тормоз должен удерживать ТС с полной нагрузкой?', "To'xtash tormozi to'liq yuklangan TVni qanday nishablikda ushlab turishi kerak?",
  [('Не менее 16%', 'Kamida 16%'), ('Не менее 5%', 'Kamida 5%'), ('Не менее 50%', 'Kamida 50%')], 0,
  'Стояночный тормоз должен удерживать ТС с полной нагрузкой на уклоне не менее 16%, легковые и автобусы в снаряжённом состоянии — 25%, грузовые — 31%.', "To'xtash tormozi to'liq yuklangan TVni kamida 16%, yengil va avtobuslarni — 25%, yuk avtomobillarini — 31% nishablikda ushlab turishi kerak.", None, 'Прил. 3')
q(T, 'Какой суммарный люфт рулевого управления допустим для лёгкого грузовика N1?', "Yengil yuk avtomobili N1 uchun rul boshqaruvining umumiy lyufti qancha bo'lishi mumkin?",
  [('10°', '10°'), ('20°', '20°'), ('25°', '25°')], 1,
  'Предельный суммарный люфт: M1 — 10°; M2, M3, N1 — 20°; N2, N3 — 25°.', "Eng katta umumiy lyuft: M1 — 10°; M2, M3, N1 — 20°; N2, N3 — 25°.", None, 'Прил. 3')
forbid(T, 'Не работает гидроусилитель руля, предусмотренный конструкцией. Можно ли эксплуатировать автомобиль?', "Konstruksiyada nazarda tutilgan rul gidrokuchaytirgichi ishlamayapti. Avtomobilni ishlatish mumkinmi?",
  'Эксплуатация запрещена, если неисправен или отсутствует предусмотренный конструкцией усилитель рулевого управления.', "Konstruksiyada nazarda tutilgan rul kuchaytirgichi nosoz yoki yo'q bo'lsa, ishlatish taqiqlanadi.")
forbid(T, 'Фары сбиты и светят не туда (нарушена регулировка). Можно ли эксплуатировать машину?', "Faralar noto'g'ri yo'nalishda yoritmoqda (sozlash buzilgan). Mashinani ishlatish mumkinmi?",
  'Эксплуатация запрещена, если нарушена регулировка фар (направление светового пучка).', "Faralarning sozlanishi (yorug'lik dastasi yo'nalishi) buzilgan bo'lsa, ishlatish taqiqlanadi.")
forbid(T, 'Задние фонари сильно загрязнены и почти не видны. Можно ли ехать?', "Orqa chiroqlar juda ifloslangan va deyarli ko'rinmaydi. Yurish mumkinmi?",
  'Запрещено, если внешние световые приборы и световозвращатели не работают или загрязнены.', "Tashqi yorug'lik asboblari va nur qaytargichlar ishlamasa yoki ifloslangan bo'lsa, taqiqlanadi.", third=('Только днём', 'Faqat kunduzi'))
q(T, 'Какого цвета могут быть передние противотуманные фары?', "Old tumanga qarshi faralar qanday rangda bo'lishi mumkin?",
  [('Белого или жёлтого', 'Oq yoki sariq'), ('Синего', "Ko'k"), ('Красного', 'Qizil')], 0,
  'Спереди противотуманные фары должны быть белого или жёлтого цвета.', "Old tumanga qarshi faralar oq yoki sariq rangda bo'lishi kerak.", None, 'Прил. 3')
q(T, 'Какого цвета должны быть передние указатели поворота?', "Old burilish ko'rsatkichlari qanday rangda bo'lishi kerak?",
  [('Жёлтого или оранжевого', "Sariq yoki to'q sariq"), ('Белого', 'Oq'), ('Синего', "Ko'k")], 0,
  'Указатели поворота спереди — жёлтого или оранжевого цвета.', "Old burilish ko'rsatkichlari — sariq yoki to'q sariq rangda.", None, 'Прил. 3')
q(T, 'Какие световозвращатели должны быть у велосипеда?', "Velosipedda qanday nur qaytargichlar bo'lishi kerak?",
  [('Спереди белый, сзади красный, по бокам жёлтые или красные', "Oldida oq, orqada qizil, yonlarida sariq yoki qizil"), ('Только красный сзади', 'Faqat orqada qizil'), ('Не нужны', 'Kerak emas')], 0,
  'У велосипеда должны быть спереди белый, сзади красный, по бокам жёлтые или красные световозвращатели.', "Velosipedda oldida oq, orqada qizil, yonlarida sariq yoki qizil nur qaytargichlar bo'lishi kerak.", None, 'Прил. 3')
forbid(T, 'Не работает стеклоомыватель, предусмотренный конструкцией. Можно ли эксплуатировать автомобиль?', "Konstruksiyada nazarda tutilgan oyna yuvgich ishlamayapti. Avtomobilni ishlatish mumkinmi?",
  'Эксплуатация запрещена, если не работает предусмотренный конструкцией стеклоомыватель.', "Konstruksiyada nazarda tutilgan oyna yuvgich ishlamasa, ishlatish taqiqlanadi.")
forbid(T, 'На одной оси стоят одна новая шина и одна восстановленная. Можно ли ехать?', "Bitta o'qda bitta yangi va bitta tiklangan shina turibdi. Yurish mumkinmi?",
  'Запрещено ставить на одну ось шины разных размеров, конструкции, рисунка, новые и восстановленные, зимние и летние.', "Bitta o'qqa turli o'lcham, konstruksiya, naqshli, yangi va tiklangan, qishki va yozgi shinalarni qo'yish taqiqlanadi.")
forbid(T, 'Размер шин не соответствует модели автомобиля. Можно ли ехать?', "Shinalar o'lchami avtomobil modeliga mos emas. Yurish mumkinmi?",
  'Эксплуатация запрещена, если размер шин или допустимая нагрузка не соответствуют модели ТС.', "Shinalar o'lchami yoki ruxsat etilgan yuk TV modeliga mos kelmasa, ishlatish taqiqlanadi.")
forbid(T, 'Между сдвоенными задними колёсами грузовика застрял камень. Можно ли ехать?', "Yuk avtomobilining qo'shaloq orqa g'ildiraklari orasiga tosh tiqilib qolgan. Yurish mumkinmi?",
  'Запрещено, если между сдвоенными шинами находятся посторонние предметы.', "Qo'shaloq shinalar orasida begona narsalar bo'lsa, taqiqlanadi.")
forbid(T, 'На диске колеса трещина. Можно ли ехать?', "G'ildirak diskida yoriq bor. Yurish mumkinmi?",
  'Эксплуатация запрещена при трещинах диска или обода колеса.', "G'ildirak diski yoki gardishida yoriq bo'lsa, ishlatish taqiqlanadi.")
forbid(T, 'Дымность выхлопа выше нормы. Можно ли эксплуатировать машину?', "Chiqindi gazlar tutuni me'yordan yuqori. Mashinani ishlatish mumkinmi?",
  'Запрещено, если содержание вредных веществ или дымность отработавших газов превышает нормы.', "Chiqindi gazlardagi zararli moddalar yoki tutun me'yordan oshsa, taqiqlanadi.")
forbid(T, 'Подтекает бензин из топливной системы. Можно ли ехать?', "Yoqilg'i tizimidan benzin oqmoqda. Yurish mumkinmi?",
  'Эксплуатация запрещена при нарушении герметичности системы питания.', "Ta'minot tizimining germetikligi buzilsa, ishlatish taqiqlanadi.", third=('Можно до заправки', "Yoqilg'i quyish shoxobchasigacha mumkin"))
forbid(T, 'Прогорел глушитель, выхлопная система неисправна. Можно ли эксплуатировать машину?', "Glushitel kuyib teshilgan, chiqarish tizimi nosoz. Mashinani ishlatish mumkinmi?",
  'Эксплуатация запрещена при неисправной системе выпуска отработавших газов.', "Chiqindi gazlarni chiqarish tizimi nosoz bo'lsa, ishlatish taqiqlanadi.")
q(T, 'Что такое категория ТС M1?', "M1 toifasidagi TV nima?",
  [('Легковые для перевозки пассажиров, не более 8 мест кроме водителя', "Yo'lovchi tashish uchun yengil, haydovchidan tashqari 8 o'rindan ko'p emas"), ('Грузовики до 3,5 т', '3,5 t gacha yuk avtomobillari'), ('Мотоциклы', 'Mototsikllar')], 0,
  'M1 — ТС для перевозки пассажиров, имеющие не более 8 мест для сидения, кроме места водителя.', "M1 — haydovchi o'rnidan tashqari 8 tadan ko'p bo'lmagan o'rindiqli yo'lovchi tashish TV.", None, 'Классификация ТС')
q(T, 'К какой категории относится грузовик с максимальной массой до 3,5 т?', "Eng katta massasi 3,5 t gacha bo'lgan yuk avtomobili qaysi toifaga kiradi?",
  [('N1', 'N1'), ('N2', 'N2'), ('M2', 'M2')], 0,
  'N1 — грузовые ТС с максимальной массой не более 3,5 т; N2 — от 3,5 до 12 т; N3 — более 12 т.', "N1 — eng katta massasi 3,5 t dan oshmaydigan yuk TV; N2 — 3,5 dan 12 t gacha; N3 — 12 t dan ortiq.", None, 'Классификация ТС')
q(T, 'К какой категории относится грузовик с максимальной массой более 12 т?', "Eng katta massasi 12 t dan ortiq yuk avtomobili qaysi toifaga kiradi?",
  [('N1', 'N1'), ('N2', 'N2'), ('N3', 'N3')], 2,
  'N3 — грузовые ТС с максимальной массой более 12 т.', "N3 — eng katta massasi 12 t dan ortiq yuk TV.", None, 'Классификация ТС')
q(T, 'Чем автобус M3 отличается от M2?', "M3 avtobusi M2 dan nimasi bilan farq qiladi?",
  [('Максимальная масса более 5 т', "Eng katta massasi 5 t dan ortiq"), ('Числом дверей', 'Eshiklar soni bilan'), ('Цветом', 'Rangi bilan')], 0,
  'M2 и M3 — ТС с более чем 8 местами кроме водителя; у M2 максимальная масса до 5 т, у M3 — более 5 т.', "M2 va M3 — haydovchidan tashqari 8 dan ortiq o'rindiqli TV; M2 ning eng katta massasi 5 t gacha, M3 niki — 5 t dan ortiq.", None, 'Классификация ТС')
q(T, 'Какой буквой обозначают категорию прицепов и полуприцепов?', "Tirkama va yarim tirkamalar toifasi qaysi harf bilan belgilanadi?",
  [('O', 'O'), ('L', 'L'), ('N', 'N')], 0,
  'Прицепы и полуприцепы — категория O (O1–O4), мототранспорт — L, легковые и автобусы — M, грузовые — N.', "Tirkama va yarim tirkamalar — O toifasi (O1–O4), mototransport — L, yengil va avtobuslar — M, yuk — N.", None, 'Классификация ТС')
q(T, 'Какая минимальная глубина протектора у прицепа?', "Tirkamada protektorning eng kam chuqurligi qancha?",
  [('Та же, что для тягача, с которым он работает', "U ishlaydigan tortuvchi bilan bir xil"), ('Всегда 0,5 мм', 'Doim 0,5 mm'), ('Не нормируется', "Me'yorlanmaydi")], 0,
  'Для шин прицепов норма остаточной глубины протектора та же, что для шин ТС-тягача.', "Tirkama shinalari uchun protektor qoldiq chuqurligi me'yori tortuvchi TV shinalari bilan bir xil.", None, 'Прил. 3')
forbid(T, 'Магнитола в городе играет так громко, что слышно на всю улицу. Это допустимо?', "Shaharda magnitola butun ko'chaga eshitiladigan darajada baland. Bu joizmi?",
  'В населённых пунктах запрещено использовать звуковую аппаратуру с уровнем шума выше установленной нормы.', "Aholi punktlarida shovqin darajasi belgilangan me'yordan yuqori ovoz apparaturasidan foydalanish taqiqlanadi.", ref='Прил. 3, п. 12', third=('Можно днём', 'Kunduzi mumkin'))

# ── манёвры, расположение, обгон ──
T = 'pass'
q(T, 'Что нужно проверить перед обгоном, кроме свободной встречной полосы?', "Quvib o'tishdan oldin bo'sh qarama-qarshi bo'lakdan tashqari nimani tekshirish kerak?",
  [('Что вас самого сзади не начали обгонять', "Orqadan sizni quvib o'tishni boshlamaganini"), ('Уровень топлива', "Yoqilg'i darajasini"), ('Номер впереди идущей машины', 'Oldingi mashina raqamini')], 0,
  'Перед обгоном нужно убедиться, что полоса свободна на достаточном расстоянии и что никто сзади не начал обгон.', "Quvib o'tishdan oldin bo'lak yetarli masofada bo'shligiga va orqadan hech kim quvib o'tishni boshlamaganiga ishonch hosil qilish kerak.", None, 'п. 82')
q(T, 'С какой стороны можно обгонять трамвай?', "Tramvayni qaysi tomondan quvib o'tish mumkin?",
  [('С любой стороны (если он не поворачивает налево)', "Istalgan tomondan (chapga burilmayotgan bo'lsa)"), ('Только слева', 'Faqat chapdan'), ('Обгонять трамвай нельзя', "Tramvayni quvib o'tish mumkin emas")], 0,
  'Рельсовые ТС можно обгонять с любой стороны. Если трамвай подал сигнал и начал поворот налево — обгонять только справа.', "Relsli TVni istalgan tomondan quvib o'tish mumkin. Tramvay chapga burilish signalini berib, burilishni boshlasa — faqat o'ngdan.", None, 'п. 83')
q(T, 'Что делать после завершения обгона?', "Quvib o'tish tugagandan keyin nima qilish kerak?",
  [('Вернуться на прежнюю полосу', "Avvalgi bo'lakka qaytish"), ('Продолжать ехать по встречной', "Qarama-qarshi bo'lakda davom etish"), ('Остановиться', "To'xtash")], 0,
  'После обгона водитель должен вернуться на ранее занимаемую полосу, не мешая обгоняемому.', "Quvib o'tgandan keyin haydovchi quvib o'tilganga xalaqit bermay avvalgi bo'lakka qaytishi kerak.", None, 'п. 85')
q(T, 'Впереди машина обгоняет грузовик. Можно ли обгонять их обоих сразу?', "Oldinda mashina yuk avtomobilini quvib o'tmoqda. Ikkalasini birdaniga quvib o'tish mumkinmi?",
  [YES, NO, ('Если дорога широкая', "Yo'l keng bo'lsa")], 1,
  'Запрещено обгонять ТС, которое само выполняет обгон.', "O'zi quvib o'tayotgan TVni quvib o'tish taqiqlanadi.", 'sign:3.20', 'п. 86')
q(T, 'Можно ли обгонять под путепроводом или эстакадой?', "Yo'l o'tkazgich yoki estakada ostida quvib o'tish mumkinmi?", [YES, NO, ('Если видно далеко', "Uzoq ko'rinsa")], 1,
  'Обгон запрещён на мостах, путепроводах, эстакадах и под ними.', "Ko'priklarda, yo'l o'tkazgichlarda, estakadalarda va ularning ostida quvib o'tish taqiqlanadi.", None, 'п. 86')
q(T, 'Можно ли обгонять на регулируемом перекрёстке?', "Tartibga solinadigan chorrahada quvib o'tish mumkinmi?", [YES, NO, ('Только на зелёный', 'Faqat yashilda')], 1,
  'Обгон на регулируемых перекрёстках запрещён.', "Tartibga solinadigan chorrahalarda quvib o'tish taqiqlanadi.", 'tl:g', 'п. 86')
q(T, 'Вне населённого пункта за медленным трактором скопилась колонна, обогнать его трудно. Что должен сделать водитель трактора?', "Aholi punktidan tashqarida sekin traktor ortida kolonna to'plandi, uni quvib o'tish qiyin. Traktor haydovchisi nima qilishi kerak?",
  [('Принять вправо, а при необходимости остановиться и пропустить колонну', "O'ngga olish, zarur bo'lsa to'xtab kolonnani o'tkazib yuborish"), ('Ехать как ехал', 'Avvalgidek yurish'), ('Ускориться', 'Tezlashish')], 0,
  'Водитель тихоходного или крупногабаритного ТС вне населённых пунктов должен принять вправо, а при необходимости остановиться, чтобы пропустить скопившиеся ТС.', "Sekin yuradigan yoki katta gabaritli TV haydovchisi aholi punktlaridan tashqarida o'ngga olishi, zarur bo'lsa to'plangan TVni o'tkazish uchun to'xtashi kerak.", 'sign:3.6', 'п. 87')
q(T, 'Препятствие на вашей стороне дороги, навстречу едет машина, разъехаться трудно. Кто уступает?', "Yo'lingizning sizning tomoningizda to'siq bor, qarshingizdan mashina kelyapti, ajralishish qiyin. Kim yo'l beradi?",
  [('Вы — препятствие на вашей стороне', "Siz — to'siq sizning tomoningizda"), ('Встречный', 'Qarama-qarshi'), ('Тот, кто больше', 'Kim kattaroq')], 0,
  'Если встречный разъезд затруднён, уступает водитель, на чьей стороне препятствие.', "Qarama-qarshi ajralishish qiyin bo'lsa, to'siq qaysi tomonda bo'lsa, o'sha haydovchi yo'l beradi.", 'sign:2.6', 'п. 75')
q(T, 'Как объезжать островок безопасности посреди двусторонней дороги, если нет знаков и разметки?', "Agar belgilar va chiziqlar bo'lmasa, ikki tomonlama yo'l o'rtasidagi xavfsizlik orolchasini qanday aylanib o'tish kerak?",
  [('Справа', "O'ngdan"), ('Слева', 'Chapdan'), ('С любой стороны', 'Istalgan tomondan')], 0,
  'Островки безопасности, тумбы и опоры мостов на двусторонней дороге без разделителя объезжают справа, если знаки и разметка не предписывают иное.', "Belgilar va chiziqlar boshqacha ko'rsatmasa, ajratgichsiz ikki tomonlama yo'ldagi xavfsizlik orolchalari, tumbalar va ko'prik tayanchlari o'ngdan aylanib o'tiladi.", 'sign:4.2.2', 'п. 76')
T = 'cross'
q(T, 'Вы выезжаете с парковки торгового центра через тротуар. Кому уступаете?', "Savdo markazi parkovkasidan trotuar orqali chiqyapsiz. Kimga yo'l berasiz?",
  [('Пешеходам и велосипедистам на пути движения, а затем ТС на дороге', "Yo'lingizdagi piyoda va velosipedchilarga, keyin yo'ldagi TVga"), ('Только машинам', 'Faqat mashinalarga'), ('Никому', 'Hech kimga')], 0,
  'При выезде с прилегающей территории водитель уступает пешеходам и велосипедистам, путь которых пересекает, и ТС на дороге.', "Tutash hududdan chiqishda haydovchi yo'lini kesib o'tayotgan piyoda va velosipedchilarga hamda yo'ldagi TVga yo'l beradi.", None, 'п. 54')
q(T, 'Вы поворачиваете налево вне перекрёстка (во двор). Кому уступаете?', "Chorrahadan tashqarida chapga (hovliga) burilyapsiz. Kimga yo'l berasiz?",
  [('Встречным ТС и попутному трамваю', "Qarama-qarshi TV va yo'ldosh tramvayga"), ('Никому', 'Hech kimga'), ('Только пешеходам', 'Faqat piyodalarga')], 0,
  'При повороте налево или развороте вне перекрёстка водитель безрельсового ТС уступает встречным ТС и трамваю попутного направления.', "Chorrahadan tashqarida chapga burilish yoki qayrilib olishda relssiz TV haydovchisi qarama-qarshi TV va yo'ldosh tramvayga yo'l beradi.", None, 'п. 59')
q(T, 'Дорога узкая, разворот из левого положения невозможен. Как развернуться?', "Yo'l tor, chap holatdan qayrilib olish imkonsiz. Qanday qayrilish kerak?",
  [('От правого края (или правой обочины), уступив попутным и встречным', "O'ng chetdan (yoki o'ng yo'l yoqasidan), yo'ldosh va qarama-qarshi TVga yo'l berib"), ('Через тротуар', 'Trotuar orqali'), ('Разворот запрещён', 'Qayrilish taqiqlangan')], 0,
  'Если ширины недостаточно, разворот можно выполнить от правого края или обочины, уступив дорогу попутным и встречным ТС.', "Kenglik yetmasa, yo'ldosh va qarama-qarshi TVga yo'l berib o'ng chetdan yoki yo'l yoqasidan qayrilib olish mumkin.", 'sign:5.11.1', 'п. 59')
q(T, 'Перед поворотом есть полоса торможения. Где нужно снижать скорость?', "Burilishdan oldin tormozlash bo'lagi bor. Tezlikni qayerda pasaytirish kerak?",
  [('Заранее перестроиться на неё и тормозить уже на ней', "Oldindan unga o'tib, uning ustida tormozlash"), ('В основной полосе', "Asosiy bo'lakda"), ('Прямо на повороте', 'Burilishning o\'zida')], 0,
  'При наличии полосы торможения водитель заблаговременно перестраивается на неё и снижает скорость только на ней.', "Tormozlash bo'lagi bo'lsa, haydovchi oldindan unga o'tadi va tezlikni faqat unda pasaytiradi.", None, 'п. 61')
q(T, 'Вы выезжаете на дорогу по полосе разгона. Кому уступаете?', "Tezlanish bo'lagi orqali yo'lga chiqyapsiz. Kimga yo'l berasiz?",
  [('ТС, движущимся по основной полосе', "Asosiy bo'lakda harakatlanayotgan TVga"), ('Никому, у меня разгон', 'Hech kimga, menda tezlanish'), ('Только грузовикам', 'Faqat yuk avtomobillariga')], 0,
  'Выезжая по полосе разгона, водитель вливается в поток, уступая ТС, движущимся по основной полосе.', "Tezlanish bo'lagidan chiqayotgan haydovchi asosiy bo'lakdagi TVga yo'l berib oqimga qo'shiladi.", None, 'п. 61')
q(T, 'Как сдавать назад, если сзади плохо видно?', "Orqa yomon ko'rinsa, qanday orqaga yurish kerak?",
  [('При необходимости прибегнуть к помощи другого человека', "Zarur bo'lsa boshqa odam yordamidan foydalanish"), ('Быстро, чтобы успеть', "Ulgurish uchun tez"), ('С включённым дальним светом', "Uzoq yorug'lik yoqilgan holda")], 0,
  'Задний ход не должен создавать опасности; при необходимости водитель прибегает к помощи других лиц.', "Orqaga yurish xavf tug'dirmasligi kerak; zarur bo'lsa haydovchi boshqa shaxslar yordamidan foydalanadi.", None, 'п. 63')
q(T, 'На дороге нет разметки полос. Как определить, какая часть для встречных?', "Yo'lda bo'lak chiziqlari yo'q. Qaysi qism qarama-qarshi transport uchun ekanini qanday aniqlash kerak?",
  [('Левая половина ширины проезжей части', 'Qatnov qismi kengligining chap yarmi'), ('Левая треть', 'Chap uchdan bir qismi'), ('Её нет', "U yo'q")], 0,
  'Без разметки на дороге с двусторонним движением встречной считается левая половина ширины проезжей части.', "Chiziqlar bo'lmasa, ikki tomonlama yo'lda qatnov qismi kengligining chap yarmi qarama-qarshi harakat uchun hisoblanadi.", None, 'п. 64')
q(T, 'Можно ли на дороге с четырьмя полосами в обе стороны выехать на встречную для обгона?', "Har tomonga to'rtta bo'lakli yo'lda quvib o'tish uchun qarama-qarshi bo'lakka chiqish mumkinmi?",
  [YES, NO, ('Если встречных нет', "Qarama-qarshi transport bo'lmasa")], 1,
  'На дорогах с двусторонним движением, имеющих четыре полосы и более, выезжать на встречные полосы запрещено.', "To'rt va undan ortiq bo'lakli ikki tomonlama yo'llarda qarama-qarshi bo'laklarga chiqish taqiqlanadi.", None, 'п. 65')
q(T, 'Трёхполосная дорога с двусторонним движением. Можно ли выезжать на крайнюю левую полосу?', "Uch bo'lakli ikki tomonlama yo'l. Eng chap bo'lakka chiqish mumkinmi?",
  [YES, ('Нельзя: она для встречных', "Mumkin emas: u qarama-qarshi harakat uchun"), ('Только для обгона', "Faqat quvib o'tish uchun")], 1,
  'На трёхполосной дороге выезжать на крайнюю левую полосу, предназначенную для встречного движения, запрещено.', "Uch bo'lakli yo'lda qarama-qarshi harakat uchun mo'ljallangan eng chap bo'lakka chiqish taqiqlanadi.", None, 'п. 66')
q(T, 'Вне населённого пункта правая полоса свободна. Можно ли ехать по левой?', "Aholi punktidan tashqarida o'ng bo'lak bo'sh. Chap bo'lakdan yurish mumkinmi?",
  [YES, ('Нельзя: нужно держаться правее', "Mumkin emas: o'ngroqda yurish kerak"), ('Можно на скорости выше 90', '90 dan yuqori tezlikda mumkin')], 1,
  'Вне населённых пунктов водители должны держаться ближе к правому краю; занимать левые полосы при свободных правых запрещено.', "Aholi punktlaridan tashqarida haydovchilar o'ng chetga yaqinroq yurishi kerak; o'ng bo'laklar bo'sh bo'lsa chap bo'laklarni egallash taqiqlanadi.", None, 'п. 67')
q(T, 'В городе пробка во всех полосах. Можно ли перестраиваться из ряда в ряд просто чтобы ехать быстрее?', "Shaharda barcha bo'laklarda tirbandlik. Shunchaki tezroq yurish uchun bo'lakdan bo'lakka o'tish mumkinmi?",
  [YES, ('Нельзя: только для поворота, разворота, остановки или объезда препятствия', "Mumkin emas: faqat burilish, qayrilish, to'xtash yoki to'siqni aylanib o'tish uchun"), ('Можно с поворотником', "Burilish chirog'i bilan mumkin")], 1,
  'При интенсивном движении, когда все полосы заняты, перестраиваться можно только для поворота, разворота, остановки или объезда препятствия.', "Barcha bo'laklar band bo'lgan tig'iz harakatda faqat burilish, qayrilish, to'xtash yoki to'siqni aylanib o'tish uchun bo'lak almashtirish mumkin.", None, 'п. 67')
q(T, 'Когда грузовику можно занять крайнюю левую полосу?', "Yuk avtomobili eng chap bo'lakni qachon egallashi mumkin?",
  [('Только для поворота налево или разворота', 'Faqat chapga burilish yoki qayrilib olish uchun'), ('Для обгона на любой дороге', "Istalgan yo'lda quvib o'tish uchun"), ('Всегда', 'Doim')], 0,
  'Грузовым автомобилям движение в крайней левой полосе разрешено только для поворота налево или разворота.', "Yuk avtomobillariga eng chap bo'lakda harakatlanish faqat chapga burilish yoki qayrilib olish uchun ruxsat etiladi.", 'sign:3.4', 'п. 67')
q(T, 'Когда можно ехать по трамвайным путям попутного направления слева?', "Chapdagi yo'ldosh yo'nalishdagi tramvay yo'lidan qachon yurish mumkin?",
  [('Когда все остальные полосы заняты, не мешая трамваю', "Boshqa barcha bo'laklar band bo'lsa, tramvayga xalaqit bermay"), ('Всегда', 'Doim'), ('Никогда', 'Hech qachon')], 0,
  'Трамвайные пути попутного направления на одном уровне с проезжей частью можно использовать, если остальные полосы заняты, не мешая трамваю.', "Qatnov qismi bilan bir sathdagi yo'ldosh tramvay yo'lidan boshqa bo'laklar band bo'lsa, tramvayga xalaqit bermay foydalanish mumkin.", None, 'п. 69')
q(T, 'Перед перекрёстком стоят знаки направления движения по полосам. Можно ли въехать на перекрёсток по трамвайным путям?', "Chorraha oldida bo'laklar bo'yicha harakat yo'nalishi belgilari turibdi. Chorrahaga tramvay yo'li orqali kirish mumkinmi?",
  [YES, NO, ('Для поворота налево можно', 'Chapga burilish uchun mumkin')], 1,
  'Если перед перекрёстком установлены знаки 5.8.1 или 5.8.2, движение по трамвайным путям через перекрёсток запрещено.', "Chorraha oldida 5.8.1 yoki 5.8.2 belgilari o'rnatilgan bo'lsa, chorraha orqali tramvay yo'lidan harakatlanish taqiqlanadi.", None, 'п. 69')
q(T, 'Как ехать по дороге, разделённой разметкой на полосы?', "Chiziqlar bilan bo'laklarga ajratilgan yo'lda qanday yurish kerak?",
  [('Строго по полосам; наезжать на прерывистые линии — только при перестроении', "Qat'iy bo'laklar bo'yicha; uzuq chiziqlarga faqat bo'lak almashtirishda chiqish"), ('По середине между полосами', "Bo'laklar o'rtasida"), ('Как удобно', 'Qanday qulay bo\'lsa')], 0,
  'На дорогах с разметкой полос движение — строго по обозначенным полосам. Наезжать на прерывистые линии можно лишь при перестроении.', "Bo'lak chiziqlari bor yo'llarda harakat qat'iy belgilangan bo'laklar bo'yicha. Uzuq chiziqlarga faqat bo'lak almashtirishda chiqish mumkin.", 'mk:broken', 'п. 70')
q(T, 'Вы въезжаете на дорогу с реверсивным движением. Какую полосу занять?', "Reversiv harakatli yo'lga kiryapsiz. Qaysi bo'lakni egallash kerak?",
  [('Крайнюю правую', "Eng o'ng"), ('Крайнюю левую', 'Eng chap'), ('Любую', 'Istalgan')], 0,
  'При въезде на дорогу с реверсивным движением занимают крайнюю правую полосу; перестраиваться можно, убедившись, что другие полосы открыты.', "Reversiv harakatli yo'lga kirishda eng o'ng bo'lak egallanadi; boshqa bo'laklar ochiqligiga ishonch hosil qilib o'tish mumkin.", 'sign:5.35', 'п. 71')
q(T, 'Можно ли объехать пробку по обочине или тротуару?', "Tirbandlikni yo'l yoqasi yoki trotuar orqali aylanib o'tish mumkinmi?",
  [YES, NO, ('Если пешеходов нет', "Piyodalar bo'lmasa")], 1,
  'Движение механических ТС по тротуарам, обочинам, велодорожкам и пешеходным дорожкам запрещено (кроме спецслучаев).', "Mexanik TVning trotuarlar, yo'l yoqalari, velosiped va piyodalar yo'lkalaridan harakatlanishi taqiqlanadi (maxsus hollardan tashqari).", None, 'п. 72')
q(T, 'Можно ли поворачивать налево не из крайней левой полосы?', "Eng chap bo'lakdan emas, chapga burilish mumkinmi?",
  [('Можно из средней, если нет знаков 5.8.1, 5.8.2 и разметки 1.18, и это не мешает трамваю', "O'rtadan mumkin, agar 5.8.1, 5.8.2 belgilari va 1.18 chizig'i bo'lmasa va tramvayga xalaqit bermasa"), ('Нельзя никогда', 'Hech qachon mumkin emas'), ('Можно из любой', 'Istalganidan mumkin')], 0,
  'Поворот налево из средней полосы допускается, если нет знаков 5.8.1/5.8.2 и разметки 1.18 и это не мешает трамваю.', "5.8.1/5.8.2 belgilari va 1.18 chizig'i bo'lmasa va tramvayga xalaqit bermasa, o'rta bo'lakdan chapga burilishga yo'l qo'yiladi.", None, 'п. 56')
q(T, 'Длинный грузовик не может повернуть из крайнего положения. Что ему разрешено?', "Uzun yuk avtomobili chetki holatdan burila olmaydi. Unga nimaga ruxsat beriladi?",
  [('Отступить от правила, не мешая другим', "Boshqalarga xalaqit bermay qoidadan chekinish"), ('Повернуть через тротуар', 'Trotuar orqali burilish'), ('Ничего, поворот запрещён', "Hech narsa, burilish taqiqlangan")], 0,
  'Если из-за габаритов ТС нельзя повернуть из крайнего положения, можно отступить от этого требования, не создавая помех.', "Gabaritlari tufayli chetki holatdan burilib bo'lmasa, xalaqit tug'dirmasdan bu talabdan chekinish mumkin.", 'sign:3.4', 'п. 58')
q(T, 'При повороте налево с одной улицы на другую можно ли оказаться на встречной полосе?', "Bir ko'chadan boshqasiga chapga burilganda qarama-qarshi bo'lakka chiqib qolish mumkinmi?",
  [YES, NO, ('Если быстро', "Tez bo'lsa")], 1,
  'Поворот нужно выполнять так, чтобы при выезде с пересечения проезжих частей не оказаться на стороне встречного движения.', "Burilishni qatnov qismlari kesishmasidan chiqishda qarama-qarshi harakat tomoniga chiqib qolmaydigan qilib bajarish kerak.", None, 'п. 57')
q(T, 'При дополнительной секции светофора вы поворачиваете по зелёной стрелке. Кому уступаете?', "Svetoforning qo'shimcha seksiyasi bo'yicha yashil strelkada burilyapsiz. Kimga yo'l berasiz?",
  [('ТС, движущимся с других направлений', "Boshqa yo'nalishlardan kelayotgan TVga"), ('Никому', 'Hech kimga'), ('Только трамваю', 'Faqat tramvayga')], 0,
  'Двигаясь по стрелке дополнительной секции, водитель уступает дорогу ТС, движущимся с других направлений.', "Qo'shimcha seksiya strelkasi bo'yicha harakatlanayotgan haydovchi boshqa yo'nalishlardan kelayotgan TVga yo'l beradi.", 'tl:rR', 'п. 99–103')

# ── скорость ──
T = 'speed'
q(T, 'Какая максимальная скорость вне населённого пункта для грузовика массой до 3,5 т?', "Aholi punktidan tashqarida 3,5 t gacha yuk avtomobili uchun eng yuqori tezlik qancha?",
  [('100 км/ч', '100 km/soat'), ('90 км/ч', '90 km/soat'), ('70 км/ч', '70 km/soat')], 0,
  'Вне населённых пунктов легковым и грузовым автомобилям разрешённой массой до 3,5 т — не более 100 км/ч.', "Aholi punktlaridan tashqarida yengil va ruxsat etilgan massasi 3,5 t gacha yuk avtomobillariga — 100 km/soatdan oshmasligi.", None, 'п. 79')
q(T, 'Какая максимальная скорость вне населённого пункта для грузовика массой более 3,5 т (без прицепа)?', "Aholi punktidan tashqarida 3,5 t dan ortiq yuk avtomobili (tirkamasiz) uchun eng yuqori tezlik qancha?",
  [('80 км/ч', '80 km/soat'), ('90 км/ч', '90 km/soat'), ('100 км/ч', '100 km/soat')], 0,
  'Грузовым автомобилям разрешённой массой более 3,5 т вне населённых пунктов — не более 80 км/ч.', "Ruxsat etilgan massasi 3,5 t dan ortiq yuk avtomobillariga aholi punktlaridan tashqarida — 80 km/soatdan oshmasligi.", None, 'п. 79')
q(T, 'Какая максимальная скорость вне населённого пункта для городского (не междугороднего) автобуса?', "Aholi punktidan tashqarida shahar (shaharlararo emas) avtobusi uchun eng yuqori tezlik qancha?",
  [('80 км/ч', '80 km/soat'), ('90 км/ч', '90 km/soat'), ('60 км/ч', '60 km/soat')], 0,
  'Междугородним автобусам — 90 км/ч, остальным автобусам — 80 км/ч.', "Shaharlararo avtobuslarga — 90 km/soat, boshqa avtobuslarga — 80 km/soat.", None, 'п. 79')
q(T, 'С какой скоростью можно перевозить тяжеловесные, опасные и крупногабаритные грузы?', "Og'ir vaznli, xavfli va katta gabaritli yuklarni qanday tezlikda tashish mumkin?",
  [('Со скоростью, согласованной с ГАИ', 'YHXX bilan kelishilgan tezlikda'), ('До 90 км/ч', '90 km/soatgacha'), ('Без ограничений', 'Cheklovsiz')], 0,
  'Скорость при перевозке тяжеловесных, опасных и крупногабаритных грузов устанавливается по согласованию с ГАИ.', "Og'ir vaznli, xavfli va katta gabaritli yuklarni tashishda tezlik YHXX bilan kelishilgan holda belgilanadi.", 'sign:oz.big', 'п. 80')
q(T, 'Можно ли ехать быстрее, чем указано в технической характеристике вашего ТС?', "TVingiz texnik tavsifida ko'rsatilganidan tezroq yurish mumkinmi?", [YES, NO, ('На автомагистрали можно', 'Avtomagistralda mumkin')], 1,
  'Запрещено превышать максимальную скорость, определённую технической характеристикой ТС.', "TV texnik tavsifida belgilangan eng yuqori tezlikni oshirish taqiqlanadi.", None, 'п. 81')
q(T, 'Впереди возникла опасность, которую вы можете обнаружить. Что вы обязаны сделать?', "Oldinda siz aniqlay oladigan xavf paydo bo'ldi. Nima qilishingiz shart?",
  [('Снизить скорость вплоть до остановки или безопасно объехать препятствие', "Tezlikni to'xtaguncha pasaytirish yoki to'siqni xavfsiz aylanib o'tish"), ('Посигналить и ехать', 'Signal chalib yurish'), ('Резко повернуть', 'Keskin burilish')], 0,
  'При возникновении опасности водитель должен принять меры к снижению скорости вплоть до остановки или безопасному объезду препятствия.', "Xavf paydo bo'lganda haydovchi tezlikni to'xtaguncha pasaytirish yoki to'siqni xavfsiz aylanib o'tish choralarini ko'rishi kerak.", None, 'п. 77')
q(T, 'Каким должен быть боковой интервал до соседних машин?', "Qo'shni mashinalargacha yon oraliq qanday bo'lishi kerak?",
  [('Обеспечивающим безопасность движения', 'Harakat xavfsizligini ta\'minlaydigan'), ('Ровно 0,5 м', 'Aniq 0,5 m'), ('Любым', 'Istalgan')], 0,
  'Водитель должен соблюдать боковой интервал, обеспечивающий безопасность движения.', "Haydovchi harakat xavfsizligini ta'minlaydigan yon oraliqqa rioya qilishi kerak.", None, 'п. 73')
q(T, 'На какие ТС не распространяется требование держать дистанцию для обгоняющих (длинные ТС вне населённого пункта)?', "Uzun TV uchun quvib o'tuvchilarga masofa qoldirish talabi qachon qo'llanilmaydi?",
  [('Где обгон запрещён, при движении в колонне и при интенсивном движении', "Quvib o'tish taqiqlangan joyda, kolonnada va tig'iz harakatda"), ('Ночью', 'Tunda'), ('Никогда', 'Hech qachon')], 0,
  'Требование не применяется на участках, где обгон запрещён, при движении в колонне и при интенсивном встречном движении.', "Talab quvib o'tish taqiqlangan joylarda, kolonnada va tig'iz qarama-qarshi harakatda qo'llanilmaydi.", None, 'п. 74')

# ── разметка ──
T = 'marks'
q(T, 'Что обозначает прерывистая линия 1.5 на дороге с несколькими полосами в одном направлении?', "Bir yo'nalishda bir necha bo'lakli yo'ldagi 1.5 uzuq chizig'i nimani bildiradi?",
  [('Границы полос движения', "Harakat bo'laklari chegaralari"), ('Край дороги', "Yo'l cheti"), ('Запрет обгона', "Quvib o'tish taqiqi")], 0,
  'Линия 1.5 на двух- и трёхполосных дорогах разделяет встречные потоки, а на многополосных обозначает границы полос. Пересекать можно.', "1.5 chizig'i ikki va uch bo'lakli yo'llarda qarama-qarshi oqimlarni ajratadi, ko'p bo'laklilarda esa bo'laklar chegarasini bildiradi. Kesib o'tish mumkin.", 'mk:broken', 'Прил. 2')
q(T, 'Что обозначают короткие штрихи (разметка 1.7) на перекрёстке?', "Chorrahadagi qisqa shtrixlar (1.7) nimani bildiradi?",
  [('Полосы движения в пределах перекрёстка', "Chorraha ichidagi harakat bo'laklari"), ('Пешеходный переход', "Piyodalar o'tish joyi"), ('Место стоянки', "To'xtab turish joyi")], 0,
  'Разметка 1.7 обозначает полосы движения в пределах перекрёстка.', "1.7 chizig'i chorraha ichidagi harakat bo'laklarini bildiradi.", None, 'Прил. 2')
q(T, 'Что обозначает разметка 1.15?', "1.15 chizig'i nimani bildiradi?",
  [('Место пересечения велосипедной дорожки с проезжей частью', "Velosiped yo'lkasining qatnov qismi bilan kesishish joyi"), ('Стоп-линию', 'Stop-chiziq'), ('Остановку такси', "Taksi bekati")], 0,
  'Разметка 1.15 обозначает место, где велосипедная дорожка пересекает проезжую часть.', "1.15 chizig'i velosiped yo'lkasi qatnov qismini kesib o'tadigan joyni bildiradi.", 'sign:1.22', 'Прил. 2')
q(T, 'О чём предупреждает разметка 1.19 (наклонные линии-стрелки)?', "1.19 chizig'i (qiya chiziq-strelkalar) nimadan ogohlantiradi?",
  [('О сужении дороги или приближении к сплошной линии', "Yo'lning torayishi yoki yaxlit chiziqqa yaqinlashishdan"), ('О пешеходах', 'Piyodalardan'), ('О камерах', 'Kameralardan')], 0,
  'Разметка 1.19 предупреждает о сужении проезжей части или о приближении к линии 1.1 или 1.11.', "1.19 chizig'i qatnov qismining torayishi yoki 1.1 yoki 1.11 chizig'iga yaqinlashishdan ogohlantiradi.", 'sign:1.18.1', 'Прил. 2')
q(T, 'О чём предупреждает разметка 1.20 (треугольник на полосе)?', "1.20 chizig'i (bo'lakdagi uchburchak) nimadan ogohlantiradi?",
  [('О приближении к линии 1.13, где нужно уступить дорогу', "Yo'l berish kerak bo'lgan 1.13 chizig'iga yaqinlashishdan"), ('О разметке парковки', 'Parkovka chiziqlaridan'), ('Об автомагистрали', 'Avtomagistraldan')], 0,
  'Разметка 1.20 предупреждает о приближении к поперечной линии 1.13.', "1.20 chizig'i 1.13 ko'ndalang chizig'iga yaqinlashishdan ogohlantiradi.", 'sign:2.4', 'Прил. 2')
q(T, 'Что обозначает разметка 1.23 на полосе?', "Bo'lakdagi 1.23 chizig'i nimani bildiradi?",
  [('Полосу только для маршрутных ТС', "Faqat yo'nalishli TV uchun bo'lak"), ('Полосу для грузовиков', "Yuk avtomobillari bo'lagi"), ('Полосу для обгона', "Quvib o'tish bo'lagi")], 0,
  'Разметка 1.23 обозначает полосу, предназначенную только для маршрутных ТС.', "1.23 chizig'i faqat yo'nalishli TV uchun mo'ljallangan bo'lakni bildiradi.", 'sign:5.9', 'Прил. 2')
q(T, 'Что обозначает разметка 1.29?', "1.29 chizig'i nimani bildiradi?",
  [('Искусственную неровность', "Sun'iy notekislik"), ('Пешеходную зону', 'Piyodalar zonasi'), ('Конец дороги', "Yo'l oxiri")], 0,
  'Разметка 1.29 обозначает искусственную неровность.', "1.29 chizig'i sun'iy notekislikni bildiradi.", 'sign:1.31', 'Прил. 2')
q(T, 'Где наносят разметку 1.30?', "1.30 chizig'i qayerda chiziladi?",
  [('У школ, по краю проезжей части, с учётом выхода детей', "Maktablar yonida, qatnov qismi chetida, bolalar chiqishini hisobga olib"), ('На автомагистралях', 'Avtomagistrallarda'), ('У АЗС', "Yoqilg'i quyish shoxobchalarida")], 0,
  'Разметку 1.30 наносят у школ по краю проезжей части с учётом мест выхода школьников.', "1.30 chizig'i maktablar yonida, qatnov qismi chetida, o'quvchilar chiqish joylarini hisobga olib chiziladi.", 'sign:1.21', 'Прил. 2')
q(T, 'Можно ли пересекать сплошную линию 1.1, если она обозначает край проезжей части?', "1.1 yaxlit chizig'i qatnov qismi chetini bildirsa, uni kesib o'tish mumkinmi?",
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Только пешеходам', 'Faqat piyodalarga')], 0,
  'Линию 1.1 пересекать запрещено, кроме случая, когда она обозначает край проезжей части (например, для остановки на обочине).', "1.1 chizig'ini kesib o'tish taqiqlanadi, u qatnov qismi chetini bildirgan hol bundan mustasno.", 'mk:solid', 'Прил. 2')

# ── прочее: остановка, обязанности, сигналы ──
T = 'stop'
q(T, 'Можно ли остановиться на мосту, где в вашем направлении меньше трёх полос?', "Sizning yo'nalishingizda uchtadan kam bo'lak bo'lgan ko'prikda to'xtash mumkinmi?",
  [YES, NO, ('С аварийкой', 'Avariya signali bilan')], 1,
  'Остановка запрещена на мостах, где в одном направлении менее трёх полос.', "Bir yo'nalishda uchtadan kam bo'lak bo'lgan ko'priklarda to'xtash taqiqlanadi.", None, 'п. 91')
q(T, 'Можно ли оставить машину на стоянку ближе 50 м к железнодорожному переезду, но за ним?', "Mashinani temir yo'l kesishmasidan keyin, unga 50 m dan yaqinroqda to'xtatib qo'yish mumkinmi?",
  [YES, ('Нельзя: запрет действует с обеих сторон переезда', "Mumkin emas: taqiq kesishmaning ikkala tomonida amal qiladi"), ('Можно, если шлагбаум открыт', 'Shlagbaum ochiq bo\'lsa, mumkin')], 1,
  'Стоянка запрещена ближе 50 м к железнодорожному переезду с любой стороны.', "Temir yo'l kesishmasiga istalgan tomondan 50 m dan yaqinroqda to'xtab turish taqiqlanadi.", 'sign:1.2', 'п. 92')
T = 'duty'
q(T, 'Что водитель обязан сделать перед выездом?', "Haydovchi yo'lga chiqishdan oldin nima qilishi shart?",
  [('Проверить исправность, чистоту и комплектность ТС', "TV sozligi, tozaligi va butligini tekshirish"), ('Заправить полный бак', "To'liq bak quyish"), ('Помыть машину', 'Mashinani yuvish')], 0,
  'Перед выездом водитель обязан проверить техническое состояние, чистоту и комплектность ТС.', "Yo'lga chiqishdan oldin haydovchi TV texnik holati, tozaligi va butligini tekshirishi shart.", None, 'п. 11')
q(T, 'Инспектор требует пройти освидетельствование на опьянение. Обязаны ли вы?', "Inspektor mastlikka tekshiruvdan o'tishni talab qilmoqda. Siz shartmisiz?",
  [('Да', 'Ha'), ('Нет', "Yo'q"), ('Только при ДТП', 'Faqat YTHda')], 0,
  'По требованию сотрудника ОВД водитель обязан пройти освидетельствование на состояние опьянения и медицинское освидетельствование.', "IIO xodimi talabiga ko'ra haydovchi mastlik holatiga tekshiruv va tibbiy ko'rikdan o'tishi shart.", None, 'п. 11')
q(T, 'Можно ли передать руль другу, у которого нет водительских прав?', "Guvohnomasi yo'q do'stingizga rulni berish mumkinmi?", [YES, NO, ('Во дворе можно', 'Hovlida mumkin')], 1,
  'Запрещено передавать управление лицам, не имеющим права управления ТС данной категории.', "Shu toifadagi TVni boshqarish huquqi bo'lmagan shaxslarga boshqaruvni berish taqiqlanadi.", None, 'п. 12')
q(T, 'Какие ТС можно водить с категорией «A»?', "«A» toifasi bilan qanday TVni boshqarish mumkin?",
  [('Мотоциклы и электромотоциклы', 'Mototsikl va elektromototsikllar'), ('Легковые автомобили', 'Yengil avtomobillar'), ('Тракторы', 'Traktorlar')], 0,
  'Категория «A» — мотоциклы и электромотоциклы.', "«A» toifasi — mototsikl va elektromototsikllar.", None, 'п. 8')
q(T, 'Пешеход везёт детскую коляску, тротуара нет, обочина узкая. Где ему идти?', "Piyoda bolalar aravachasini olib ketmoqda, trotuar yo'q, yo'l yoqasi tor. U qayerdan yurishi kerak?",
  [('По краю проезжей части', 'Qatnov qismi chetidan'), ('По середине дороги', "Yo'l o'rtasidan"), ('По трамвайным путям', "Tramvay yo'lidan")], 0,
  'Пешеходы с громоздкими предметами или колясками, если их движение по тротуару или обочине мешает другим, могут двигаться по краю проезжей части.', "Katta narsalar yoki aravachalar bilan piyodalar, trotuar yoki yo'l yoqasida yurishi boshqalarga xalaqit bersa, qatnov qismi chetidan yurishi mumkin.", None, 'п. 15')
q(T, 'Где переходить дорогу, если поблизости нет пешеходного перехода, но есть перекрёсток?', "Yaqinda piyodalar o'tish joyi yo'q, lekin chorraha bor bo'lsa, yo'lni qayerdan kesib o'tish kerak?",
  [('На перекрёстке по линии тротуаров или обочин', "Chorrahada trotuar yoki yo'l yoqalari chizig'i bo'yicha"), ('В любом месте', 'Istalgan joyda'), ('По диагонали через перекрёсток', 'Chorraha orqali diagonal')], 0,
  'При отсутствии перехода пешеходы переходят дорогу на перекрёстках по линии тротуаров или обочин.', "O'tish joyi bo'lmasa, piyodalar yo'lni chorrahalarda trotuar yoki yo'l yoqalari chizig'i bo'yicha kesib o'tadi.", None, 'п. 17')
q(T, 'Может ли водитель машины с синим маячком и сиреной отступать от правил?', "Ko'k chiroq va sirenali mashina haydovchisi qoidalardan chekinishi mumkinmi?",
  [('Может, обеспечив безопасность движения', "Harakat xavfsizligini ta'minlagan holda mumkin"), ('Нет, никогда', "Yo'q, hech qachon"), ('Только ночью', 'Faqat tunda')], 0,
  'Водители ТС с включёнными синими (красными) маячками и спецсигналом могут отступать от ряда правил при условии обеспечения безопасности.', "Ko'k (qizil) chiroqlari va maxsus signali yoqilgan TV haydovchilari xavfsizlikni ta'minlagan holda bir qator qoidalardan chekinishi mumkin.", None, 'п. 25')
q(T, 'Можно ли ставить на тротуаре предметы, мешающие пешеходам (лотки, ограждения)?', "Trotuarga piyodalarga xalaqit beradigan narsalarni (rastalar, to'siqlar) qo'yish mumkinmi?", [YES, NO, ('Временно можно', 'Vaqtincha mumkin')], 1,
  'Запрещено размещать на тротуарах и обочинах предметы, мешающие движению пешеходов.', "Trotuar va yo'l yoqalariga piyodalar harakatiga xalaqit beradigan narsalarni qo'yish taqiqlanadi.", None, 'п. 15')
q(T, 'Какие ТС оснащают жёлтыми или оранжевыми маячками?', "Qanday TV sariq yoki to'q sariq chiroqlar bilan jihozlanadi?",
  [('Дорожная техника, эвакуаторы, ТС с крупногабаритными и опасными грузами', "Yo'l texnikasi, evakuatorlar, katta gabaritli va xavfli yuk tashuvchi TV"), ('Такси', 'Taksi'), ('Личные авто по желанию', "Xohishga ko'ra shaxsiy avtolar")], 0,
  'Жёлтые и оранжевые маячки ставят на ТС при дорожных работах, при буксировке неисправных ТС, при перевозке крупногабаритных и опасных грузов.', "Sariq va to'q sariq chiroqlar yo'l ishlarida, nosoz TVni shatakka olishda, katta gabaritli va xavfli yuk tashishda TVga o'rnatiladi.", None, 'п. 28')

# ── светофор ──
T = 'lights'
q(T, 'Какой светофор регулирует движение трамваев?', "Qaysi svetofor tramvaylar harakatini tartibga soladi?",
  [('Светофор с бело-лунными сигналами в форме буквы «Т»', "«T» harfi shaklidagi oq-oy rang signalli svetofor"), ('Обычный трёхцветный', "Oddiy uch rangli"), ('Пешеходный', 'Piyodalar svetofori')], 0,
  'Движение трамваев регулируется светофорами с сигналами белого цвета, расположенными в форме буквы «Т».', "Tramvaylar harakati «T» harfi shaklida joylashgan oq rangli signalli svetoforlar bilan tartibga solinadi.", None, 'п. 36')
q(T, 'Одновременно горят красный и жёлтый. Можно ли начинать движение?', "Qizil va sariq bir vaqtda yonmoqda. Harakatni boshlash mumkinmi?",
  [YES, ('Нельзя: скоро включится зелёный', "Mumkin emas: tez orada yashil yonadi"), ('Можно направо', "O'ngga mumkin")], 1,
  'Сочетание красного и жёлтого запрещает движение и сообщает о скором включении зелёного.', "Qizil va sariq birikmasi harakatni taqiqlaydi va tez orada yashil yonishini bildiradi.", 'tl:ry', 'п. 31')

# ── первая помощь ──
T = 'aid'
def aid(ru, uz, a, c, er, eu): q('aid', ru, uz, a, c, er, eu, None, 'Первая помощь')
aid('Вы первым подошли к месту ДТП. Что сделать в первую очередь?', "YTH joyiga birinchi bo'lib keldingiz. Avvalo nima qilish kerak?",
  [('Убедиться, что вам и пострадавшим ничего не угрожает', "Sizga va jabrlanuvchilarga hech narsa tahdid solmayotganiga ishonch hosil qilish"), ('Сразу вытаскивать всех из машин', 'Darhol hammani mashinalardan sudrab chiqarish'), ('Фотографировать', 'Suratga olish')], 0,
  'Сначала нужно оценить обстановку и обеспечить безопасность: выставить знак, включить аварийку, исключить пожар и наезд.', "Avval vaziyatni baholab, xavfsizlikni ta'minlash kerak: belgi qo'yish, avariya signalini yoqish, yong'in va urib ketish xavfini bartaraf etish.")
aid('Мотоциклист без сознания, но дышит. Снимать ли с него шлем?', "Mototsiklchi hushsiz, lekin nafas olmoqda. Undan dubulg'ani yechish kerakmi?",
  [('Нет, если он нормально дышит: можно повредить шею', "Yo'q, normal nafas olsa: bo'yinga zarar yetishi mumkin"), ('Да, сразу', 'Ha, darhol'), ('Да, рывком', 'Ha, keskin tortib')], 0,
  'Если пострадавший дышит, шлем не снимают из-за риска травмы шейного отдела позвоночника. Снимают только если нужно освободить дыхательные пути или делать реанимацию.', "Jabrlanuvchi nafas olsa, bo'yin umurtqasi shikastlanishi xavfi tufayli dubulg'a yechilmaydi. Faqat nafas yo'llarini ochish yoki reanimatsiya qilish kerak bo'lsa yechiladi.")
aid('Взрослый подавился, не может говорить и кашлять. Что делать?', "Katta odam tiqilib qoldi, gapira va yo'tala olmaydi. Nima qilish kerak?",
  [('Удары между лопаток, затем толчки в верхнюю часть живота', "Kuraklar orasiga zarbalar, keyin qorinning yuqori qismiga turtishlar"), ('Дать воды', 'Suv berish'), ('Уложить на спину и ждать', 'Chalqancha yotqizib kutish')], 0,
  'При полной закупорке дыхательных путей делают до 5 ударов между лопаток, затем до 5 толчков в верхнюю часть живота (приём Геймлиха), чередуя.', "Nafas yo'llari to'liq bekilganda kuraklar orasiga 5 tagacha zarba, keyin qorinning yuqori qismiga 5 tagacha turtish (Geymlix usuli) navbatma-navbat qilinadi.")
aid('Можно ли вскрывать пузыри при ожоге?', "Kuyishda pufakchalarni yorish mumkinmi?", [YES, NO, ('Только большие', 'Faqat kattalarini')], 1,
  'Пузыри при ожоге вскрывать нельзя — это открывает путь инфекции. Ожог охлаждают водой и закрывают чистой повязкой.', "Kuyishdagi pufakchalarni yorish mumkin emas — bu infeksiyaga yo'l ochadi. Kuygan joy suv bilan sovutiladi va toza bog'lam bilan yopiladi.")
aid('Можно ли смазывать свежий ожог маслом?', "Yangi kuyishga moy surtish mumkinmi?", [YES, NO, ('Только сливочным', "Faqat sariyog'")], 1,
  'Масло и жиры на свежий ожог не наносят: они удерживают тепло. Ожог охлаждают прохладной водой.', "Yangi kuyishga moy va yog'lar surtilmaydi: ular issiqlikni ushlab qoladi. Kuyish salqin suv bilan sovutiladi.")
aid('Человек упал в обморок. Как ему помочь?', "Odam hushidan ketdi. Unga qanday yordam berish kerak?",
  [('Уложить на спину, приподнять ноги, обеспечить приток воздуха', "Chalqancha yotqizib, oyoqlarini ko'tarish, havo kirishini ta'minlash"), ('Посадить и наклонить голову назад', "O'tqazib, boshini orqaga egish"), ('Облить холодной водой', 'Sovuq suv quyish')], 0,
  'При обмороке пострадавшего укладывают на спину, приподнимают ноги, расстёгивают тесную одежду и обеспечивают приток свежего воздуха.', "Hushdan ketganda jabrlanuvchi chalqancha yotqiziladi, oyoqlari ko'tariladi, tor kiyimi yechiladi va toza havo kirishi ta'minlanadi.")
aid('Признаки теплового удара в жару. Что делать?', "Issiqda issiqlik urishi belgilari. Nima qilish kerak?",
  [('Перенести в тень, охлаждать тело, дать попить, если человек в сознании', "Soyaga olib o'tish, tanani sovutish, hushida bo'lsa ichishga berish"), ('Укутать', "O'rab qo'yish"), ('Дать алкоголь', 'Spirtli ichimlik berish')], 0,
  'При тепловом ударе пострадавшего переносят в прохладное место, охлаждают (влажные компрессы) и, если он в сознании, дают пить.', "Issiqlik urishida jabrlanuvchi salqin joyga olib o'tiladi, sovutiladi (nam kompresslar) va hushida bo'lsa ichishga beriladi.")
aid('В глаз попала соринка. Что делать?', "Ko'zga zarra tushdi. Nima qilish kerak?",
  [('Промыть глаз чистой водой, не тереть', "Ko'zni toza suv bilan yuvish, ishqalamaslik"), ('Сильно потереть', 'Qattiq ishqalash'), ('Достать острым предметом', "O'tkir narsa bilan olish")], 0,
  'Глаз промывают чистой водой. Тереть глаз и доставать соринку твёрдыми предметами нельзя.', "Ko'z toza suv bilan yuviladi. Ko'zni ishqalash va zarrani qattiq narsalar bilan olish mumkin emas.")
aid('Из раны торчит инородный предмет (кусок стекла). Что делать?', "Yaradan begona narsa (shisha bo'lagi) chiqib turibdi. Nima qilish kerak?",
  [('Не вынимать, зафиксировать его повязкой и вызвать скорую', "Chiqarmaslik, uni bog'lam bilan mahkamlash va tez yordam chaqirish"), ('Быстро выдернуть', 'Tezda tortib chiqarish'), ('Залить спиртом', 'Spirt quyish')], 0,
  'Инородный предмет из раны не удаляют — это может усилить кровотечение. Его фиксируют повязкой вокруг и ждут медиков.', "Begona narsa yaradan olinmaydi — bu qon ketishini kuchaytirishi mumkin. U atrofidan bog'lam bilan mahkamlanadi va shifokorlar kutiladi.")
aid('У человека судороги. Что нельзя делать?', "Odamda tutqanoq. Nima qilish mumkin emas?",
  [('Вставлять предметы в рот и силой удерживать', "Og'ziga narsa tiqish va kuch bilan ushlab turish"), ('Убрать опасные предметы вокруг', 'Atrofdagi xavfli narsalarni olib tashlash'), ('Подложить мягкое под голову', 'Boshi ostiga yumshoq narsa qo\'yish')], 0,
  'Во время судорог нельзя разжимать челюсти, вставлять предметы в рот и удерживать человека силой. Нужно защитить голову и убрать опасные предметы.', "Tutqanoq paytida jag'larni ochish, og'izga narsa tiqish va odamni kuch bilan ushlab turish mumkin emas. Boshni himoya qilish va xavfli narsalarni olib tashlash kerak.")
aid('Открытый перелом: из раны видна кость. Что делать?', "Ochiq sinish: yaradan suyak ko'rinmoqda. Nima qilish kerak?",
  [('Остановить кровотечение, закрыть рану чистой повязкой, обездвижить, не вправлять кость', "Qon ketishini to'xtatish, yarani toza bog'lam bilan yopish, harakatsizlantirish, suyakni joyiga solmaslik"), ('Вправить кость на место', 'Suyakni joyiga solish'), ('Растереть', 'Ishqalash')], 0,
  'При открытом переломе останавливают кровотечение, закрывают рану стерильной повязкой и накладывают шину. Вправлять кость нельзя.', "Ochiq sinishda qon ketishi to'xtatiladi, yara steril bog'lam bilan yopiladi va shina qo'yiladi. Suyakni joyiga solish mumkin emas.")
aid('Как долго проверять дыхание у пострадавшего без сознания?', "Hushsiz jabrlanuvchida nafasni qancha vaqt tekshirish kerak?",
  [('Около 10 секунд', 'Taxminan 10 soniya'), ('2 минуты', '2 daqiqa'), ('1 секунду', '1 soniya')], 0,
  'Дыхание проверяют не более 10 секунд: смотрят на движения грудной клетки, слушают и ощущают выдох щекой.', "Nafas 10 soniyadan ko'p bo'lmagan vaqt tekshiriladi: ko'krak qafasi harakatiga qaraladi, eshitiladi va yonoq bilan nafas sezib ko'riladi.")
aid('Вы наложили давящую повязку на руку, пальцы посинели и онемели. Что это значит?', "Qo'lga bosuvchi bog'lam qo'ydingiz, barmoqlar ko'karib, uvushib qoldi. Bu nimani bildiradi?",
  [('Повязка слишком тугая, её нужно ослабить', "Bog'lam juda tor, uni bo'shatish kerak"), ('Всё правильно', "Hammasi to'g'ri"), ('Нужно затянуть сильнее', 'Kuchliroq tortish kerak')], 0,
  'Посинение и онемение пальцев ниже повязки — признак слишком тугой повязки. Её нужно ослабить, сохранив давление на рану.', "Bog'lamdan pastdagi barmoqlarning ko'karishi va uvushishi — bog'lam juda torligining belgisi. Yaraga bosimni saqlab, uni bo'shatish kerak.")
aid('Пострадавший сильно замёрз, но в сознании. Как ему помочь?', "Jabrlanuvchi qattiq sovqotgan, lekin hushida. Unga qanday yordam berish kerak?",
  [('Перенести в тепло, укутать, дать тёплое сладкое питьё', "Issiq joyga olib o'tish, o'rash, iliq shirin ichimlik berish"), ('Дать алкоголь', 'Spirtli ichimlik berish'), ('Растереть снегом', 'Qor bilan ishqalash')], 0,
  'При переохлаждении человека согревают постепенно: тепло, сухая одежда, одеяло, тёплое сладкое питьё. Алкоголь давать нельзя.', "Haddan tashqari sovqotishda odam asta-sekin isitiladi: issiq, quruq kiyim, adyol, iliq shirin ichimlik. Spirtli ichimlik berish mumkin emas.")
aid('Можно ли сразу вести машину после того, как вы оказали помощь и сильно перенервничали?', "Yordam ko'rsatib, qattiq hayajonlangandan keyin darhol mashina haydash mumkinmi?",
  [('Лучше сначала успокоиться: стресс ухудшает внимание и реакцию', "Avval tinchlangan ma'qul: stress diqqat va reaksiyani yomonlashtiradi"), ('Да, сразу', 'Ha, darhol'), ('Да, но быстрее обычного', "Ha, lekin odatdagidan tezroq")], 0,
  'Управлять ТС в состоянии, угрожающем безопасности (сильная усталость, стресс), запрещено. Сначала нужно прийти в себя.', "Xavfsizlikka tahdid soluvchi holatda (kuchli charchoq, stress) TVni boshqarish taqiqlanadi. Avval o'zingizga kelish kerak.")
