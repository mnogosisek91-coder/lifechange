
(function(){
  var B='assets/pet/';
  var HI='<img class="pt-heat" src="data:image/webp;base64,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Zw1d+BJBSN5H3458PZPzzErFVdj2k9ALVMHVvdvworUgaWPKW5Bdno6kuf8X6TWzWjYQWvIqciHmd+g0cxBbzNfamp3UR2lDkjx7aAe3rDVHp1yI0Sf00o3Cu22qpZC7jT0C8tVMn+++0cAAaAHJzq36RnYzWxsWRnFH2strQmtAyQF82NqxWaIr+Wpt45A4acheSi9/bRYAhfexddp79Dc9qvsN1zG5Mz6adJKfDBxuNgAAQzJQQX8WAAAAABZ/anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFllqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjIzNjY5MzBlLTg5ZjUtNDgxZS04N2MwLWRlYjc1NzVlYzdhYwAAAAOUanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuWp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNo19RBeX+OspnXIkQMcbjZyQAAAG1jYm9yo2lkYzpmb3JtYXRqaW1hZ2Uvd2VicGppbnN0YW5jZUlEeCx4bXA6aWlkOmU3NzEyYWM5LWY0OGItNGRkMS1hZGU1LTkzNjhhN2RjZWVkMWxyZWxhdGlvbnNoaXBocGFyZW50T2YAAAHianVtYgAAAEFqdW1kY2JvcgARABCAAACqADibcRNjMnBhLmFjdGlvbnMudjIAAAAAGGMyc2jFlYbj2bj+/6ILws7rg25hAAABmWNib3KiZ2FjdGlvbnOComZhY3Rpb25rYzJwYS5vcGVuZWRqcGFyYW1ldGVyc6FraW5ncmVkaWVudHOBomN1cmx4LXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaW5ncmVkaWVudC52M2RoYXNoWCDhci2hC089rusX+rtIHqiekg9nkd6J5i0ABvuBoGQYGqRmYWN0aW9ueB1jb20uYW50aHJvcGljLmNsYXVkZS5wcm92aWRlZGpwYXJhbWV0ZXJzoXgfY29tLmFudGhyb3BpYy5vcmlnaW4tY29uZmlkZW5jZWd1bmtub3dua2Rlc2NyaXB0aW9ueGZDbGF1ZGUgcHJvdmlkZWQgdGhpcyBmaWxlIGF0IHRoZSByZXF1ZXN0IG9mIGEgdXNlciBhbmQgbWF5IGhhdmUgY3JlYXRlZCBvciBtb2RpZmllZCB0aGUgZmlsZSBjb250ZW50cy5tc29mdHdhcmVBZ2VudKFkbmFtZWZDbGF1ZGVyYWxsQWN0aW9uc0luY2x1ZGVk9QAAAMhqdW1iAAAAQGp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuaGFzaC5kYXRhAAAAABhjMnNo9Y4fKBqAgzaWHmzYfvMD1wAAAIBjYm9ypWNhbGdmc2hhMjU2Y3BhZEwAAAAAAAAAAAAAAABkaGFzaFggzPUoJo+UzM9uDhTQrKObaN2YgLW10Ewd8hDPFHRAx6BkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQZDsRmbGVuZ3RoGRaHAAACPmp1bWIAAAAnanVtZGMyY2wAEQAQgAAAqgA4m3EDYzJwYS5jbGFpbS52MgAAAAIPY2JvcqVjYWxnZnNoYTI1NmlzaWduYXR1cmV4TXNlbGYjanVtYmY9L2MycGEvdXJuOmMycGE6MjM2NjkzMGUtODlmNS00ODFlLTg3YzAtZGViNzU3NWVjN2FjL2MycGEuc2lnbmF0dXJlamluc3RhbmNlSUR4LHhtcDppaWQ6ZmJiOWRmZDktMjE4Ni00OWQ0LTlmOGItNGY0N2MyYmNiZTQzcmNyZWF0ZWRfYXNzZXJ0aW9uc4OiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIOFyLaELTz2u6xf6u0geqJ6SD2eR3onmLQAG+4GgZBgaomN1cmx4KnNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuYWN0aW9ucy52MmRoYXNoWCDeuaJ5p+EJLN4+r1v+CCx2zp/ey3H3sNNBBQhX7vJvY6JjdXJseClzZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmhhc2guZGF0YWRoYXNoWCBi//0doKrKQuFuZhNZzChygKXalfqNQce1v/FgaiytzXRjbGFpbV9nZW5lcmF0b3JfaW5mb6NkbmFtZW9BbnRocm9waWMgRmlsZXNndmVyc2lvbmUxLjAuMGtzcGVjVmVyc2lvbmUyLjQuMAAAEDhqdW1iAAAAKGp1bWRjMmNzABEAEIAAAKoAOJtxA2MycGEuc2lnbmF0dXJlAAAAEAhjYm9y0oRZAhKiASYYIVkCCjCCAgYwggGNoAMCAQICFEDloAruwjnQvriD+gZCBT1nVRMAMAoGCCqGSM49BAMDMEkxFzAVBgNVBAoTDkFudGhyb3BpYywgUEJDMS4wLAYDVQQDEyVBbnRocm9waWMgQ29udGVudCBDcmVkZW50aWFscyBSb290IENBMB4XDTI2MDgwNzE4NDM1NloXDTI4MDgwNjE5NDM1NlowRDEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxKTAnBgNVBAMTIEFudGhyb3BpYyBDbGF1ZGUgQ29udGVudCBTaWduaW5nMFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEmHoKa8tQGAUU1TS9QqU5W0Tp2N3XsvlK7BfQt6YWKwEzd2R3/dzKPEUDdCjlLjp9fT+KFjRVnuZ9v0oXvTe3k6NYMFYwDgYDVR0PAQH/BAQDAgeAMBUGA1UdJQQOMAwGCisGAQQBg+heAgEwDAYDVR0TAQH/BAIwADAfBgNVHSMEGDAWgBTOUeIEgU5kWyP448TPmj6cwddcwjAKBggqhkjOPQQDAwNnADBkAjAxcx0UngF60stVjs5G4T2eiptsBk5mf9oCtfJPAUBl8qs/PEXa8+gk1/X5QJ2DVcYCMHBfXN31YapiSqYvlIWrDVDJKOvXMl+kkz37Wt0PBI8sw486Mq6JeOhT+lRR4b1HCaFjcGFkWQ2eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9lhAf9z0p/RU+JgdhxvvaBRE2AgT+mIiYcwGsWC0FZy50NdRUYl+gdPcZdS+Oqe6VJz85h1uDfRUk5zhvS0WPsoK8gA=" alt="Тепло">';
  var PET={"heat": "pet-heat.caa69889.webp", "egg": "pet-egg.34aa1b68.webp", "egg2": "pet-egg2.fc0ce43b.webp", "floor": "pet-floor.431ac720.webp", "s3": {"violet": "pet-s3-violet.125a6a03.webp", "red": "pet-s3-red.f48bfd22.webp", "orange": "pet-s3-orange.618df16a.webp", "gold": "pet-s3-gold.c16ad5d4.webp", "green": "pet-s3-green.5d4dafde.webp", "teal": "pet-s3-teal.3e746358.webp", "blue": "pet-s3-blue.a9912fa0.webp", "pink": "pet-s3-pink.df1af12e.webp"}, "s4": {"violet": "pet-s4-violet.05b4f443.webp", "red": "pet-s4-red.6f097bcc.webp", "orange": "pet-s4-orange.d1583606.webp", "gold": "pet-s4-gold.af4d358f.webp", "green": "pet-s4-green.cb14433c.webp", "teal": "pet-s4-teal.46c45c49.webp", "blue": "pet-s4-blue.5e923ca2.webp", "pink": "pet-s4-pink.bdf52cda.webp"}, "s5": {"violet": "pet-s5-violet.26d32078.webp", "red": "pet-s5-red.ca20f4bf.webp", "orange": "pet-s5-orange.fa0e7d3b.webp", "gold": "pet-s5-gold.eba847b0.webp", "green": "pet-s5-green.127bad33.webp", "teal": "pet-s5-teal.79361266.webp", "blue": "pet-s5-blue.8b75fdb5.webp", "pink": "pet-s5-pink.ad0b2e14.webp"}, "s6": {"violet": "pet-s6-violet-v2.5ec4ab1d.webp", "red": "pet-s6-red-v2.0bfa8455.webp", "orange": "pet-s6-orange-v2.24f728ab.webp", "gold": "pet-s6-gold-v2.cdebf294.webp", "green": "pet-s6-green-v2.5520c036.webp", "teal": "pet-s6-teal-v2.9f1f7ecf.webp", "blue": "pet-s6-blue-v2.60f5f913.webp", "pink": "pet-s6-pink-v2.cffe9d17.webp"}};
  var STN=['Яйцо','Яйцо с трещинами','Малыш','Подросток','Взрослый','Легендарный'];
  var COLORS={violet:['Фиолетовый','#5a55b8'],red:['Красный','#c8455a'],orange:['Оранжевый','#c9743a'],gold:['Золотой','#b59a35'],green:['Зелёный','#2f9a5f'],teal:['Бирюзовый','#2a9a9a'],blue:['Синий','#3f7ab8'],pink:['Розовый','#b04aa0']};
  var TRAITS={fighter:['dumbbell','Боец',['Сегодня вперёд!','Тренировка? Я готов!','Сила в привычках.']],sage:['books','Мудрец',['Расскажи, что прочитал.','Знание греет лучше огня.','Одна страница в день.']],guardian:['shield','Страж',['Я рядом, ты справишься.','Каждый день без срыва это победа.','Береги себя.']],dreamer:['moon','Созерцатель',['Вдох. Выдох. Всё хорошо.','Тише, прислушайся.','Ты уже молодец.']]};
  var BASIC_LINES=['Привет! Я рядом.','Каждый шаг делает меня сильнее.','Сделаем сегодня что-то хорошее?'];
  var A={3:{ex:48.9,ey:28.3,ed:17.5,hs:2.5,hat:0.72,neck:1.0,ar:520/389,w:44,b:23},4:{ex:49.5,ey:23.5,ed:6.8,hs:3.9,hat:0.85,neck:2.1,ar:640/338,w:66,b:24},5:{ex:49.7,ey:27,ed:5.1,hs:4.2,hat:0.92,neck:2.2,ar:760/357,w:84,b:24},6:{ex:50.1,ey:27,ed:5.1,hs:4.2,hat:0.92,neck:2.2,ar:760/359,w:84,b:24}};
  var SKA={sk_gold:{ex:50.0,ey:24.78,ed:5.23,hs:4.2,hat:0.92,neck:2.2,ar:1.9852,w:79,b:26.28},sk_cosmic:{ex:49.96,ey:26.19,ed:5.45,hs:4.2,hat:0.92,neck:2.2,ar:2.0397,w:79,b:29.42},sk_obs:{ex:50.0,ey:26.44,ed:5.46,hs:4.2,hat:0.92,neck:2.2,ar:1.9938,w:79,b:28.85},sk_frost:{ex:49.88,ey:26.48,ed:5.77,hs:4.2,hat:0.92,neck:2.2,ar:2.0463,w:79,b:29.57},sk_clock:{ex:50.08,ey:25.75,ed:5.45,hs:4.2,hat:0.92,neck:2.2,ar:2.0157,w:79,b:29.02}};
  var SKF={sk_cosmic:"pet-sk-cosmic.c83595eb.webp",sk_obs:"pet-sk-obs.590d54f2.webp",sk_frost:"pet-sk-frost.249018e0.webp",sk_clock:"pet-sk-clock.edbe6f1b.webp"};
  var SKT={sk_gold:"pet-skt-gold.52b41a80.webp",sk_cosmic:"pet-skt-cosmic.ab9d8c4e.webp",sk_obs:"pet-skt-obs.574628d7.webp",sk_frost:"pet-skt-frost.cf90aba0.webp",sk_clock:"pet-skt-clock.5b50fed0.webp"};
  var META={
    sk_gold:{n:'Золотой король',sk:1},sk_cosmic:{n:'Космический страж',sk:1},sk_obs:{n:'Обсидиан',sk:1},sk_frost:{n:'Лунный лёд',sk:1},sk_clock:{n:'Часовой',sk:1},
    wiz:{n:'Колпак звездочёта',f:'pet-item-wiz.6b74d656.webp',iar:1.1519,ff:'pet-itemf-wiz.d93994c7.webp',iarf:1.1497},
    crown:{n:'Корона искр',f:'pet-item-crown.3f4358bc.webp',iar:1.7059,ff:'pet-itemf-crown.4771dd2c.webp',iarf:1.5},
    sun:{n:'Очки драконьего взора',f:'pet-item-dglass.bf8320a1.webp',iar:2.7778,wm:1.38,yc:0.6,ff:'pet-itemf-sun.d5c495f4.webp',iarf:2.3974},
    medal:{n:'Медаль серии',f:'pet-item-medal.f00ff6eb.webp',iar:0.5989,ff:'pet-itemf-medal.d97efa60.webp',iarf:0.5437},
    marble:{n:'Мрамор',fl:'none',def:1},
    basic:{n:'Базовый',bg:'',def:1},
    mount:{n:'Горы на рассвете',bg:'pet-bg-mount.0aaba205.webp'},
    space:{n:'Космос',bg:'pet-bg-space.b00a57ad.webp'},
    forest:{n:'Ночной лес',bg:'pet-bg-forest.862f9310.webp'},
    temple:{n:'Храм при луне',bg:'pet-bg-temple.224fe3ac.webp'}};
  var GEM='<img class="ic" src="'+B+'ic-gem.3cc672d8.webp" alt="">';
  var VARS={}, PVV={};
  function isF(k){return VARS[k]==='f'&&!!(META[k]&&META[k].ff)}
  var S=null, tab='bg', lastVis=0, synced=false, pick='violet';
  function $(i){return document.getElementById(i)}
  function IC(n){return '<svg class="ic" aria-hidden="true"><use href="#i-'+n+'"/></svg>'}
  function esc(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function isUser(){try{return typeof user!=='undefined'&&!!user}catch(e){return false}}
  function adm(){try{return typeof isAdmin!=='undefined'&&!!isAdmin}catch(e){return false}}
  function vis(st){if(!st)return 1;if(st.hatched)return Math.max(3,st.stage);return st.stage>=2?2:1}
  var SKBON={sk_gold:[5,5,5],sk_obs:[12,18,4,'Каменная кожа','Закалка'],sk_frost:[8,10,10,'Лунная стужа','Иней'],sk_cosmic:[8,6,18,'Звёздопад','Притяжение'],sk_clock:[10,10,10,'Остановка времени','Перемотка']};
  function skinOf(st){var k=st&&st.equipped&&st.equipped.skin;return SKA[k]?k:'sk_gold'}
  function imgOf(st){var v=vis(st);if(v===1)return B+PET.egg;if(v===2)return B+PET.egg2;if(v===6&&SKF[skinOf(st)])return B+SKF[skinOf(st)];return B+PET['s'+v][(st&&st.color&&PET.s3[st.color])?st.color:'violet']}
  var ERR={max_heat:'Тепла уже достаточно для взрослого дракона.',too_much_heat:'Это больше, чем нужно до взрослого. Выбери меньше.',bad_amount:'Не получилось. Попробуй ещё раз.',not_enough_gems:'Не хватает самоцветов.',bad_name:'Имя не подходит: 2–16 букв или цифр, без грубых слов и без смеси латиницы и кириллицы.',name_cooldown:'Имя можно менять только за самоцветы.',same_name:'Это имя уже стоит.',stage_too_low:'Это откроется на следующем этапе дракона.',already_owned:'Эта вещь уже у тебя есть.',not_owned:'Сначала купи эту вещь.',not_for_sale:'Эта вещь не продаётся.',rate_limit:'Слишком много покупок подряд. Подожди минуту.',bonus_claimed:'Бонус за сегодня уже получен.',bonus_not_ready:'Сначала сдай отчёт сегодня.',already_hatched:'Дракон уже вылупился.',not_hatched:'Сначала вылупи дракона.',bad_color:'Выбери цвет из списка.',not_admin:'Только для админа.',bad_item:'Такой вещи нет.',bad_slot:'Такой вещи нет.'};
  try{Object.assign(ERRMAP,{gems_negative:'Нельзя списать больше, чем есть на балансе.'})}catch(e){}
  function perr(e){var m=String((e&&(e.message||e.error_description))||e||'');for(var k in ERR)if(m.indexOf(k)>=0)return ERR[k];try{return errMsg(e)}catch(x){return 'Не получилось. Попробуй ещё раз.'}}
  function toast(m){var t=$('petToast');if(!t)return;t.textContent=m;t.classList.add('pt-on');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('pt-on')},2400)}
  function openM(id){var m=$(id);if(m)m.classList.add('pt-on')}
  window.petCloseM=function(id){var m=$(id);if(m)m.classList.remove('pt-on')};
  function flash(){var f=$('petFlash');f.classList.remove('pt-go');void f.offsetWidth;f.classList.add('pt-go')}
  function burst(){var st=$('petStage');for(var i=0;i<16;i++){var p=document.createElement('div');p.className='pt-pt';p.style.left='50%';p.style.top='52%';var an=Math.random()*6.28,r=60+Math.random()*90;p.style.setProperty('--x',Math.cos(an)*r+'px');p.style.setProperty('--y',Math.sin(an)*r+'px');st.appendChild(p);(function(q){setTimeout(function(){q.remove()},1500)})(p)}}
  function fmt(n){try{return Number(n).toLocaleString('ru-RU')}catch(e){return String(n)}}

  function render(){
    var st=S, v=vis(st), a=v===6?SKA[skinOf(st)]:A[v], dw=$('petWrap');
    if(!dw)return;
    $('petGemsN').textContent=fmt(st?st.gems:0);
    $('petImg').src=imgOf(st);
    var eq=(st&&st.equipped)||{};
    var bg=META[eq.bg]||META.basic;
    if(bg.bg){$('petBg').src=B+bg.bg;$('petBg').style.display='block';$('petStars').style.display='none'}else{$('petBg').removeAttribute('src');$('petBg').style.display='none';$('petStars').style.display=''}
    var fl=META[eq.floor]||META.marble, fi=$('petFloor');fi.src=B+PET.floor;fi.style.filter=fl.fl||'none';fi.style.opacity=v<3?0:1;
    var sleepy=st&&(st.mood==='sad'||st.mood==='sleepy');
    dw.className='pt-dwrap'+(v<3?' pt-egg':'')+(sleepy?' pt-sleepy':'');
    if(v<3){dw.style.width='42%';dw.style.bottom='5%'}else{dw.style.width=a.w+'%';dw.style.bottom=(v===6?a.b:a.b+(v<5?5:7))+'%'}
    var box=$('petItems');box.innerHTML='';
    if(v>=3){['head','face','neck'].forEach(function(sl){var k=eq[sl],it=META[k];if(!k||!it||!it.f)return;var d=document.createElement('img');d.className='pt-it';d.src=B+(isF(k)?it.ff:it.f);d.alt='';
      var ed=a.ed,ar=a.ar,ia=isF(k)?it.iarf:it.iar,w,top,hg;
      if(sl==='head'){w=a.hs*ed*(k==='crown'?(v>=5?0.56:0.8):(v===3?1.1:1.25));hg=w*ar/ia;top=a.ey-a.hat*ed*ar-hg+hg*(k==='crown'?0.12:0.2)}
      else if(sl==='face'){w=ed*(v===3?2.25:2.55)*(it.wm||1);hg=w*ar/ia;top=a.ey-hg*(it.yc||0.5)}
      else{w=ed*(k==='medal'?(v===3?1.3:1.6):(v===3?2.0:2.4));hg=w*ar/ia;top=a.ey+a.neck*ed*ar-(k==='medal'?hg*0.05:hg*0.3)}
      d.style.left=a.ex+'%';d.style.width=w+'%';d.style.top=top+'%';box.appendChild(d)})}
    // тексты
    var hatched=st&&st.hatched;
    $('petName').textContent=!st?'Твоё яйцо':hatched?st.name:(v===1?'Яйцо греется…':(st.can_hatch?'Яйцо готово!':'Скорлупа трескается…'));
    var tr=hatched&&st.trait&&TRAITS[st.trait];
    $('petTrait').style.display=tr?'':'none';if(tr)$('petTrait').innerHTML=IC(tr[0])+' '+tr[1];
    $('petStg').innerHTML=st?('Этап '+v+' из 6 · '+STN[v-1]+' · серия '+st.streak+' дн. '+IC('fire')):'Войди, чтобы получить своё драконье яйцо.';
    var p=0,t='';
    if(!st){t='Яйцо ждёт тебя.'}
    else if(!hatched&&st.can_hatch){p=100;t='Скорлупа трескается. Пора вылупляться!'}
    else if(st.stage>=6){p=100;t='Максимальный этап. Легенда!'}
    else if(st.stage>=5&&hatched){var ld=st.legend_days||300,rd=st.report_days||0;p=Math.min(100,Math.round(rd/ld*100));t='Дней с отчётами '+rd+' / '+ld+' до этапа «Легендарный»'}
    else if(st.stage_to){var lo=st.stage_from,hi=st.stage_to;p=Math.max(0,Math.min(100,Math.round((st.heat-lo)/(hi-lo)*100)));t=HI+' Тепло '+st.heat+' / '+hi+' до этапа «'+STN[Math.min(5,st.stage)]+'»'}
    $('petBarI').style.width=p+'%';$('petBarT').innerHTML=t;
    $('petToday').innerHTML=st?('Сегодня: '+HI+' +'+st.heat_today+' тепла из 13'):'';
    renderHeatBuy();
    $('petHatchBtn').style.display=(st&&!hatched&&st.can_hatch)?'':'none';
    (function(){var gs=$('petGuardSub'),gb=$('petGuardBtn'),ok=!!(st&&hatched);if(gs)gs.textContent=ok?'Защищай логово и расти вместе с драконом':'Откроется, когда дракон вылупится';if(gb)gb.style.opacity=ok?'':'.55'})();
    // бонус
    var bo=$('petBonus'),b=st&&st.bonus;
    if(!hatched||!b){bo.innerHTML=hatched?'':'<p class="pt-note">После вылупления дракон будет дарить искры каждый день, когда ты сдаёшь отчёт.</p>'}
    else if(b.claimed){bo.innerHTML='<p class="pt-note">Бонус дракона за сегодня получен: +'+b.amount+' '+IC('bolt')+'</p>'}
    else if(b.ready){bo.innerHTML='<button type="button" class="pt-g pt-gold pt-pulse" onclick="petBonus()">'+IC('gift')+' Забрать бонус +'+b.amount+' '+IC('bolt')+'</button>'}
    else{bo.innerHTML='<p class="pt-note">Сдай отчёт сегодня, и дракон подарит +'+b.amount+' '+IC('bolt')+'</p>'}
    // имя
    $('petRenRow').style.display=hatched?'flex':'none';
    if(hatched){$('petRenBtn').disabled=false;$('petRenN').textContent=(typeof isAdmin!=='undefined'&&isAdmin)?'':'Стоит 1000 самоцветов'}
    // реплика
    var msg;
    if(!st)msg='… тепло… кто-то рядом? …';
    else if(!hatched)msg=v===1?'… тепло… ещё немного …':'Стук-стук! Скоро выйду!';
    else if(st.mood==='sleepy')msg='Я так скучал… Сдашь сегодня отчёт?';
    else if(st.mood==='sad')msg='Я скучал… Зайдёшь завтра снова?';
    else{var arr=tr?tr[2]:BASIC_LINES;msg=arr[(new Date().getDate()+v)%arr.length]}
    $('petBub').textContent=msg;
    $('petAdm').style.display=adm()?'':'none';
    // главная
    var hi2=$('petHomeImg');if(hi2)hi2.src=imgOf(st);
    var ht=$('petHomeTxt');if(ht)ht.textContent=!st?'Получи драконье яйцо и вырасти дракона своими привычками.':hatched?(st.name+' · '+STN[v-1]):STN[v-1];
    renderShop();
  }

  var heatSel=null;
  function heatPacks(){var st=S,left=st.heat_cap-st.heat,p=[25,100,300].filter(function(n){return n<left});p.push(left);return p}
  /* Аккордеон «Купить тепло за самоцветы». Виден всегда, пока есть дракон: взрослому (тепло на потолке) вместо пачек показываем пояснение, а не прячем раздел. */
  function renderHeatBuy(){
    var el=$('petHeat');if(!el)return;
    var st=S;if(!st||!isUser()||st.heat==null||st.heat_cap==null||!st.heat_price){el.style.display='none';el.innerHTML='';return}
    el.style.display='';
    if(!$('petHeatAcc'))el.innerHTML='<details class="pt-hacc" id="petHeatAcc"><summary><span class="pt-hico">'+HI+'</span><span class="pt-htt"><b>Купить тепло</b><small id="petHeatSub"></small></span><i class="pt-hch" aria-hidden="true"></i></summary><div class="pt-hbody" id="petHeatBody"></div></details>';
    if(st.heat>=st.heat_cap){
      $('petHeatSub').textContent='Дракон уже взрослый';
      $('petHeatBody').innerHTML='<p class="pt-note">'+(st.stage>=6?'Дракон легендарный: тепло ему больше не нужно.':'Тепла дракону уже хватает, покупать больше не нужно. До «Легендарного» его ведут дни с отчётами.')+'</p>';
      return}
    $('petHeatSub').textContent='За самоцветы';
    if(!$('petHeatList'))$('petHeatBody').innerHTML='<div class="pt-hinfo"><div id="petHeatRate" class="pt-hrate"></div><div id="petHeatBal" class="pt-note"></div></div><div id="petHeatList" class="pt-hgrid"></div><div id="petHeatSum" class="pt-hsum"></div><button type="button" class="pt-g pt-gold" id="petHeatGo">Купить</button><button type="button" class="pt-g pt-gold" id="petHeatMore" style="display:none" onclick="petGemsInfo()">Пополнить самоцветы</button><p class="pt-note">Тепло ускоряет рост дракона. Облики открываются у взрослого дракона.</p>';
    fillHeat();
  }
  var heatBusy=false;
  function fillHeat(){
    var st=S;if(!st)return;var pr=st.heat_price,gems=st.gems||0,left=st.heat_cap-st.heat,packs=heatPacks();
    if(heatSel==null||packs.indexOf(heatSel)<0||heatSel*pr>gems){heatSel=null;for(var q=0;q<packs.length;q++){if(packs[q]*pr<=gems){heatSel=packs[q];break}}}
    $('petHeatRate').innerHTML='<span class="pt-hln">1'+HI+'</span><span>=</span><span class="pt-hln">'+pr+GEM+'</span>';
    $('petHeatBal').innerHTML='<span>У тебя:</span> '+GEM+' <b>'+fmt(gems)+'</b>';
    var L=$('petHeatList');L.innerHTML='';
    packs.forEach(function(n){var cost=n*pr,poor=cost>gems,b=document.createElement('button');b.type='button';
      b.className='pt-hopt pt-htile'+(heatSel===n?' pt-hsel':'')+(poor?' pt-hpoor':'');b.setAttribute('aria-pressed',heatSel===n);
      b.innerHTML='<span class="pt-hln pt-hbig"><b>+'+fmt(n)+'</b>'+HI+'</span><span class="pt-hln">'+GEM+'<span>'+fmt(cost)+'</span></span>'+(poor?'<small>Не хватает</small>':n===left?'<small>До взрослого</small>':'');
      b.onclick=function(){if(heatBusy)return;if(poor){toast('Не хватает самоцветов.');return}heatSel=n;fillHeat()};
      L.appendChild(b)});
    var go=$('petHeatGo'),more=$('petHeatMore');
    if(heatSel==null){go.style.display='none';more.style.display='';$('petHeatSum').innerHTML=''}
    else{go.style.display='';more.style.display='none';go.disabled=heatBusy;
      $('petHeatSum').innerHTML='<span class="pt-hln">'+fmt(st.heat)+HI+'</span><span>→</span><span class="pt-hln">'+fmt(st.heat+heatSel)+' / '+fmt(st.heat_cap)+'</span>';
      go.innerHTML='<span>Купить</span> · '+GEM+' '+fmt(heatSel*pr);
      go.onclick=function(){var n=heatSel,was=S.heat;if(n==null||heatBusy)return;heatBusy=true;go.disabled=true;
        rpc('pet_buy_heat',{p_n:n}).then(function(r){heatSel=null;setTimeout(function(){heatBusy=false;if($('petHeatGo'))$('petHeatGo').disabled=false},1500); /* пауза: второй тап подряд не купит ещё одну пачку */
          
          r.heat=was+n; /* сервер кладёт в heat размер пачки, а не общее тепло */
          apply(r);toast('Тепло +'+n+'. Дракон растёт!');try{playSound('success')}catch(e){}window.petLoad()
        }).catch(function(e){heatBusy=false;fillHeat();toast(perr(e))})}}
  }
  function renderShop(){
    var g=$('petShop');if(!g)return;
    /* АРХИВ: вещи для дракона (колпак, корона, очки, медаль) сняты с продажи, хранятся в META и в assets/pet/ — выдаются как эксклюзив на праздники. У кого уже есть — вкладка «Вещи» остаётся только для тех, чтобы надеть/снять. */
    var cat=(S&&S.catalog)||[],eq=(S&&S.equipped)||{},v=vis(S);
    var ownAcc=cat.some(function(i){return ['head','face','neck'].indexOf(i.slot)>=0&&i.status==='owned'&&META[i.key]});
    var tbCl=document.querySelector('#petTabs [data-t="cl"]');if(tbCl)tbCl.style.display=ownAcc?'':'none';
    if(!ownAcc&&tab==='cl'){tab='bg';document.querySelectorAll('#petTabs button').forEach(function(b){b.classList.toggle('pt-on',b.dataset.t==='bg')})}
    g.innerHTML='';g.classList.toggle('pt-big',tab!=='cl');
    var slots=tab==='cl'?['head','face','neck']:tab==='bg'?['bg']:tab==='sk'?['skin']:['floor'];
    var list=cat.filter(function(i){return slots.indexOf(i.slot)>=0&&META[i.key]&&(tab!=='cl'||i.status==='owned')});
    if(!S){list=Object.keys(META).filter(function(k){var m=META[k];return tab==='cl'?!!m.f:tab==='bg'?('bg' in m):tab==='sk'?!!m.sk:('fl' in m)}).map(function(k){return {key:k,slot:tab==='cl'?'head':tab==='bg'?'bg':tab==='sk'?'skin':'floor',status:'login',price_gems:k==='sk_gold'?null:undefined}})}
    list=list.filter(function(i){return !(META[i.key].def&&eq[i.slot]===i.key)});
    list.forEach(function(it){
      var m=META[it.key],d=document.createElement('div'),isEq=it.slot==='skin'?skinOf(S)===it.key:eq[it.slot]===it.key;
      var skLock=it.slot==='skin'&&!(S&&S.stage>=5);
      d.className='pt-item'+(isEq&&!skLock?' pt-eq':'')+(skLock&&it.key!=='sk_gold'?' pt-skl':'')+(skLock&&it.key==='sk_gold'?' pt-sklg':'');
      var pv;
      var skHide=skLock&&it.key!=='sk_gold';
      if(m.sk)pv='<img class="pt-skp'+(skHide?' pt-blur':'')+'" src="'+B+SKT[it.key]+'" alt="" loading="lazy">';
      else if('bg' in m)pv=m.bg?'<img class="pt-bgp" src="'+B+m.bg+'" alt="" loading="lazy">':'<span class="pt-bgp pt-bgbasic"></span>';
      else if('fl' in m)pv='<img class="pt-flp" src="'+B+PET.floor+'" style="filter:'+m.fl+'" alt="" loading="lazy">';
      else if(m.ff){var fv=(it.status==='owned'?VARS[it.key]:PVV[it.key])==='f';pv='<button type="button" class="pt-vb pt-vl" aria-label="Сменить версию">‹</button><img src="'+B+(fv?m.ff:m.f)+'" alt="" loading="lazy"><button type="button" class="pt-vb pt-vr" aria-label="Сменить версию">›</button>'}
      else pv='<img src="'+B+m.f+'" alt="" loading="lazy">';
      d.innerHTML='<div class="pt-pv'+(m.ff?' pt-pvv':'')+'">'+pv+'</div><b>'+esc(m.n)+'</b>';
      if(m.sk&&SKBON[it.key]){var sb=SKBON[it.key],sm2=document.createElement('small');sm2.style.cssText='display:block;font-size:10.5px;line-height:1.3;opacity:.85;margin-top:2px';sm2.innerHTML='❤️+'+sb[0]+'% 🛡️+'+sb[1]+'% ⚔️+'+sb[2]+'%'+(sb[3]?'<br>✨ '+sb[3]+'<br>🔰 '+sb[4]:'');d.appendChild(sm2)}
      if(skLock&&it.key==='sk_gold'){var lg=document.createElement('small');lg.className='pt-lgn';lg.textContent='Таким станет твой дракон';d.querySelector('b').appendChild(lg)}
      var meta=document.createElement('div'),b=document.createElement('button');b.type='button';
      if(skLock){meta.innerHTML='<span class="pt-lk">'+IC('lock')+' откроется на этапе 5</span>';b.textContent='Закрыто';b.disabled=true}
      else if(it.status==='login'){meta.innerHTML='<span class="pt-lk">'+IC('lock')+' нужен вход</span>';b.textContent='Войти';b.onclick=function(){try{requireAuth()}catch(e){}}}
      else if(it.slot==='skin'&&it.key==='sk_gold'&&S&&S.stage>=5){meta.innerHTML='<span class="pt-lk">Основной</span>';if(isEq){b.textContent='Выбран';b.disabled=true}else{b.textContent='Надеть';b.onclick=function(){act('pet_unequip',{p_slot:'skin'})}}}
      else if(it.status==='owned'){meta.innerHTML='<span class="pt-lk">Куплено</span>';
        if(isEq){b.textContent=(it.slot==='bg'||it.slot==='floor'||it.slot==='skin')?'Выбран':'Снять';b.disabled=(it.slot==='bg'||it.slot==='floor'||it.slot==='skin');b.onclick=function(){act('pet_unequip',{p_slot:it.slot})}}
        else{b.textContent='Надеть';b.disabled=(['head','face','neck'].indexOf(it.slot)>=0&&!S.hatched);b.onclick=function(){act('pet_equip',{p_slot:it.slot,p_item:it.key})}}}
      else if(it.status==='available'&&it.price_gems!=null){meta.innerHTML='<span class="pt-pr pt-gm">'+GEM+' '+fmt(it.price_gems)+'</span>';b.textContent='Купить';b.className='pt-g pt-gold';b.onclick=function(){askBuy(it)}}
      else if(it.status==='need_stage'){meta.innerHTML='<span class="pt-lk">'+IC('lock')+' с этапа '+it.min_stage+'</span>';b.textContent='Закрыто';b.disabled=true}
      else if(it.status==='need_streak'){meta.innerHTML='<span class="pt-lk">'+IC('lock')+' серия '+it.unlock_streak+' дн. (лучшая '+(S?S.best_streak:0)+')</span>';b.textContent='Закрыто';b.disabled=true}
      else{meta.innerHTML='<span class="pt-lk">Не продаётся</span>';b.textContent='Закрыто';b.disabled=true}
      if(m.ff){
        d.querySelectorAll('.pt-vb').forEach(function(vb){vb.onclick=function(){petToggleVar(it)}})}
      d.appendChild(meta);d.appendChild(b);g.appendChild(d);
    });
    var soon=0;
    if(tab==='sk'){var np=document.createElement('p');np.className='pt-note';np.style.cssText='grid-column:1/-1;margin:0 0 4px';np.textContent=(S&&S.stage>=5)?'Облик меняет внешний вид дракона и даёт бонус к здоровью, броне и силе в игре. Купленные остаются у тебя навсегда.':'Облики откроются, когда дракон станет взрослым (этап 5). Можно ускорить рост за самоцветы.';g.insertBefore(np,g.firstChild)}
    for(var i=0;i<soon;i++){var d2=document.createElement('div');d2.className='pt-item pt-soon';d2.innerHTML='<div class="pt-pv"><span class="pt-sq">'+IC('star')+'</span></div><b>Скоро</b><div><span class="pt-lk">Новинка готовится</span></div><button type="button" disabled>Скоро</button>';g.appendChild(d2)}
  }

  function apply(r,quiet){
    if(!r)return;var nv=vis(r);
    var grew=S&&lastVis&&nv>lastVis;
    S=r;lastVis=nv;try{window.lcGems=r.gems}catch(e){}render();try{window.__funClaim&&window.__funClaim()}catch(e){}
    if(grew&&!quiet){flash();burst();try{playSound('success')}catch(e){}
      try{lcCelebrate({kind:'badge',kicker:'Дракон вырос!',sound:'grow',ico:'<img src="'+imgOf(r)+'" alt="" style="width:130px;height:auto">',name:STN[nv-1],desc:nv===2?'Скорлупа треснула. Скоро вылупление!':'Твой дракон перешёл на новый этап!',reward:0})}catch(e){}}
  }
  function act(fn,args,ok){
    if(!isUser()){try{requireAuth()}catch(e){}return Promise.resolve()}
    return rpc(fn,args).then(function(r){apply(r);if(ok)ok(r);return r}).catch(function(e){toast(perr(e));throw e});
  }
  window.petLoad=function(){
    if(!isUser()){S=null;lastVis=0;render();return Promise.resolve()}
    gameCard();
    return rpc('pet_get').then(function(r){apply(r)}).catch(function(){}).then(function(){return rpc('pet_vars').then(function(v){VARS=v||{};render()}).catch(function(){})});
  };
  function petToggleVar(it){
    var k=it.key,owned=it.status==='owned',cur=(owned?VARS[k]:PVV[k])==='f'?'f':'m',nx=cur==='f'?'m':'f';
    if(owned&&isUser()){VARS[k]=nx;render();rpc('pet_set_var',{p_item:k,p_var:nx}).then(function(v){VARS=v||VARS;render()}).catch(function(e){VARS[k]=cur;render();toast(perr(e))})}
    else{PVV[k]=nx;renderShop()}
  }
  window.petShopTab=function(t){tab=t;document.querySelectorAll('#petTabs button').forEach(function(b){b.classList.toggle('pt-on',b.dataset.t===t)});renderShop()};
  var PACKS=[{g:100,s:30000},{g:330,s:90000,b:'+10% бонус'},{g:750,s:178000,b:'+25% бонус'},{g:1600,s:358000,b:'+33% · лучшая цена'}];
  window.petGemsInfo=function(){
    var gb=S?S.gems:(window.lcGems||0);$('petGemBal').innerHTML='Твой баланс: '+GEM+' <b>'+fmt(gb)+'</b>';
    var P=$('petPacks');P.innerHTML='';
    PACKS.forEach(function(p){var b=document.createElement('button');b.type='button';b.className='pt-pack';b.innerHTML='<span>'+GEM+' '+fmt(p.g)+' самоцветов'+(p.b?'<br><small>'+p.b+'</small>':'')+'</span><span>'+fmt(p.s)+' сум</span>';b.onclick=function(){window.petBuyGems(p)};P.appendChild(b)});
    openM('petGemM');
  };
  window.petBuyGems=function(p){
    if(!isUser()){window.petCloseM('petGemM');try{requireAuth()}catch(e){}return}
    window.petCloseM('petGemM');
    try{openPayModal('Самоцветы: '+p.g+' шт.',p.s)}catch(e){toast('Не получилось открыть оплату')}
  };
  function askBuy(it){
    if(!isUser()){try{requireAuth()}catch(e){}return}
    var m=META[it.key];
    if((S.gems||0)<it.price_gems){toast('Не хватает самоцветов: нужно '+fmt(it.price_gems));window.petGemsInfo();return}
    $('petBuyT').textContent='Купить «'+m.n+'»?';
    $('petBuyPv').innerHTML=m.sk?'<img src="'+B+SKT[it.key]+'" alt="">':'bg' in m?(m.bg?'<img src="'+B+m.bg+'" alt="" style="height:100%;width:100%;object-fit:cover;border-radius:12px">':''):('fl' in m?'<img src="'+B+PET.floor+'" style="filter:'+m.fl+'" alt="">':'<img src="'+B+(PVV[it.key]==='f'&&m.ff?m.ff:m.f)+'" alt="">');
    $('petBuyN').innerHTML='Цена: '+GEM+' <b>'+fmt(it.price_gems)+'</b>. У тебя: '+fmt(S.gems)+'.';
    var go=$('petBuyGo');go.disabled=false;
    go.onclick=function(){go.disabled=true;
      act('pet_buy',{p_item:it.key}).then(function(){if(PVV[it.key]==='f'&&m.ff)return rpc('pet_set_var',{p_item:it.key,p_var:'f'}).then(function(v){VARS=v||VARS}).catch(function(){})}).then(function(){window.petCloseM('petBuyM');toast('Куплено: '+m.n);try{playSound('success')}catch(e){}
        if(['head','face','neck'].indexOf(it.slot)<0||S.hatched)return act('pet_equip',{p_slot:it.slot,p_item:it.key})}).catch(function(){go.disabled=false})};
    openM('petBuyM');
  }
  window.petBonus=function(){act('pet_claim_bonus',{},function(r){try{points=r.points;syncUI()}catch(e){}try{playSound('win')}catch(e){}toast('Дракон подарил +'+r.gain+' искр!')}).catch(function(){})};
  window.petCheckin=function(){
    if(!isUser()){try{requireAuth()}catch(e){}return}
    try{if(typeof checkins!=='undefined'&&typeof TODAY!=='undefined'&&checkins[TODAY]){toast('Чек-ин сегодня уже есть. Молодец!');return}renderCheckin();openModal('checkinModal')}catch(e){toast('Чек-ин можно отметить на главной')}
  };
  // вылупление
  window.petOpenHatch=function(){
    if(!S)return;pick=COLORS[S.color]?S.color:'violet';$('petHName').value='';$('petHErr').textContent='';var sw=$('petHSw');sw.innerHTML='';
    Object.keys(COLORS).forEach(function(c){var b=document.createElement('button');b.type='button';b.style.background=COLORS[c][1];b.title=COLORS[c][0];b.setAttribute('aria-label',COLORS[c][0]);if(c===pick)b.className='pt-on';
      b.onclick=function(){pick=c;[].forEach.call(sw.children,function(x){x.className=''});b.className='pt-on';$('petHPrev').src=B+PET.s3[c]};sw.appendChild(b)});
    $('petHPrev').src=B+PET.s3[pick];$('petHGo').disabled=false;openM('petHatchM');
  };
  function cleanName(v){return String(v||'').trim().replace(/\s+/g,' ')}
  function checkName(v){if(v.length<2)return 'Минимум 2 символа';if(v.length>16)return 'Максимум 16 символов';if(!/^[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ0-9 \-]+$/.test(v))return 'Только буквы, цифры, пробел и дефис';return ''}
  window.petHatch=function(){
    var v=cleanName($('petHName').value),e=checkName(v);$('petHErr').textContent=e;if(e)return;
    var go=$('petHGo');go.disabled=true;
    rpc('pet_hatch',{p_color:pick,p_name:v}).then(function(r){
      window.petCloseM('petHatchM');var dw=$('petWrap');dw.classList.add('pt-shake');
      setTimeout(function(){dw.classList.remove('pt-shake');lastVis=0;apply(r,true);flash();burst();try{confetti()}catch(e){}try{playSound('win')}catch(e){}toast(r.name+' вылупился!')},900);
    }).catch(function(e){go.disabled=false;$('petHErr').textContent=perr(e)});
  };
  window.petOpenRename=function(){if(!S||!S.hatched)return;$('petRName').value=S.name||'';$('petRErr').textContent='';openM('petRenM');setTimeout(function(){try{$('petRName').focus()}catch(e){}},50)};
  window.petRename=function(){
    var v=cleanName($('petRName').value),e=checkName(v);$('petRErr').textContent=e;if(e)return;
    rpc('pet_rename',{p_name:v}).then(function(r){apply(r);window.petCloseM('petRenM');toast('Имя изменено')}).catch(function(e){$('petRErr').textContent=perr(e)});
  };
  window.petAdmin=function(cmd,n){
    if(cmd==='reset'&&!confirm('Удалить своего дракона целиком? Самоцветы и искры не вернутся.'))return;
    rpc('pet_admin_set',{p_cmd:cmd,p_n:n||0}).then(function(r){lastVis=0;apply(r,true);var o=$('petAdmOut');if(o)o.textContent='Этап '+r.stage+' · тепло '+r.heat+' · серия '+r.streak+' (лучшая '+r.best_streak+') · самоцветы '+r.gems+' · настроение '+r.mood}).catch(function(e){toast(perr(e))});
  };
  function gameCard(){
    if(!isUser())return;
    rpc('game_get').then(function(g){
      var n=(g.normal||[]).filter(Boolean).length,e=(g.expert||[]).filter(Boolean).length,s=$('petGameSub');
      if(s)s.innerHTML='Сегодня: '+HI+' '+n+'\u002F3 &nbsp;'+GEM+' '+e+'\u002F3';
    }).catch(function(){});
  }
  function gameClose(){
    var f=$('petGameFr'),o=$('petGameOv');if(o)o.classList.remove('pt-on');if(f)f.src='about:blank';
    document.body.style.overflow=gameClose.ov||'';gameCard();
  }
  window.petGuardOpen=function(){if(!isUser()){try{requireAuth()}catch(e){}return}if(!(S&&S.hatched)){toast('Игра откроется, когда дракон вылупится');return}location.href='game/'};
  window.petGameOpen=function(){
    if(!isUser()){try{requireAuth()}catch(e){}return}
    var l='ru';try{l=currentLang==='uz'?'uz':(window.UI_EN?'en':'ru')}catch(e){}
    gameClose.ov=document.body.style.overflow;document.body.style.overflow='hidden';
    $('petGameFr').src='potions.html?l='+l+'&v=4.95';$('petGameOv').classList.add('pt-on');
  };
  window.petGameReset=function(){rpc('game_admin_reset').then(function(r){apply(r.pet,true);gameCard();var o=$('petAdmOut');if(o)o.textContent='Игра за сегодня сброшена'}).catch(function(e){toast(perr(e))})};
  window.addEventListener('message',function(e){
    var f=$('petGameFr');if(e.origin!==location.origin||!f||e.source!==f.contentWindow)return;
    var d=e.data;if(!d||!d.lcgame)return;
    if(d.cmd==='close'){gameClose();return}
    if(d.cmd==='pet'){if(d.pet)apply(d.pet);return}
    var a=d.a||{},calls={get:['game_get',{}],start:['game_start',{p_mode:a.m,p_lvl:a.l}],finish:['game_finish',{p_mode:a.m,p_lvl:a.l,p_moves:a.mv}]},c=calls[d.cmd];
    if(!c||!d.id)return;
    rpc(c[0],c[1]).then(function(r){e.source.postMessage({lcgame:1,id:d.id,data:r},location.origin)}).catch(function(err){e.source.postMessage({lcgame:1,id:d.id,err:String((err&&err.message)||err||'error')},location.origin)});
  });
  document.addEventListener('click',function(e){var t=e.target;if(t&&t.classList&&t.classList.contains('pt-modal'))t.classList.remove('pt-on')});
  ['petHName','petRName'].forEach(function(id){var el=$(id);if(el)el.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();id==='petHName'?window.petHatch():window.petRename()}})});
  try{var _sw=switchTab;switchTab=function(t){var r=_sw.apply(this,arguments);if(t==='pet')window.petLoad();return r}}catch(e){}
  try{var _su=syncUI;syncUI=function(){var r=_su.apply(this,arguments);if(isUser()&&!synced){synced=true;window.petLoad()}else if(!isUser()&&synced){synced=false;S=null;lastVis=0;render()}return r}}catch(e){}
  try{var _cm=closeModal;closeModal=function(id){var r=_cm.apply(this,arguments);if(id==='checkinModal'&&isUser()){var tp=$('tab-pet');if(tp&&tp.classList.contains('active'))setTimeout(window.petLoad,600)}return r}}catch(e){}
  render();
})();

/* перевод раздела дракона, вещей и скинов дерева (RU → UZ/EN) */
try{(function(){
  var UZX={"Купить тепло за самоцветы": "Iliqlikni marjonga sotib olish", "Мой дракон": "Mening ajdaho'm", "Яйцо": "Tuxum", "Вылупить!": "Tuxumdan chiqarish!", "Вылупить": "Tuxumdan chiqarish", "Сдать отчёт": "Hisobot topshirish", "Чек-ин": "Chek-in", "Сменить имя": "Ismni o'zgartirish", "Зелья для дракона": "Ajdaho uchun eliksirlar", "Сегодня:": "Bugun:", "Играть": "O'ynash", "Вещи": "Narsalar", "Фон": "Fon", "Облик": "Ko'rinish", "Как растёт дракон": "Ajdaho qanday o'sadi", "Зайти на платформу: +1 тепла": "Platformaga kirish: +1 iliqlik", "Сдать отчёт: +3 за первый, +1 за второй и третий": "Hisobot: birinchisiga +3, ikkinchi va uchinchisiga +1", "Чек-ин: +2": "Chek-in: +2", "Серия 7+ дней: +1 в день, 30+ дней: +2 в день": "7+ kunlik seriya: kuniga +1, 30+ kun: kuniga +2", "Мини-игра «Зелья для дракона»: +1 за каждый из трёх этапов": "«Ajdaho uchun eliksirlar» mini-o'yini: uch bosqichning har biriga +1", "Админ: проверка дракона": "Admin: ajdahoni tekshirish", "Дракон": "Ajdaho", "Тепло": "Iliqlik", "Самоцветы": "Marjonlar", "Дракон вылупляется!": "Ajdaho tuxumdan chiqyapti!", "Выбери цвет. Потом его не изменить.": "Rang tanlang. Keyin uni o'zgartirib bo'lmaydi.", "Как назовёшь?": "Qanday nom berasiz?", "Позже": "Keyinroq", "Новое имя": "Yangi ism", "Смена имени стоит 1000 самоцветов. Менять можно сколько угодно раз. Ник в игре «Хранитель привычек» меняется вместе с ним.": "Ismni o'zgartirish 1000 marjon turadi. Istalgancha o'zgartirish mumkin. «Odatlar qo'riqchisi» o'yinidagi nik ham u bilan birga o'zgaradi.", "Это имя уже стоит.": "Bu ism allaqachon qo'yilgan.", "Стоит 1000 самоцветов": "Narxi: 1000 marjon", "Сохранить": "Saqlash", "Отмена": "Bekor qilish", "Купить?": "Sotib olasizmi?", "Купить": "Sotib olish", "Самоцветы нужны для фонов и обликов твоего дракона.": "Marjonlar ajdahoingizning fonlari va ko'rinishlari uchun kerak.", "Оплата переводом на карту LifeChange. Отправь чек в Telegram, и после проверки самоцветы придут на баланс, обычно в течение 10 минут.": "To'lov LifeChange kartasiga o'tkazma orqali. Chekni Telegramga yuboring, tekshiruvdan so'ng marjonlar balansga tushadi, odatda 10 daqiqa ichida.", "Закрыть": "Yopish", "Яйцо с трещинами": "Yoriqli tuxum", "Малыш": "Chaqaloq", "Подросток": "O'smir", "Взрослый": "Katta", "Легендарный": "Afsonaviy", "Фиолетовый": "Binafsha", "Красный": "Qizil", "Оранжевый": "To'q sariq", "Золотой": "Oltin", "Зелёный": "Yashil", "Бирюзовый": "Firuza", "Синий": "Ko'k", "Розовый": "Pushti", "Боец": "Jangchi", "Сегодня вперёд!": "Bugun oldinga!", "Тренировка? Я готов!": "Mashq? Men tayyorman!", "Сила в привычках.": "Kuch odatlarda.", "Мудрец": "Donishmand", "Расскажи, что прочитал.": "Nima o'qiganingni ayt.", "Знание греет лучше огня.": "Bilim olovdan ham yaxshiroq isitadi.", "Одна страница в день.": "Kuniga bir sahifa.", "Страж": "Qo'riqchi", "Я рядом, ты справишься.": "Men yoningdaman, uddalaysan.", "Каждый день без срыва это победа.": "Buzilishsiz har bir kun - g'alaba.", "Береги себя.": "O'zingni asra.", "Созерцатель": "Mushohadachi", "Вдох. Выдох. Всё хорошо.": "Nafas ol. Nafas chiqar. Hammasi yaxshi.", "Тише, прислушайся.": "Sekinroq, quloq sol.", "Ты уже молодец.": "Sen allaqachon barakasan.", "Привет! Я рядом.": "Salom! Men yoningdaman.", "Каждый шаг делает меня сильнее.": "Har bir qadam meni kuchliroq qiladi.", "Сделаем сегодня что-то хорошее?": "Bugun yaxshi biror ish qilamizmi?", "Золотой король": "Oltin shoh", "Космический страж": "Kosmik qo'riqchi", "Обсидиан": "Obsidian", "Лунный лёд": "Oy muzi", "Часовой": "Soatchi", "Колпак звездочёта": "Munajjim qalpog'i", "Корона искр": "Uchqunlar toji", "Очки драконьего взора": "Ajdaho nigohi ko'zoynagi", "Медаль серии": "Seriya medali", "Мрамор": "Marmar", "Базовый": "Asosiy", "Горы на рассвете": "Tong otgan tog'lar", "Космос": "Kosmos", "Ночной лес": "Tungi o'rmon", "Храм при луне": "Oy nuridagi ma'bad", "Не хватает самоцветов.": "Marjonlar yetarli emas.", "Имя не подходит: 2–16 букв или цифр, без грубых слов и без смеси латиницы и кириллицы.": "Ism mos kelmaydi: 2–16 ta harf yoki raqam, qo'pol so'zlarsiz va lotin bilan kirill aralashmasiz.", "Это откроется на следующем этапе дракона.": "Bu ajdahoning keyingi bosqichida ochiladi.", "Эта вещь уже у тебя есть.": "Bu narsa sizda allaqachon bor.", "Сначала купи эту вещь.": "Avval bu narsani sotib oling.", "Эта вещь не продаётся.": "Bu narsa sotilmaydi.", "Слишком много покупок подряд. Подожди минуту.": "Ketma-ket juda ko'p xaridlar. Bir daqiqa kuting.", "Бонус за сегодня уже получен.": "Bugungi bonus allaqachon olingan.", "Сначала сдай отчёт сегодня.": "Avval bugun hisobot topshiring.", "Дракон уже вылупился.": "Ajdaho allaqachon tuxumdan chiqqan.", "Сначала вылупи дракона.": "Avval ajdahoni tuxumdan chiqaring.", "Выбери цвет из списка.": "Ro'yxatdan rang tanlang.", "Только для админа.": "Faqat admin uchun.", "Такой вещи нет.": "Bunday narsa yo'q.", "Нельзя списать больше, чем есть на балансе.": "Balansdagidan ko'p yechib bo'lmaydi.", "Не получилось. Попробуй ещё раз.": "Bo'lmadi. Yana urinib ko'ring.", "Твоё яйцо": "Sizning tuxumingiz", "Яйцо греется…": "Tuxum isiyapti…", "Яйцо готово!": "Tuxum tayyor!", "Скорлупа трескается…": "Po'stloq yorilyapti…", "Войди, чтобы получить своё драконье яйцо.": "Ajdaho tuxumini olish uchun tizimga kiring.", "Яйцо ждёт тебя.": "Tuxum sizni kutyapti.", "Скорлупа трескается. Пора вылупляться!": "Po'stloq yorilyapti. Chiqish vaqti!", "Максимальный этап. Легенда!": "Eng yuqori bosqich. Afsona!", "После вылупления дракон будет дарить искры каждый день, когда ты сдаёшь отчёт.": "Tuxumdan chiqqach, ajdaho har kuni hisobot topshirganingizda uchqun hadya qiladi.", "… тепло… кто-то рядом? …": "… iliq… kimdir yonimdami? …", "… тепло… ещё немного …": "… iliq… yana biroz …", "Стук-стук! Скоро выйду!": "Tak-tak! Tez orada chiqaman!", "Я так скучал… Сдашь сегодня отчёт?": "Juda sog'indim… Bugun hisobot topshirasizmi?", "Я скучал… Зайдёшь завтра снова?": "Sog'indim… Ertaga yana kirasizmi?", "Получи драконье яйцо и вырасти дракона своими привычками.": "Ajdaho tuxumini oling va odatlaringiz bilan ajdaho o'stiring.", "Закрыто": "Yopiq", "Войти": "Kirish", "Основной": "Asosiy", "Выбран": "Tanlangan", "Надеть": "Kiyish", "Куплено": "Sotib olingan", "Снять": "Yechish", "Не продаётся": "Sotilmaydi", "Облики меняют внешний вид легендарного дракона. Купленные остаются у тебя навсегда.": "Ko'rinishlar afsonaviy ajdahoning tashqi ko'rinishini o'zgartiradi. Sotib olinganlar sizda abadiy qoladi.", "Облики откроются, когда дракон станет легендарным (этап 6).": "Ko'rinishlar ajdaho afsonaviy bo'lganda (6-bosqich) ochiladi.", "Скоро": "Tez orada", "Новинка готовится": "Yangilik tayyorlanmoqda", "Дракон вырос!": "Ajdaho o'sdi!", "Скорлупа треснула. Скоро вылупление!": "Po'stloq yorildi. Tez orada tuxumdan chiqadi!", "Твой дракон перешёл на новый этап!": "Ajdahoingiz yangi bosqichga o'tdi!", "+10% бонус": "+10% bonus", "+25% бонус": "+25% bonus", "+33% · лучшая цена": "+33% · eng yaxshi narx", "Не получилось открыть оплату": "To'lovni ochib bo'lmadi", "Чек-ин сегодня уже есть. Молодец!": "Bugungi chek-in allaqachon bor. Barakalla!", "Чек-ин можно отметить на главной": "Chek-inni bosh sahifada belgilash mumkin", "Минимум 2 символа": "Kamida 2 belgi", "Максимум 16 символов": "Ko'pi bilan 16 belgi", "Только буквы, цифры, пробел и дефис": "Faqat harflar, raqamlar, probel va defis", "Имя изменено": "Ism o'zgartirildi", "Удалить своего дракона целиком? Самоцветы и искры не вернутся.": "Ajdahoni butunlay o'chirasizmi? Marjonlar va uchqunlar qaytmaydi.", "Игра за сегодня сброшена": "Bugungi o'yin tiklandi", "Мышление": "Tafakkur", "Скины дерева": "Daraxt ko'rinishlari", "Цветущее": "Gullagan", "Сакура": "Sakura", "Хрустальное": "Billur", "Скин меняет вид дерева со взрослой стадии. Купленные скины остаются навсегда, их можно менять в любой момент.": "Ko'rinish daraxtning tashqi ko'rinishini katta bosqichdan o'zgartiradi. Sotib olingan ko'rinishlar abadiy qoladi, ularni istalgan vaqtda almashtirish mumkin.", "Максимум 13 тепла в день (10 за дела и 3 за мини-игру «Зелья для дракона»). Дракон никогда не болеет и не откатывается назад: если долго не заходить, он только заскучает. Легендарным он становится, когда наберётся 300 дней с отчётами (не обязательно подряд).": "Kuniga ko'pi bilan 13 iliqlik (10 tasi ishlar uchun, 3 tasi mini-o'yin uchun). Ajdaho hech qachon kasal bo'lmaydi va orqaga qaytmaydi: uzoq kirmasangiz, u faqat zerikadi. U hisobotli 300 kun to'planganda (ketma-ket bo'lishi shart emas) afsonaviy bo'ladi.", "Цена:": "Narxi:", "Самоцветов": "Marjon"}, ENX={"Купить тепло за самоцветы": "Buy warmth with gems", "Мой дракон": "My dragon", "Яйцо": "Egg", "Вылупить!": "Hatch!", "Вылупить": "Hatch", "Сдать отчёт": "Submit report", "Чек-ин": "Check-in", "Сменить имя": "Rename", "Зелья для дракона": "Potions for the dragon", "Сегодня:": "Today:", "Играть": "Play", "Вещи": "Items", "Фон": "Background", "Облик": "Look", "Как растёт дракон": "How the dragon grows", "Зайти на платформу: +1 тепла": "Visit the platform: +1 warmth", "Сдать отчёт: +3 за первый, +1 за второй и третий": "Report: +3 for the first, +1 for the second and third", "Чек-ин: +2": "Check-in: +2", "Серия 7+ дней: +1 в день, 30+ дней: +2 в день": "Streak of 7+ days: +1 a day, 30+ days: +2 a day", "Мини-игра «Зелья для дракона»: +1 за каждый из трёх этапов": "Mini-game “Potions for the dragon”: +1 for each of the three stages", "Админ: проверка дракона": "Admin: dragon check", "Дракон": "Dragon", "Тепло": "Warmth", "Самоцветы": "Gems", "Дракон вылупляется!": "The dragon is hatching!", "Выбери цвет. Потом его не изменить.": "Choose a color. It can't be changed later.", "Как назовёшь?": "What will you name it?", "Позже": "Later", "Новое имя": "New name", "Смена имени стоит 1000 самоцветов. Менять можно сколько угодно раз. Ник в игре «Хранитель привычек» меняется вместе с ним.": "Renaming costs 1000 gems. You can rename as many times as you like. Your nickname in Habit Guardian changes with it.", "Это имя уже стоит.": "That name is already set.", "Стоит 1000 самоцветов": "Costs 1000 gems", "Сохранить": "Save", "Отмена": "Cancel", "Купить?": "Buy?", "Купить": "Buy", "Самоцветы нужны для фонов и обликов твоего дракона.": "Gems are used for your dragon's backgrounds and looks.", "Оплата переводом на карту LifeChange. Отправь чек в Telegram, и после проверки самоцветы придут на баланс, обычно в течение 10 минут.": "Pay by transfer to the LifeChange card. Send the receipt in Telegram, and after checking, the gems arrive on your balance, usually within 10 minutes.", "Закрыть": "Close", "Яйцо с трещинами": "Cracked egg", "Малыш": "Hatchling", "Подросток": "Teen", "Взрослый": "Adult", "Легендарный": "Legendary", "Фиолетовый": "Violet", "Красный": "Red", "Оранжевый": "Orange", "Золотой": "Golden", "Зелёный": "Green", "Бирюзовый": "Turquoise", "Синий": "Blue", "Розовый": "Pink", "Боец": "Fighter", "Сегодня вперёд!": "Forward today!", "Тренировка? Я готов!": "Training? I'm ready!", "Сила в привычках.": "Strength is in habits.", "Мудрец": "Sage", "Расскажи, что прочитал.": "Tell me what you read.", "Знание греет лучше огня.": "Knowledge warms better than fire.", "Одна страница в день.": "One page a day.", "Страж": "Guardian", "Я рядом, ты справишься.": "I'm here, you can do it.", "Каждый день без срыва это победа.": "Every day without a slip is a victory.", "Береги себя.": "Take care of yourself.", "Созерцатель": "Contemplator", "Вдох. Выдох. Всё хорошо.": "Breathe in. Breathe out. All is well.", "Тише, прислушайся.": "Quiet, listen.", "Ты уже молодец.": "You're already doing great.", "Привет! Я рядом.": "Hi! I'm here.", "Каждый шаг делает меня сильнее.": "Every step makes me stronger.", "Сделаем сегодня что-то хорошее?": "Shall we do something good today?", "Золотой король": "Golden king", "Космический страж": "Cosmic guardian", "Обсидиан": "Obsidian", "Лунный лёд": "Moon ice", "Часовой": "Clockwork", "Колпак звездочёта": "Stargazer's hat", "Корона искр": "Crown of sparks", "Очки драконьего взора": "Dragon-sight glasses", "Медаль серии": "Streak medal", "Мрамор": "Marble", "Базовый": "Basic", "Горы на рассвете": "Mountains at dawn", "Космос": "Space", "Ночной лес": "Night forest", "Храм при луне": "Temple by moonlight", "Не хватает самоцветов.": "Not enough gems.", "Имя не подходит: 2–16 букв или цифр, без грубых слов и без смеси латиницы и кириллицы.": "The name doesn't fit: 2–16 letters or digits, no rude words, no mix of Latin and Cyrillic.", "Это откроется на следующем этапе дракона.": "This will unlock at the dragon's next stage.", "Эта вещь уже у тебя есть.": "You already have this item.", "Сначала купи эту вещь.": "Buy this item first.", "Эта вещь не продаётся.": "This item is not for sale.", "Слишком много покупок подряд. Подожди минуту.": "Too many purchases in a row. Wait a minute.", "Бонус за сегодня уже получен.": "Today's bonus has already been claimed.", "Сначала сдай отчёт сегодня.": "Submit a report today first.", "Дракон уже вылупился.": "The dragon has already hatched.", "Сначала вылупи дракона.": "Hatch the dragon first.", "Выбери цвет из списка.": "Choose a color from the list.", "Только для админа.": "Admins only.", "Такой вещи нет.": "No such item.", "Нельзя списать больше, чем есть на балансе.": "You can't spend more than your balance.", "Не получилось. Попробуй ещё раз.": "It didn't work. Try again.", "Твоё яйцо": "Your egg", "Яйцо греется…": "The egg is warming…", "Яйцо готово!": "The egg is ready!", "Скорлупа трескается…": "The shell is cracking…", "Войди, чтобы получить своё драконье яйцо.": "Sign in to get your dragon egg.", "Яйцо ждёт тебя.": "The egg is waiting for you.", "Скорлупа трескается. Пора вылупляться!": "The shell is cracking. Time to hatch!", "Максимальный этап. Легенда!": "Maximum stage. A legend!", "После вылупления дракон будет дарить искры каждый день, когда ты сдаёшь отчёт.": "After hatching, the dragon will give you sparks every day you submit a report.", "… тепло… кто-то рядом? …": "… warm… is someone near? …", "… тепло… ещё немного …": "… warm… just a little more …", "Стук-стук! Скоро выйду!": "Knock-knock! I'll be out soon!", "Я так скучал… Сдашь сегодня отчёт?": "I missed you so much… Will you submit a report today?", "Я скучал… Зайдёшь завтра снова?": "I missed you… Will you come back tomorrow?", "Получи драконье яйцо и вырасти дракона своими привычками.": "Get a dragon egg and grow a dragon with your habits.", "Закрыто": "Locked", "Войти": "Sign in", "Основной": "Default", "Выбран": "Selected", "Надеть": "Equip", "Куплено": "Owned", "Снять": "Unequip", "Не продаётся": "Not for sale", "Облики меняют внешний вид легендарного дракона. Купленные остаются у тебя навсегда.": "Looks change the legendary dragon's appearance. Purchased ones stay with you forever.", "Облики откроются, когда дракон станет легендарным (этап 6).": "Looks unlock when the dragon becomes legendary (stage 6).", "Скоро": "Soon", "Новинка готовится": "A novelty is on the way", "Дракон вырос!": "The dragon has grown!", "Скорлупа треснула. Скоро вылупление!": "The shell has cracked. Hatching soon!", "Твой дракон перешёл на новый этап!": "Your dragon reached a new stage!", "+10% бонус": "+10% bonus", "+25% бонус": "+25% bonus", "+33% · лучшая цена": "+33% · best price", "Не получилось открыть оплату": "Couldn't open the payment", "Чек-ин сегодня уже есть. Молодец!": "You already checked in today. Well done!", "Чек-ин можно отметить на главной": "You can check in on the home screen", "Минимум 2 символа": "At least 2 characters", "Максимум 16 символов": "At most 16 characters", "Только буквы, цифры, пробел и дефис": "Only letters, digits, space and hyphen", "Имя изменено": "Name changed", "Удалить своего дракона целиком? Самоцветы и искры не вернутся.": "Delete your dragon completely? Gems and sparks won't come back.", "Игра за сегодня сброшена": "Today's game was reset", "Мышление": "Thinking", "Скины дерева": "Tree skins", "Цветущее": "Blooming", "Сакура": "Sakura", "Хрустальное": "Crystal", "Скин меняет вид дерева со взрослой стадии. Купленные скины остаются навсегда, их можно менять в любой момент.": "A skin changes the tree's look from the adult stage. Purchased skins stay forever and can be swapped at any time.", "Максимум 13 тепла в день (10 за дела и 3 за мини-игру «Зелья для дракона»). Дракон никогда не болеет и не откатывается назад: если долго не заходить, он только заскучает. Легендарным он становится, когда наберётся 300 дней с отчётами (не обязательно подряд).": "Up to 13 warmth a day (10 for deeds and 3 for the mini-game). The dragon never gets sick and never rolls back: if you stay away for long, it only gets bored. It becomes legendary after 300 days with reports (not necessarily in a row).", "Цена:": "Price:", "Самоцветов": "gems"};
  Object.assign(UZ_EXACT,UZX);Object.assign(EN_EXACT,ENX);
  Object.assign(UZ_EXACT,{"Мои активные челленджи":"Mening faol chellenjlarim","🏆 Пройден":"🏆 Yakunlangan","Мои челленджи":"Mening chellenjlarim","Пока нет активных челленджей. Выбери один — и дракон будет расти быстрее.":"Hozircha faol chellenjlar yo'q. Birini tanla — ajdaho tezroq o'sadi.","Выбрать челлендж":"Chellenj tanlash","Все челленджи":"Barcha chellenjlar","Сдать отчёт":"Hisobot topshirish","✅ Отчёт сдан":"✅ Hisobot topshirilgan","Зелья для дракона":"Ajdaho uchun eliksirlar","Хранитель привычек":"Odatlar qo'riqchisi","Защищай логово и расти вместе с драконом":"Uyani himoya qil va ajdaho bilan birga o'sib bor","Откроется, когда дракон вылупится":"Ajdaho tuxumdan chiqqanda ochiladi","Игра откроется, когда дракон вылупится":"O'yin ajdaho tuxumdan chiqqanda ochiladi"});
  Object.assign(EN_EXACT,{"Мои активные челленджи":"My active challenges","🏆 Пройден":"🏆 Completed","Мои челленджи":"My challenges","Пока нет активных челленджей. Выбери один — и дракон будет расти быстрее.":"No active challenges yet. Pick one and your dragon will grow faster.","Выбрать челлендж":"Choose a challenge","Все челленджи":"All challenges","Сдать отчёт":"Submit report","✅ Отчёт сдан":"✅ Report submitted","Хранитель привычек":"Habit Guardian","Защищай логово и расти вместе с драконом":"Defend the lair and grow with your dragon","Откроется, когда дракон вылупится":"Opens when your dragon hatches","Игра откроется, когда дракон вылупится":"The game opens when your dragon hatches"});
  Object.assign(UZ_EXACT,{"За самоцветы":"Marjonlar evaziga","Дракон уже взрослый":"Ajdaho allaqachon katta","Облики открываются у взрослого дракона.":"Ko'rinishlar katta ajdahoda ochiladi.","Дракон легендарный: тепло ему больше не нужно.":"Ajdaho afsonaviy: unga endi iliqlik kerak emas.","Тепла дракону уже хватает, покупать больше не нужно. До «Легендарного» его ведут дни с отчётами.":"Ajdahoga iliqlik yetarli, boshqa sotib olish shart emas. «Afsonaviy» bosqichiga hisobotli kunlar olib boradi."});
  Object.assign(EN_EXACT,{"За самоцветы":"With gems","Дракон уже взрослый":"Your dragon is an adult","Облики открываются у взрослого дракона.":"Looks unlock when the dragon is an adult.","Дракон легендарный: тепло ему больше не нужно.":"Your dragon is legendary: it needs no more warmth.","Тепла дракону уже хватает, покупать больше не нужно. До «Легендарного» его ведут дни с отчётами.":"Your dragon has enough warmth, no need to buy more. Days with reports lead it to “Legendary”."});
  function L(){return (typeof langMode==='function')?langMode():'ru'}
  function T(s){var m=L()==='uz'?UZX:ENX;return m[s]||s}
  var MOEN={'января':'January','февраля':'February','марта':'March','апреля':'April','мая':'May','июня':'June','июля':'July','августа':'August','сентября':'September','октября':'October','ноября':'November','декабря':'December'};
  function P(re,uz,en){UZ_PAT.push([re,function(m){return uz(m)}]);EN_PAT.push([re,function(m){return en(m)}])}
  P(/^Этап (\d) из 6 · (.+) · серия (\d+) дн\.$/,function(m){return m[1]+"\u002F6-bosqich · "+UZX[m[2]]+" · seriya "+m[3]+" kun"},function(m){return "Stage "+m[1]+" of 6 · "+(ENX[m[2]]||m[2])+" · streak "+m[3]+" d."});
  P(/^Тепло (\d+) \/ (\d+) до этапа «(.+)»$/,function(m){return "Iliqlik "+m[1]+" / "+m[2]+" · «"+(UZX[m[3]]||m[3])+"» bosqichigacha"},function(m){return "Warmth "+m[1]+" / "+m[2]+" until “"+(ENX[m[3]]||m[3])+"”"});
  P(/^Дней с отчётами (\d+) \/ (\d+) до этапа «Легендарный»$/,function(m){return "Hisobotli kunlar "+m[1]+" / "+m[2]+" · «Afsonaviy» bosqichigacha"},function(m){return "Days with reports "+m[1]+" / "+m[2]+" until “Legendary”"});
  P(/^\+(\d+) тепла из 13$/,function(m){return "+"+m[1]+" iliqlik (13 dan)"},function(m){return "+"+m[1]+" warmth of 13"});
  P(/^Бонус дракона за сегодня получен: \+(\d+)$/,function(m){return "Ajdahoning bugungi bonusi olindi: +"+m[1]},function(m){return "Dragon's bonus for today claimed: +"+m[1]});
  P(/^Сдай отчёт сегодня, и дракон подарит \+(\d+)$/,function(m){return "Bugun hisobot topshiring, ajdaho +"+m[1]+" hadya qiladi"},function(m){return "Submit a report today and the dragon will give +"+m[1]});
  P(/^Забрать бонус \+(\d+)$/,function(m){return "Bonusni olish +"+m[1]},function(m){return "Claim bonus +"+m[1]});
  P(/^Следующая смена: (\d+) (.+)$/,function(m){return "Keyingi o'zgartirish: "+m[1]+" "+((typeof UZ_MO!=='undefined'&&UZ_MO[m[2]])||m[2])},function(m){return "Next change: "+(MOEN[m[2]]||m[2])+" "+m[1]});
  P(/^Тепло \+(\d+)\. Дракон растёт!$/,function(m){return "Issiqlik +"+m[1]+". Ajdaho o'smoqda!"},function(m){return "Heat +"+m[1]+". Your dragon is growing!"});
  P(/^Это больше, чем нужно до взрослого\. Выбери меньше\.$/,function(){return "Bu ulg'ayguncha kerakdan ko'p. Kamroq tanlang."},function(){return "That is more than needed. Choose less."});
  P(/^Тепла уже достаточно для взрослого дракона\.$/,function(){return "Ajdaho uchun issiqlik yetarli."},function(){return "Enough heat for an adult dragon."});
  P(/^Подтвердить · (.+)$/,function(m){return "Tasdiqlash · "+m[1]},function(m){return "Confirm · "+m[1]});
  P(/^До взрослого \+(\d+) (.+)$/,function(m){return "Kattagacha +"+m[1]+" "+m[2]},function(m){return "To adult +"+m[1]+" "+m[2]});
  P(/^Ускорить рост: тепло за самоцветы \((\d+) (.+?) за 1 (.+?)\)\. Облики открываются у взрослого дракона\.$/,function(m){return "O'sishni tezlashtirish: issiqlik "+m[2]+" evaziga (1 issiqlik = "+m[1]+"). Ko'rinishlar katta ajdahoda ochiladi."},function(m){return "Speed up growth: buy heat with gems (1 heat = "+m[1]+"). Skins unlock for an adult dragon."});
  P(/^откроется на этапе 5$/,function(){return "5-bosqichda ochiladi"},function(){return "unlocks at stage 5"});
  P(/^нужен вход$/,function(){return "kirish kerak"},function(){return "sign-in required"});
  P(/^с этапа (\d)$/,function(m){return m[1]+"-bosqichdan"},function(m){return "from stage "+m[1]});
  P(/^серия (\d+) дн\. \(лучшая (\d+)\)$/,function(m){return "seriya "+m[1]+" kun (eng yaxshi "+m[2]+")"},function(m){return "streak "+m[1]+" d. (best "+m[2]+")"});
  P(/^Купить «(.+)»\?$/,function(m){return "«"+(UZX[m[1]]||m[1])+"» sotib olasizmi?"},function(m){return "Buy “"+(ENX[m[1]]||m[1])+"”?"});
  P(/^Куплено: (.+)$/,function(m){return "Sotib olindi: "+(UZX[m[1]]||m[1])},function(m){return "Purchased: "+(ENX[m[1]]||m[1])});
  P(/^Не хватает самоцветов: нужно (.+)$/,function(m){return "Marjonlar yetarli emas: "+m[1]+" kerak"},function(m){return "Not enough gems: "+m[1]+" needed"});
  P(/^\. У тебя: (.+)\.$/,function(m){return ". Sizda: "+m[1]+"."},function(m){return ". You have: "+m[1]+"."});
  P(/^Дракон подарил \+(\d+) искр!$/,function(m){return "Ajdaho +"+m[1]+" uchqun hadya qildi!"},function(m){return "The dragon gave +"+m[1]+" sparks!"});
  P(/^(.+) вылупился!$/,function(m){return m[1]+" tuxumdan chiqdi!"},function(m){return m[1]+" has hatched!"});
  Object.assign(UZ_EXACT,{'Твой баланс:':'Balansingiz:','Выбрано':'Tanlangan','Выбрать':'Tanlash','Звёздное':'Yulduzli','Королевское':'Qirollik','Грозовое':'Momaqaldiroq','Фениксовое':'Feniks','Классическое':'Klassik','Классика':'Klassika','Хрусталь':'Billur','Золото':'Oltin','Гроза':'Momaqaldiroq','Феникс':'Feniks','Взрослое':'Katta','Плодоносящее':'Hosilli'});Object.assign(UZ_EXACT,{"Таким станет твой дракон": "Ajdahoingiz shunday bo'ladi", "Купить тепло": "Iliqlik sotib olish", "Тепло ускоряет рост дракона. Облики открываются у взрослого дракона.": "Issiqlik ajdaho o'sishini tezlashtiradi. Ko'rinishlar katta ajdahoda ochiladi.", "У тебя:": "Sizda:", "До взрослого": "Kattagacha", "Не хватает": "Yetmaydi", "Пополнить самоцветы": "Marjonlarni to'ldirish"});Object.assign(EN_EXACT,{"Таким станет твой дракон": "Your dragon will look like this", "Купить тепло": "Buy warmth", "Тепло ускоряет рост дракона. Облики открываются у взрослого дракона.": "Warmth speeds up your dragon's growth. Looks unlock when the dragon is an adult.", "У тебя:": "You have:", "До взрослого": "To adult", "Не хватает": "Not enough", "Пополнить самоцветы": "Top up gems"});Object.assign(EN_EXACT,{'Твой баланс:':'Your balance:','Выбрано':'Selected','Выбрать':'Select','Звёздное':'Starry','Королевское':'Royal','Грозовое':'Thunder','Фениксовое':'Phoenix','Классическое':'Classic','Классика':'Classic','Хрусталь':'Crystal','Золото':'Gold','Гроза':'Storm','Феникс':'Phoenix','Взрослое':'Mature','Плодоносящее':'Fruiting'});
  P(/^(.+) · (Яйцо|Яйцо с трещинами|Малыш|Подросток|Взрослый|Легендарный)$/,function(m){return m[1]+" · "+UZX[m[2]]},function(m){return m[1]+" · "+ENX[m[2]]});
  P(/^(\d[\d\s]*) самоцветов$/,function(m){return m[1]+" marjon"},function(m){return m[1]+" gems"});
  P(/^Самоцветы: (\d+) шт\.$/,function(m){return "Marjonlar: "+m[1]+" dona"},function(m){return "Gems: "+m[1]});
  P(/^(\d[\d  ]*) сум$/,function(m){return m[1]+" so'm"},function(m){return m[1]+" UZS"});
  P(/^Твой баланс: (.+)$/,function(m){return "Balansingiz: "+m[1]},function(m){return "Your balance: "+m[1]});
})()}catch(e){}
/* дополнительные переводы: профиль, клиники */
try{(function(){
  function P(re,uz,en){UZ_PAT.push([re,uz]);EN_PAT.push([re,en])}
  Object.assign(UZ_EXACT,{'Терапевт':'Terapevt','Невролог':'Nevrolog','Диагностика':'Diagnostika','администратор':'administrator','после 3 дней с нами':'biz bilan 3 kundan keyin','Рекорд':'Rekord','Образование, курсы и достижения':"Ta'lim, kurslar va yutuqlar"});
  Object.assign(EN_EXACT,{'Терапевт':'Therapist','Невролог':'Neurologist','Диагностика':'Diagnostics','администратор':'administrator','после 3 дней с нами':'after 3 days with us','Рекорд':'Best','Образование, курсы и достижения':'Education, courses and achievements'});
  P(/^Ещё (\d+) XP до ранга «(.+)» · награда \+(\d+)$/,function(m){return "«"+trUz(m[2])+"» darajasigacha yana "+m[1]+" XP · mukofot +"+m[3]},function(m){return m[1]+' XP to the rank "'+trEn(m[2])+'" · reward +'+m[3]});
  P(/^Друг тоже получит \+(\d+)$/,function(m){return "Do'st ham +"+m[1]+" oladi"},function(m){return "Your friend gets +"+m[1]+" too"});
  P(/^До награды \+(\d+)$/,function(m){return "Mukofotgacha +"+m[1]},function(m){return "Until the reward +"+m[1]});
  P(/^: ещё (\d+) (?:друг|друга|друзей) \((3 дня|7 дней)\)$/,function(m){return ": yana "+m[1]+" do'st ("+(m[2]==='3 дня'?'3 kun':'7 kun')+")"},function(m){return ": "+m[1]+" more friend"+(m[1]==='1'?'':'s')+" ("+(m[2]==='3 дня'?'3 days':'7 days')+")"});
})()}catch(e){}

