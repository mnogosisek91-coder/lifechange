
        var CH_GROUPS = { A: ['c5_title', 'c6_title', 'c7_title', 'c28_title'], B: ['c1_title', 'c2_title', 'c8_title', 'c9_title', 'c10_title', 'c11_title', 'c27_title'], C: ['c4_title', 'c12_title', 'c13_title', 'c14_title', 'c29_title'], D: ['c3_title', 'c15_title', 'c16_title', 'c30_title'], E: ['c17_title', 'c18_title', 'c19_title', 'c20_title', 'c21_title', 'c22_title', 'c23_title', 'c31_title'], F: ['c24_title', 'c25_title', 'c26_title', 'c32_title'] };
        function chalGroup(k) { return Object.keys(CH_GROUPS).find(g => CH_GROUPS[g].includes(k)); }
        function groupTaken(k) { return [...activeChallenges].some(a => a !== k && chalGroup(a) === chalGroup(k)); }
        let currentLang = 'ru';
        let points = 0;
        let streak = 0;
        let canSpin = true;
        let dailyClaimed = false;
        let currentChallenge = null; const reportedToday = new Set(); let streakCountedToday = false;
        let currentDailyDay = 1;
        let userPlan = 'free', planUntil = 0;
        const activeChallenges = new Set(), usedFiles = new Set(), usedCodes = new Set(), watchedVideos = new Set(), readNotifs = new Set(), droppedCh = new Set(); let surveyDone = false;
        const TODAY = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })();
        let user = null, histDays = new Set(), dailyCount = 0, lastClaim = '';
        let checkins = {}, usedHashes = [], remTime = '', remFired = '', pendingChallenge = null, checkinSkipped = false, pendingHash = null;
        (function loadState() {
            try {
                const o = JSON.parse(localStorage.getItem('lc_state_v2') || '{}');
                if(typeof o.points === 'number') points = o.points;
                
                if(o.planUntil && o.planUntil > Date.now()) { userPlan = 'pro'; planUntil = o.planUntil; }
                (o.active || []).forEach(x => activeChallenges.add(x));
                (o.files || []).forEach(x => usedFiles.add(x));
                (o.codes || []).forEach(x => usedCodes.add(x)); (o.videos || []).forEach(x => watchedVideos.add(x)); surveyDone = !!o.survey; user = o.user || null; histDays = new Set(o.histDays || []); dailyCount = o.dailyCount || 0; lastClaim = o.lastClaim || ''; checkins = o.checkins || {}; usedHashes = o.hashes || []; remTime = o.remTime || ''; remFired = o.remFired || ''; (o.notifs || []).forEach(x => readNotifs.add(x));
                if(o.day === TODAY) {
                    (o.reported || []).forEach(x => reportedToday.add(x));
                    streakCountedToday = !!o.streakCounted; canSpin = o.canSpin !== false; dailyClaimed = !!o.dailyClaimed;
                }
            } catch(e) {}
        })();
        const dateStr = off => { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
        function computeStreak() { const has = d => histDays.has(d) || !!(window.lcFreeze && window.lcFreeze.has(d)); let off = has(TODAY) ? 0 : -1, n = 0; while(has(dateStr(off))) { n++; off--; } return n; }
        streak = computeStreak();
        if(lastClaim !== TODAY && lastClaim !== dateStr(-1)) dailyCount = 0;
        dailyClaimed = lastClaim === TODAY;
        currentDailyDay = dailyClaimed ? ((dailyCount - 1) % 7) + 1 : (dailyCount % 7) + 1;
        function saveState() {
            if(window.__noSave) return;
            try { localStorage.setItem('lc_state_v2', JSON.stringify({ points, streak, planUntil, active: [...activeChallenges], files: [...usedFiles], codes: [...usedCodes], videos: [...watchedVideos], survey: surveyDone, user, histDays: [...histDays].slice(-120), dailyCount, lastClaim, checkins, hashes: usedHashes, remTime, remFired, notifs: [...readNotifs], day: TODAY, reported: [...reportedToday], streakCounted: streakCountedToday, canSpin, dailyClaimed })); } catch(e) {}
        }
        setInterval(saveState, 1000); window.addEventListener('beforeunload', saveState);

        const dailyRewards = [
            { day: 1, p: 5, val: "5" }, { day: 2, p: 10, val: "10" }, { day: 3, p: 15, val: "15" },
            { day: 4, p: 20, val: "20" }, { day: 5, p: 25, val: "25" }, { day: 6, p: 30, val: "30" },
            { day: 7, p: 50, val: "Бокс" }
        ];

        function renderDailyRewards() {
            const grid = document.getElementById('dailyRewardsGrid');
            if(!grid) return;
            grid.innerHTML = '';
            dailyRewards.forEach((r) => {
                const div = document.createElement('div');
                let statusClass = '';
                if(r.day < currentDailyDay) statusClass = 'claimed';
                else if(r.day === currentDailyDay && !dailyClaimed) statusClass = 'current';
                else if(r.day === currentDailyDay && dailyClaimed) statusClass = 'claimed';

                div.className = `reward-card ${statusClass}`;
                div.innerHTML = `
                    <div class="reward-day">День ${r.day}</div>
                    <div class="reward-icon">${r.day === 7 ? '🎁' : '⚡'}</div>
                    <div class="reward-val">${r.val}</div>
                `;
                grid.appendChild(div);
            });
        }
        renderDailyRewards();

        function claimDailyReward() {
            if(dailyClaimed) return alert('Награда за сегодня уже получена. Приходите завтра!');
            const dp = dailyRewards[currentDailyDay - 1].p, v = PARTNER_VIDEOS[(new Date().getDate() + currentDailyDay) % PARTNER_VIDEOS.length];
            document.getElementById('dailyBonusText').innerHTML = `Посмотрите короткое видео нашего партнёра до конца и получите <b style="color:#f6dc9a">+${dp * 2}</b> вместо +${dp}.`;
            mountPlayer(document.getElementById('dailyPlayer'), videoSrc(v), () => finishDaily(dp * 2));
            openModal('dailyBonusModal');
        }
        function claimDailyPlain() { finishDaily(dailyRewards[currentDailyDay - 1].p); }
        function finishDaily(amount) {
            if(dailyClaimed) return;
            dailyClaimed = true; points += amount; dailyCount += 1; lastClaim = TODAY;
            syncUI(); renderDailyRewards(); saveState();
            playSound('win'); closeVideoModal('dailyBonusModal');
            alert('🎉 Ежедневная награда получена: +' + amount + ' искр!');
        }

        function toggleLike(btn) {
            const countSpan = btn.querySelector('.like-count');
            let count = parseInt(countSpan.textContent);
            if(btn.classList.contains('liked')) {
                btn.classList.remove('liked');
                countSpan.textContent = count - 1;
            } else {
                btn.classList.add('liked');
                countSpan.textContent = count + 1;
                playSound('success');
            }
        }

        function playSound(type) {
            try {
                const ctx = new (window.AudioContext || window.webkitAudioContext)();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain); gain.connect(ctx.destination);
                if (type === 'success') {
                    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
                    osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.1, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
                    osc.start(); osc.stop(ctx.currentTime + 0.3);
                } else if (type === 'win') {
                    osc.frequency.setValueAtTime(440, ctx.currentTime);
                    osc.frequency.setValueAtTime(554.37, ctx.currentTime + 0.1);
                    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.2);
                    gain.gain.setValueAtTime(0.15, ctx.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                    osc.start(); osc.stop(ctx.currentTime + 0.5);
                }
            } catch(e) {}
        }

        const translations = {
            ru: {
                nav_home: "Главная", nav_community: "👥 Сообщество", nav_rewards: "🎁 Награды", nav_expander: "💪 Эспандер", nav_partners: "🤝 Партнёры", nav_about: "ℹ️ О нас", nav_challenges: "Челленджи", nav_feed: "📸 Лента", nav_leaderboard: "🏆 Рейтинг", nav_plans: "Тарифы", nav_psychology: "🧠 Психолог", nav_profile: "Профиль", nav_wheel: "Колесо", nav_shop: "Магазин", nav_mentor: "ИИ-Наставник",
                pts: "искр", btn_login: "Вход", hero_title: "Платформа твоего личностного роста",
                hero_desc: "LifeChange — это экосистема для формирования полезных привычек, дисциплины и борьбы с зависимостями. Преврати работу над собой в увлекательную игру: выполняй челленджи, подтверждай результат отчетами, получай искры и меняй их на реальные призы.",
                btn_start_now: "Выбрать челлендж", btn_plans: "Тарифы подписки", f1_title: "🎯 Трекинг и Дисциплина", f1_desc: "Выбирай направления: от похудения и тренировок до отказа от курения и ежедневного чтения.",
                f2_title: "🧠 Психологическая помощь", f2_desc: "Консультации психолога с высшим профильным образованием: онлайн-сессии или очные встречи в Ташкенте.", f3_title: "🎁 Магазин Вознаграждений", f3_desc: "Обменивайте искры на брендовый мерч, книги, скидки партнёров, мистери-боксы и подарки.",
                title_challenges: "Доступные Челленджи", cat_health: "Здоровье", cat_habit: "Дисциплина", cat_mind: "Интеллект",
                c1_title: "Похудение & Кардио", c1_desc: "Три задания в день: утренняя зарядка, прогулка после обеда и 10 000 шагов. Искры начисляются, когда выполнены все три.",
                c2_title: "Набор массы & Сила", c2_desc: "Три задания в день: силовая тренировка, белок в каждом приёме пищи и растяжка. Искры начисляются, когда выполнены все три.",
                c3_title: "Брось курить (100 дней)", c3_desc: "Три задания в день: день без никотина, замена привычки и запись в дневник. Искры начисляются, когда выполнены все три.",
                c4_title: "Чтение книг (30 страниц)", c4_desc: "Три задания в день: 30 страниц, чтение без телефона и запись главной мысли. Искры начисляются, когда выполнены все три.",
                btn_start: "Начать челлендж", plans_title: "💎 Выберите ваш план трансформации", plans_subtitle: "Инвестируйте в свою дисциплину и достижение целей",
                p1_name: "Boshlang'ich (Старт)", p2_name: "Pro Intizom (PRO)", p3_name: "VIP Transformatsiya",
                p1_f1: "Этап 1 всех челленджей бесплатно", p1_f2: "Колесо фортуны раз в день", p1_f3: "Базовая статистика профиля",
                p2_f1: "Этапы 2 и 3 всех челленджей", p2_f2: "2x Начисление искр за отчеты", p2_f3: "Заморозка стрика (1 замена в месяц)", p2_f4: "Безлимитные консультации ИИ-Наставника",
                p3_f1: "Всё, что входит в тариф PRO", p3_f2: "Личный куратор и проверка видеоотчетов", p3_f3: "Персональный план питания/тренировок", p3_f4: "Доступ в закрытый VIP-чат с лидером",
                btn_current: "Текущий тариф", btn_choose: "Подключить PRO", btn_choose_vip: "Стать VIP",
                wheel_title: "Ежедневное Колесо Фортуны", wheel_desc: "Крути колесо раз в день и забирай бонусные искры!",
                btn_spin: "Вращать бесплатно", mentor_title: "🤖 ИИ-Наставник по дисциплине", btn_send: "Отправить", modal_upload_desc: "Прикрепите фото или видео результат за сегодня, чтобы получить искры:",
                btn_send_report: "Отправить отчёт", auth_title: "Вход / Регистрация", btn_enter: "Зарегистрироваться и войти", footer: "Все права защищены. Развивайся каждый день!"
            },
            uz: {
                nav_home: "Bosh sahifa", nav_community: "👥 Jamiyat", nav_rewards: "🎁 Sovrinlar", nav_expander: "💪 Ekspander", nav_partners: "🤝 Hamkorlar", nav_about: "ℹ️ Biz haqimizda", nav_challenges: "Chellenjlar", nav_feed: "📸 Tasvirlar", nav_leaderboard: "🏆 Reyting", nav_plans: "Tariflar", nav_psychology: "🧠 Psixolog", nav_profile: "Profil", nav_wheel: "G'ildirak", nav_shop: "Do'kon", nav_mentor: "AI-Murabbiy",
                pts: "uchqun", btn_login: "Kirish", hero_title: "Shaxsiy rivojlanish platformangiz",
                hero_desc: "LifeChange — bu foydali odatlarni shakllantirish, intizom va yomon odatlardan xalos bo'lish ekotizimidir. O'z ustingizda ishlashni o'yinga aylantiring: vazifalarni bajaring, hisobotlarni yuklang va uchqunlarni sovg'alarga almashtiring.",
                btn_start_now: "Chellenjni tanlash", btn_plans: "Obuna tariflari", f1_title: "🎯 Intizom va Nazorat", f1_desc: "Ozishdan tortib chekishni tashlash va kitob o'qishgacha bo'lgan yo'nalishlarni tanlang.",
                f2_title: "🧠 Psixologik yordam", f2_desc: "Oliy psixologik ma'lumotli psixolog maslahatlari: onlayn sessiyalar yoki Toshkentda shaxsiy uchrashuvlar.", f3_title: "🎁 Mukofotlar Do'koni", f3_desc: "Uchqunlarni brend kiyimlariga, kitoblarga, do'konlar chegirmalariga va sovg\'alarga almashtiring.",
                title_challenges: "Mavjud Chellenjlar", cat_health: "Salomatlik", cat_habit: "Intizom", cat_mind: "Intellekt",
                c1_title: "Ozish va Kardio", c1_desc: "Kuniga uchta topshiriq: ertalabki badantarbiya, tushlikdan keyin sayr va 10 000 qadam. Uchqunlar uchalasi bajarilganda beriladi.",
                c2_title: "Mushak massasini oshirish", c2_desc: "Kuniga uchta topshiriq: kuch mashg\'uloti, har ovqatda oqsil va cho\'zilish. Uchqunlar uchalasi bajarilganda beriladi.",
                c3_title: "Chekishni tashlash", c3_desc: "Kuniga uchta topshiriq: nikotinsiz kun, odatni almashtirish va kundalikka yozish. Uchqunlar uchalasi bajarilganda beriladi.",
                c4_title: "Kitob o'qish (30 sahifa)", c4_desc: "Kuniga uchta topshiriq: 30 bet, telefonsiz o\'qish va asosiy fikrni yozish. Uchqunlar uchalasi bajarilganda beriladi.",
                btn_start: "Boshlash", plans_title: "💎 Transformatsiya rejangizni tanlang", plans_subtitle: "Intizomingiz va maqsadlaringizga sarmoya kiriting",
                p1_name: "Boshlang'ich", p2_name: "Pro Intizom", p3_name: "VIP Transformatsiya",
                p1_f1: "Barcha chellenjlarning 1-bosqichi bepul", p1_f2: "Kuniga bir marta omad g'ildiragi", p1_f3: "Profilning asosiy statistikasi",
                p2_f1: "Barcha chellenjlarning 2 va 3-bosqichlari", p2_f2: "Hisobotlar uchun 2x uchqun", p2_f3: "Strikni muzlatish (oyiga 1 marta)", p2_f4: "AI-Murabbiy bilan cheksiz muloqot",
                p3_f1: "PRO tarifidagi barcha imkoniyatlar", p3_f2: "Shaxsiy kurator va video nazorati", p3_f3: "Shaxsiy ovqatlanish va mashq rejasi", p3_f4: "Yopiq VIP-chatga kirish",
                btn_current: "Joriy tarif", btn_choose: "PRO-ni yoqish", btn_choose_vip: "VIP bo'lish",
                wheel_title: "Kunlik Omad G'ildiragi", wheel_desc: "G'ildirakni aylantiring va bonus uchqunlarni yutib oling!",
                btn_spin: "Bepul aylantirish", mentor_title: "🤖 AI-Murabbiy", btn_send: "Yuborish", modal_upload_desc: "Uchqun olish uchun bugungi rasm yoki video hisobotingizni biriktiring:",
                btn_send_report: "Hisobotni yuborish", auth_title: "Kirish / Ro'yxatdan o'tish", btn_enter: "Ro'yxatdan o'tish va kirish", footer: "Barcha huquqlar himoyalangan. Har kuni rivojlaning!"
            }
        };

        // ===== календарь активности: помесячно, слева направо =====
        let visitDays = new Set();
        try { visitDays = new Set(JSON.parse(localStorage.getItem('lc_visit_days') || '[]')); } catch(e) {}
        try { if(!visitDays.has(TODAY)) { visitDays.add(TODAY); localStorage.setItem('lc_visit_days', JSON.stringify([...visitDays].sort().slice(-500))); } } catch(e) {}
        const CAL_MO = { ru: ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
                         uz: ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentyabr','Oktyabr','Noyabr','Dekabr'],
                         en: ['January','February','March','April','May','June','July','August','September','October','November','December'] };
        const CAL_WD = { ru: ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'], uz: ['Du','Se','Ch','Pa','Ju','Sh','Ya'], en: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'] };
        const CAL_LG = { ru: ['Заходил','Сдан отчёт'], uz: ['Kirgan','Hisobot topshirilgan'], en: ['Visited','Report submitted'] };
        function calLang() { return currentLang === 'uz' ? 'uz' : (window.UI_EN ? 'en' : 'ru'); }
        const _t0 = new Date(); let calY = _t0.getFullYear(), calM = _t0.getMonth();
        function calShift(d) {
            let m = calM + d, y = calY; if(m < 0) { m = 11; y--; } else if(m > 11) { m = 0; y++; }
            if(y > _t0.getFullYear() || (y === _t0.getFullYear() && m > _t0.getMonth())) return;
            calY = y; calM = m; initHabitGrid();
        }
        function initHabitGrid() {
            const grid = document.getElementById('habitGrid'); if(!grid) return;
            const L = calLang();
            document.getElementById('calTitle').textContent = CAL_MO[L][calM] + ' ' + calY;
            document.getElementById('calWd').innerHTML = CAL_WD[L].map(x => '<span>' + x + '</span>').join('');
            const lg = CAL_LG[L], l1 = document.querySelector('.cal-l1'), l2 = document.querySelector('.cal-l2'); if(l1) l1.textContent = lg[0]; if(l2) l2.textContent = lg[1];
            const isNow = calY === _t0.getFullYear() && calM === _t0.getMonth();
            document.getElementById('calNext').disabled = isNow;
            const first = (new Date(calY, calM, 1).getDay() + 6) % 7, days = new Date(calY, calM + 1, 0).getDate();
            let h = '';
            for(let i = 0; i < first; i++) h += '<div class="cal-cell empty"></div>';
            for(let d = 1; d <= days; d++) {
                const ds = calY + '-' + String(calM + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
                const rep = histDays.has(ds), on = rep || visitDays.has(ds), frz = !rep && !!(window.lcFreeze && window.lcFreeze.has(ds));
                h += '<div class="cal-cell' + (rep ? ' rep' : frz ? ' frz' : on ? ' on' : '') + (ds === TODAY ? ' today' : '') + (ds > TODAY ? ' future' : '') + '">' + d + '</div>';
            }
            grid.className = 'cal-grid'; grid.innerHTML = h;
        }
        initHabitGrid();

        let rewardsMode = 'earn';
        function rewardsView(v) { rewardsMode = v; switchTab('rewards'); }
        function switchTab(tabId) {
            try { sessionStorage.setItem('lc_tab', String(tabId)); } catch(e) {}
            if (tabId === 'mentor') tabId = 'challenges';
            if (tabId === 'wheel' || tabId === 'partners') { rewardsMode = 'earn'; tabId = 'rewards'; }
            else if (tabId === 'shop') { rewardsMode = 'spend'; tabId = 'rewards'; }
            document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.nav-link, .bn-btn').forEach(el => el.classList.remove('active'));
            const groups = { community: ['leaderboard'] /* лента «Скоро» скрыта, пока нет участников */, rewards: rewardsMode === 'earn' ? ['wheel', 'partners'] : ['shop'] };
            (groups[tabId] || [tabId]).forEach(t => document.getElementById('tab-' + t).classList.add('active'));
            document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.v === rewardsMode));
            const navKey = tabId === 'expander' ? 'rewards' : tabId;
            document.querySelectorAll('.nav-link').forEach(el => { if (el.getAttribute('onclick').includes("'" + navKey + "'")) el.classList.add('active'); });
            { const nm = document.getElementById('navMore'); if (nm && !document.querySelector('nav .nav-link.active')) nm.classList.add('active'); }
            const bnKey = ['home', 'challenges', 'rewards', 'psychology'].includes(navKey) ? navKey : 'more';
            document.querySelectorAll('.bn-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === bnKey));
            refreshLocks();
            window.scrollTo(0, 0);
        }

        function toggleLanguage() {
            currentLang = currentLang === 'ru' ? 'uz' : 'ru';
            document.getElementById('langBtn').textContent = currentLang === 'ru' ? 'UZ' : 'RU';
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[currentLang][key]) el.textContent = translations[currentLang][key];
            });
        }

        const TG_USERNAME = 'LifeChangeSuLen'; // ник в Telegram без @ — сюда придут заявки
        function fillSlots() {
            const d = document.getElementById('psyDate'), t = document.getElementById('psyTime');
            if(!d || d.options.length) return;
            const now = new Date();
            for(let i = 1; d.options.length < 7; i++) {
                const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
                if(x.getDay() === 0) continue;
                d.add(new Option(x.toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' }), x.toLocaleDateString('ru-RU')));
            }
            ['10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00', '18:00'].forEach(h => t.add(new Option(h, h)));
        }
        function bookingReady() {
            if(!document.getElementById('psyName').value.trim() || !document.getElementById('psyPhone').value.trim()) { alert('Укажите имя и номер телефона.'); return false; }
            if(!document.getElementById('agreePsy').checked) { alert('Для записи необходимо согласие на обработку персональных данных.'); return false; }
            return true;
        }
        function sendTelegramBooking() {
            if(!bookingReady()) return;
            const g = id => document.getElementById(id).value.trim();
            const text = `Заявка на консультацию (LifeChange)\nУслуга: ${selectedPayTariff.replace('Психолог: ', '')} — ${selectedPayPrice.toLocaleString('ru-RU')} So'm\nДата: ${g('psyDate')} в ${g('psyTime')}\nИмя: ${g('psyName')}\nТелефон: ${g('psyPhone')}\n${document.getElementById('psyTopic').value}`;
            const url = TG_USERNAME ? `https://t.me/${TG_USERNAME}?text=${encodeURIComponent(text)}` : `https://t.me/share/url?url=%20&text=${encodeURIComponent(text)}`;
            window.open(url, '_blank');
        }
        function copyCard() {
            const n = '5614686811723116';
            if(navigator.clipboard) navigator.clipboard.writeText(n).then(() => alert('Номер карты скопирован'), () => lcPrompt('Скопируйте номер карты:', n, { readonly: true }));
            else lcPrompt('Скопируйте номер карты:', n, { readonly: true });
        }
        function sendReceipt() {
            track('receipt_sent');
            const text = `Здравствуйте! Оплатил(а) через LifeChange.\nУслуга: ${selectedPayTariff}\nСумма: ${selectedPayPrice.toLocaleString('ru-RU')} So'm${(typeof accountEmail !== 'undefined' && accountEmail) ? '\nАккаунт: ' + accountEmail : ''}\nЧек прикрепляю.${document.getElementById('payGift').style.display === 'block' ? '\nПодарок: эспандер, прошу связаться по получению.' : ''}`;
            window.open(`https://t.me/${TG_USERNAME}?text=${encodeURIComponent(text)}`, '_blank');
            if(!/^Психолог/.test(selectedPayTariff) && !surveyDone) { closeModal('payModal'); openModal('surveyModal'); }
        }
        document.querySelectorAll('.exp-img').forEach(i => { if(!i.src || i.id !== 'expImgMain') i.src = document.getElementById('expImgMain').src; });
        const BOXES = {
            silver: { name: 'Серебряный', cost: 500, prizes: [{p:200,w:45},{p:400,w:30},{p:600,w:15},{p:1000,w:8},{p:2500,w:2}] },
            gold: { name: 'Золотой', cost: 2000, prizes: [{p:800,w:45},{p:1600,w:30},{p:2400,w:15},{p:4000,w:8},{p:10000,w:2}] },
            platinum: { name: 'Платиновый', cost: 5000, prizes: [{p:2000,w:45},{p:4000,w:30},{p:6000,w:15},{p:10000,w:8},{p:25000,w:2}] }
        };
// ---------- ваш недельный рейтинг (искры за 7 дней) ----------
var lcWeek = null, lcRank = null, lcCtx = null;
function paintWeek() { const e = document.getElementById('leaderboardUserPoints'); if(e) e.textContent = (lcWeek == null ? '—' : Number(lcWeek).toLocaleString('ru-RU')) + ' ⚡'; const r = document.getElementById('lbMyRank'); if(r) { r.hidden = !(lcRank > 0); r.textContent = lcRank > 0 ? '№ ' + lcRank : ''; } try { paintLb(); } catch(e) {} }
async function loadWeek() {
  if(!(()=>{try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sb-')&&k.endsWith('-auth-token'))return true;}}catch(e){}return false;})()) { lcCtx = null; paintWeek(); return; } // гость: «моя неделя» ему недоступна, не дёргаем сервер
  try { lcCtx = await rpc('my_week_context'); lcWeek = Number(lcCtx && lcCtx.points) || 0; lcRank = lcCtx && lcCtx.pos > 0 ? Number(lcCtx.pos) : null; }
  catch(e) { lcCtx = null; try { lcWeek = Number(await rpc('my_week_points')) || 0; } catch(e2) {} try { const r = await rpc('my_week_rank'); lcRank = (r == null) ? null : Number(r); } catch(e3) {} }
  paintWeek();
}
const LBT = {
  ru: { none: 'Сдайте отчёт, чтобы попасть в рейтинг недели', first: 'Вы на 1-м месте! Удерживайте лидерство', more: (g, p) => 'Ещё ' + g + ' {B} до ' + p + '-го места' },
  uz: { none: "Haftalik reytingga tushish uchun hisobot topshiring", first: "Siz 1-o'rindasiz! Yetakchilikni saqlang", more: (g, p) => p + "-o'ringacha yana " + g + ' {B}' },
  en: { none: 'Submit a report to enter the weekly ranking', first: 'You are in 1st place! Keep the lead', more: (g, p) => g + ' {B} more to reach #' + p }
};
function paintLb() {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const m = (typeof langMode === 'function') ? langMode() : 'ru', t = LBT[m] || LBT.ru, bolt = '<svg width="13" height="13" style="vertical-align:-2px"><use href="#i-bolt"/></svg>';
  const pc = document.getElementById('lbMyRank') && document.getElementById('lbMyRank').closest('.pcard'); if(!pc) return;
  let hint = document.getElementById('lbHint');
  if(!hint) { hint = document.createElement('div'); hint.id = 'lbHint'; hint.setAttribute('data-notr', ''); hint.style.cssText = 'margin:-4px 4px 12px;text-align:center;font-size:.88rem;color:#fde68a'; pc.insertAdjacentElement('afterend', hint); }
  if(!sbUid) { hint.style.display = 'none'; } else {
    hint.style.display = '';
    if(!(lcRank > 0)) hint.innerHTML = t.none;
    else if(lcRank === 1) hint.innerHTML = t.first;
    else if(lcCtx && lcCtx.above != null) hint.innerHTML = t.more(Math.max(1, Number(lcCtx.above) - Number(lcWeek) + 1), lcRank - 1).replace('{B}', bolt);
    else hint.innerHTML = '';
  }
  const box = document.querySelector('#tab-leaderboard div[style*="max-width: 750px"]'); if(!box) return;
  box.querySelectorAll('.lb-near').forEach(e => e.remove());
  box.querySelectorAll('.leaderboard-row').forEach((e, i) => { const me = lcRank > 0 && lcRank <= 10 && i === lcRank - 1; e.style.borderColor = me ? 'var(--gold-color)' : ''; e.style.boxShadow = me ? '0 0 0 1px var(--gold-color)' : ''; });
  if(lcRank > 10 && lcCtx && lcCtx.near && lcCtx.near.length) {
    const rows = lcCtx.near.filter(r => r.pos > 10).map(r => `<div class="leaderboard-row" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;margin-bottom:8px;border:1px solid ${r.me ? 'var(--gold-color)' : 'var(--border-color)'};${r.me ? 'box-shadow:0 0 0 1px var(--gold-color);' : ''}border-radius:12px;background:var(--card-bg);"><div style="display:flex;align-items:center;gap:12px;"><span style="font-weight:800;min-width:34px;text-align:center;color:#fde68a">№ ${r.pos}</span><b>${esc(r.me ? ((document.getElementById('profileNameDisplay') || {}).textContent || r.name) : (r.name || ''))}</b></div><span style="font-weight:800;color:#f6dc9a;">${Number(r.points).toLocaleString('ru-RU')} ${bolt}</span></div>`).join('');
    box.insertAdjacentHTML('beforeend', '<div class="lb-near" data-notr><div style="text-align:center;opacity:.6;margin:2px 0 8px;letter-spacing:.3em">⋯</div>' + rows + '</div>');
  }
}
        function openBox(key) {
            const b = BOXES[key], out = document.getElementById('boxResult');
            if(points < b.cost) { alert('Недостаточно искр!'); return; }
            points -= b.cost;
            let r = Math.random() * 100, win = b.prizes[0].p;
            for(const x of b.prizes) { r -= x.w; if(r < 0) { win = x.p; break; } }
            points += win;
            document.getElementById('userPoints').textContent = points;
            paintWeek(); loadWeek(); syncProfile();
            playSound(win >= b.cost ? 'win' : 'success');
            out.style.color = win >= b.cost ? '#34d399' : '#f59e0b';
            out.textContent = `${b.name} бокс: выпало ${win.toLocaleString('ru-RU')} ⚡ (стоимость ${b.cost.toLocaleString('ru-RU')} ⚡)`;
        }
        const PLACEHOLDER_VIDEO = "data:video/mp4;base64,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BwAD0cBn9X33LfffffffffffffffffffffffffNIJ5Uvffct99999999999999999999999980hsq9S99y33333333333333333333333331IJOE2ibRNokp8fffffffffffffffffffffffffN6omlpbW1tbW1tbW1tf/+72HRXABYvz8hOQHPCD9dAAM2iTG/Rkd0wBtPdl0tf7sMZVmhTvsq/cRN4TyI7pyf4IEjFCtrAJO9LCcFmaOzG+FV4/9xfd/k4AEEtDVL2EfrOT4O5iQcRbbwHK26jM2O/wpiRZnFdm1Wyic2/76QcjQKdy0YRbb/hiuKoR7gJzFMDTA7LJOIdwl0+lO7/h9aof4ACR+iZ02on8ypmi9J5qGGABzSejsaRv39AzPLWpnP6ERGFYJiO7Kztp18N9r/qvrh0oIlAdqkFmXGrgLcofJ74j/77iJOCe1XZsf+s5GSD09Q/30+ApLPLxZ3YvE/4MVGOA9tBkz/O3JMjVsCt8J0sZ2N1ZNra2tra2tra2tra1IJOPvvuW++++++///azQgM4ALH+bkJyg54HH664ADNokzNkJFVAAPEtj1keHiP/baIzikjANQhG/tZmN5FK83LmvhReTSV//fBAsI0KzKAMezyJ80OtEClvtG+kqS5EROWUvxsAHh2jVRMzJj+ZITNCymM4//Wg0Roc80zML0AAAf7WcLN7oq/74MPH3/9vDhAJRSgiQi1pIoWf+2X7/geC7q8/4iN2xFtrz1UV/4aGBgRnru67/+h6BT1pHrRzt94BWR6MvZLJ/9+A4r1ntenR+uDOIGoeEZGklhUbfxX7Hnn6JQKY/LVr7h///+xptNOaj/9oFda+6j///wClFs9Fut3Lb/aBeNa8kY67v8GArMjX6RMt/v7IcdVvnt//bwgJlcJchtyxOsDxUIs87IMMf12YVV2QzP2lMaJDj77777777775pgvZVfffct999999/a0trTlQ0ZsQOz7SW/3tAIDJRsxzq/EyFfI7rlzfwevhT9tJV/994AFNFrQbt8hf/ucznMSPvyf/UWB3WGbivu+lnAp5TluGPdsGQxwHkAD+9Ammfq2z88BZwsgx4GFXCD4Y+lPPGhT4iOtQXVY9YMcEAAHnmpwuTHKb9Xc66/v0OC3D/PHwWPz7S2TzgKzTruvnK5bH+fwxAQCoGEEgCeTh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";
        const PARTNER_VIDEOS = [
            { id: 'p1', title: 'Промо: маркетплейс', desc: 'Короткий ролик о скидках для участников LifeChange.', points: 20, src: null },
            { id: 'p2', title: 'Промо: книжный магазин', desc: 'Книги и скидки для тех, кто читает каждый день.', points: 20, src: null },
            { id: 'p3', title: 'Промо: фитнес-клуб', desc: 'Тренировки и скидка для участников челленджей.', points: 20, src: null }
        ];
        const videoSrc = v => v.src || PLACEHOLDER_VIDEO;
        function mountPlayer(box, src, onDone) {
            box.innerHTML = '<div class="vp"><video playsinline preload="metadata" disablepictureinpicture></video><div class="vp-bar"><div class="vp-fill"></div></div><div class="vp-row"><button class="btn btn-gold vp-play" style="width:auto;padding:8px 18px">▶ Смотреть</button><span class="vp-time">0:00</span></div><p class="vp-note">Перемотка отключена. Награда начисляется, когда видео досмотрено до конца.</p></div>';
            const v = box.querySelector('video'), fill = box.querySelector('.vp-fill'), btn = box.querySelector('.vp-play'), tm = box.querySelector('.vp-time');
            let maxT = 0, done = false;
            const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
            v.src = src;
            v.addEventListener('loadedmetadata', () => { tm.textContent = '0:00 / ' + fmt(v.duration); });
            v.addEventListener('timeupdate', () => {
                if(!v.seeking && v.currentTime <= maxT + 1.5) maxT = Math.max(maxT, v.currentTime);
                if(v.duration) { fill.style.width = (v.currentTime / v.duration * 100) + '%'; tm.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration); }
            });
            v.addEventListener('seeking', () => { if(v.currentTime > maxT + 0.5) v.currentTime = maxT; });
            v.addEventListener('ratechange', () => { if(v.playbackRate !== 1) v.playbackRate = 1; });
            v.addEventListener('play', () => { btn.textContent = '⏸ Пауза'; });
            v.addEventListener('pause', () => { if(!done) btn.textContent = '▶ Продолжить'; });
            v.addEventListener('ended', () => {
                if(!done && v.duration && maxT >= v.duration - 1.5) { done = true; btn.textContent = '✅ Просмотрено'; btn.disabled = true; onDone(); }
            });
            document.addEventListener('visibilitychange', () => { if(document.hidden) v.pause(); });
            btn.onclick = () => { if(v.paused) v.play(); else v.pause(); };
        }
        function closeVideoModal(id) {
            const m = document.getElementById(id);
            m.querySelectorAll('video').forEach(v => v.pause());
            m.querySelector('.player-box').innerHTML = '';
            closeModal(id);
        }
        function renderPartners() {
            document.getElementById('partnersGrid').innerHTML = PARTNER_VIDEOS.map(v => {
                const got = watchedVideos.has(v.id);
                return `<div class="shop-card"><div class="shop-icon">🎬</div><h4>${v.title}</h4><p style="color: var(--text-secondary); font-size: 0.8rem; margin: 5px 0;">${v.desc}</p><div class="shop-price">${got ? '✅ Искры получены' : '+' + v.points + ' ⚡'}</div><button class="btn ${got ? 'btn-outline' : 'btn-gold'}" onclick="openPartnerVideo('${v.id}')">${got ? 'Пересмотреть' : 'Смотреть и получить искры'}</button></div>`;
            }).join('');
        }
        function openPartnerVideo(id) {
            const v = PARTNER_VIDEOS.find(x => x.id === id), got = watchedVideos.has(id);
            document.getElementById('pvTitle').textContent = v.title;
            document.getElementById('pvDesc').textContent = got ? 'Искры за это видео уже получены. Повторный просмотр награду не даёт.' : v.desc + ' Награда: +' + v.points + ' искр, один раз навсегда.';
            mountPlayer(document.getElementById('partnerPlayer'), videoSrc(v), () => {
                if(watchedVideos.has(id)) return;
                watchedVideos.add(id); points += v.points;
                syncUI(); renderPartners(); saveState(); playSound('win');
                alert('🎉 Видео просмотрено: +' + v.points + ' искр!');
            });
            openModal('partnerVideoModal');
        }
        function submitSurvey() {
            track('survey_sent');
            const g = id => document.getElementById(id).value.trim();
            const need = ['svName', 'svGoal', 'svAge', 'svExp', 'svTime', 'svBlock', 'svFocus', 'svPsy'];
            if(need.some(id => !g(id))) return alert('Пожалуйста, ответьте на все вопросы кроме последнего.');
            const text = `Анкета участника LifeChange\nТариф: ${typeof selectedPayTariff !== 'undefined' && selectedPayTariff ? selectedPayTariff : 'код активации'}\nИмя: ${g('svName')}\nЦель: ${g('svGoal')}\nВозраст: ${g('svAge')}\nОпыт: ${g('svExp')}\nВремя в день: ${g('svTime')}\nМешает: ${g('svBlock')}\nВажнее всего: ${g('svFocus')}\nПсихолог: ${g('svPsy')}\nЗдоровье: ${g('svHealth') || '—'}`;
            window.open(`https://t.me/${TG_USERNAME}?text=${encodeURIComponent(text)}`, '_blank');
            surveyDone = true; saveState(); closeModal('surveyModal');
            alert('Спасибо! Мы используем ответы только для того, чтобы вам было полезнее.');
        }
        renderPartners();
        let NOTIFS = [{ id: 'welcome', title: 'Добро пожаловать в LifeChange 👋', text: 'Выберите челлендж, выполняйте три задания в день и получайте искры. Первый шаг уже сделан.', date: '2026-10-05' }];
        const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        function renderNotifs(markRead) {
            const list = NOTIFS.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
            if(markRead) { list.forEach(n => readNotifs.add(n.id)); saveState(); try { nSave(); } catch(x) {} }
            const unread = list.filter(n => !readNotifs.has(n.id)).length, dot = document.getElementById('bellDot');
            dot.textContent = unread; dot.style.display = unread ? 'block' : 'none';
            const panel = document.getElementById('notifPanel');
            { const __h = '<div class="notif-head"><span>🔔 Уведомления</span><button class="notif-close" onclick="closeNotifs(event)" aria-label="Закрыть">✕</button></div>' + (list.length ? list.map(n => `<div class="notif-item ${readNotifs.has(n.id) ? '' : 'new'}"><b>${esc(currentLang === 'uz' && n.title_uz ? n.title_uz : n.title)}</b><p>${esc((currentLang === 'uz' && n.text_uz ? n.text_uz : n.text) || '')}</p>${/^https:\/\//.test(n.link || '') ? `<a href="${esc(n.link)}" target="_blank" rel="noopener">${esc((currentLang === 'uz' && n.linkText_uz ? n.linkText_uz : n.linkText) || 'Подробнее')}</a>` : ''}${/^[a-z]+$/.test(n.tab || '') ? `<a href="#" onclick="closeNotifs(event); switchTab('${n.tab}'); return false">${currentLang === 'uz' ? "O'qish" : 'Читать'}</a>` : ''}${n.reply ? `<button type="button" class="notif-reply" onclick="notifReply(event, '${esc(n.id)}')">${currentLang === 'uz' ? 'Javob berish' : (typeof langMode === 'function' && langMode() === 'en') ? 'Reply' : 'Ответить'}</button>` : ''}<small>${esc(n.date || '')}</small></div>`).join('') : '<div class="notif-item"><p>Пока уведомлений нет.</p></div>'); if(panel.dataset.h !== __h) { if(markRead && panel.dataset.h && panel.classList.contains('open')) { panel.querySelectorAll('.notif-item.new').forEach(e => e.classList.remove('new')); const t = document.createElement('div'); t.innerHTML = __h; panel.dataset.h = __h; } else { panel.innerHTML = __h; panel.dataset.h = __h; } } }
        }
        function toggleNotifs(e) {
            e.stopPropagation();
            const panel = document.getElementById('notifPanel');
            if(panel.classList.toggle('open')) {
                renderNotifs(false);
                setTimeout(() => { renderNotifs(true); }, 1500);
            }
        }
        document.addEventListener('click', e => { const p = document.getElementById('notifPanel'); if(!p.contains(e.target)) p.classList.remove('open'); });
        // «Ответить» в личном уведомлении (can_reply в базе) открывает чат поддержки
        function notifReply(e, id) { closeNotifs(e); track('notif_reply'); if(typeof window.openChat === 'function') window.openChat(NOTIFS.find(n => n.id === id)); }
        function closeNotifs(e) { if(e) e.stopPropagation(); document.getElementById('notifPanel').classList.remove('open'); }
        document.addEventListener('keydown', e => { if(e.key === 'Escape') closeNotifs(); });
        async function loadRemoteNotifs() {
            try {
                const r = await fetch('notifications.json?t=' + Date.now(), { cache: 'no-store' });
                if(!r.ok) return;
                const a = await r.json();
                if(Array.isArray(a) && a.length) { window.GLOBAL_NOTIFS = a.filter(n => n && n.id && n.title && !/example|пример/i.test(String(n.id) + String(n.title))); if(window.mergeNotifs) window.mergeNotifs(); else { NOTIFS = window.GLOBAL_NOTIFS; renderNotifs(false); } }
            } catch(e) {}
        }
        renderNotifs(false); loadRemoteNotifs();
        if(location.hash === '#survey') openModal('surveyModal');
        
        // ===== i18n (узбекский) =====
        const UZ_EXACT = {"дн.": "kun", "Наша разработка": "Bizning ishlanma", "💪 Кистевой эспандер LifeChange": "💪 LifeChange qo'l ekspanderi", "Пара минут в день — и вы чувствуете силу в руках, снимаете напряжение и закрепляете привычку доводить дело до конца. В подарок при любой платной подписке или за 5 000 искр.": "Kuniga bir necha daqiqa — qo'llaringizda kuch seziladi, zo'riqish yengillashadi va boshlagan ishingizni oxiriga yetkazish odati mustahkamlanadi. Istalgan pullik obuna bilan sovg'a yoki 5 000 uchqun evaziga.", "Узнать больше": "Batafsil", "🤝 Сотрудничество и предложения": "🤝 Hamkorlik va takliflar", "Магазины, клубы, бренды, специалисты и все, у кого есть идея: напишите нам, и мы обсудим, как быть полезными друг другу.": "Do'konlar, klublar, brendlar, mutaxassislar va g'oyasi borlar: bizga yozing, bir-birimizga qanday foydali bo'lishimizni muhokama qilamiz.", "ℹ️ О проекте": "ℹ️ Loyiha haqida", "Привет! Я твой виртуальный ментор. Какая у тебя цель на сегодня? Готов помочь составить план!": "Salom! Men sizning virtual mentoringizman. Bugungi maqsadingiz nima? Reja tuzishga yordam berishga tayyorman!", "📸 Живая Лента Участников": "📸 Ishtirokchilar jonli lentasi", "Поддерживайте участников сообщества, ставьте респекты и делитесь своими победами!": "Hamjamiyat ishtirokchilarini qo'llab-quvvatlang, rahmat bildiring va g'alabalaringiz bilan bo'lishing!", "Пример оформления: здесь появятся реальные отчёты и рейтинг участников после запуска.": "Namuna: ishga tushirilgandan keyin bu yerda haqiqiy hisobotlar va ishtirokchilar reytingi paydo bo'ladi.", "СK": "SK", "Сардор Каримов": "Sardor Karimov", "Челлендж: Похудение & Кардио • 15 минут назад": "Chellenj: Ozish va kardio • 15 daqiqa oldin", "Сегодня выбил 12 400 шагов в парке Навои! Погода шикарная, стрик 14 дней подряд 🔥": "Bugun Navoiy bog'ida 12 400 qadam tashladim! Ob-havo ajoyib, ketma-ket 14 kunlik seriya 🔥", "🔥 Респект (": "🔥 Rahmat (", "✓ Отчёт принят": "✓ Hisobot qabul qilindi", "МA": "MA", "Мадина Абдуллаева": "Madina Abdullayeva", "Челлендж: Чтение книг • 2 часа назад": "Chellenj: Kitob o'qish • 2 soat oldin", "Прочитала еще 35 страниц книги «Атомные привычки». Цитата дня: «Вы не поднимаетесь до уровня своих целей, вы опускаетесь до уровня своих систем».": "«Atom odatlar» kitobining yana 35 betini o'qidim. Kun iqtibosi: «Siz maqsadlaringiz darajasiga ko'tarilmaysiz, tizimlaringiz darajasiga tushasiz».", "🏆 Топ Лидеров Недели": "🏆 Haftaning peshqadamlari", "🏆 Топ недели": "🏆 Hafta topi", "Искры за 7 дней · траты в магазине не вычитаются": "7 kunlik uchqunlar · do'kondagi xarajatlar ayirilmaydi", "Получайте искры за выполнение челленджей и поднимайтесь в рейтинге Ташкента!": "Chellenjlarni bajarib uchqun oling va Toshkent reytingida ko'tariling!", "Сардор К.": "Sardor K.", "(Ташкент)": "(Toshkent)", "🔥 Стрик: 21 день": "🔥 Seriya: 21 kun", "Мадина А.": "Madina A.", "🔥 Стрик: 14 дней": "🔥 Seriya: 14 kun", "Султан": "Sulton", "(Вы)": "(Siz)", "🔥 Стрик: 5 дней": "🔥 Seriya: 5 kun", "Жахонгир Р.": "Jahongir R.", "Елена В.": "Yelena V.", "🔥 Спецпредложение для новых участников!": "🔥 Yangi ishtirokchilar uchun maxsus taklif!", "Попробуйте тариф": "Tarifni sinab ko'ring", "на 3 дня всего за": "3 kunga atigi", "Попробовать за 33 000 So'm": "33 000 So'm evaziga sinab ko'rish", "🔑 Уже оплатили? Введите код активации, который вам отправили в Telegram:": "🔑 To'lov qildingizmi? Telegramda yuborilgan faollashtirish kodini kiriting:", "Активировать": "Faollashtirish", "So'm / мес": "So'm / oy", "ХИТ ПРОДАЖ": "ENG KO'P SOTILADIGAN", "🎁 В подарок: кистевой эспандер LifeChange": "🎁 Sovg'a: LifeChange qo'l ekspanderi", "3 мес · 1 077 000": "3 oy · 1 077 000", "12 мес · 3 830 000": "12 oy · 3 830 000", "🧠 Профессиональная Помощь Психолога": "🧠 Psixologning professional yordami", "Психологическая поддержка при вредных привычках, тревоге, стрессе и выгорании.": "Zararli odatlar, xavotir, stress va charchoqda psixologik yordam.", "⚠️ При угрозе жизни или остром состоянии не ждите записи — вызовите скорую помощь (103).": "⚠️ Hayot uchun xavf yoki o'tkir holatda yozilishni kutmang — tez yordam chaqiring (103).", "Сабина Фарходовна Давлятова": "Sabina Farhodovna Davlyatova", "Психолог-консультант · магистр психологии · стаж более 5 лет": "Psixolog-maslahatchi · psixologiya magistri · 5 yildan ortiq tajriba", "Окончила магистратуру Белорусского государственного педагогического университета им. М. Танка по профилизации «Психологическое консультирование и психокоррекция». Научные работы посвящены переживанию тревоги и психологии девиантного поведения. Консультирует на русском и английском языках.": "M. Tank nomidagi Belarus davlat pedagogika universiteti magistraturasini «Psixologik maslahat va psixokorreksiya» yo'nalishi bo'yicha tamomlagan. Ilmiy ishlari xavotirni his etish va deviant xulq-atvor psixologiyasiga bag'ishlangan. Rus va ingliz tillarida maslahat beradi.", "Тревога и стресс": "Xavotir va stress", "Вредные привычки": "Zararli odatlar", "Выгорание": "Charchoq (burnout)", "Телесно-ориентированная терапия": "Tanaga yo'naltirilgan terapiya", "Метафорические карты": "Metaforik kartalar", "Записаться на консультацию": "Maslahatga yozilish", "🎓 Образование": "🎓 Ta'lim", "Магистр, 2023–2024": "Magistr, 2023–2024", "БГПУ им. М. Танка (Минск) — Психология, психологическое консультирование и психокоррекция": "M. Tank nomidagi BDPU (Minsk) — Psixologiya, psixologik maslahat va psixokorreksiya", "Бакалавр, до 2023": "Bakalavr, 2023 gacha", "БГПУ им. М. Танка — Практическая психология, педагог-психолог": "M. Tank nomidagi BDPU — Amaliy psixologiya, pedagog-psixolog", "Бакалавр, 2019–2023": "Bakalavr, 2019–2023", "ТГПУ им. Низами (Ташкент) — Прикладная психология, психолог": "Nizomiy nomidagi TDPU (Toshkent) — Amaliy psixologiya, psixolog", "📚 Курсы": "📚 Kurslar", ", апрель 2022": ", 2022-yil aprel", "Институт повышения квалификации и переподготовки, ЦДО «Альтернатива»": "Malaka oshirish va qayta tayyorlash instituti, «Alternativa» qo'shimcha ta'lim markazi", ", октябрь 2022": ", 2022-yil oktabr", "📜 Конференции": "📜 Konferensiyalar", "Участие в республиканской научно-практической конференции «Современные подходы в лечении психических и поведенческих расстройств», апрель 2024": "«Ruhiy va xulq-atvor buzilishlarini davolashning zamonaviy yondashuvlari» respublika ilmiy-amaliy konferensiyasida ishtirok, 2024-yil aprel", "XXIX Международный медицинский форум «Здравоохранение», Минск": "XXIX Xalqaro tibbiyot forumi «Sog'liqni saqlash», Minsk", "🏆 Достижения": "🏆 Yutuqlar", "Диплом I степени — международный студенческий конкурс «Социальная педагогика и психология девиантного поведения», 2024": "I darajali diplom — «Ijtimoiy pedagogika va deviant xulq-atvor psixologiyasi» xalqaro talabalar tanlovi, 2024", "Диплом III степени — лучший научный доклад о тревоге у узбекской и белорусской молодёжи, Минск, 2024": "III darajali diplom — o'zbek va belarus yoshlarida xavotir bo'yicha eng yaxshi ilmiy ma'ruza, Minsk, 2024", "Диплом III степени — республиканский конкурс научных работ студентов («Переживание тревоги как процесс развития субъектности личности»), 2023": "III darajali diplom — talabalar ilmiy ishlarining respublika tanlovi («Xavotirni his etish shaxs subyektivligining rivojlanish jarayoni sifatida»), 2023", "Подтверждающие документы об образовании предоставляются по запросу.": "Ta'lim haqidagi tasdiqlovchi hujjatlar so'rov bo'yicha taqdim etiladi.", "Онлайн Формат": "Onlayn format", "💻 Онлайн-Сессия с Психологом": "💻 Psixolog bilan onlayn sessiya", "Видеовстреча (Zoom / Telegram) с психологом-консультантом (магистр психологии). Конфиденциально и в удобное время.": "Psixolog-maslahatchi (psixologiya magistri) bilan video uchrashuv (Zoom / Telegram). Maxfiy va qulay vaqtda.", "So'm / 50 мин": "So'm / 50 daqiqa", "Разбор причин срывов и зависимости": "Sinishlar va qaramlik sabablarini tahlil qilish", "Проработка индивидуальных триггеров": "Shaxsiy triggerlar ustida ishlash", "Техники самоконтроля и снятия тревожности": "O'zini nazorat qilish va xavotirni kamaytirish usullari", "Записаться Онлайн": "Onlayn yozilish", "ВИЗУАЛЬНЫЙ КОНТАКТ": "YUZMA-YUZ ALOQA", "Личная Встреча": "Shaxsiy uchrashuv", "🏛️ Офлайн Приём в Кабинете": "🏛️ Kabinetda oflayn qabul", "Личная встреча и визуальный контакт со специалистом в комфортном кабинете в Ташкенте.": "Toshkentdagi qulay kabinetda mutaxassis bilan shaxsiy uchrashuv va yuzma-yuz muloqot.", "So'm / сессия": "So'm / sessiya", "Полный визуальный контакт и доверительная атмосфера": "To'liq yuzma-yuz muloqot va ishonchli muhit", "Глубокая психологическая терапия вредных привычек": "Zararli odatlarni chuqur psixologik terapiya bilan hal qilish", "Составление личного плана работы над собой": "O'z ustingizda ishlash bo'yicha shaxsiy reja tuzish", "Поддержка в мессенджере между сессиями": "Sessiyalar orasida messenjerda qo'llab-quvvatlash", "Записаться на Встречу": "Uchrashuvga yozilish", "🔥 СПЕЦПРЕДЛОЖЕНИЕ": "🔥 MAXSUS TAKLIF", "Курсовая Терапия": "Kurs terapiyasi", "🛡️ Комплексный Пакет «Свобода»": "🛡️ «Ozodlik» kompleks paketi", "4 консультации в месяц + сопровождение психолога в чате для устойчивого результата.": "Oyiga 4 ta maslahat + barqaror natija uchun chatda psixolog hamrohligi.", "Ваша выгода — 700 000 So'm": "Sizning foydangiz — 700 000 So'm", "4 Сессии (Онлайн или Офлайн на выбор)": "4 ta sessiya (onlayn yoki oflayn — tanlovingiz)", "Чат с психологом в будни (ответ в течение рабочего дня)": "Ish kunlarida psixolog bilan chat (ish kuni davomida javob)", "Поддержка в моменты тяги и срывов (в рамках чата)": "Tortish va sinish paytlarida yordam (chat doirasida)", "Выбрать Пакет": "Paketni tanlash", "⚡ Получить искры": "⚡ Uchqun olish", "🛍️ Потратить": "🛍️ Sarflash", "🎁 Ежедневная награда за заходы": "🎁 Kirish uchun kunlik mukofot", "Заходите в приложение каждый день подряд и получайте всё больше бонусов!": "Ilovaga har kuni ketma-ket kiring va tobora ko'proq bonus oling!", "Забрать награду дня": "Kun mukofotini olish", "🛍️ Магазин наград": "🛍️ Sovrinlar do'koni", "Обменивайте искры на эспандер, промокоды и мерч или испытайте удачу в мистери-боксах.": "Uchqunlarni ekspander, promokodlar va merchga almashtiring yoki sirli qutilarda omadingizni sinab ko'ring.", "Наша собственная разработка. Пара минут в день — сила в руках и заряд дисциплины.": "Bizning o'z ishlanmamiz. Kuniga bir necha daqiqa — qo'llarda kuch va intizomdan zaryad.", "Получить за искры": "Uchqun evaziga olish", "Подробнее": "Batafsil", "Промокод на маркетплейс −10%": "Marketpleysda −10% promokod", "Скидка 10% на покупки на маркетплейсе.": "Marketpleysdagi xaridlarga 10% chegirma.", "Получить": "Olish", "Скидка в книжном магазине": "Kitob do'konida chegirma", "Промокод на скидку на книги.": "Kitoblarga chegirma promokodi.", "Скидка в спортзал": "Sport zalda chegirma", "Промокод на скидку в фитнес-клубе.": "Fitnes-klubda chegirma promokodi.", "Худи LifeChange (Limited Edition)": "LifeChange hudisi (Limited Edition)", "Премиум-хлопок, фиолетовый оверсайз с вышивкой бренда. Доставка по Ташкенту.": "Premium paxta, brend kashtasi bilan binafsha oversayz. Toshkent bo'ylab yetkazib berish.", "Заказать худи": "Hudini buyurtma qilish", "🎁 Мистери-боксы": "🎁 Sirli qutilar", "Откройте бокс и выиграйте искры. Выигрыш может быть больше или меньше стоимости бокса, шансы указаны под каждым боксом.": "Qutini oching va uchqun yutib oling. Yutuq qutining narxidan ko'p yoki kam bo'lishi mumkin, imkoniyatlar har bir quti ostida ko'rsatilgan.", "Серебряный бокс": "Kumush quti", "Выигрыш: 200 · 400 · 600 · 1 000 · 2 500 ⚡": "Yutuq: 200 · 400 · 600 · 1 000 · 2 500 ⚡", "Шансы: 45% · 30% · 15% · 8% · 2%": "Imkoniyatlar: 45% · 30% · 15% · 8% · 2%", "Открыть": "Ochish", "Золотой бокс": "Oltin quti", "Выигрыш: 800 · 1 600 · 2 400 · 4 000 · 10 000 ⚡": "Yutuq: 800 · 1 600 · 2 400 · 4 000 · 10 000 ⚡", "Платиновый бокс": "Platina quti", "Выигрыш: 2 000 · 4 000 · 6 000 · 10 000 · 25 000 ⚡": "Yutuq: 2 000 · 4 000 · 6 000 · 10 000 · 25 000 ⚡", "← К наградам": "← Sovrinlarga", "Разработан и сделан с нуля основателем проекта LifeChange.": "LifeChange loyihasi asoschisi tomonidan noldan ishlab chiqilgan va yaratilgan.", "Сильные руки — сильная дисциплина": "Kuchli qo'llar — kuchli intizom", "Простой тренажёр для кисти, пальцев и предплечья. Занимайтесь дома, на работе или в дороге, хоть сидя, хоть стоя. Несколько минут в день заряжают энергией, снимают напряжение после работы и напоминают: результат строится из коротких шагов.": "Kaft, barmoqlar va bilak uchun oddiy trenajyor. Uyda, ishda yoki yo'lda, o'tirib ham, turib ham shug'ullaning. Kuniga bir necha daqiqa energiya beradi, ishdan keyingi zo'riqishni yengillashtiradi va eslatadi: natija kichik qadamlardan quriladi.", "Получить за 5 000 ⚡": "5 000 ⚡ evaziga olish", "Сила хвата и кисти.": "Changal va kaft kuchi.", "Помогает укрепить мышцы кисти, пальцев и предплечья, что полезно в спорте, на турнике и в повседневных делах.": "Kaft, barmoqlar va bilak mushaklarini mustahkamlashga yordam beradi, bu sportda, turnikda va kundalik ishlarda foydali.", "Разминка для рук.": "Qo'llar uchun razminka.", "Во время упражнений активизируется кровоток в кисти и предплечье, поэтому короткие занятия хорошо «разгоняют» руки после долгой работы за компьютером или телефоном.": "Mashq paytida kaft va bilakda qon aylanishi faollashadi, shuning uchun qisqa mashqlar kompyuter yoki telefon bilan uzoq ishlagandan keyin qo'llarni «yozib» yuboradi.", "Подходит пожилым людям.": "Keksalar uchun ham mos.", "Мягкая ежедневная гимнастика для кистей, которую можно делать сидя и в удобном темпе, без нагрузки на спину и ноги.": "O'tirib va qulay sur'atda bajarish mumkin bo'lgan, bel va oyoqlarga yuk bermaydigan yumshoq kunlik kaft gimnastikasi.", "Для всей семьи.": "Butun oila uchun.", "Школьникам и студентам помогает снять усталость рук от письма и клавиатуры, взрослым и спортсменам — держать форму кисти.": "Maktab o'quvchilari va talabalarga yozish va klaviaturadan qo'llar charchog'ini yengillashtiradi, kattalar va sportchilarga kaft formasini saqlashda yordam beradi.", "Привычка вместе с LifeChange.": "LifeChange bilan odat.", "Ежедневная тренировка кисти — простой челлендж на дисциплину.": "Kaftni har kuni mashq qildirish — intizom uchun oddiy chellenj.", "Как заниматься": "Qanday shug'ullanish kerak", "Начните с 2–3 подходов по 10–15 сжатий каждой рукой, 3–4 раза в неделю, и постепенно увеличивайте нагрузку. При боли в суставах или кисти прекратите упражнение.": "Har qo'l bilan 2–3 yondashuvda 10–15 marta qisishdan boshlang, haftasiga 3–4 marta, yukni asta-sekin oshiring. Bo'g'imlar yoki kaftda og'riq bo'lsa, mashqni to'xtating.", "Как получить": "Qanday olish mumkin", "В подарок": "Sovg'a sifatida", "при оплате любой платной подписки (PRO или VIP, в том числе на 3 и 12 месяцев).": "istalgan pullik obuna to'lovida (PRO yoki VIP, shu jumladan 3 va 12 oyga).", "За 5 000 искр": "5 000 uchqun evaziga", "в магазине наград.": "sovrinlar do'konida.", "Смотреть тарифы": "Tariflarni ko'rish", "✈️ Спросить в Telegram": "✈️ Telegramda so'rash", "Эспандер — спортивный тренажёр, а не лекарство и не медицинское изделие. При гипертонии, болезнях суставов и сосудов, а также после травм и операций проконсультируйтесь с врачом.": "Ekspander — sport trenajyori, dori ham, tibbiy buyum ham emas. Gipertoniya, bo'g'im va qon tomir kasalliklarida hamda jarohat va operatsiyalardan keyin shifokor bilan maslahatlashing.", "О LifeChange": "LifeChange haqida", "Жизнь — это мгновение, которое стоит прожить достойно.": "Hayot — munosib yashashga arziydigan bir lahza.", "Вы здесь не случайно": "Siz bu yerda tasodifan emassiz", "Если вы открыли эту страницу, скорее всего, внутри уже давно звучит голос: «так больше нельзя». Усталость, срывы, вредные привычки, дни, которые проходят впустую, ощущение, что вы живёте не так, как хотели бы. Это знакомо очень многим, и это не приговор.": "Agar bu sahifani ochgan bo'lsangiz, ehtimol, ichingizda allaqachon «bunday yashab bo'lmaydi» degan ovoz yangrayotgan bo'lsa kerak. Charchoq, sinishlar, zararli odatlar, bekorga o'tayotgan kunlar, xohlaganingizdek yashamayotgandek tuyg'u. Bu juda ko'pchilikka tanish va bu hukm emas.", "Но давайте честно: откладывать «на понедельник» можно бесконечно, а жизнь идёт прямо сейчас. Перемены начинаются не завтра, а с маленького шага сегодня. Один такой шаг вы уже сделали, когда зашли сюда.": "Ammo ochig'i: «dushanbaga» cheksiz kechiktirish mumkin, hayot esa aynan hozir o'tmoqda. O'zgarishlar ertaga emas, bugungi kichik qadamdan boshlanadi. Bunday qadamni bu yerga kirganingizda allaqachon tashladingiz.", "Выдохните. Здесь вас никто не осуждает. Не важно, сколько раз вы срывались раньше: важно, что вы пришли снова.": "Nafas oling. Bu yerda sizni hech kim hukm qilmaydi. Avval necha marta singaningiz muhim emas: qaytib kelganingiz muhim.", "Зачем мы создали LifeChange": "Nega LifeChange'ni yaratdik", "LifeChange — платформа дисциплины и полезных привычек. Мы хотим помочь людям разобраться с вредными привычками и убрать эффект саморазрушения: курение, лишний вес, бесконечные часы в телефоне, сбитый режим, срывы. Мы не воюем с вами, мы шаг за шагом возвращаем вам контроль над собственной жизнью.": "LifeChange — intizom va foydali odatlar platformasi. Biz odamlarga zararli odatlarni tushunishga va o'zini o'zi buzish ta'sirini yo'qotishga yordam bermoqchimiz: chekish, ortiqcha vazn, telefonda cheksiz soatlar, buzilgan tartib, sinishlar. Biz siz bilan urushmaymiz, qadam-baqadam o'z hayotingiz ustidan nazoratni qaytaramiz.", "Дисциплина — это забота о себе": "Intizom — o'zingga g'amxo'rlik", "Дисциплина не про жёсткость и самобичевание. Это уважение к себе. Каждое выполненное задание — обещание, которое вы дали себе и сдержали. Из таких обещаний складывается характер, а из характера — жизнь, которой не стыдно.": "Intizom qattiqqo'llik va o'zini qiynash haqida emas. Bu o'zini hurmat qilish. Har bir bajarilgan topshiriq — o'zingizga bergan va uddalagan va'dangiz. Shunday va'dalardan xarakter, xarakterdan esa uyalmaydigan hayot tug'iladi.", "Поэтому мы разбили путь на простые ежедневные задания: по три в день, понятные и посильные. Не героизм, а регулярность.": "Shuning uchun yo'limizni oddiy kunlik topshiriqlarga bo'ldik: kuniga uchta, tushunarli va bajarsa bo'ladigan. Qahramonlik emas, muntazamlik.", "Начни с себя": "O'zingdan boshla", "Хочешь изменить мир — начни с себя.": "Dunyoni o'zgartirmoqchimisan — o'zingdan boshla.", "Любите себя так сильно, как вряд ли полюбит кто-то другой. Любовь к себе — это не эгоизм. Это режим, сон, движение, книги, отказ от того, что вас разрушает, и забота о том, чтобы завтра вы благодарили себя за сегодняшний день.": "O'zingizni boshqa birov deyarli sevmaydigan darajada qattiq seving. O'zingizni sevish — xudbinlik emas. Bu tartib, uyqu, harakat, kitoblar, sizni yemirayotgan narsadan voz kechish va ertaga bugungi kuningiz uchun o'zingizga minnatdor bo'lishga g'amxo'rlikdir.", "Как это работает": "Bu qanday ishlaydi", "1. Выберите цель": "1. Maqsadni tanlang", "Похудение, сила, отказ от курения, чтение или общая дисциплина.": "Ozish, kuch, chekishni tashlash, kitob o'qish yoki umumiy intizom.", "2. Выполняйте задания": "2. Topshiriqlarni bajaring", "Три простых задания в день с понятными подсказками.": "Kuniga tushunarli maslahatlar bilan uchta oddiy topshiriq.", "3. Закрепляйте": "3. Mustahkamlang", "Серия дней, рейтинг и поддержка сообщества не дают сойти с пути.": "Kunlar seriyasi, reyting va hamjamiyat qo'llab-quvvatlashi yo'ldan chiqarmaydi.", "4. Получайте бонусы": "4. Bonuslar oling", "Искры, мистери-боксы, подарки и награды партнёров за постоянство.": "Barqarorlik uchun uchqunlar, sirli qutilar, sovg'alar va hamkorlar sovrinlari.", "Если нужна поддержка, рядом психолог-консультант. Для разговора, а не для диагнозов.": "Yordam kerak bo'lsa, yonida psixolog-maslahatchi bor. Suhbat uchun, tashxis uchun emas.", "Важно знать.": "Bilish muhim.", "Мы не врачи, а LifeChange не является медицинской помощью. Мы помогаем формировать дисциплину и полезные привычки и мягко направляем на правильный, красивый путь. Платформа не ставит диагнозов и не назначает лечение, консультации психолога носят психологический, а не медицинский характер. При зависимостях и состояниях, требующих лечения, обратитесь к врачу, а при угрозе жизни вызовите скорую помощь (103).": "Biz shifokor emasmiz, LifeChange esa tibbiy yordam emas. Biz intizom va foydali odatlarni shakllantirishga yordam beramiz va to'g'ri, go'zal yo'lga yumshoq yo'naltiramiz. Platforma tashxis qo'ymaydi va davolash buyurmaydi, psixolog maslahatlari tibbiy emas, psixologik xarakterga ega. Davolashni talab qiladigan qaramlik va holatlarda shifokorga murojaat qiling, hayot uchun xavf bo'lsa tez yordam chaqiring (103).", "Выбрать челлендж": "Chellenj tanlash", "Записаться к психологу": "Psixologga yozilish", "🆘 Мне плохо": "🆘 Menga yomon", "🎬 Видео партнёров": "🎬 Hamkorlar videolari", "Смотрите промо-видео наших партнёров до конца, без перемотки, и получайте искры. За каждое видео награда выдаётся один раз и навсегда.": "Hamkorlarimizning promo-videolarini oxirigacha, o'tkazib yubormasdan ko'ring va uchqun oling. Har bir video uchun mukofot bir marta va butunlay beriladi.", "Новые партнёры и ролики появятся здесь.": "Yangi hamkorlar va roliklar shu yerda paydo bo'ladi.", "🎁 Награда за вход": "🎁 Kirish mukofoti", "Забрать без видео": "Videosiz olish", "📝 Анкета участника": "📝 Ishtirokchi anketasi", "Ответы конфиденциальны и нужны только для того, чтобы мы знали, как и с чем с вами работать. Они не публикуются и не передаются другим участникам.": "Javoblar maxfiy va faqat sizga qanday va nima bilan yordam berishni bilishimiz uchun kerak. Ular e'lon qilinmaydi va boshqa ishtirokchilarga berilmaydi.", "Главная цель на платформе": "Platformadagi asosiy maqsad", "Похудение и кардио": "Ozish va kardio", "Набор массы и сила": "Massa yig'ish va kuch", "Бросить курить": "Chekishni tashlash", "Привычка читать": "O'qish odati", "Общая дисциплина и режим": "Umumiy intizom va tartib", "Другое": "Boshqa", "Возраст": "Yosh", "55 и старше": "55 va undan katta", "Опыт по вашей цели": "Maqsadingiz bo'yicha tajriba", "Начинаю впервые": "Birinchi marta boshlayapman", "Пробовал(а), но не получилось держаться": "Urinib ko'rganman, lekin davom ettira olmaganman", "Занимаюсь регулярно, хочу результат лучше": "Muntazam shug'ullanaman, natijani yaxshilamoqchiman", "Сколько времени в день готовы уделять": "Kuniga qancha vaqt ajratishga tayyorsiz", "До 15 минут": "15 daqiqagacha", "15–30 минут": "15–30 daqiqa", "30–60 минут": "30–60 daqiqa", "Больше часа": "Bir soatdan ko'p", "Что чаще всего мешает": "Ko'pincha nima xalaqit beradi", "Не хватает времени": "Vaqt yetishmaydi", "Не хватает мотивации": "Motivatsiya yetishmaydi", "Нет плана и понимания, с чего начать": "Reja va nimadan boshlashni tushunmaslik", "Срывы и стресс": "Sinishlar va stress", "Здоровье и самочувствие": "Salomatlik va ahvol", "Что для вас важнее всего": "Siz uchun eng muhimi nima", "Напоминания и контроль": "Eslatmalar va nazorat", "План и инструкции по заданиям": "Topshiriqlar bo'yicha reja va ko'rsatmalar", "Поддержка психолога": "Psixolog yordami", "Рейтинг и соревнование": "Reyting va raqobat", "Награды и искры": "Sovrinlar va uchqunlar", "Нужна ли консультация психолога": "Psixolog maslahati kerakmi", "Да": "Ha", "Возможно позже": "Ehtimol keyinroq", "Нет": "Yo'q", "Отправить анкету в Telegram": "Anketani Telegramga yuborish", "👤 Мой Профиль": "👤 Mening profilim", "Имя:": "Ism:", "Звание:": "Unvon:", "Воин Дисциплины (Уровень 2)": "Intizom jangchisi (2-daraja)", "Цель: Вырабатывать дисциплину": "Maqsad: Intizomni shakllantirish", "✈ Наш Telegram": "📲 Bizning Telegram", "⌚ Интеграция с Фитнес-Трекерами": "⌚ Fitnes-trekerlar bilan integratsiya", "Подключите ваш смарт-браслет или приложение для автоматической засветки шагов и тренировок.": "Qadamlar va mashg'ulotlar avtomatik hisoblanishi uchun smart-bilaguzuk yoki ilovangizni ulang.", "Подключено (8,420 шагов)": "Ulangan (8 420 qadam)", "Подключить": "Ulash", "🔗 Реферальная программа «Пригласи друга»": "🔗 «Do'stingni taklif qil» referal dasturi", "Получайте": "Oling", "100 искр": "100 uchqun", "за каждого друга, который сдаст по вашей ссылке свои первые 3 отчёта!": "sizning havolangiz bo'yicha birinchi 3 ta hisobotini topshirgan har bir do'st uchun!", "Скопировать": "Nusxalash", "📅 Календарь Активности (28 дней)": "📅 Faollik kalendari (28 kun)", "Зеленые квадраты обозначают успешно сданные отчеты.": "Yashil kvadratlar muvaffaqiyatli topshirilgan hisobotlarni bildiradi.", "Документы": "Hujjatlar", "Оферта": "Oferta", "Конфиденциальность": "Maxfiylik", "Правила искр": "Uchqun qoidalari", "Важная информация": "Muhim ma'lumot", "Публичная оферта": "Ommaviy oferta", "1. Общие положения": "1. Umumiy qoidalar", "Настоящий документ — предложение LifeChange (бренд SuLen), далее «Платформа», заключить договор на оказание услуг на изложенных условиях. Акцептом является регистрация на Платформе или оплата услуг. Исполнитель: самозанятый Давлятов Султан Фарходович, ИНН 496281635.": "Ushbu hujjat — LifeChange (SuLen brendi), keyingi o'rinlarda «Platforma», bayon etilgan shartlarda xizmat ko'rsatish shartnomasini tuzish taklifidir. Akseptsiya — Platformada ro'yxatdan o'tish yoki xizmatlarga to'lov qilish. Ijrochi: o'zini o'zi band qilgan Davlyatov Sulton Farhodovich, STIR 496281635.", "2. Услуги": "2. Xizmatlar", "Доступ к функциям Платформы по выбранному тарифу: челленджи, трекинг, рейтинг, ИИ-наставник, награды.": "Tanlangan tarif bo'yicha Platforma funksiyalaridan foydalanish: chellenjlar, trekking, reyting, SI-mentor, sovrinlar.", "Консультации психолога (онлайн или очно в Ташкенте) по отдельной записи.": "Psixolog maslahatlari (onlayn yoki Toshkentda yuzma-yuz) alohida yozilish bo'yicha.", "3. Возраст": "3. Yosh", "Услуги предоставляются лицам старше 18 лет.": "Xizmatlar 18 yoshdan oshgan shaxslarga ko'rsatiladi.", "4. Стоимость и оплата": "4. Narx va to'lov", "Цены указаны на сайте в сумах (So'm). Оплата — переводом на банковскую карту (реквизиты указаны в окне оплаты); услуга открывается после подтверждения платежа. Подписка действует на оплаченный период и не продлевается автоматически, если иное не указано при оплате. Пробный доступ предоставляется один раз.": "Narxlar saytda so'mda (So'm) ko'rsatilgan. To'lov — bank kartasiga o'tkazma orqali (rekvizitlar to'lov oynasida ko'rsatilgan); to'lov tasdiqlangandan keyin xizmat ochiladi. Obuna to'langan davrga amal qiladi va to'lov vaqtida boshqacha ko'rsatilmagan bo'lsa, avtomatik uzaytirilmaydi. Sinov kirishi bir marta beriladi.", "5. Консультации": "5. Maslahatlar", "Время консультации подтверждается после записи. Перенос или отмена возможны не позднее чем за 24 часа. При более поздней отмене или неявке оплата не возвращается. Если консультация не состоялась по вине Платформы или специалиста, она переносится, а по желанию пользователя оплата возвращается. Консультации оплачиваются переводом напрямую специалисту по реквизитам, указанным в окне оплаты.": "Maslahat vaqti yozilgandan keyin tasdiqlanadi. Ko'chirish yoki bekor qilish 24 soatdan kechiktirmay mumkin. Kechroq bekor qilinsa yoki kelmasa, to'lov qaytarilmaydi. Maslahat Platforma yoki mutaxassis aybi bilan o'tmasa, u ko'chiriladi, foydalanuvchi xohlasa to'lov qaytariladi. Maslahatlar uchun to'lov oynada ko'rsatilgan rekvizitlar bo'yicha bevosita mutaxassisga o'tkazma orqali amalga oshiriladi.", "6. Возврат средств": "6. Mablag'larni qaytarish", "Оплата за уже начавшийся период подписки не возвращается, кроме случаев технического сбоя по вине Платформы и случаев, предусмотренных законом. Заявление на возврат — в течение 10 календарных дней на lifechangee@mail.ru.": "Allaqachon boshlangan obuna davri uchun to'lov qaytarilmaydi, Platforma aybi bilan texnik nosozlik va qonunda nazarda tutilgan holatlar bundan mustasno. Qaytarish uchun ariza — 10 kalendar kun ichida lifechangee@mail.ru manziliga.", "7. Отсутствие гарантий результата": "7. Natija kafolatlanmasligi", "Платформа не гарантирует конкретного результата (снижения веса, отказа от курения и др.): он зависит от усилий самого пользователя. См. также раздел «Важная информация».": "Platforma aniq natijani (vazn tashlash, chekishni tashlash va h.k.) kafolatlamaydi: u foydalanuvchining o'z sa'y-harakatiga bog'liq. Shuningdek «Muhim ma'lumot» bo'limiga qarang.", "8. Изменение условий": "8. Shartlarni o'zgartirish", "Новая редакция вступает в силу с момента публикации на сайте.": "Yangi tahrir saytda e'lon qilingan paytdan kuchga kiradi.", "Политика конфиденциальности": "Maxfiylik siyosati", "1. Какие данные мы собираем": "1. Qanday ma'lumotlarni yig'amiz", "Имя или ник, email, телефон.": "Ism yoki taxallus, email, telefon.", "Цели и ответы анкеты.": "Maqsadlar va anketa javoblari.", "Отчёты по челленджам (текст, фото, видео), искры, серии.": "Chellenj hisobotlari (matn, foto, video), uchqunlar, seriyalar.", "Данные трекеров (шаги, тренировки) — только если вы их подключили.": "Trekerlar ma'lumotlari (qadamlar, mashg'ulotlar) — faqat siz ularni ulagan bo'lsangiz.", "Сведения, указанные при записи к психологу (запрос, контакты).": "Psixologga yozilishda ko'rsatilgan ma'lumotlar (so'rov, aloqa).", "2. Зачем": "2. Nima uchun", "Для работы аккаунта, начисления искр, оплаты, записи на консультации, поддержки и улучшения сервиса.": "Akkaunt ishlashi, uchqun hisoblash, to'lov, maslahatlarga yozilish, qo'llab-quvvatlash va xizmatni yaxshilash uchun.", "3. Хранение и раскрытие": "3. Saqlash va oshkor qilish", "Персональные данные, в том числе цели, привычки и обращения к специалисту, хранятся только в системе LifeChange и не публикуются и не раскрываются публично. Данные передаются лишь в объёме, необходимом для проведения платежа (платёжные системы), и специалисту, к которому вы записались. Обработка ведётся в соответствии с законодательством Республики Узбекистан о персональных данных. Для хранения данных используется облачная платформа Supabase (серверы находятся за пределами Узбекистана).": "Shaxsiy ma'lumotlar, jumladan maqsadlar, odatlar va mutaxassisga murojaatlar faqat LifeChange tizimida saqlanadi va ommaga e'lon qilinmaydi hamda oshkor etilmaydi. Ma'lumotlar faqat to'lovni amalga oshirish uchun zarur hajmda (to'lov tizimlari) va siz yozilgan mutaxassisga uzatiladi. Qayta ishlash O'zbekiston Respublikasining shaxsiy ma'lumotlar to'g'risidagi qonunchiligiga muvofiq olib boriladi. Ma'lumotlarni saqlash uchun Supabase bulutli platformasidan foydalaniladi (serverlar O'zbekiston hududidan tashqarida).", "4. Что видят другие пользователи": "4. Boshqa foydalanuvchilar nimani ko'radi", "Только то, что вы сами публикуете в ленте: ник, текст и фото отчёта, искры и серию в рейтинге. Опубликованный отчёт можно удалить.": "Faqat o'zingiz lentada e'lon qilgan narsani: taxallus, hisobot matni va fotosi, reytingdagi uchqunlar va seriya. E'lon qilingan hisobotni o'chirish mumkin.", "5. Конфиденциальность консультаций": "5. Maslahatlar maxfiyligi", "Содержание консультаций психолога не разглашается, за исключением случаев, когда раскрытие требуется по закону или необходимо для защиты жизни.": "Psixolog maslahatlari mazmuni oshkor etilmaydi, qonun talab qilgan yoki hayotni himoya qilish uchun zarur bo'lgan holatlar bundan mustasno.", "6. Ваши права": "6. Sizning huquqlaringiz", "Вы можете запросить доступ к своим данным, их исправление или удаление аккаунта, написав на lifechangee@mail.ru. Данные хранятся, пока действует аккаунт, и удаляются после обращения, если закон не требует иного.": "Siz lifechangee@mail.ru manziliga yozib, ma'lumotlaringizga kirishni, ularni tuzatishni yoki akkauntni o'chirishni so'rashingiz mumkin. Ma'lumotlar akkaunt amal qilguncha saqlanadi va murojaatdan keyin o'chiriladi, qonun boshqacha talab qilmasa.", "Правила программы искр": "Uchqun dasturi qoidalari", "Искры — внутренняя единица Платформы, не являются деньгами, не обмениваются на деньги и не передаются другим пользователям.": "Uchqunlar — Platformaning ichki birligi, pul hisoblanmaydi, pulga almashtirilmaydi va boshqa foydalanuvchilarga berilmaydi.", "Начисляются за отчёты (не более одного в день по каждому челленджу), ежедневный вход, колесо фортуны и приглашённых друзей, которые сдали первые 3 отчёта.": "Hisobotlar uchun (har bir chellenj bo'yicha kuniga bittadan ko'p emas), kunlik kirish, omad g'ildiragi va birinchi 3 ta hisobotni topshirgan taklif qilingan do'stlar uchun beriladi.", "За фиктивные или чужие отчёты, дубли и несколько аккаунтов искры аннулируются, а аккаунт может быть заблокирован.": "Soxta yoki begona hisobotlar, takrorlar va bir nechta akkaunt uchun uchqunlar bekor qilinadi, akkaunt esa bloklanishi mumkin.", "Каталог наград, их стоимость в искрах и наличие могут меняться. Скидки партнёров предоставляются на условиях партнёров.": "Sovrinlar katalogi, ularning uchqundagi narxi va mavjudligi o'zgarishi mumkin. Hamkorlar chegirmalari hamkorlar shartlarida beriladi.", "Мистери-бокс: искры за открытие списываются сразу, выигрыш может быть больше или меньше стоимости бокса. Шансы указаны на странице наград, возврат искр за открытый бокс не производится.": "Sirli quti: ochish uchun uchqunlar darhol yechiladi, yutuq qutining narxidan ko'p yoki kam bo'lishi mumkin. Imkoniyatlar sovrinlar sahifasida ko'rsatilgan, ochilgan quti uchun uchqunlar qaytarilmaydi.", "Эспандер LifeChange можно получить за 5 000 искр или в подарок при оплате платной подписки (PRO или VIP, в том числе на 3 и 12 месяцев; пробный период не включён). Способ получения согласуется в Telegram.": "LifeChange ekspanderini 5 000 uchqun evaziga yoki pullik obuna (PRO yoki VIP, shu jumladan 3 va 12 oyga; sinov davri kirmaydi) to'lovida sovg'a sifatida olish mumkin. Olish usuli Telegramda kelishiladi.", "За просмотр промо-видео партнёров искры начисляются один раз за каждое видео и только при просмотре до конца без перемотки. При получении награды за вход просмотр видео даёт x2 искр.": "Hamkorlar promo-videolarini ko'rish uchun uchqunlar har bir video uchun bir marta va faqat oxirigacha, o'tkazib yubormasdan ko'rilganda beriladi. Kirish mukofotini olishda video ko'rish x2 uchqun beradi.", "Искры сгорают после 12 месяцев без активности в аккаунте.": "Akkauntda 12 oy faollik bo'lmasa, uchqunlar kuyadi.", "Платформа, челленджи и ИИ-наставник не являются медицинской помощью, не ставят диагнозов и не назначают лечения. ИИ-наставник может ошибаться.": "Platforma, chellenjlar va SI-mentor tibbiy yordam hisoblanmaydi, tashxis qo'ymaydi va davolashni buyurmaydi. SI-mentor xato qilishi mumkin.", "Консультация психолога — психологическая, а не медицинская помощь. При зависимостях и состояниях, требующих лечения (например, алкогольная зависимость), необходима консультация врача.": "Psixolog maslahati — psixologik, tibbiy yordam emas. Davolashni talab qiladigan qaramlik va holatlarda (masalan, alkogolga qaramlik) shifokor maslahati zarur.", "Перед челленджами по похудению и силовым тренировкам проконсультируйтесь с врачом, особенно при хронических заболеваниях. Не используйте чрезмерные ограничения в питании.": "Ozish va kuch mashg'ulotlari chellenjlaridan oldin, ayniqsa surunkali kasalliklarda, shifokor bilan maslahatlashing. Ovqatlanishda haddan tashqari cheklovlardan foydalanmang.", "При угрозе жизни или остром состоянии вызовите скорую помощь (103).": "Hayot uchun xavf yoki o'tkir holatda tez yordam chaqiring (103).", "Не ждите записи к специалисту.": "Mutaxassisga yozilishni kutmang.", "Главная": "Bosh sahifa", "Челленджи": "Chellenjlar", "Награды": "Sovrinlar", "Психолог": "Psixolog", "Ещё": "Yana", "Разделы": "Bo'limlar", "👤 Профиль": "👤 Profil", "👥 Сообщество": "👥 Hamjamiyat", "💎 Тарифы": "💎 Tariflar", "💪 Эспандер": "💪 Ekspander", "ℹ️ О нас": "ℹ️ Biz haqimizda", "Вы не одни": "Siz yolg'iz emassiz", "Если вам очень тяжело, есть мысли причинить себе вред или состояние резко ухудшилось, не оставайтесь с этим в одиночку.": "Agar sizga juda og'ir bo'lsa, o'zingizga zarar yetkazish haqida fikrlar bo'lsa yoki ahvolingiz keskin yomonlashgan bo'lsa, buni yolg'iz ko'tarmang.", "📞 Скорая помощь: 103": "📞 Tez yordam: 103", "Позвоните близкому человеку и скажите, что вам нужна поддержка. Если вы одни, обратитесь в ближайшую больницу.": "Yaqin insoningizga qo'ng'iroq qilib, qo'llab-quvvatlash kerakligini ayting. Yolg'iz bo'lsangiz, eng yaqin shifoxonaga murojaat qiling.", "💳 Оплата переводом на карту": "💳 Kartaga o'tkazma orqali to'lov", "Тариф: PRO": "Tarif: PRO", "Номер карты": "Karta raqami", "📋 Скопировать номер": "📋 Raqamni nusxalash", "🎁 К этому тарифу в подарок идёт эспандер: напишите в Telegram, как удобнее получить.": "🎁 Bu tarifga sovg'a sifatida ekspander beriladi: qulay olish usulini Telegramda yozing.", "Переведите точную сумму на карту (через любое банковское приложение или по QR).": "Aniq summani kartaga o'tkazing (istalgan bank ilovasi orqali yoki QR bo'yicha).", "Нажмите кнопку ниже и отправьте чек в Telegram.": "Quyidagi tugmani bosing va chekni Telegramga yuboring.", "Мы подтвердим оплату и отправим вам код активации (для тарифов) или подтвердим запись.": "Biz to'lovni tasdiqlaymiz va sizga faollashtirish kodini (tariflar uchun) yuboramiz yoki yozilishni tasdiqlaymiz.", "Нажимая «Отправить чек», вы принимаете": "«Chekni yuborish» tugmasini bosib, siz", "оферту": "ofertani", ". Никогда не сообщайте нам срок действия карты, CVV и коды из SMS: для перевода они не нужны.": "qabul qilasiz. Karta muddati, CVV va SMS kodlarini hech qachon bizga aytmang: o'tkazma uchun ular kerak emas.", "✈️ Отправить чек в Telegram": "✈️ Chekni Telegramga yuborish", "🧠 Запись к психологу": "🧠 Psixologga yozilish", "Онлайн-сессия": "Onlayn sessiya", "Выберите удобное время: специалист подтвердит запись в Telegram.": "Qulay vaqtni tanlang: mutaxassis yozilishni Telegramda tasdiqlaydi.", "Запрос: Никотиновая": "So'rov: Nikotinga qaramlik", "Запрос: Алкогольная": "So'rov: Alkogolga qaramlik", "Запрос: Переедание / Пищевая": "So'rov: Ortiqcha ovqatlanish", "Запрос: Игровая / Цифровая": "So'rov: O'yin / raqamli qaramlik", "Другое / Стресс и выгорание": "Boshqa / Stress va charchoq", "Даю согласие на обработку персональных данных (": "Shaxsiy ma'lumotlarni qayta ishlashga rozilik beraman (", "политика": "siyosat", "). Мне есть 18 лет, я понимаю, что консультация не заменяет помощь врача.": "). Men 18 yoshdaman, maslahat shifokor yordamini almashtirmasligini tushunaman.", "✈️ Отправить заявку в Telegram": "✈️ Arizani Telegramga yuborish", "Подтвердить и перейди к оплате": "Tasdiqlash va to'lovga o'tish", "🎧 Техподдержка 24/7": "🎧 Texnik yordam 24/7", "Есть вопросы или проблемы? Мы всегда на связи!": "Savollar yoki muammolar bormi? Biz doim aloqadamiz!", "Отправить сообщение": "Xabar yuborish", "Связаться в Telegram": "Telegramda bog'lanish", "Челлендж": "Chellenj", "Отметьте все 3 задания дня и прикрепите подтверждение. Искры начисляются только за полностью выполненный день.": "Kunning barcha 3 ta topshirig'ini belgilang va tasdiqni ilova qiling. Uchqunlar faqat to'liq bajarilgan kun uchun beriladi.", "Не допускайте чрезмерных ограничений в питании и нагрузок. При хронических заболеваниях сначала проконсультируйтесь с врачом.": "Ovqatlanish va yuklamalarda haddan tashqari cheklovlarga yo'l qo'ymang. Surunkali kasalliklarda avval shifokor bilan maslahatlashing.", "📎 Файл выбран": "📎 Fayl tanlandi", "📋 Небольшая анкета намеренностей": "📋 Niyatlar bo'yicha qisqa anketa", "С какой главной целью вы пришли к нам?": "Bizga qanday asosiy maqsad bilan keldingiz?", "🚭 Бросить курить / вредные привычки": "🚭 Chekishni tashlash / zararli odatlar", "⚖️ Сбросить вес / Похудеть": "⚖️ Vazn tashlash / ozish", "💪 Набрать мышечную массу": "💪 Mushak massasini yig'ish", "📚 Развить дисциплину и чтение книг": "📚 Intizom va kitob o'qishni rivojlantirish", "🧠 Снизить стресс / Помощь психолога": "🧠 Stressni kamaytirish / Psixolog yordami", "Какой формат поддержки вам ближе?": "Qaysi qo'llab-quvvatlash formati sizga yaqinroq?", "🤖 ИИ-Наставник и выполнение челленджей": "🤖 SI-mentor va chellenjlarni bajarish", "🧠 Личные консультации с психологом": "🧠 Psixolog bilan shaxsiy maslahatlar", "📊 Самостоятельный трекинг привычек": "📊 Odatlarni mustaqil kuzatish", "Мне исполнилось 18 лет. Я принимаю": "Men 18 yoshdaman va quyidagilarni qabul qilaman:", "и": "va", "политику конфиденциальности": "maxfiylik siyosatini", "О нас": "Biz haqimizda", "Персональные данные пользователей (в том числе цели, привычки и обращения к специалисту) хранятся только в системе LifeChange и не публикуются и не раскрываются публично.": "Foydalanuvchilarning shaxsiy ma'lumotlari (jumladan maqsadlar, odatlar va mutaxassisga murojaatlar) faqat LifeChange tizimida saqlanadi va ommaga e'lon qilinmaydi hamda oshkor etilmaydi.", "Уведомления": "Bildirishnomalar", "Профиль": "Profil", "Серия дней без пропусков": "Uzilishsiz kunlar seriyasi", "Кистевой эспандер LifeChange": "LifeChange qo'l ekspanderi", "Напишите сообщение...": "Xabar yozing...", "Отчет": "Hisobot", "Книга": "Kitob", "Сабина Давлятова": "Sabina Davlyatova", "Как к вам обращаться?": "Sizga qanday murojaat qilaylik?", "Ограничения по здоровью, о которых стоит знать (необязательно)": "Bilish kerak bo'lgan sog'liq cheklovlari (majburiy emas)", "Служба поддержки": "Yordam xizmati", "Ваше Имя": "Ismingiz", "Номер телефона (+998)": "Telefon raqami (+998)", "Опишите вашу проблему или вопрос...": "Muammo yoki savolingizni yozing...", "Ваше Имя / Никнейм": "Ismingiz / Taxallus", "Пароль": "Parol", "Награда за сегодня уже получена. Приходите завтра!": "Bugungi mukofot allaqachon olingan. Ertaga qaytib keling!", "Укажите имя и номер телефона.": "Ism va telefon raqamini kiriting.", "Для записи необходимо согласие на обработку персональных данных.": "Yozilish uchun shaxsiy ma'lumotlarni qayta ishlashga rozilik zarur.", "Номер карты скопирован": "Karta raqami nusxalandi", "Скопируйте номер карты:": "Karta raqamini nusxalang:", "Недостаточно искр!": "Uchqunlar yetarli emas!", "Промо: маркетплейс": "Promo: marketpleys", "Короткий ролик о скидках для участников LifeChange.": "LifeChange ishtirokchilari uchun chegirmalar haqida qisqa rolik.", "Промо: книжный магазин": "Promo: kitob do'koni", "Книги и скидки для тех, кто читает каждый день.": "Har kuni o'qiydiganlar uchun kitoblar va chegirmalar.", "Промо: фитнес-клуб": "Promo: fitnes-klub", "Тренировки и скидка для участников челленджей.": "Chellenj ishtirokchilari uchun mashg'ulotlar va chegirma.", "⏸ Пауза": "⏸ Pauza", "▶ Продолжить": "▶ Davom ettirish", "✅ Просмотрено": "✅ Ko'rildi", "Искры за это видео уже получены. Повторный просмотр награду не даёт.": "Bu video uchun uchqunlar allaqachon olingan. Qayta ko'rish mukofot bermaydi.", "Пожалуйста, ответьте на все вопросы кроме последнего.": "Iltimos, oxirgisidan tashqari barcha savollarga javob bering.", "Спасибо! Мы используем ответы только для того, чтобы вам было полезнее.": "Rahmat! Javoblardan faqat sizga foydaliroq bo'lishi uchun foydalanamiz.", "Добро пожаловать в LifeChange 👋": "LifeChange'ga xush kelibsiz 👋", "Выберите челлендж, выполняйте три задания в день и получайте искры. Первый шаг уже сделан.": "Chellenj tanlang, kuniga uchta topshiriqni bajaring va uchqun oling. Birinchi qadam allaqachon tashlandi.", "скриншот шагомера (10 000 шагов)": "qadamolchagich skrinshoti (10 000 qadam)", "Утренняя зарядка 5–10 минут": "Ertalabki badantarbiya 5–10 daqiqa", "Для начинающих: встаньте, выпейте стакан воды. Затем по 10 плавных повторов: вращения головой и плечами, наклоны в стороны, вращения тазом, 10 приседаний без веса, наклон вперёд к носкам. Дышите ровно, двигайтесь без рывков.": "Boshlovchilar uchun: o'rningizdan turing, bir stakan suv iching. Keyin har biridan 10 tadan yumshoq takror: bosh va yelkalarni aylantirish, yonga egilish, tos aylantirish, vaznsiz 10 ta o'tirib-turish, oyoq uchlariga oldinga egilish. Bir tekis nafas oling, keskin harakat qilmang.", "После обеда пройтись 5–10 минут": "Tushlikdan keyin 5–10 daqiqa sayr qilish", "Идите спокойным шагом сразу после еды или в течение часа. Это лёгкая нагрузка: не нужно бежать, важно просто двигаться.": "Ovqatdan so'ng darhol yoki bir soat ichida sekin qadam bilan yuring. Bu yengil yuk: yugurish shart emas, shunchaki harakatlanish muhim.", "Сделать 10 000 шагов за день": "Kun davomida 10 000 qadam tashlash", "Включите шагомер в телефоне (Здоровье или Google Fit) и сделайте скриншот в конце дня.": "Telefondagi qadamolchagichni (Salomatlik yoki Google Fit) yoqing va kun oxirida skrinshot oling.", "фото или короткое видео тренировки": "mashg'ulotning foto yoki qisqa videosi", "Силовая тренировка 30–45 минут": "30–45 daqiqa kuch mashg'uloti", "Начните с разминки 5 минут. Затем базовые упражнения: приседания, отжимания, тяга, жим. По 3 подхода по 8–12 повторов. Техника важнее веса.": "5 daqiqa razminkadan boshlang. Keyin asosiy mashqlar: o'tirib-turish, turnik, tortish, siqish. 8–12 takrordan 3 yondashuv. Texnika vazndan muhimroq.", "Белок в каждом приёме пищи": "Har bir ovqatda oqsil", "Яйца, мясо, рыба, творог, бобовые: добавьте источник белка в завтрак, обед и ужин.": "Tuxum, go'sht, baliq, tvorog, dukkaklilar: nonushta, tushlik va kechki ovqatga oqsil manbaini qo'shing.", "Растяжка 5–10 минут после тренировки": "Mashg'ulotdan keyin 5–10 daqiqa cho'zilish", "Растяните ноги, спину, грудь и плечи: по 20–30 секунд на каждую позу, без боли.": "Oyoqlar, bel, ko'krak va yelkalarni cho'zing: har bir holatda 20–30 soniya, og'riqsiz.", "фото записи в дневнике": "kundalikdagi yozuvning surati", "Ни одной сигареты (и вейпа) сегодня": "Bugun bitta ham sigaret (va vape) yo'q", "Заменить привычку, когда тянет": "Tortganda odatni almashtirish", "Если потянуло, выпейте воды, сделайте 10 глубоких вдохов или пройдитесь 5 минут. Обычно тяга проходит за 10 минут.": "Tortsa, suv iching, 10 ta chuqur nafas oling yoki 5 daqiqa yuring. Odatda tortish 10 daqiqada o'tadi.", "Записать в дневник": "Kundalikka yozish", "Напишите 2–3 строки: что вызвало тягу и как вы справились.": "2–3 qator yozing: nima tortishni keltirib chiqardi va qanday engdingiz.", "фото прочитанной страницы или записанной мысли": "o'qilgan sahifa yoki yozilgan fikrning surati", "Прочитать минимум 30 страниц": "Kamida 30 bet o'qish", "Читать 20+ минут без телефона": "Telefonsiz 20+ daqiqa o'qish", "Отключите уведомления и положите телефон в другую комнату.": "Bildirishnomalarni o'chiring va telefonni boshqa xonaga qo'ying.", "Записать главную мысль": "Asosiy fikrni yozish", "Напишите 1–2 предложения: что важного вы узнали и как это применить.": "1–2 gap yozing: nima muhim narsani bilib oldingiz va uni qanday qo'llash mumkin.", "🔒 Доступно в PRO": "🔒 PRO'da mavjud", "Продолжить челлендж": "Chellenjni davom ettirish", "Взято на сегодня ✅": "Bugunga olingan ✅", "В бесплатном тарифе можно проходить по одному челленджу в каждой группе, и в этой группе он уже выбран. Оформите PRO, чтобы проходить сколько угодно одновременно.": "Bepul tarifda har bir guruhdan bittadan chellenj o'tish mumkin, bu guruhda u allaqachon tanlangan. Bir vaqtda xohlagancha o'tish uchun PRO'ni rasmiylashtiring.", "Выбрать этот челлендж? В бесплатном тарифе можно участвовать только в одном.": "Ushbu chellenjni tanlaysizmi? Bepul tarifda faqat bittasida qatnashish mumkin.", "Активация недоступна в этом браузере. Откройте сайт по https-ссылке.": "Faollashtirish bu brauzerda mavjud emas. Saytni https-havola orqali oching.", "Неверный код. Проверьте и введите ещё раз.": "Kod noto'g'ri. Tekshirib, qayta kiriting.", "Этот код уже использован.": "Bu kod allaqachon ishlatilgan.", "Подтвердите возраст 18+ и согласие с офертой и политикой конфиденциальности.": "18+ yoshni va oferta hamda maxfiylik siyosatiga rozilikni tasdiqlang.", "Вырабатывать дисциплину": "Intizomni shakllantirish", "Этот файл уже использован в другом отчёте. Загрузите новое фото или видео.": "Bu fayl boshqa hisobotda allaqachon ishlatilgan. Yangi foto yoki video yuklang.", "Искры начисляются только после выполнения всех 3 заданий. Отметьте каждое выполненное задание.": "Uchqunlar faqat barcha 3 ta topshiriq bajarilgandan keyin beriladi. Har bir bajarilgan topshiriqni belgilang.", "Прикрепите фото или видео-подтверждение.": "Foto yoki video tasdiqni ilova qiling.", "Отчёт по этому челленджу за сегодня уже принят. Приходите завтра!": "Bu chellenj bo'yicha bugungi hisobot allaqachon qabul qilingan. Ertaga qaytib keling!", "Реферальная ссылка скопирована!": "Referal havola nusxalandi!", "Сообщение отправлено! Менеджер ответит вам в течение 15 минут.": "Xabar yuborildi! Menejer 15 daqiqa ichida javob beradi.", "Вы уже крутили колесо сегодня!": "Siz bugun g'ildirakni allaqachon aylantirdingiz!", "<div class=\"msg msg-ai\">Отличный настрой! Дисциплина создается ежедневными маленькими шагами. Я на связи!</div>": "Ajoyib kayfiyat! Intizom har kungi kichik qadamlardan yaratiladi. Men aloqadaman!", "Посмотрите короткое видео нашего партнёра до конца и получите": "Hamkorimizning qisqa videosini oxirigacha ko'ring va", "Как это делать": "Qanday bajariladi", "▶ Смотреть": "▶ Ko'rish", "Перемотка отключена. Награда начисляется, когда видео досмотрено до конца.": "O'tkazib yuborish o'chirilgan. Mukofot video oxirigacha ko'rilganda beriladi.", "Личная встреча": "Shaxsiy uchrashuv", "Пакет Свобода": "«Ozodlik» paketi", "Для статистики посещений используется Яндекс.Метрика: она собирает обезличенные данные о страницах, устройстве и источнике перехода.": "Tashrif statistikasi uchun Yandeks Metrika ishlatiladi: u sahifalar, qurilma va o'tish manbasi haqidagi shaxsiy bo'lmagan ma'lumotlarni to'playdi.", "⏳ До конца сдачи сегодняшнего отчёта осталось": "⏳ Bugungi hisobotni topshirish tugashiga qoldi", "✅ Отчёт за сегодня уже сдан. Так держать!": "✅ Bugungi hisobot allaqachon topshirilgan. Shunday davom eting!", "☀️ Как вы сегодня?": "☀️ Bugun o'zingizni qanday his qilyapsiz?", "Займёт 5 секунд. Это помогает увидеть динамику вашего состояния.": "5 soniya vaqt oladi. Bu holatingiz dinamikasini ko'rishga yordam beradi.", "Уровень энергии (1 — низкий, 5 — высокий)": "Energiya darajasi (1 — past, 5 — yuqori)", "Качество сна (1 — плохо, 5 — отлично)": "Uyqu sifati (1 — yomon, 5 — a'lo)", "Эмоциональный фон": "Hissiy holat", "Сохранить и продолжить": "Saqlash va davom etish", "Пропустить": "O'tkazib yuborish", "Выберите значение в каждой строке.": "Har bir qatorda qiymatni tanlang.", "📈 Динамика состояния": "📈 Holat dinamikasi", "Пока нет данных. Заполняйте ежедневный чек-ин перед отчётом.": "Hozircha ma'lumot yo'q. Hisobotdan oldin kunlik chek-inni to'ldiring.", "⏰ Напоминание о сдаче отчёта": "⏰ Hisobot topshirish eslatmasi", "🔔 Включить в браузере": "🔔 Brauzerda yoqish", "📅 Добавить в календарь": "📅 Kalendarga qo'shish", "Напоминание в браузере работает, пока приложение открыто. Чтобы напоминания приходили на закрытый телефон, добавьте их в календарь.": "Brauzerdagi eslatma ilova ochiq bo'lganda ishlaydi. Yopiq telefonga eslatma kelishi uchun uni kalendarga qo'shing.", "📲 Установить приложение": "📲 Ilovani o'rnatish", "Чтобы установить: на iPhone откройте сайт в Safari, нажмите «Поделиться» и «На экран Домой». На Android нажмите меню браузера и «Установить приложение».": "O'rnatish uchun: iPhone'da saytni Safari'da oching, «Ulashish» va «Bosh ekranga» tugmalarini bosing. Android'da brauzer menyusida «Ilovani o'rnatish» ni bosing.", "Уведомления не поддерживаются в этом браузере.": "Bu brauzerda bildirishnomalar qo'llab-quvvatlanmaydi.", "Разрешите уведомления в настройках браузера.": "Brauzer sozlamalarida bildirishnomalarga ruxsat bering.", "Сдайте сегодняшний отчёт, пока серия не прервалась 🔥": "Seriya uzilmasdan turib bugungi hisobotni topshiring 🔥", "Сдай отчёт в LifeChange": "LifeChange'da hisobotni topshiring", "Этот файл слишком старый. Прикрепите фото или видео, сделанное сегодня.": "Bu fayl juda eski. Bugun olingan foto yoki videoni ilova qiling.", "Это фото похоже на уже использованное. Загрузите новое.": "Bu foto allaqachon ishlatilganiga o'xshaydi. Yangisini yuklang."};
        Object.keys(translations.ru).forEach(k => { const r = String(translations.ru[k]).replace(/\s+/g, ' ').trim(), u = translations.uz[k]; if(u && !(r in UZ_EXACT)) UZ_EXACT[r] = u; });
        Object.assign(UZ_EXACT, { "🔔 Уведомления": "🔔 Bildirishnomalar", "Смотреть и получить искры": "Ko'rish va uchqun olish", "Гость": "Mehmon", "👤 Ваш результат:": "👤 Sizning natijangiz:", "Тимур Б.": "Timur B.", "Вы": "Siz", "Ваш результат:": "Sizning natijangiz:", "Новичок (Уровень 1)": "Yangi boshlovchi (1-daraja)", "Участник (Уровень 2)": "Ishtirokchi (2-daraja)", "Воин Дисциплины (Уровень 3)": "Intizom jangchisi (3-daraja)", "Мастер дисциплины (Уровень 4)": "Intizom ustasi (4-daraja)", "Цель: пока не выбрана": "Maqsad: hali tanlanmagan", "Выйти": "Chiqish", "Скоро": "Tez orada", "Интеграция с трекерами появится позже. Пока прикладывайте скриншот шагомера к отчёту.": "Trekerlar bilan integratsiya keyinroq paydo bo'ladi. Hozircha hisobotga qadamolchagich skrinshotini ilova qiling.", "Выйти и стереть данные на этом устройстве? Искры и прогресс будут потеряны.": "Bu qurilmadagi ma'lumotlarni o'chirib, chiqasizmi? Uchqunlar va yutuqlar yo'qoladi.", "Чтобы продолжить, создайте профиль: это займёт полминуты.": "Davom etish uchun profil yarating: bu yarim daqiqa vaqt oladi.", "Профиль сохраняется на этом устройстве. Вход с другого устройства появится после подключения сервера.": "Profil shu qurilmada saqlanadi. Boshqa qurilmadan kirish serverga ulangandan keyin paydo bo'ladi.", "Введите имя или никнейм.": "Ism yoki taxallusingizni kiriting.", "Войдите, чтобы получить ссылку": "Havolani olish uchun kiring" });
        const UZ_WD = { 'пн': 'Du', 'вт': 'Se', 'ср': 'Chor', 'чт': 'Pay', 'пт': 'Ju', 'сб': 'Sha', 'вс': 'Yak' };
        const UZ_MO = { 'января': 'yanvar', 'февраля': 'fevral', 'марта': 'mart', 'апреля': 'aprel', 'мая': 'may', 'июня': 'iyun', 'июля': 'iyul', 'августа': 'avgust', 'сентября': 'sentabr', 'октября': 'oktabr', 'ноября': 'noyabr', 'декабря': 'dekabr' };
        const UZ_PAT = [
[/^🔥 Стрик: (\d+) дн\.$/, m => `🔥 Seriya: ${m[1]} kun`],
[/^День (\d+)$/, m => `${m[1]}-kun`],
[/^(пн|вт|ср|чт|пт|сб|вс), (\d+) ([а-я]+)$/, m => `${UZ_WD[m[1]]}, ${m[2]}-${UZ_MO[m[3]] || m[3]}`],
[/^Отчёт принят! Вам начислено (\d+) искр\. 🔥$/, m=>`Hisobot qabul qilindi! Sizga ${m[1]} uchqun berildi. 🔥`],
[/^🎉 Ежедневная награда получена: \+(\d+) искр!$/, m=>`🎉 Kunlik mukofot olindi: +${m[1]} uchqun!`],
[/^🎉 Видео просмотрено: \+(\d+) искр!$/, m=>`🎉 Video ko'rildi: +${m[1]} uchqun!`],
[/^🎉 Вы выиграли \+(\d+) искр!$/, m=>`🎉 Siz +${m[1]} uchqun yutib oldingiz!`],
[/^✅ PRO активирован до ([\d.]+)\. Доступны все челленджи и x2 искры\.$/, m=>`✅ PRO ${m[1]} gacha faollashtirildi. Barcha chellenjlar va x2 uchqun mavjud.`],
[/^Вы приобрели «(.+)»! Сейчас откроется Telegram: отправьте сообщение, чтобы мы выдали награду\.$/, m=>`«${trUz(m[1])}» sotib olindi! Hozir Telegram ochiladi: sovrinni olishimiz uchun xabar yuboring.`],
[/^Успешное подключение к (.+)! Данные обновлены\.$/, m=>`${m[1]} muvaffaqiyatli ulandi! Ma'lumotlar yangilandi.`],
[/^(Серебряный|Золотой|Платиновый) бокс: выпало ([\d ]+) ⚡ \(стоимость ([\d ]+) ⚡\)$/, m=>`${({'Серебряный':'Kumush','Золотой':'Oltin','Платиновый':'Platina'})[m[1]]} quti: ${m[2]} ⚡ tushdi (narxi ${m[3]} ⚡)`],
[/^вместо \+(\d+)\.$/, m=>`oling, +${m[1]} o'rniga.`],
[/^Что приложить: (.+)\.$/, m=>`Nimani ilova qilish kerak: ${trUz(m[1])}.`],
[/^(.+) Награда: \+(\d+) искр, один раз навсегда\.$/, m=>`${trUz(m[1])} Mukofot: +${m[2]} uchqun, bir marta va butunlay.`],
[/^Услуга\/Тариф: (.+)$/, m=>`Xizmat/Tarif: ${trUz(m[1])}`],
[/^Психолог: (.+)$/, m=>`Psixolog: ${trUz(m[1])}`],
[/^Услуга: (.+) \((.+) So'm\)$/, m=>`Xizmat: ${trUz(m[1])} (${m[2]} So'm)`],
[/^PRO · (\d+) (?:месяца|месяцев) \(−(\d+)%\)$/, m=>`PRO · ${m[1]} oy (−${m[2]}%)`],
[/^Основная цель: (.+)$/, m=>`Asosiy maqsad: ${trUz(m[1])}`],
[/^Напоминание включено на (\d{2}:\d{2})\.$/, m=>`Eslatma ${m[1]} ga yoqildi.`],
[/^Среднее за 7 дней: энергия ([\d.]+), сон ([\d.]+), настроение ([\d.]+)$/, m=>`7 kunlik o'rtacha: energiya ${m[1]}, uyqu ${m[2]}, kayfiyat ${m[3]}`],
[/^🎉 Добро пожаловать, (.+)! Ваши цели записаны: • Цель: (.+) • Поддержка: (.+) Мы подберем для вас оптимальную программу!$/, m=>`🎉 Xush kelibsiz, ${m[1]}!\n\nMaqsadlaringiz yozildi:\n• Maqsad: ${trUz(m[2])}\n• Qo'llab-quvvatlash: ${trUz(m[3])}\n\nSiz uchun eng yaxshi dasturni tanlaymiz!`]
];
        const CYR = /[А-Яа-яЁё]/;
        const normT = t => String(t).replace(/\s+/g, ' ').trim();
        function trUz(t) {
            const n = normT(t);
            if(!CYR.test(n)) return t;
            if(UZ_EXACT[n]) return UZ_EXACT[n];
            for(const [re, fn] of UZ_PAT) { const m = n.match(re); if(m) return fn(m); }
            return t;
        }
        function langMode() { return currentLang === 'uz' ? 'uz' : (window.UI_EN ? 'en' : 'ru'); }
        function trL(t) { const m = langMode(); return m === 'uz' ? trUz(t) : (m === 'en' && typeof window.trEn === 'function') ? window.trEn(t) : t; }
        const trAny = m => (typeof m === 'string' && langMode() !== 'ru') ? trL(m) : m;
        { const _a = window.alert.bind(window), _c = window.confirm.bind(window), _p = window.prompt.bind(window);
          window.alert = m => _a(trAny(m)); window.confirm = m => _c(trAny(m)); window.prompt = (m, d) => _p(trAny(m), d); }
        const ORIG_T = new WeakMap(), LAST_T = new WeakMap();
        function i18nWalk(root) {
            const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentNode && (/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName) || (n.parentNode.closest && n.parentNode.closest('[data-notr]')))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
            const nodes = []; while(w.nextNode()) nodes.push(w.currentNode);
            nodes.forEach(n => {
                if(langMode() !== 'ru') {
                    const raw = (ORIG_T.has(n) && n.nodeValue === LAST_T.get(n)) ? ORIG_T.get(n) : n.nodeValue;
                    if(!CYR.test(raw)) return;
                    const t = trL(raw);
                    if(t !== raw) { ORIG_T.set(n, raw); const lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0]; const out = lead + t + trail; LAST_T.set(n, out); if(n.nodeValue !== out) n.nodeValue = out; }
                } else if(ORIG_T.has(n) && n.nodeValue === LAST_T.get(n)) { n.nodeValue = ORIG_T.get(n); ORIG_T.delete(n); }
            });
            root.querySelectorAll('[placeholder],[title],[alt]').forEach(el => ['placeholder', 'title', 'alt'].forEach(a => {
                const k = 'orig' + a; const v = el.getAttribute(a); if(v === null) return;
                if(langMode() !== 'ru') { const base = el.dataset[k] || v; if(CYR.test(base)) { const t = trL(base); if(t !== base) { if(el.dataset[k] !== base) el.dataset[k] = base; if(v !== t) el.setAttribute(a, t); } } }
                else if(el.dataset[k]) { el.setAttribute(a, el.dataset[k]); delete el.dataset[k]; }
            }));
        }
        let i18nBusy = false, i18nTimer = null;
        const i18nMO = new MutationObserver(() => {
            if(i18nBusy || langMode() === 'ru') return;
            clearTimeout(i18nTimer);
            i18nTimer = setTimeout(() => { i18nBusy = true; i18nWalk(document.body); i18nMO.takeRecords(); i18nBusy = false; }, 40);
        });
        i18nMO.observe(document.body, { childList: true, subtree: true, characterData: true });
        const TITLE_RU = document.title;
        { const _tl = toggleLanguage;
          toggleLanguage = function() {
              _tl();
              i18nBusy = true; i18nWalk(document.body); i18nMO.takeRecords(); i18nBusy = false;
              document.title = currentLang === 'uz' ? "LifeChange — Intizom va chellenjlar platformasi" : TITLE_RU;
              document.documentElement.lang = currentLang;
              try { localStorage.setItem('lc_lang', currentLang); } catch(e) {}
              renderNotifs(false);
          }; }
        try { const sl = localStorage.getItem('lc_lang'); if(sl === 'uz' || (!sl && /^uz/i.test(navigator.language || ''))) toggleLanguage(); } catch(e) {}

        const YM_ID = 113574122; // номер счётчика Яндекс.Метрики (metrika.yandex.ru)
        (function() {
            if(!YM_ID) return;
            window.ym = window.ym || function() { (window.ym.a = window.ym.a || []).push(arguments); }; window.ym.l = 1 * new Date();
            window.ym(YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
            // После входа через Google или по ссылке из письма в адресе лежит ключ входа (#access_token=…). Метрику грузим,
            // только когда Supabase его забрал и убрал из адреса, иначе ключ уходит в статистику. События до этого копятся в очереди.
            const secret = () => /(access|refresh|provider)_token=/.test(location.hash);
            const load = () => { const k = document.createElement('script'); k.async = true; k.src = 'https://mc.yandex.ru/metrika/tag.js'; document.head.appendChild(k); };
            if(!secret()) return load();
            const t0 = Date.now(), iv = setInterval(() => {
                if(secret()) { if(Date.now() - t0 < 10000) return; try { history.replaceState(null, '', location.pathname + location.search); } catch(e) { clearInterval(iv); return; } }
                clearInterval(iv); load();
            }, 100);
        })();
        function track(goal) { try { if(YM_ID && window.ym) window.ym(YM_ID, 'reachGoal', goal); } catch(e) {} }

        // ===== haptic =====
        function haptic(kind) {
            try {
                if(window.TG && window.TG.HapticFeedback) { kind === 'success' ? window.TG.HapticFeedback.notificationOccurred('success') : window.TG.HapticFeedback.impactOccurred('light'); return; }
                if(navigator.vibrate) navigator.vibrate(kind === 'success' ? [18, 40, 28] : 10);
            } catch(e) {}
        }
        document.addEventListener('click', e => { if(e.target.closest('button, .btn, .nav-link, .bn-btn, .seg-btn, .ci-btn, .shop-card, .task-item')) haptic('light'); });
        { const _ps = playSound; playSound = function(k) { _ps.apply(this, arguments); if(k === 'win' || k === 'success') haptic('success'); }; }
        // ===== Telegram Mini App =====
        (function() {
            if(!/Telegram|tgWebApp/i.test(navigator.userAgent + location.hash)) return;
            const sc = document.createElement('script'); sc.src = 'https://telegram.org/js/telegram-web-app.js';
            sc.onload = () => { try { const w = window.Telegram.WebApp; w.ready(); w.expand(); window.TG = w; const u = w.initDataUnsafe && w.initDataUnsafe.user; const n = document.getElementById('svName'); if(u && n && !n.value) n.value = u.first_name || ''; } catch(e) {} };
            document.head.appendChild(sc);
        })();
        // ===== таймер дедлайна =====
        const pad2 = n => String(n).padStart(2, '0');
        function tickTimer() {
            const now = new Date(), end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
            const ms = Math.max(0, end - now), done = reportedToday.size >= Math.max(1, activeChallenges.size);
            const txt = pad2(Math.floor(ms / 3600000)) + ':' + pad2(Math.floor(ms % 3600000 / 60000)) + ':' + pad2(Math.floor(ms % 60000 / 1000));
            document.querySelectorAll('.deadline-timer').forEach(el => {
                const state = done ? 'done' : 'run';
                if(el.dataset.state !== state) {
                    el.dataset.state = state;
                    el.querySelector('.dt-label').textContent = done ? '✅ Отчёт за сегодня уже сдан. Так держать!' : '⏳ До конца сдачи сегодняшнего отчёта осталось';
                }
                el.classList.toggle('done', done); el.classList.toggle('urgent', !done && ms < 2 * 3600000);
                el.querySelector('.dt-time').textContent = done ? '' : txt;
            });
        }
        setInterval(tickTimer, 1000); tickTimer();
        // ===== чек-ин =====
        const CI_ROWS = [
            { k: 'e', t: 'Уровень энергии (1 — низкий, 5 — высокий)', o: ['1', '2', '3', '4', '5'] },
            { k: 's', t: 'Качество сна (1 — плохо, 5 — отлично)', o: ['1', '2', '3', '4', '5'] },
            { k: 'm', t: 'Эмоциональный фон', o: ['😞', '🙁', '😐', '🙂', '😄'] }
        ];
        let ciVals = {};
        function renderCheckin() {
            ciVals = {};
            document.getElementById('checkinRows').innerHTML = CI_ROWS.map(r => `<div class="ci-row"><span>${r.t}</span><div class="ci-opts">${r.o.map((x, i) => `<button class="ci-btn" data-k="${r.k}" data-v="${i + 1}">${x}</button>`).join('')}</div></div>`).join('');
            document.querySelectorAll('.ci-btn').forEach(b => b.onclick = () => {
                ciVals[b.dataset.k] = +b.dataset.v;
                document.querySelectorAll('.ci-btn[data-k="' + b.dataset.k + '"]').forEach(x => x.classList.toggle('sel', x === b));
            });
        }
        function saveCheckin() {
            if(!ciVals.e || !ciVals.s || !ciVals.m) return alert('Выберите значение в каждой строке.');
            checkins[TODAY] = ciVals;
            Object.keys(checkins).sort().slice(0, -30).forEach(k => delete checkins[k]);
            saveState(); renderMood(); closeModal('checkinModal'); track('checkin_saved');
            if(pendingChallenge) openChallengeModal(pendingChallenge);
        }
        function skipCheckin() { checkinSkipped = true; closeModal('checkinModal'); if(pendingChallenge) openChallengeModal(pendingChallenge); }
        // «Как вы сегодня?» спрашиваем после отчёта, а не перед заданиями; ждём, пока закроются остальные окна
        function askCheckin() {
            let n = 0; const iv = setInterval(() => {
                if(++n > 60 || checkins[TODAY] || checkinSkipped) return clearInterval(iv);
                if(document.querySelector('.lsp') || [...document.querySelectorAll('.modal')].some(m => getComputedStyle(m).display !== 'none')) return;
                clearInterval(iv); pendingChallenge = null; renderCheckin(); openModal('checkinModal');
            }, 1000);
        }
        function renderMood() {
            const box = document.getElementById('moodChart'); if(!box) return;
            const days = []; for(let i = 13; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())); }
            box.innerHTML = days.map(k => { const c = checkins[k]; if(!c) return '<div title="' + k.slice(5) + '"></div>'; const a = (c.e + c.s + c.m) / 3; return `<div class="has" title="${k.slice(5)}" style="height:${a / 5 * 100}%"></div>`; }).join('');
            const last = days.slice(-7).map(k => checkins[k]).filter(Boolean), avg = key => (last.reduce((a, c) => a + c[key], 0) / last.length).toFixed(1);
            document.getElementById('moodAvg').textContent = last.length ? `Среднее за 7 дней: энергия ${avg('e')}, сон ${avg('s')}, настроение ${avg('m')}` : 'Пока нет данных. Заполняйте ежедневный чек-ин перед отчётом.';
        }
        renderMood();
        // ===== хэш изображения (защита от повторных фото) =====
        function imageHash(file) {
            return new Promise(res => {
                if(!file.type || !file.type.startsWith('image/')) return res(null);
                const img = new Image(), url = URL.createObjectURL(file);
                img.onload = () => {
                    try {
                        const c = document.createElement('canvas'); c.width = 9; c.height = 8;
                        const x = c.getContext('2d'); x.drawImage(img, 0, 0, 9, 8);
                        const dt = x.getImageData(0, 0, 9, 8).data, g = [];
                        for(let i = 0; i < 72; i++) g.push(0.3 * dt[i * 4] + 0.59 * dt[i * 4 + 1] + 0.11 * dt[i * 4 + 2]);
                        URL.revokeObjectURL(url);
                        // dHash: сравниваем соседние пиксели, поэтому тёмные утренние фото не склеиваются
                        let bits = '';
                        for(let r = 0; r < 8; r++) for(let q = 0; q < 8; q++) bits += g[r * 9 + q] > g[r * 9 + q + 1] + 1 ? '1' : '0';
                        const ones = (bits.match(/1/g) || []).length;
                        res(ones < 12 || ones > 52 ? null : bits);
                    } catch(e) { res(null); }
                };
                img.onerror = () => res(null); img.src = url;
            });
        }
        const hamming = (a, b) => { let n = 0; for(let i = 0; i < 64; i++) if(a[i] !== b[i]) n++; return n; };
        // ===== PWA, напоминания =====
        let deferredInstall = null;
        window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; });
        if(window.matchMedia && matchMedia('(display-mode: standalone)').matches) { const il = document.getElementById('installLine'); if(il) il.style.display = 'none'; }
        function installApp() {
            if(deferredInstall) { deferredInstall.prompt(); deferredInstall = null; track('pwa_install'); }
            else alert('Чтобы установить: на iPhone откройте сайт в Safari, нажмите «Поделиться» и «На экран Домой». На Android нажмите меню браузера и «Установить приложение».');
        }
        if('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
        function enableReminder() {
            if(!('Notification' in window)) return alert('Уведомления не поддерживаются в этом браузере.');
            Notification.requestPermission().then(p => {
                if(p !== 'granted') return alert('Разрешите уведомления в настройках браузера.');
                remTime = document.getElementById('remTime').value || '20:00'; saveState();
                alert('Напоминание включено на ' + remTime + '.');
            });
        }
        function showReminder() {
            const body = trAny('Сдайте сегодняшний отчёт, пока серия не прервалась 🔥');
            if(navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(r => r.showNotification('LifeChange', { body, icon: 'icon-192.png' })).catch(() => new Notification('LifeChange', { body }));
            else new Notification('LifeChange', { body });
        }
        setInterval(() => {
            if(window.lcPushOn || !remTime || !('Notification' in window) || Notification.permission !== 'granted') return;
            const n = new Date(), hm = pad2(n.getHours()) + ':' + pad2(n.getMinutes());
            if(hm >= remTime && remFired !== TODAY && reportedToday.size < Math.max(1, activeChallenges.size)) { remFired = TODAY; saveState(); showReminder(); }
        }, 30000);
        function downloadICS() {
            const t = (document.getElementById('remTime').value || '20:00').replace(':', ''), d = new Date();
            const ds = d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
            const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LifeChange//RU', 'BEGIN:VEVENT', 'UID:lifechange-daily@lifechange', 'DTSTAMP:' + ds + 'T000000', 'DTSTART:' + ds + 'T' + t + '00', 'DURATION:PT15M', 'RRULE:FREQ=DAILY', 'SUMMARY:' + trAny('Сдай отчёт в LifeChange'), 'BEGIN:VALARM', 'TRIGGER:PT0S', 'ACTION:DISPLAY', 'DESCRIPTION:' + trAny('Сдайте сегодняшний отчёт, пока серия не прервалась'), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
            const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'lifechange-reminder.ics';
            document.body.appendChild(a); a.click(); a.remove(); track('ics_download');
        }
        document.getElementById('remTime').value = remTime || '20:00';
        function syncProfile() {
            const n = user ? user.name : null;
            document.getElementById('profileUserTitle').textContent = n || 'Гость';
            document.getElementById('profileNameDisplay').textContent = n || 'Вы';
            window.lcAuthBtn = function(){ try { const b = document.getElementById('authBtn'), nm = user ? user.name : null; if(!b) return; b.classList.toggle('lg', !!nm); const bd = (nm && typeof rankIdx === 'function' && window.rkImg) ? rkImg(rankIdx(xp), 'rkb-xs') : ''; const key = (nm || 'Вход') + '|' + bd.length + '|' + (bd ? rankIdx(xp) : ''); if(b.dataset.k !== key) { b.dataset.k = key; b.innerHTML = ''; if(bd) b.insertAdjacentHTML('beforeend', bd); { const sp = document.createElement('span'); sp.className = 'nm'; sp.textContent = nm || 'Вход'; b.appendChild(sp); } }
  ['profileNameDisplay'].forEach(function(id){ const e = document.getElementById(id); if(!e) return; const t = e.dataset.nm != null ? e.dataset.nm : e.textContent; const k2 = (nm ? rankIdx(xp) : 'x') + '|' + e.textContent.replace(/^\s+/, ''); if(e.dataset.k === k2 && e.querySelector('img')) return; if(!(nm && window.rkImg && typeof rankIdx === 'function')) { e.dataset.k = k2; return; } const txt = e.textContent.replace(/^\s+/, ''); e.textContent = ''; e.insertAdjacentHTML('beforeend', rkImg(rankIdx(xp), 'rkb-xs')); e.appendChild(document.createTextNode(txt)); e.dataset.k = rankIdx(xp) + '|' + txt; }); } catch(e) {} }; lcAuthBtn();
            document.getElementById('profileGoalsDisplay').textContent = (user && user.goal) ? 'Основная цель: ' + user.goal : 'Цель: пока не выбрана'; { const gp = document.getElementById('goalPick'); if(gp) gp.style.display = user ? '' : 'none'; if(gp.options[0]) gp.options[0].textContent = (user && user.goal) ? 'Изменить цель…' : 'Выбрать основную цель…'; gp.value = ''; }
            document.getElementById('refLink').value = user ? 'https://lifechange.uz/?ref=' + user.code : 'Войдите, чтобы получить ссылку';
            
            document.getElementById('lbUserStreak').textContent = '🔥 Стрик: ' + streak + ' дн.';
            try { renderRank(); } catch(e) {}
        }
        async function setGoal(v) {
            if(!v || !user) return;
            try { await rpc('set_goal', { p_goal: v }); user.goal = v; syncUI(); toast('Цель сохранена'); { const g = document.getElementById('goalPick'); if(g) g.value = ''; } }
            catch(e) { alert('Не удалось сохранить цель. Попробуйте позже.'); }
        }
        function requireAuth() {
            if(user) return true;
            document.getElementById('authNotice').style.display = 'block';
            openModal('authModal'); return false;
        }
        function authBtnClick() {
            if(user) return switchTab('profile');
            document.getElementById('authNotice').style.display = 'none'; openModal('authModal');
        }
        async function logoutLocal() {
            if(!(await lcConfirm('Выйти и стереть данные на этом устройстве? Искры и прогресс будут потеряны.', { danger: true }))) return;
            window.__noSave = true; try { localStorage.removeItem('lc_state_v2'); } catch(e) {}
            location.reload();
        }
        ['spinWheel', 'claimDailyReward', 'openPartnerVideo', 'openBox', 'buyItem', 'openChallengeModal', 'activateCode'].forEach(n => {
            const f = window[n]; window[n] = function() { if(!requireAuth()) return; return f.apply(this, arguments); };
        });
        { const pm = window.openPayModal; window.openPayModal = function(t) { if(!/^Психолог/.test(String(t)) && !requireAuth()) return; return pm.apply(this, arguments); }; }
        syncUI(); renderDailyRewards();
        function showLegal(id) {
            switchTab('legal');
            document.querySelectorAll('.legal-doc').forEach(el => el.classList.toggle('active', el.id === 'legal-' + id));
        }
        function openModal(id) { document.getElementById(id).style.display = 'flex'; }
        function closeModal(id) { document.getElementById(id).style.display = 'none'; }

        const CHALLENGES = {"c1_title": {"proof": "скриншот шагомера (10 000 шагов)", "tasks": [{"t": "Утренняя зарядка 5–10 минут", "h": "Для начинающих: встаньте, выпейте стакан воды. Затем по 10 плавных повторов: вращения головой и плечами, наклоны в стороны, вращения тазом, 10 приседаний без веса, наклон вперёд к носкам. Дышите ровно, двигайтесь без рывков."}, {"t": "После обеда пройтись 5–10 минут", "h": "Идите спокойным шагом сразу после еды или в течение часа. Это лёгкая нагрузка: не нужно бежать, важно просто двигаться."}, {"t": "Сделать 10 000 шагов за день", "h": "Включите шагомер в телефоне (Здоровье или Google Fit) и сделайте скриншот в конце дня."}]}, "c2_title": {"proof": "фото или короткое видео тренировки", "tasks": [{"t": "Силовая тренировка 30–45 минут", "h": "Начните с разминки 5 минут. Затем базовые упражнения: приседания, отжимания, тяга, жим. По 3 подхода по 8–12 повторов. Техника важнее веса."}, {"t": "Белок в каждом приёме пищи", "h": "Яйца, мясо, рыба, творог, бобовые: добавьте источник белка в завтрак, обед и ужин."}, {"t": "Растяжка 5–10 минут после тренировки", "h": "Растяните ноги, спину, грудь и плечи: по 20–30 секунд на каждую позу, без боли."}]}, "c3_title": {"proof": "фото записи в дневнике", "tasks": [{"t": "Ни одной сигареты (и вейпа) сегодня", "h": ""}, {"t": "Заменить привычку, когда тянет", "h": "Если потянуло, выпейте воды, сделайте 10 глубоких вдохов или пройдитесь 5 минут. Обычно тяга проходит за 10 минут."}, {"t": "Записать в дневник", "h": "Напишите 2–3 строки: что вызвало тягу и как вы справились."}]}, "c4_title": {"proof": "фото прочитанной страницы или записанной мысли", "tasks": [{"t": "Прочитать минимум 30 страниц", "h": ""}, {"t": "Читать 20+ минут без телефона", "h": "Отключите уведомления и положите телефон в другую комнату."}, {"t": "Записать главную мысль", "h": "Напишите 1–2 предложения: что важного вы узнали и как это применить."}]}};
        const CODE_DAYS = {"9a9d83819b4a654ef7202f3cccf512a1c27e0ae4e54f0c020bec5918a31ab662": 3, "1466f330d699b6053ca54ff4ac76f6387be72b76ad9279712cadf94ed54898b9": 3, "44c47655d5eda9ed219c8e6146a36a6d1b695cc40059723dffb1bb546c68301e": 3, "05808452dfca7f4ac8eb46d9e7f277a86fc1b9db718db324b2d151a98dad06b2": 3, "3c92395f84d8754389e0fb32cb007e41732666fcaf35c99982f1eb9f8a06f0e2": 3, "1101e78a148453e1bbc4a8350fe43479b50cd8194f986a191e83d98774e0b581": 3, "ca0b8b077795db47bed0aad488d9224039ec0143ac18dc7f47761c6af8ae993f": 3, "2ae38d64c0129a805fff1b299d375eaed308a37450cc59b52a57213c4f0bda19": 3, "ca43a6a916c73afce6a731375c31a160a01bdf3b428d7de3d435de4e3621126a": 3, "f96a4286dc214069c8d310e4a909c387a96912b7217a1401fd226a3669ed9713": 3, "7dc1d06ccbc9ad996c832a649561473ee8ef8a3d38a05a20dd79bd99482c3e50": 30, "c204ad9f262540b4f919411cfc79a75324a7b756b8c3ca681ae4a397011255ee": 30, "4e84bfd829bafabcc27c9269580586cf26a5306722e7b8c2cd5c55ddbea2f46a": 30, "985e010d18e66007cae0d841dcd2e7a46269faa4ef14997e6bd6aedb6cddfa63": 30, "02c2c62e7c197ff23304ef78d0f2663f884d162cf265a4048f2eed9afe760c98": 30, "b034a3b6fa89f16151616755b3e1d5717884a40036edb4b0f9ca6734c44f39c5": 30, "c2296867968d309413e9007dbabd3d6ded6e806bba86f173b1d7ed5838e9e2d3": 30, "3edee42e4f48c90db7b6b239ca5f73c74064fd01a9ffa2fd31f2f685b3b2bf64": 30, "ee58b83955aec675d2ed0e559f40c2784196ebbaa5376f359b146e09dc5567ac": 30, "c472ffc1195055b10b7f7059d3bcf7a5b6422c7b9946317a3fc97521590aa39d": 30, "1e6845d651b5a50209a3c4b0a032cc93d2faf7ef5069cb1a114387758a0ecae8": 30, "d54fb6bc1b19e7a51e236fac062d707ca04e800f611519d1d3e2a4d956b1e22c": 30, "863e895c0cff2fe5521409e7792064692698186d6dadf32d8134be6fe7cd9538": 30, "ccf821c9f999c22d99cbafcf300d93e87ad80361f0e176ef6215172a7c003bc1": 30, "3e7fd3bb01f98cafc807d27efc3d650d6cb074451efff99a154ff863ecab4f54": 30, "6d8b516cd80a4155a68964ceee21b8663e6f367ffa853652800ad3b4249e9e02": 30, "4b932d87b6042bd02ac690e0d9eada6ea2a8c1b21122117ad45914aa9b798c57": 30, "a03c8a1809701a543f6d7d1e29b8ae73fcd9439abff04473b892cc8f5bba1299": 30, "40fd0a8af75ca771a96193847a9051edc4e385c3b112a31dbd3421a2029d7f7d": 30, "64ce985bac49c85d3e9a6779377cd8e51388e71fa23064c38bb560ca1f48ad9d": 30, "fc55c4047baf3cc9b84a6195ce3c41abb53902b99a2f1adbb61c286793d734f7": 90, "51166945c38f430c25ad1e94314159947a36a5ed3a5280915058fb8546531325": 90, "80907c4496794cb74803ce89f0edbccffd14bcce1d268123181a8555b82a28b4": 90, "b3253c703728163a8bde3107cd7274c7a1d40b293199f9bc85ee7c3537bf08f2": 90, "87e769e712d22b21d08ee757ab671c3501f86d764af5828c510c4724f40534c9": 90, "9df04eb4311e58401dbfce34ada2d9e411509c5bfd349b908cc4aefd456fef3f": 90, "8f02ecca91869ac9a3b894979ae1ba0d637c3df84d43d77143f9dd377185d301": 90, "b6a89746f960605b8f87a5048279807f620e9dbd60adc15103e94b4ab8fc42d2": 90, "dd4f26ee2aae9ff235c8922cc89b763e87088043abc11a93bd3c7594ebe6f1c9": 90, "f7aecde6040993b1f3e154da42d7bca19fa90ead2fc28885b639e4b52f78e7ca": 90, "52af21e4e4ba152a4e36ac61ab4fb0b113677cce4fd31f628a717c9d60a9d2fc": 365, "eff60a73d2c254ab2a1b292840426f103534c09104f5ec645998c94f49be8e0e": 365, "ade3c7d50c2440d63cc980ba6052988158afa23dc680e4b5e34dc6ec6a0b91a7": 365, "34095b89cda69a7c65a7a5cf4308c5646eda6c79cff01d202f8a29f05e932369": 365, "83286f48759773735116c25faea479dc3cc2a107d7b0872c9666d89605397608": 365};
        function fileKey(f) { return f.name + '|' + f.size + '|' + f.lastModified; }
        window.lcMine = function() {
            const box = document.getElementById('chalMine'); if(!box) return;
            const esc2 = x => String(x == null ? '' : x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
            const seen = {}, act = [], add = k => { if(!seen[k] && CHALLENGES[k]) { seen[k] = 1; act.push(k); } };
            activeChallenges.forEach(k => { if(!droppedCh.has(k)) add(k); });
            try { const rb = (stats && stats.rep_by) || {}; Object.keys(rb).forEach(k => { const c = CHALLENGES[k]; if(rb[k] > 0 && c && !droppedCh.has(k) && !(c.days && rb[k] >= c.days)) add(k); }); } catch(e) {}
            if(!act.length) { box.style.display = 'none'; return; }
            try { Object.assign(UZ_EXACT, { 'Мои активные челленджи': 'Mening faol chellenjlarim', 'Ещё': 'Yana', 'челлендж': 'chellenj', 'челленджа': 'chellenj', 'челленджей': 'chellenj' }); } catch(e) {}
            act.sort((a, b) => (reportedToday.has(a) ? 1 : 0) - (reportedToday.has(b) ? 1 : 0));
            let h = '<h3 style="margin-bottom:.6rem">' + trAny('Мои активные челленджи') + '</h3>'; const rows = [];
            act.forEach(k => {
                const c = CHALLENGES[k]; let n = 0; try { n = (stats.rep_by && stats.rep_by[k]) || 0; } catch(e) {}
                const N = c.days || 0, el = document.querySelector('[data-i18n="' + k + '"]'), ttl = (el && el.textContent.trim()) || c.title || k;
                const rep = reportedToday.has(k), fin = N && n >= N, pct = N ? Math.min(100, Math.round(n / N * 100)) : 0;
                rows.push('<div style="padding:10px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1;min-width:0"><b>' + esc2(ttl) + '</b><div style="color:var(--text-secondary);font-size:.85rem">' + (N ? ('Пройдено ' + n + ' из ' + N + ' дн.') : ('Дней с отчётом: ' + n)) + '</div>' + ((fin || /^r\d_title$/.test(k)) ? '' : '<a href="#" onclick="dropChallenge(\'' + k + '\');return false" style="display:inline-block;margin-top:4px;color:var(--text-secondary);font-size:.8rem;text-decoration:underline">' + trAny('Завершить челлендж') + '</a>') + '</div>' +
                    (fin ? '<span style="flex:none;font-size:.85rem;white-space:nowrap">🏆 Пройден</span>' : rep ? '<span style="flex:none;font-size:.85rem;white-space:nowrap">✅ Отчёт сдан</span>' : '<button class="btn" type="button" style="flex:none;width:auto;padding:8px 14px" onclick="openChallengeModal(\'' + k + '\')">Сдать отчёт</button>') + '</div>' +
                    (N ? '<div style="height:8px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:8px"><i style="display:block;height:100%;width:' + pct + '%;background:linear-gradient(90deg,#f59e0b,#fcd34d)"></i></div>' : '') + '</div>');
            });
            h += rows[0];
            if(rows.length > 1) {
                const m = rows.length - 1, mod10 = m % 10, mod100 = m % 100, word = (mod10 === 1 && mod100 !== 11) ? 'челлендж' : (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) ? 'челленджа' : 'челленджей';
                h += '<details class="mine-more"' + (window.__lcMineOpen ? ' open' : '') + '><summary>' + trAny('Ещё') + ' ' + m + ' ' + trAny(word) + '</summary>' + rows.slice(1).join('') + '</details>';
            }
            box.innerHTML = h; box.style.display = '';
            const dt = box.querySelector('details.mine-more'); if(dt) dt.addEventListener('toggle', () => { window.__lcMineOpen = dt.open; });

        };
        /* меняем текст кнопки, только если он реально другой: иначе иконка замка каждый раз перерисовывается и «мигает» */
        function lcSetBtn(b, t) { const n = x => String(x).replace(/[\u{1F512}]/gu, '').replace(/\s+/g, ' ').trim(); if(n(b.textContent) !== n(t)) b.textContent = t; }
        window.lcSetBtn = lcSetBtn;
        function refreshLocks() {
            document.querySelectorAll('#tab-challenges button[onclick^="openChallengeModal"]').forEach(b => {
                const k = b.getAttribute('onclick').match(/'(.+?)'/)[1];
                if(b.closest('#grpL') || b.closest('#grpX')) return; /* языки и IELTS: кнопки ведут свои модули */
                const locked = userPlan === 'free' && groupTaken(k);
                let started = activeChallenges.has(k); try { if(!started && stats && stats.rep_by && stats.rep_by[k] > 0) started = true; } catch(e) {}
                if(droppedCh.has(k)) started = false;
                lcSetBtn(b, locked ? '🔒 Доступно в PRO' : (started ? 'Продолжить челлендж' : 'Начать челлендж'));
                b.classList.toggle('btn-outline', locked);
            });
            try { window.lcMine(); } catch(e) {}
        }
        function syncUI() {
            document.getElementById('userPoints').textContent = points;
            document.getElementById('userStreak').textContent = streak;
            try { const n = streak | 0, m = n % 10, h = n % 100, w = (m === 1 && h !== 11) ? 'день' : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? 'дня' : 'дней', sn = document.getElementById('skNum'), su = document.querySelector('#streakCard .sk-u'); if(sn) sn.textContent = n; try { const bn = Math.max(n, bestStreak()), bm = bn % 10, bh = bn % 100, bw = (bm === 1 && bh !== 11) ? 'день' : (bm >= 2 && bm <= 4 && (bh < 12 || bh > 14)) ? 'дня' : 'дней', sbn = document.getElementById('skBest'), sbu = document.getElementById('skBestU'); if(sbn) sbn.textContent = bn; if(sbu) sbu.textContent = bw; } catch(e) {} if(su && su.dataset.w !== w) { su.dataset.w = w; su.textContent = w; } } catch(e) {}
            paintWeek(); loadWeek(); syncProfile();
            if(dailyClaimed) { const b = document.getElementById('claimDailyBtn'); b.textContent = 'Взято на сегодня ✅'; b.classList.replace('btn-gold', 'btn-outline'); }
            refreshLocks();
        }
        function openChallengeModal(titleKey) {
            if(userPlan === 'free' && groupTaken(titleKey)) {
                alert('В бесплатном тарифе из каждой группы доступен 1 челлендж. Оформите PRO, чтобы участвовать во всех.');
                switchTab('plans'); return;
            }
            if(userPlan === 'free' && !activeChallenges.has(titleKey)) {
                lcConfirm('Выбрать этот челлендж? В бесплатном тарифе из каждой группы можно участвовать только в одном.').then(ok => { if(ok) { activeChallenges.add(titleKey); saveState(); refreshLocks(); openChallengeModal(titleKey); } });
                return;
            }
            currentChallenge = titleKey;
            const c = CHALLENGES[titleKey];
            document.getElementById('modalChallengeTitle').textContent = translations[currentLang][titleKey] || (CHALLENGES[titleKey] && CHALLENGES[titleKey].title) || 'Челлендж';
            document.getElementById('taskList').innerHTML = c.tasks.map(t => `<label class="task-item"><input type="checkbox" class="task-check"><span><b>${t.t}</b>${t.h ? `<details><summary>Как это делать</summary>${t.h}</details>` : ''}</span></label>`).join('');
            document.getElementById('proofHint').textContent = 'Что приложить: ' + c.proof + '.';
            document.getElementById('reportFile').value = '';
            document.getElementById('aiScanner').style.display = 'none';
            openModal('challengeModal'); track('challenge_open');
        }
        // первое отмеченное задание за визит: человек реально начал
        { let sent = false; document.addEventListener('change', e => { if(!sent && e.target && e.target.checked && e.target.closest && e.target.closest('#taskList')) { sent = true; track('challenge_task'); } }); }
        async function sha(t) {
            const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
            return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
        }
        async function activateCode() {
            const v = document.getElementById('actCode').value.trim().toUpperCase();
            if(!v) return;
            let h; try { h = await sha(v); } catch(e) { return alert('Активация недоступна в этом браузере. Откройте сайт по https-ссылке.'); }
            if(!(h in CODE_DAYS)) return alert('Неверный код. Проверьте и введите ещё раз.');
            if(usedCodes.has(h)) return alert('Этот код уже использован.');
            usedCodes.add(h); track('code_activated');
            planUntil = Math.max(Date.now(), planUntil) + CODE_DAYS[h] * 86400000; userPlan = 'pro';
            saveState(); refreshLocks();
            alert('✅ PRO активирован до ' + new Date(planUntil).toLocaleDateString('ru-RU') + '. Доступны все челленджи и x2 искры.');
            document.getElementById('actCode').value = '';
            if(!surveyDone) openModal('surveyModal');
        }
        syncUI();

        function openPsychologyModal(serviceName, price) {
            fillSlots();
            selectedPayTariff = 'Психолог: ' + serviceName;
            selectedPayPrice = price;
            document.getElementById('psychModalService').textContent = 'Услуга: ' + serviceName + ' (' + price.toLocaleString('ru-RU') + " So'm)";
            openModal('psychologyModal');
        }

        function submitPsychologyBooking() {
            if(!bookingReady()) return;
            closeModal('psychologyModal');
            openPayModal(selectedPayTariff, selectedPayPrice);
        }

        function processRegistration() {
            if(!document.getElementById('agreeTerms').checked) return alert('Подтвердите возраст 18+ и согласие с офертой и политикой конфиденциальности.');
            const userName = document.getElementById('regName').value.trim();
            if(!userName) return alert('Введите имя или никнейм.');
            const selectedGoal = document.querySelector('input[name="goal"]:checked')?.value || "Вырабатывать дисциплину";
            const selectedSupport = (document.getElementById('surveySupport') || {}).value || '';
            user = { name: userName, goal: selectedGoal, support: selectedSupport, code: Math.random().toString(36).slice(2, 8) };
            saveState(); syncUI(); playSound('win'); track('register');
            document.getElementById('authNotice').style.display = 'none';
            alert(`🎉 Добро пожаловать, ${userName}!

Ваши цели записаны:
• Цель: ${selectedGoal}
• Поддержка: ${selectedSupport}

Мы подберем для вас оптимальную программу!`);
            closeModal('authModal');
        }

        async function simulateAIScan() {
            const f = document.getElementById('reportFile').files[0], sc = document.getElementById('aiScanner');
            const reject = m => { alert(m); document.getElementById('reportFile').value = ''; sc.style.display = 'none'; pendingHash = null; };
            if(!f) { sc.style.display = 'none'; return; }
            if(usedFiles.has(fileKey(f))) return reject('Этот файл уже использован в другом отчёте. Загрузите новое фото или видео.');
            if(f.lastModified && Date.now() - f.lastModified > 3 * 86400000) return reject('Этот файл слишком старый. Прикрепите фото или видео, сделанное сегодня.');
            const h = await imageHash(f);
            if(h && usedHashes.some(x => hamming(x, h) <= 2)) return reject('Это фото похоже на уже использованное. Загрузите новое.');
            pendingHash = h; sc.style.display = 'block'; sc.textContent = '📎 Файл выбран';
        }

        function submitChallengeReport() {
            const key = currentChallenge;
            if(!Array.from(document.querySelectorAll('.task-check')).every(c => c.checked)) return alert('Искры начисляются только после выполнения всех 3 заданий. Отметьте каждое выполненное задание.');
            const file = document.getElementById('reportFile').files[0];
            if(!file) return alert('Прикрепите фото или видео-подтверждение.');
            if(reportedToday.has(key)) return alert('Отчёт по этому челленджу за сегодня уже принят. Приходите завтра!');
            if(usedFiles.has(fileKey(file))) return alert('Этот файл уже использован в другом отчёте. Загрузите новое фото или видео.');
            usedFiles.add(fileKey(file)); reportedToday.add(key);
            if(pendingHash) { usedHashes.push(pendingHash); if(usedHashes.length > 300) usedHashes.shift(); pendingHash = null; }
            track('report_accepted');
            const gain = userPlan === 'free' ? 30 : 60;
            points += gain;
            histDays.add(TODAY); streak = computeStreak(); initHabitGrid();
            syncUI(); saveState();
            playSound('success');
            alert('Отчёт принят! Вам начислено ' + gain + ' искр. 🔥');
            closeModal('challengeModal');
        }

        function openPayModal(t, p) {
            openPayModalBase(t, p);
            const g = document.getElementById('payGift');
            if(g) g.style.display = (p >= 299000 && /PRO|VIP/i.test(t)) ? 'block' : 'none';
        }
        function openPayModalBase(name, price) {
            selectedPayTariff = name;
            selectedPayPrice = price;
            document.getElementById('payTargetTitle').textContent = 'Услуга/Тариф: ' + name;
            document.getElementById('payTargetPrice').textContent = price.toLocaleString('ru-RU') + " So'm";
            openModal('payModal');
        }

        function selectPayOption(el) {
            document.querySelectorAll('.pay-option').forEach(item => item.classList.remove('selected'));
            el.classList.add('selected');
        }

        function processPayment() {
            const method = document.querySelector('.pay-option.selected').textContent;
            playSound('win');
            alert(`Переход в приложение ${method} для оплаты ${selectedPayPrice.toLocaleString('ru-RU')} So'm...`);
            closeModal('payModal');
        }

        function copyRefLink() {
            const input = document.getElementById('refLink');
            input.select();
            document.execCommand('copy');
            playSound('success');
            alert('Реферальная ссылка скопирована!');
        }

        function sendSupportMessage() {
            playSound('success');
            alert('Сообщение отправлено! Менеджер ответит вам в течение 15 минут.');
            closeModal('supportModal');
        }

        function buyItem(cost, itemName) {
            if(points >= cost) {
                points -= cost;
                document.getElementById('userPoints').textContent = points;
                paintWeek(); loadWeek(); syncProfile();
                playSound('success');
                alert(`Вы приобрели «${itemName}»! Сейчас откроется Telegram: отправьте сообщение, чтобы мы выдали награду.`);
                window.open(`https://t.me/${TG_USERNAME}?text=${encodeURIComponent('Здравствуйте! Хочу получить награду: ' + itemName + ' (' + cost.toLocaleString('ru-RU') + ' искр)')}`, '_blank');
            } else {
                alert('Недостаточно искр!');
            }
        }

        // КОЛЕСО ФОРТУНЫ
        const canvas = document.getElementById('wheelCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 640; canvas.height = 640; canvas.style.width = '320px'; canvas.style.height = '320px'; ctx.scale(2, 2);
        /* 8 секторов: искры и самоцветы (g:1). Шансы и выдача — на сервере (spin_wheel), здесь только рисунок; порядок должен совпадать с сервером */
        const sectors = ["5 ⚡", "5 gem", "10 ⚡", "25 ⚡", "10 gem", "15 ⚡", "30 gem", "50 ⚡"];
        const prizes = [{p:5,w:35},{p:5,w:8,g:1},{p:10,w:30},{p:25,w:8},{p:10,w:3,g:1},{p:15,w:13},{p:30,w:1,g:1},{p:50,w:2}];
        let startAngle = 0;
        const gemImg = new Image(); gemImg.onload = function(){ try { drawWheel(); } catch(e) {} }; gemImg.src = 'assets/pet/ic-gem.3cc672d8.webp';

        function drawWheel() {
            const cx = 160, cy = 160, R = 146, n = sectors.length, arc = Math.PI * 2 / n;
            ctx.clearRect(0, 0, 320, 320);
            const ring = ctx.createLinearGradient(0, 0, 320, 320);
            ring.addColorStop(0, '#f6dc9a'); ring.addColorStop(0.5, '#c79a3a'); ring.addColorStop(1, '#8a6a22');
            ctx.beginPath(); ctx.arc(cx, cy, 159, 0, Math.PI * 2); ctx.fillStyle = ring; ctx.fill();
            ctx.beginPath(); ctx.arc(cx, cy, 150, 0, Math.PI * 2); ctx.fillStyle = '#0b1020'; ctx.fill();
            for (let i = 0; i < n; i++) {
                const a = startAngle + i * arc, gm = !!prizes[i].g, hi = !gm && prizes[i].p >= 25;
                const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, R);
                if (gm) { g.addColorStop(0, '#2a1450'); g.addColorStop(1, '#7c3aed'); }
                else if (hi) { g.addColorStop(0, '#2e2410'); g.addColorStop(1, '#6a5118'); }
                else if (i % 2) { g.addColorStop(0, '#171c40'); g.addColorStop(1, '#262d6a'); }
                else { g.addColorStop(0, '#1f2558'); g.addColorStop(1, '#313b8c'); }
                ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, a, a + arc); ctx.closePath();
                ctx.fillStyle = g; ctx.fill();
                ctx.strokeStyle = 'rgba(246,220,154,0.35)'; ctx.lineWidth = 1; ctx.stroke();
                ctx.save();
                ctx.translate(cx, cy); ctx.rotate(a + arc / 2);
                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                ctx.fillStyle = gm ? '#f3e8ff' : hi ? '#f6dc9a' : '#e6e9ff';
                ctx.font = '700 21px Inter, sans-serif';
                if (gm) { if (gemImg.complete && gemImg.naturalWidth) { ctx.drawImage(gemImg, R - 40, -15, 30, 30); } ctx.fillText('+' + prizes[i].p, R - 44, 0); }
                else ctx.fillText('+' + prizes[i].p, R - 16, 0);
                ctx.restore();
                ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 154.5, cy + Math.sin(a) * 154.5, 2.2, 0, Math.PI * 2);
                ctx.fillStyle = '#fff3c4'; ctx.fill();
            }
            const hub = ctx.createRadialGradient(cx - 6, cy - 6, 2, cx, cy, 30);
            hub.addColorStop(0, '#f6dc9a'); hub.addColorStop(1, '#a37a28');
            ctx.beginPath(); ctx.arc(cx, cy, 30, 0, Math.PI * 2); ctx.fillStyle = hub; ctx.fill();
            ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fillStyle = '#0f1430'; ctx.fill();
            ctx.fillStyle = '#f6dc9a'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('LC', cx, cy + 1);
        }
        drawWheel();
        /* iPhone стирает холст, когда приложение свёрнуто: при возврате перерисовываем колесо заново */
        function repaintWheel() {
            try { canvas.width = 640; canvas.height = 640; ctx.setTransform(2, 0, 0, 2, 0, 0); drawWheel(); } catch(e) {}
        }
        document.addEventListener('visibilitychange', function(){ if(!document.hidden) { repaintWheel(); setTimeout(repaintWheel, 350); } });
        window.addEventListener('pageshow', function(){ repaintWheel(); setTimeout(repaintWheel, 350); });
        window.addEventListener('focus', repaintWheel);
        window.addEventListener('orientationchange', function(){ setTimeout(repaintWheel, 300); });

        function spinWheel() {
            if(!canSpin) return alert('Вы уже крутили колесо сегодня!');
            canSpin = false;
            let r = Math.random() * 100, idx = 0;
            for(let i = 0; i < prizes.length; i++) { r -= prizes[i].w; if(r < 0) { idx = i; break; } }
            const arc = Math.PI * 2 / sectors.length;
            let target = -Math.PI / 2 - (idx + 0.5) * arc;
            while(target < startAngle + 8 * Math.PI) target += 2 * Math.PI;
            const from = startAngle, t0 = performance.now(), dur = 6000;
            function frame(now) {
                const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
                startAngle = from + (target - from) * e;
                drawWheel();
                if(k < 1) { requestAnimationFrame(frame); return; }
                const pr = prizes[idx];
                playSound('win');
                if(pr.p) {
                    points += pr.p;
                    document.getElementById('userPoints').textContent = points;
                    paintWeek(); loadWeek(); syncProfile();
                    alert('🎉 Вы выиграли +' + pr.p + ' искр!');
                }
            }
            requestAnimationFrame(frame);
        }


        // ЧАТ ИИ
        function sendChatMessage() {
            const input = document.getElementById('chatInput');
            if(!input.value.trim()) return;
            const box = document.getElementById('chatBox');
            box.innerHTML += `<div class="msg msg-user">${input.value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]))}</div>`;
            input.value = '';

            setTimeout(() => {
                box.innerHTML += `<div class="msg msg-ai">Отличный настрой! Дисциплина создается ежедневными маленькими шагами. Я на связи!</div>`;
                box.scrollTop = box.scrollHeight;
                playSound('success');
            }, 600);
        }
    