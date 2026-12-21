// Отчёт: кнопки «Сделать фото» и «Снять видео» на Android.
// С Android 14 Chrome для <input accept="image/*,video/*"> сразу открывает галерею без камеры (на iPhone система сама даёт выбор).
// Снятый файл перекладываем в #reportFile, поэтому проверки, хеш и отправка остаются прежними.
(function(){
  if(!/Android/i.test(navigator.userAgent)) return;
  const main = document.getElementById('reportFile'), lab = document.querySelector('label[for="reportFile"]');
  if(!main || !lab || typeof DataTransfer !== 'function') return;
  try {
    Object.assign(UZ_EXACT, { '📷 Сделать фото': '📷 Suratga olish', '🎥 Снять видео': '🎥 Video olish' });
    Object.assign(window.EN_EXACT || {}, { '📷 Сделать фото': '📷 Take a photo', '🎥 Снять видео': '🎥 Record a video' });
  } catch(e) {}
  const row = document.createElement('div'); row.id = 'lcCamRow'; row.style.cssText = 'display:flex;gap:8px;margin-bottom:2px';
  [['lcCamPhoto', 'image/*', '📷 Сделать фото'], ['lcCamVideo', 'video/*', '🎥 Снять видео']].forEach(([id, acc, txt]) => {
    const i = document.createElement('input'); i.type = 'file'; i.id = id; i.accept = acc; i.setAttribute('capture', 'environment');
    i.style.cssText = 'position:absolute;opacity:0;width:1px;height:1px;pointer-events:none';
    const l = document.createElement('label'); l.htmlFor = id; l.className = 'file-btn'; l.textContent = txt; l.style.cssText = 'flex:1 1 0;padding:10px 6px;text-align:center;white-space:nowrap;font-size:.84rem';
    i.addEventListener('change', () => {
      const f = i.files[0]; if(!f) return; // вышел из камеры без снимка: прежний файл остаётся
      const dt = new DataTransfer(); dt.items.add(f); main.files = dt.files; i.value = '';
      simulateAIScan();
    });
    row.append(i, l);
  });
  lab.parentNode.insertBefore(row, lab);
})();
