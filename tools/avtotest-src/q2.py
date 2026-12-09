# -*- coding: utf-8 -*-
# Перекрёстки и манёвры, ж/д переезды, автомагистрали, освещение и сигналы, буксировка и перевозки.
Q = []
def q(t, ru, uz, a, c, er, eu, img=None, ref=None): Q.append((t, ru, uz, a, c, er, eu, img, ref))

# ───────── ПЕРЕКРЁСТКИ И МАНЁВРЫ ─────────
T = 'cross'
q(T, 'Нерегулируемый перекрёсток равнозначных дорог. Слева и справа подъезжают машины. Кому вы уступаете?', "Teng ahamiyatli yo'llarning tartibga solinmaydigan chorrahasi. Chap va o'ngdan mashinalar yaqinlashyapti. Kimga yo'l berasiz?",
  [('Тому, кто слева', 'Chapdagiga'), ('Тому, кто справа', "O'ngdagiga"), ('Никому, вы едете прямо', "Hech kimga, siz to'g'riga ketyapsiz")], 1,
  'На перекрёстке равнозначных дорог водитель уступает дорогу ТС, приближающимся справа («помеха справа»).', "Teng ahamiyatli yo'llar chorrahasida haydovchi o'ngdan yaqinlashayotgan TVlarga yo'l beradi («o'ngdagi to'siq»).", 'sign:1.6', 'п. 60')
q(T, 'Вы поворачиваете налево на перекрёстке на зелёный. Навстречу едет автомобиль прямо. Кто проезжает первым?', "Chorrahada yashil chiroqda chapga burilyapsiz. Qarshingizdan avtomobil to'g'riga ketyapti. Kim birinchi o'tadi?",
  [('Вы', 'Siz'), ('Встречный автомобиль', 'Qarshidagi avtomobil'), ('Кто быстрее', 'Kim tezroq bo\'lsa')], 1,
  'При повороте налево или развороте на зелёный водитель уступает дорогу встречным ТС, движущимся прямо и направо, а также трамваю.', "Yashilda chapga burilish yoki qayrilib olishda haydovchi to'g'riga va o'ngga ketayotgan qarshidagi TVlarga, shuningdek tramvayga yo'l beradi.", 'tl:g', 'п. 59')
q(T, 'Вы на главной дороге, со второстепенной справа выезжает автомобиль. Кто уступает?', "Siz asosiy yo'ldasiz, o'ngdagi ikkinchi darajali yo'ldan avtomobil chiqyapti. Kim yo'l beradi?",
  [('Вы — он справа', "Siz — u o'ngda"), ('Он — вы на главной дороге', "U — siz asosiy yo'ldasiz"), ('Оба останавливаются', "Ikkalasi ham to'xtaydi")], 1,
  'На перекрёстке неравнозначных дорог водитель на второстепенной дороге уступает ТС на главной независимо от направления их движения. Правило «помехи справа» здесь не работает.', "Teng bo'lmagan yo'llar chorrahasida ikkinchi darajali yo'ldagi haydovchi asosiy yo'ldagi TVlarga ularning yo'nalishidan qat'i nazar yo'l beradi. «O'ngdagi to'siq» qoidasi bu yerda ishlamaydi.", 'sign:2.1')
q(T, 'Что вы обязаны сделать перед этим знаком?', 'Bu belgi oldida nima qilishingiz shart?',
  [('Снизить скорость и уступить, если есть помеха', "Tezlikni pasaytirish va to'siq bo'lsa, yo'l berish"), ('Обязательно остановиться у стоп-линии и уступить дорогу', "Albatta stop-chiziq oldida to'xtash va yo'l berish"), ('Ничего, это главная дорога', "Hech narsa, bu asosiy yo'l")], 1,
  'Знак 2.5 «Движение без остановки запрещено»: остановиться обязательно, даже если помех нет, затем уступить дорогу ТС на пересекаемой дороге.', "2.5 «To'xtamasdan harakatlanish taqiqlangan» belgisi: to'siq bo'lmasa ham albatta to'xtash, so'ng kesib o'tiladigan yo'ldagi TVlarga yo'l berish kerak.", 'sign:2.5')
q(T, 'Что требует этот знак?', 'Bu belgi nimani talab qiladi?',
  [('Уступить дорогу ТС на пересекаемой дороге', "Kesib o'tiladigan yo'ldagi TVlarga yo'l berish"), ('Обязательно остановиться', "Albatta to'xtash"), ('Въезд запрещён', 'Kirish taqiqlangan')], 0,
  'Знак 2.4 «Уступите дорогу»: нужно уступить ТС, движущимся по пересекаемой дороге. Останавливаться обязательно только если есть кому уступать.', "2.4 «Yo'l bering» belgisi: kesib o'tiladigan yo'lda harakatlanayotgan TVlarga yo'l berish kerak. Faqat yo'l beradigan kishi bo'lsa to'xtash shart.", 'sign:2.4')
q(T, 'Какая дорога считается главной по отношению к грунтовой?', "Tuproq yo'lga nisbatan qaysi yo'l asosiy hisoblanadi?",
  [('Асфальтированная (с твёрдым покрытием)', "Asfaltlangan (qattiq qoplamali)"), ('Более широкая', 'Kengrog\'i'), ('Та, где больше машин', "Mashinalar ko'prog'i")], 0,
  'Дорога с твёрдым покрытием считается главной по отношению к грунтовой, а также дорога, обозначенная знаками главной дороги.', "Qattiq qoplamali yo'l tuproq yo'lga nisbatan asosiy hisoblanadi, shuningdek asosiy yo'l belgilari bilan belgilangan yo'l ham.", None, 'п. 6')
q(T, 'Вы выезжаете со двора (прилегающей территории) на дорогу. Кому уступаете?', "Hovlidan (tutash hududdan) yo'lga chiqyapsiz. Kimga yo'l berasiz?",
  [('Только машинам справа', "Faqat o'ngdagi mashinalarga"), ('Всем участникам движения на дороге', "Yo'ldagi barcha harakat qatnashchilariga"), ('Никому', 'Hech kimga')], 1,
  'Водитель, выезжающий с прилегающей территории, обязан уступить дорогу всем участникам движения.', "Tutash hududdan chiqayotgan haydovchi barcha harakat qatnashchilariga yo'l berishi shart.", None, 'п. 6')
q(T, 'Где запрещено движение задним ходом?', 'Orqaga harakatlanish qayerda taqiqlanadi?',
  [('На перекрёстках и там, где запрещён разворот', 'Chorrahalarda va qayrilib olish taqiqlangan joylarda'), ('Только на автомагистралях', 'Faqat avtomagistrallarda'), ('Везде в городе', 'Shaharda hamma joyda')], 0,
  'Задний ход запрещён на перекрёстках и в местах, где запрещён разворот (переходы, мосты, тоннели, переезды и т. д.).', "Orqaga harakatlanish chorrahalarda va qayrilib olish taqiqlangan joylarda (o'tish joylari, ko'priklar, tunnellar, kesishmalar va h.k.) taqiqlanadi.", None, 'п. 63')
q(T, 'При какой видимости запрещён разворот?', "Qanday ko'rinishda qayrilib olish taqiqlanadi?",
  [('Менее 100 м хотя бы в одном направлении', "Kamida bir yo'nalishda 100 m dan kam"), ('Менее 300 м', "300 m dan kam"), ('Менее 50 м', '50 m dan kam')], 0,
  'Разворот запрещён в местах, где видимость дороги хотя бы в одном направлении менее 100 м.', "Yo'lning ko'rinishi kamida bir yo'nalishda 100 m dan kam bo'lgan joylarda qayrilib olish taqiqlanadi.", None, 'п. 62')
q(T, 'Где запрещён разворот?', 'Qayrilib olish qayerda taqiqlanadi?',
  [('В тоннеле', 'Tunnelda'), ('На широкой улице', "Keng ko'chada"), ('На перекрёстке со светофором', 'Svetoforli chorrahada')], 0,
  'Разворот запрещён на пешеходных переходах, в тоннелях, на мостах и под ними, на ж/д переездах и при видимости менее 100 м.', "Qayrilib olish piyodalar o'tish joylarida, tunnellarda, ko'priklarda va ularning ostida, temir yo'l kesishmalarida va ko'rinish 100 m dan kam bo'lganda taqiqlanadi.", None, 'п. 62')
q(T, 'Трёхполосная дорога с двусторонним движением. Для чего можно использовать среднюю полосу?', "Ikki tomonlama harakatli uch bo'lakli yo'l. O'rta bo'lakdan nima uchun foydalanish mumkin?",
  [('Для обгона, поворота налево и разворота', "Quvib o'tish, chapga burilish va qayrilib olish uchun"), ('Для постоянного движения', 'Doimiy harakatlanish uchun'), ('Только для автобусов', 'Faqat avtobuslar uchun')], 0,
  'Среднюю полосу трёхполосной дороги можно использовать только для обгона, объезда, поворота налево и разворота.', "Uch bo'lakli yo'lning o'rta bo'lagidan faqat quvib o'tish, aylanib o'tish, chapga burilish va qayrilib olish uchun foydalanish mumkin.", None, 'п. 66')
q(T, 'Можно ли выезжать на трамвайные пути встречного направления?', "Qarama-qarshi yo'nalishdagi tramvay yo'liga chiqish mumkinmi?",
  [('Можно для объезда пробки', 'Tirbandlikni aylanib o\'tish uchun mumkin'), ('Запрещено', 'Taqiqlangan'), ('Можно ночью', 'Kechasi mumkin')], 1,
  'Движение по трамвайным путям встречного направления запрещено.', "Qarama-qarshi yo'nalishdagi tramvay yo'lida harakatlanish taqiqlanadi.", None, 'п. 69')
q(T, 'Что вы должны сделать перед поворотом или перестроением?', 'Burilish yoki bo\'lak almashtirishdan oldin nima qilishingiz kerak?',
  [('Подать сигнал указателем поворота заблаговременно', "Burilish ko'rsatkichi bilan oldindan signal berish"), ('Посигналить', 'Signal chalish'), ('Включить аварийку', 'Avariya signalini yoqish')], 0,
  'Перед началом движения, перестроением, поворотом и разворотом водитель заранее подаёт сигнал указателем поворота. Сигнал не даёт преимущества.', "Harakatni boshlash, bo'lak almashtirish, burilish va qayrilib olishdan oldin haydovchi burilish ko'rsatkichi bilan oldindan signal beradi. Signal ustunlik bermaydi.")
q(T, 'Вы перестраиваетесь, а автомобиль в соседней полосе едет попутно. Кто уступает?', "Siz bo'lak almashtiryapsiz, qo'shni bo'lakda avtomobil siz bilan bir yo'nalishda ketyapti. Kim yo'l beradi?",
  [('Тот, кто перестраивается', "Bo'lak almashtirayotgan"), ('Тот, кто едет прямо', "To'g'riga ketayotgan"), ('Тот, кто медленнее', 'Sekinroq ketayotgan')], 0,
  'При перестроении водитель уступает дорогу ТС, движущимся попутно в той полосе, куда он перестраивается.', "Bo'lak almashtirishda haydovchi o'tayotgan bo'lakda bir yo'nalishda harakatlanayotgan TVlarga yo'l beradi.")
q(T, 'Два автомобиля перестраиваются одновременно навстречу друг другу. Кто уступает?', "Ikki avtomobil bir vaqtda bir-biriga qarab bo'lak almashtiryapti. Kim yo'l beradi?",
  [('Тот, кто слева', 'Chapdagi'), ('Тот, у кого другой справа', "O'ng tomonida ikkinchisi bo'lgan"), ('Тот, кто быстрее', 'Tezroq ketayotgan')], 1,
  'При одновременном перестроении водитель, у которого другое ТС находится справа, уступает ему дорогу.', "Bir vaqtda bo'lak almashtirishda ikkinchi TV o'ng tomonida bo'lgan haydovchi unga yo'l beradi.")
q(T, 'Можно ли поворачивать налево по этому знаку?', 'Bu belgi bo\'yicha chapga burilish mumkinmi?',
  [('Можно', 'Mumkin'), ('Нельзя', 'Mumkin emas'), ('Можно только на зелёный', 'Faqat yashilda mumkin')], 1,
  'Знак 4.1.1 «Движение прямо» разрешает только движение прямо.', "4.1.1 «To'g'riga harakatlanish» belgisi faqat to'g'riga harakatlanishga ruxsat beradi.", 'sign:4.1.1')
q(T, 'Вы въехали на перекрёсток с круговым движением (знак 4.3). Кто имеет преимущество, если нет других знаков?', "Aylanma harakatli chorrahaga kirdingiz (4.3 belgisi). Boshqa belgilar bo'lmasa, kim ustun?",
  [('Тот, кто въезжает на круг', 'Aylanaga kirayotgan'), ('Тот, кто уже едет по кругу, если знаки приоритета так установлены; без них — помеха справа', "Imtiyoz belgilari shunday o'rnatilgan bo'lsa, aylanada ketayotgan; ularsiz — o'ngdagi to'siq"), ('Автобусы', 'Avtobuslar')], 1,
  'Знак 4.3 сам по себе приоритета не даёт. Если перед кругом стоит «Уступите дорогу», уступают едущим по кругу. Без знаков приоритета действует правило помехи справа.', "4.3 belgisi o'z-o'zidan ustunlik bermaydi. Aylana oldida «Yo'l bering» belgisi bo'lsa, aylanada ketayotganlarga yo'l beriladi. Imtiyoz belgilari bo'lmasa, o'ngdagi to'siq qoidasi amal qiladi.", 'sign:4.3')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Главная дорога', "Asosiy yo'l"), ('Конец главной дороги', "Asosiy yo'lning oxiri"), ('Уступите дорогу', "Yo'l bering")], 0,
  'Знак 2.1 «Главная дорога» даёт право преимущественного проезда нерегулируемых перекрёстков.', "2.1 «Asosiy yo'l» belgisi tartibga solinmaydigan chorrahalardan birinchi o'tish huquqini beradi.", 'sign:2.1')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Главная дорога', "Asosiy yo'l"), ('Конец главной дороги', "Asosiy yo'lning oxiri"), ('Перекрёсток равнозначных дорог', "Teng ahamiyatli yo'llar chorrahasi")], 1,
  'Знак 2.2 «Конец главной дороги»: дальше ваше преимущество на перекрёстках заканчивается.', "2.2 «Asosiy yo'lning oxiri» belgisi: bundan keyin chorrahalarda ustunligingiz tugaydi.", 'sign:2.2')
q(T, 'Пешеход переходит дорогу, на которую вы поворачиваете. Ваши действия?', "Piyoda siz burilayotgan yo'lni kesib o'tyapti. Harakatlaringiz?",
  [('Проехать перед ним', "Uning oldidan o'tib ketish"), ('Уступить дорогу пешеходу', "Piyodaga yo'l berish"), ('Посигналить', 'Signal chalish')], 1,
  'При повороте водитель уступает дорогу пешеходам, переходящим проезжую часть, на которую он поворачивает.', "Burilishda haydovchi o'zi burilayotgan qatnov qismini kesib o'tayotgan piyodalarga yo'l beradi.")

# ───────── ПЕШЕХОДЫ, Ж/Д ПЕРЕЕЗДЫ, МАГИСТРАЛИ ─────────
T = 'rail'
q(T, 'Пешеход ступил на нерегулируемый пешеходный переход. Ваши действия?', "Piyoda tartibga solinmaydigan piyodalar o'tish joyiga qadam qo'ydi. Harakatlaringiz?",
  [('Проехать, если успеваете', "Ulgursangiz, o'tib ketish"), ('Уступить дорогу пешеходу', "Piyodaga yo'l berish"), ('Посигналить, чтобы он остановился', "U to'xtashi uchun signal chalish")], 1,
  'На нерегулируемом переходе водитель уступает дорогу пешеходам, которые переходят или вступили на проезжую часть.', "Tartibga solinmaydigan o'tish joyida haydovchi kesib o'tayotgan yoki qatnov qismiga chiqqan piyodalarga yo'l beradi.", 'mk:zebra')
q(T, 'Слепой пешеход с белой тростью переходит дорогу. Что делать?', "Oq hassali ko'zi ojiz piyoda yo'lni kesib o'tyapti. Nima qilish kerak?",
  [('Объехать его', 'Uni aylanib o\'tish'), ('Снизить скорость или остановиться и пропустить', "Tezlikni pasaytirish yoki to'xtab, o'tkazib yuborish"), ('Посигналить', 'Signal chalish')], 1,
  'Водитель обязан пропустить слепого пешехода с белой тростью в любом месте.', "Haydovchi oq hassali ko'zi ojiz piyodani istalgan joyda o'tkazib yuborishi shart.")
q(T, 'Автобус стоит на остановке, из него выходят люди. Что делать?', "Avtobus bekatda turibdi, undan odamlar tushyapti. Nima qilish kerak?",
  [('Объехать на прежней скорости', 'Avvalgi tezlikda aylanib o\'tish'), ('Снизить скорость и быть готовым пропустить пешеходов', "Tezlikni pasaytirish va piyodalarni o'tkazishga tayyor turish"), ('Посигналить', 'Signal chalish')], 1,
  'Объезжая остановившийся на остановке автобус, нужно снизить скорость и пропустить пешеходов, которые идут к нему или от него.', "Bekatda turgan avtobusni aylanib o'tishda tezlikni pasaytirib, unga borayotgan yoki undan kelayotgan piyodalarni o'tkazish kerak.")
q(T, 'Автобус с детьми остановился с включённой аварийной сигнализацией. Что делать?', "Bolalar bilan maktab avtobusi to'xtab, avariya signalini yoqdi. Nima qilish kerak?",
  [('Объехать на прежней скорости', 'Avvalgi tezlikda aylanib o\'tish'), ('Снизить скорость, при необходимости остановиться и пропустить детей', "Tezlikni pasaytirish, zarur bo'lsa to'xtab, bolalarni o'tkazish"), ('Посигналить', 'Signal chalish')], 1,
  'Около ТС, перевозящего детей, остановившегося с включённой аварийной сигнализацией, водитель снижает скорость и при необходимости останавливается, чтобы пропустить детей.', "Avariya signalizatsiyasini yoqib to'xtagan, bolalarni tashiyotgan TV yonida haydovchi tezlikni pasaytiradi va zarur bo'lsa bolalarni o'tkazish uchun to'xtaydi.")
q(T, 'Когда запрещено въезжать на железнодорожный переезд?', "Temir yo'l kesishmasiga qachon kirish taqiqlanadi?",
  [('Когда шлагбаум закрыт или начинает закрываться', "Shlagbaum yopiq yoki yopila boshlaganda"), ('Только при красном сигнале', 'Faqat qizil signalda'), ('Только ночью', 'Faqat kechasi')], 0,
  'Въезд запрещён при закрытом или закрывающемся шлагбауме, при запрещающем сигнале светофора или дежурного, при заторе за переездом и если в пределах видимости приближается поезд.', "Shlagbaum yopiq yoki yopilayotganda, svetofor yoki navbatchining taqiqlovchi signalida, kesishmadan keyin tirbandlik bo'lsa va ko'rinish chegarasida poyezd yaqinlashayotgan bo'lsa, kirish taqiqlanadi.", 'sign:1.1', 'п. 118')
q(T, 'Можно ли въехать на переезд, если за ним образовалась пробка?', "Kesishmadan keyin tirbandlik bo'lsa, unga kirish mumkinmi?",
  [('Можно, если шлагбаум открыт', "Shlagbaum ochiq bo'lsa, mumkin"), ('Нельзя', 'Mumkin emas'), ('Можно, если поезда не видно', "Poyezd ko'rinmasa, mumkin")], 1,
  'Въезжать на переезд запрещено, если за ним затор и вам придётся остановиться на путях.', "Kesishmadan keyin tirbandlik bo'lsa va relsda to'xtab qolishingizga to'g'ri kelsa, kirish taqiqlanadi.", None, 'п. 118')
q(T, 'Где нужно остановиться, если проезд через переезд запрещён, а шлагбаума нет?', "Kesishmadan o'tish taqiqlangan, shlagbaum yo'q. Qayerda to'xtash kerak?",
  [('Не ближе 5 м до первого рельса', 'Birinchi relsdan 5 m dan yaqin emas'), ('Не ближе 10 м до первого рельса', 'Birinchi relsdan 10 m dan yaqin emas'), ('Не ближе 50 м до переезда', 'Kesishmadan 50 m dan yaqin emas')], 1,
  'Без шлагбаума — не ближе 10 м до ближайшего рельса. Со шлагбаумом — не ближе 5 м до него (или у стоп-линии/знака).', "Shlagbaumsiz — eng yaqin relsdan 10 m dan yaqin emas. Shlagbaum bilan — undan 5 m dan yaqin emas (yoki stop-chiziq/belgi oldida).", None, 'п. 119')
q(T, 'Где нужно остановиться перед закрытым шлагбаумом?', "Yopiq shlagbaum oldida qayerda to'xtash kerak?",
  [('Не ближе 5 м до шлагбаума', 'Shlagbaumdan 5 m dan yaqin emas'), ('Вплотную к шлагбауму', 'Shlagbaumga taqalib'), ('Не ближе 20 м', '20 m dan yaqin emas')], 0,
  'При запрещении движения через переезд остановиться нужно у стоп-линии, знака 2.5 или светофора, а при их отсутствии — не ближе 5 м до шлагбаума.', "Kesishmadan o'tish taqiqlanganda stop-chiziq, 2.5 belgisi yoki svetofor oldida, ular bo'lmasa — shlagbaumdan 5 m dan yaqin emas to'xtash kerak.", 'sign:1.1', 'п. 119')
q(T, 'Машина заглохла на переезде, сдвинуть её не удаётся. На какое расстояние отправить людей навстречу поезду?', "Mashina kesishmada o'chib qoldi, uni siljitib bo'lmayapti. Poyezdga qarshi odamlarni qancha masofaga yuborish kerak?",
  [('100 м', '100 m'), ('500 м', '500 m'), ('1000 м', '1000 m'), ('2000 м', '2000 m')], 2,
  'Нужно высадить людей и отправить двух человек вдоль путей в обе стороны на 1000 м, чтобы подать сигнал остановки машинисту.', "Odamlarni tushirib, mashinistga to'xtash signalini berish uchun ikki kishini relslar bo'ylab ikkala tomonga 1000 m ga yuborish kerak.", None, 'п. 120')
q(T, 'Что означает этот знак?', 'Bu belgi nimani bildiradi?',
  [('Железнодорожный переезд со шлагбаумом', "Shlagbaumli temir yo'l kesishmasi"), ('Железнодорожный переезд без шлагбаума', "Shlagbaumsiz temir yo'l kesishmasi"), ('Тупик', "Berk ko'cha")], 0,
  'Знак 1.1 предупреждает о железнодорожном переезде со шлагбаумом.', "1.1 belgisi shlagbaumli temir yo'l kesishmasi haqida ogohlantiradi.", 'sign:1.1')
q(T, 'Что запрещено на автомагистрали?', 'Avtomagistralda nima taqiqlanadi?',
  [('Движение со скоростью менее 40 км/ч, разворот, задний ход и остановка вне спецплощадок', "40 km/soatdan past tezlikda harakatlanish, qayrilib olish, orqaga yurish va maxsus maydonchalardan tashqarida to'xtash"), ('Обгон', "Quvib o'tish"), ('Включать ближний свет', 'Yaqin yorug\'likni yoqish')], 0,
  'На автомагистралях запрещены ТС со скоростью менее 40 км/ч, пешеходы, разворот через разделительную полосу, задний ход и остановка вне специальных площадок.', "Avtomagistrallarda 40 km/soatdan past tezlikdagi TVlar, piyodalar, ajratuvchi bo'lak orqali qayrilib olish, orqaga yurish va maxsus maydonchalardan tashqarida to'xtash taqiqlanadi.", None, 'п. 121')
q(T, 'Кто имеет преимущество в жилой зоне?', 'Turar joy hududida kim ustun?',
  [('Автомобили', 'Avtomobillar'), ('Пешеходы', 'Piyodalar'), ('Велосипедисты', 'Velosipedchilar')], 1,
  'В жилой зоне пешеходам разрешено ходить и по тротуарам, и по проезжей части, они имеют преимущество, но не должны создавать необоснованных помех.', "Turar joy hududida piyodalar trotuarda ham, qatnov qismida ham yurishi mumkin, ular ustun, lekin asossiz to'siq yaratmasligi kerak.")
q(T, 'Где можно ставить автомобиль в жилой зоне?', "Turar joy hududida avtomobilni qayerga qo'yish mumkin?",
  [('Где угодно', 'Istalgan joyga'), ('Только в специально отведённых местах', "Faqat maxsus ajratilgan joylarga"), ('На газоне', 'Maysazorga')], 1,
  'В жилой зоне стоянка разрешена только в специально отведённых местах. Также запрещены сквозное движение, учебная езда и стоянка с работающим двигателем.', "Turar joy hududida to'xtab turish faqat maxsus ajratilgan joylarda ruxsat etiladi. Shuningdek, o'tib ketish harakati, o'quv haydash va dvigatel ishlab turganda to'xtab turish taqiqlanadi.")

# ───────── СВЕТ, СИГНАЛЫ, БУКСИРОВКА, ПЕРЕВОЗКИ ─────────
T = 'tow'
q(T, 'На каком расстоянии до встречного автомобиля нужно переключить дальний свет на ближний?', "Qarshidagi avtomobilgacha qancha masofada uzoq yorug'likni yaqinga almashtirish kerak?",
  [('Не менее 50 м', 'Kamida 50 m'), ('Не менее 150 м', 'Kamida 150 m'), ('Не менее 300 м', 'Kamida 300 m')], 1,
  'Дальний свет переключают на ближний не менее чем за 150 м до встречного ТС, а также если встречный водитель миганием фар показывает необходимость.', "Uzoq yorug'lik qarshidagi TVgacha kamida 150 m qolganda, shuningdek qarshidagi haydovchi faralarni miltillatib zarurligini ko'rsatsa, yaqinga almashtiriladi.", None, 'п. 135')
q(T, 'Когда разрешено пользоваться звуковым сигналом?', 'Tovush signalidan qachon foydalanish mumkin?',
  [('Чтобы поторопить впереди стоящего', "Oldingini shoshiltirish uchun"), ('Для предупреждения при обгоне вне населённого пункта и для предотвращения ДТП', "Aholi punktidan tashqarida quvib o'tishda ogohlantirish va YTHning oldini olish uchun"), ('Для приветствия', "Salomlashish uchun")], 1,
  'Звуковой сигнал разрешён только для предупреждения об обгоне вне населённых пунктов и когда без него не избежать ДТП.', "Tovush signali faqat aholi punktidan tashqarida quvib o'tish haqida ogohlantirish uchun va usiz YTHdan qochib bo'lmaganda ruxsat etiladi.", None, 'п. 48')
q(T, 'На каком расстоянии от автомобиля ставят знак аварийной остановки в населённом пункте?', "Aholi punktida avariya to'xtash belgisi avtomobildan qancha masofaga qo'yiladi?",
  [('Не менее 5 м', 'Kamida 5 m'), ('Не менее 15 м', 'Kamida 15 m'), ('Не менее 30 м', 'Kamida 30 m'), ('Не менее 50 м', 'Kamida 50 m')], 1,
  'Знак аварийной остановки ставят не ближе 15 м от ТС в населённом пункте и не ближе 30 м вне населённого пункта.', "Avariya to'xtash belgisi aholi punktida TVdan 15 m dan, aholi punktidan tashqarida esa 30 m dan yaqin qo'yilmaydi.", None, 'п. 51')
q(T, 'На каком расстоянии ставят знак аварийной остановки вне населённого пункта?', "Aholi punktidan tashqarida avariya to'xtash belgisi qancha masofaga qo'yiladi?",
  [('Не менее 15 м', 'Kamida 15 m'), ('Не менее 30 м', 'Kamida 30 m'), ('Не менее 100 м', 'Kamida 100 m')], 1,
  'Вне населённого пункта знак ставят не ближе 30 м от ТС.', "Aholi punktidan tashqarida belgi TVdan 30 m dan yaqin qo'yilmaydi.", None, 'п. 51')
q(T, 'Вы вынужденно остановились ночью на дороге и выходите из машины. Что надеть?', "Kechasi yo'lda majburan to'xtadingiz va mashinadan chiqyapsiz. Nima kiyish kerak?",
  [('Ничего', 'Hech narsa'), ('Светоотражающий жилет', 'Nur qaytaruvchi jilet'), ('Каску', 'Kaska')], 1,
  'Водитель, вынужденно остановившийся в тёмное время или при плохой видимости, перед выходом на проезжую часть надевает светоотражающий жилет.', "Qorong'i vaqtda yoki yomon ko'rinishda majburan to'xtagan haydovchi qatnov qismiga chiqishdan oldin nur qaytaruvchi jilet kiyadi.", None, 'п. 11')
q(T, 'Какой длины должна быть гибкая сцепка при буксировке?', 'Shatakka olishda egiluvchan bog\'lanish uzunligi qancha bo\'lishi kerak?',
  [('1–2 м', '1–2 m'), ('4–6 м', '4–6 m'), ('8–10 м', '8–10 m')], 1,
  'При гибкой сцепке расстояние между ТС — 4–6 м, при жёсткой — не более 4 м.', "Egiluvchan bog'lanishda TVlar orasidagi masofa — 4–6 m, qattiq bog'lanishda — 4 m dan oshmasligi kerak.", None, 'п. 144')
q(T, 'Какое расстояние между автомобилями при жёсткой сцепке?', 'Qattiq bog\'lanishda avtomobillar orasidagi masofa qancha?',
  [('Не более 4 м', '4 m dan oshmasligi'), ('4–6 м', '4–6 m'), ('Не менее 6 м', 'Kamida 6 m')], 0,
  'При жёсткой сцепке — не более 4 м.', "Qattiq bog'lanishda — 4 m dan oshmasligi kerak.", None, 'п. 144')
q(T, 'В каком случае буксировка запрещена?', 'Qaysi holatda shatakka olish taqiqlanadi?',
  [('Если у буксируемой машины не работает рулевое управление (кроме частичной погрузки)', "Shatakka olinayotgan mashinaning rul boshqaruvi ishlamasa (qisman yuklashdan tashqari)"), ('Днём', 'Kunduzi'), ('В населённом пункте', 'Aholi punktida')], 0,
  'Запрещено буксировать ТС без работающего рулевого (кроме способа частичной погрузки), два и более ТС одновременно, при длине поезда более 20 м и в других случаях.', "Rul boshqaruvi ishlamaydigan TVni (qisman yuklash usulidan tashqari), bir vaqtda ikki va undan ortiq TVni, poyezd uzunligi 20 m dan oshganda va boshqa hollarda shatakka olish taqiqlanadi.", None, 'п. 145')
q(T, 'Можно ли перевозить людей в кузове буксируемого грузовика?', "Shatakka olinayotgan yuk mashinasining kuzovida odam tashish mumkinmi?",
  [('Можно', 'Mumkin'), ('Запрещено', 'Taqiqlangan'), ('Только при жёсткой сцепке', "Faqat qattiq bog'lanishda")], 1,
  'Людей в буксируемом автобусе, троллейбусе и в кузове буксируемого грузовика перевозить запрещено.', "Shatakka olinayotgan avtobus, trolleybus va yuk mashinasi kuzovida odam tashish taqiqlanadi.", None, 'п. 143')
q(T, 'Какой максимальной высоты может быть груз в багажнике (на крыше) легкового автомобиля?', "Yengil avtomobil bagajnigida (tomida) yuk balandligi ko'pi bilan qancha bo'lishi mumkin?",
  [('0,5 м', '0,5 m'), ('1 м', '1 m'), ('1,5 м', '1,5 m')], 1,
  'Высота груза на легковом автомобиле — не более 1 м, выступ за габарит — не более 0,5 м.', "Yengil avtomobildagi yuk balandligi — 1 m dan, gabaritdan chiqishi — 0,5 m dan oshmasligi kerak.", None, 'п. 162')
q(T, 'Когда груз, выступающий за габариты, нужно обозначать знаком «Крупногабаритный груз»?', "Gabaritdan chiqib turgan yukni qachon «Katta gabaritli yuk» belgisi bilan belgilash kerak?",
  [('Если выступает спереди или сзади более чем на 1 м или сбоку более чем на 0,4 м', "Old yoki orqadan 1 m dan, yon tomondan 0,4 m dan ko'proq chiqib tursa"), ('Всегда', 'Har doim'), ('Только ночью', 'Faqat kechasi')], 0,
  'Груз, выступающий спереди или сзади более чем на 1 м, а сбоку более чем на 0,4 м, обозначается опознавательным знаком.', "Old yoki orqadan 1 m dan, yondan 0,4 m dan ortiq chiqib turgan yuk tanib olish belgisi bilan belgilanadi.", None, 'п. 163')
q(T, 'Какой стаж нужен водителю грузовика, чтобы перевозить людей в кузове?', "Kuzovda odam tashish uchun yuk mashinasi haydovchisiga qancha staj kerak?",
  [('1 год', '1 yil'), ('2 года', '2 yil'), ('3 года', '3 yil'), ('5 лет', '5 yil')], 2,
  'Перевозить людей в кузове может водитель категории «C» со стажем более 3 лет. Если пассажиров больше 8 — нужна категория «D».', "Kuzovda odamlarni «C» toifali, 3 yildan ortiq stajga ega haydovchi tashiy oladi. Yo'lovchilar 8 tadan ko'p bo'lsa — «D» toifasi kerak.", None, 'п. 152')
q(T, 'Можно ли перевозить детей в кузове грузового автомобиля?', "Yuk avtomobili kuzovida bolalarni tashish mumkinmi?",
  [('Можно, если борт высокий', "Bort baland bo'lsa, mumkin"), ('Запрещено', 'Taqiqlangan'), ('Можно со взрослым', 'Kattalar bilan mumkin')], 1,
  'Перевозить детей в кузове грузовика запрещено.', "Yuk mashinasi kuzovida bolalarni tashish taqiqlanadi.", None, 'п. 159')
q(T, 'Когда разрешено включать противотуманные фары и прожекторы?', "Tumanga qarshi faralar va projektorlarni qachon yoqish mumkin?",
  [('Всегда', 'Har doim'), ('Вне населённых пунктов при отсутствии встречных', "Aholi punktidan tashqarida qarshidagi transport bo'lmaganda"), ('Только в городе', 'Faqat shaharda')], 1,
  'Прожекторы и противотуманные фары разрешено использовать вне населённых пунктов при отсутствии встречных ТС.', "Projektorlar va tumanga qarshi faralardan aholi punktlaridan tashqarida qarshidagi TV bo'lmaganda foydalanish mumkin.", None, 'п. 139')
