# -*- coding: utf-8 -*-
# Каталог знаков, которые рисует движок (id → группа, название RU/UZ, смысл RU/UZ).
# Номера и названия — по приложению 1 к ПДД РУз (пост. КМ №172 от 12.04.2022).
S = {
 # предупреждающие
 '1.1':   ('warn', 'Железнодорожный переезд со шлагбаумом', "Shlagbaumli temir yo'l kesishmasi"),
 '1.6':   ('warn', 'Пересечение равнозначных дорог', "Teng ahamiyatli yo'llar kesishmasi"),
 '1.7':   ('warn', 'Пересечение с круговым движением', 'Aylanma harakatli kesishma'),
 '1.8':   ('warn', 'Светофорное регулирование', 'Svetofor bilan tartibga solish'),
 '1.11.1':('warn', 'Опасный поворот направо', "O'ngga xavfli burilish"),
 '1.11.2':('warn', 'Опасный поворот налево', 'Chapga xavfli burilish'),
 '1.18.1':('warn', 'Сужение дороги', "Yo'lning torayishi"),
 '1.19':  ('warn', 'Двустороннее движение', 'Ikki tomonlama harakat'),
 '1.30':  ('warn', 'Прочие опасности', 'Boshqa xavflar'),
 '1.31':  ('warn', 'Искусственная неровность', "Sun'iy notekislik"),
 # приоритета
 '2.1':   ('prio', 'Главная дорога', "Asosiy yo'l"),
 '2.2':   ('prio', 'Конец главной дороги', "Asosiy yo'lning oxiri"),
 '2.3.1': ('prio', 'Пересечение со второстепенной дорогой', "Ikkinchi darajali yo'l bilan kesishma"),
 '2.4':   ('prio', 'Уступите дорогу', "Yo'l bering"),
 '2.5':   ('prio', 'Движение без остановки запрещено', "To'xtamasdan harakatlanish taqiqlangan"),
 # запрещающие
 '3.1':   ('proh', 'Въезд запрещён', 'Kirish taqiqlangan'),
 '3.2':   ('proh', 'Движение запрещено', 'Harakatlanish taqiqlangan'),
 '3.11':  ('proh', 'Ограничение массы', 'Vazn cheklangan'),
 '3.13':  ('proh', 'Ограничение высоты', 'Balandlik cheklangan'),
 '3.18.1':('proh', 'Поворот направо запрещён', "O'ngga burilish taqiqlangan"),
 '3.18.2':('proh', 'Поворот налево запрещён', 'Chapga burilish taqiqlangan'),
 '3.19':  ('proh', 'Разворот запрещён', 'Qayrilib olish taqiqlangan'),
 '3.20':  ('proh', 'Обгон запрещён', "Quvib o'tish taqiqlangan"),
 '3.21':  ('proh', 'Конец зоны запрещения обгона', "Quvib o'tish taqiqlangan hududning oxiri"),
 '3.24':  ('proh', 'Ограничение максимальной скорости', 'Eng yuqori tezlik cheklangan'),
 '3.25':  ('proh', 'Конец зоны ограничения максимальной скорости', 'Eng yuqori tezlik cheklangan hududning oxiri'),
 '3.27':  ('proh', 'Остановка запрещена', "To'xtash taqiqlangan"),
 '3.28':  ('proh', 'Стоянка запрещена', "To'xtab turish taqiqlangan"),
 '3.31':  ('proh', 'Конец зоны всех ограничений', 'Barcha cheklovlar hududining oxiri'),
 # предписывающие
 '4.1.1': ('mand', 'Движение прямо', "To'g'riga harakatlanish"),
 '4.1.2': ('mand', 'Движение направо', "O'ngga harakatlanish"),
 '4.1.3': ('mand', 'Движение налево', 'Chapga harakatlanish'),
 '4.1.4': ('mand', 'Движение прямо или направо', "To'g'riga yoki o'ngga harakatlanish"),
 '4.1.5': ('mand', 'Движение прямо или налево', "To'g'riga yoki chapga harakatlanish"),
 '4.1.6': ('mand', 'Движение направо или налево', "O'ngga yoki chapga harakatlanish"),
 '4.2.1': ('mand', 'Объезд препятствия слева', "To'siqni chapdan aylanib o'tish"),
 '4.2.2': ('mand', 'Объезд препятствия справа', "To'siqni o'ngdan aylanib o'tish"),
 '4.3':   ('mand', 'Круговое движение', 'Aylanma harakat'),
 '4.7':   ('mand', 'Ограничение минимальной скорости', 'Eng kam tezlik cheklangan'),
 # информационные
 '5.5':   ('info', 'Дорога с односторонним движением', "Bir tomonlama harakatlanadigan yo'l"),
 '5.6':   ('info', 'Конец дороги с односторонним движением', "Bir tomonlama harakatlanadigan yo'lning oxiri"),
 '5.11.1':('info', 'Место для разворота', 'Qayrilib olish joyi'),
 '5.15':  ('info', 'Место стоянки', "To'xtab turish joyi"),
 '5.18':  ('info', 'Рекомендуемая скорость', 'Tavsiya etilgan tezlik'),
 '5.19.1':('info', 'Тупик', "Berk ko'cha"),
 '5.22':  ('info', 'Начало населённого пункта', 'Aholi punktining boshlanishi'),
 '5.23':  ('info', 'Конец населённого пункта', 'Aholi punktining oxiri'),
}
GROUP = {
 'warn': ('Предупреждающие знаки', 'Ogohlantiruvchi belgilar'),
 'prio': ('Знаки приоритета', 'Imtiyoz belgilari'),
 'proh': ('Запрещающие знаки', 'Taqiqlovchi belgilar'),
 'mand': ('Предписывающие знаки', 'Buyuruvchi belgilar'),
 'info': ('Информационно-указательные знаки', 'Axborot-ishora belgilari'),
}
