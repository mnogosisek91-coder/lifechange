// Счётчик Яндекс.Метрики для страниц вне главной (SEO, гороскоп, автотест). На главной счётчик свой, в js/main0.js.
// Ставит и обновляет ссылку на этот файл tools/seo_metrika.py. Нажатие на кнопку .btn шлёт цель seo_go.
(function () {
  try {
    if (window.ym || /[?&]pair=/.test(location.search)) return; // pair: в ссылке данные о рождении, в статистику их не отдаём
    var ID = window.YM_ID = 113574122, d = document;
    window.ym = function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = 1 * new Date();
    var s = d.createElement('script'); s.async = true; s.src = 'https://mc.yandex.ru/metrika/tag.js'; d.head.appendChild(s);
    window.ym(ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });
    d.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a.btn');
      if (a && !/^\/(uz\/)?(avtotest\/app\/|goroskop\/$)/.test(location.pathname)) try { window.ym(ID, 'reachGoal', 'seo_go'); } catch (x) {}
    }, true);
  } catch (x) {}
})();
