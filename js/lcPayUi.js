// ===================== Окно оплаты тарифа: оформление в стиле платформы =====================
// Только вид: id элементов и логика оплаты (Click, карта, чек) не меняются.
(function(){
  const modal = document.getElementById('payModal'); if(!modal) return;
  const mc = modal.querySelector('.modal-content'); if(!mc || mc.classList.contains('pm')) return;
  const lm = () => { try { return langMode(); } catch(e) { return 'ru'; } };
  const L = (ru, uz, en) => ({ ru, uz, en })[lm()] || ru;

  const css = `
#payModal .pm{max-width:440px;padding:22px 18px 18px;background:radial-gradient(120% 60% at 50% 0%,rgba(99,102,241,.22),transparent 60%),linear-gradient(180deg,#151a33,#0d1124);border:1px solid rgba(251,191,36,.28);box-shadow:0 20px 60px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.03) inset}
#payModal .pm>h3{font-size:1.05rem;letter-spacing:.2px;color:#e0e7ff;margin:0 0 12px!important;display:flex;align-items:center;gap:6px}
#payModal .pm-hero{position:relative;overflow:hidden;border-radius:18px;padding:16px 16px 14px;margin-bottom:14px;background:linear-gradient(135deg,#312e81 0%,#4c1d95 55%,#1e1b4b 100%);border:1px solid rgba(251,191,36,.45);box-shadow:0 10px 30px rgba(76,29,149,.45)}
#payModal .pm-hero:before{content:"";position:absolute;right:-40px;top:-50px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle,rgba(251,191,36,.35),transparent 65%)}
#payModal .pm-hero:after{content:"";position:absolute;left:-30%;top:0;width:40%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.12),transparent);transform:skewX(-20deg);animation:pmShine 4.5s ease-in-out infinite}
@keyframes pmShine{0%,60%{left:-40%}100%{left:130%}}
#payModal .pm-hero[data-k="vip"]{background:linear-gradient(135deg,#701a75 0%,#9d174d 50%,#3b0764 100%);box-shadow:0 10px 30px rgba(157,23,77,.45)}
#payModal .pm-hero[data-k="psy"]{background:linear-gradient(135deg,#115e59 0%,#0f766e 50%,#134e4a 100%);border-color:rgba(94,234,212,.5);box-shadow:0 10px 30px rgba(15,118,110,.4)}
#payModal .pm-kick{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;font-size:.68rem;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;color:#fde68a;background:rgba(0,0,0,.25);border:1px solid rgba(251,191,36,.35);padding:3px 9px;border-radius:999px}
#payModal .pm-hero #payTargetTitle{position:relative;z-index:1;color:#fff!important;font-size:1.12rem!important;font-weight:800;margin:9px 0 2px}
#payModal .pm-hero #payTargetPrice{position:relative;z-index:1;font-size:2.1rem!important;font-weight:900!important;margin:0!important;line-height:1.1;background:linear-gradient(90deg,#fde68a,#fbbf24 45%,#f59e0b);-webkit-background-clip:text;background-clip:text;color:transparent!important;letter-spacing:.3px}
#payModal .pm-hero #payBenefit{position:relative;z-index:1;margin:10px 0 0!important;font-size:.8rem!important;color:#e9d5ff!important;background:rgba(0,0,0,.22);border-radius:10px;padding:7px 10px}
#payModal .pm-hero #payBenefit:before{content:"✨ "}
#payModal #clickBox{margin:0 0 12px}
#payModal #clickBox .ck-btn{border-radius:14px;padding:14px;font-size:1.02rem;box-shadow:0 8px 22px rgba(0,120,255,.4)}
#payModal #clickBox .ck-note{text-align:center;color:#7dd3fc}
#payModal .pm-cardrow{display:flex!important;flex-wrap:nowrap!important;gap:12px!important;align-items:stretch!important;background:none!important;border:0!important;padding:0!important;margin:0 0 12px!important}
#payModal .pm-bank{order:1;flex:1!important;min-width:0!important;position:relative;overflow:hidden;border-radius:16px;padding:12px 13px;background:linear-gradient(140deg,#1f2a4d,#121833 60%,#0b1027);border:1px solid rgba(255,255,255,.1);box-shadow:0 8px 20px rgba(0,0,0,.35)}
#payModal .pm-bank:before{content:"";position:absolute;right:-30px;bottom:-40px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(99,102,241,.35),transparent 70%)}
#payModal .pm-chip{width:30px;height:22px;border-radius:5px;background:linear-gradient(135deg,#fde68a,#d97706);margin:2px 0 8px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)}
#payModal .pm-bank>div:first-of-type{font-size:.7rem!important;text-transform:uppercase;letter-spacing:1.2px}
#payModal #cardNumber{font-variant-numeric:tabular-nums;font-size:1.02rem!important;letter-spacing:.6px!important;color:#fff;margin:3px 0 4px!important;white-space:nowrap}
#payModal #cardNote{font-size:.72rem!important;color:#a5b4fc!important}
#payModal .pm-bank .btn{position:relative;z-index:1;width:auto!important;padding:6px 12px!important;font-size:.78rem!important;white-space:nowrap;border-radius:999px!important;border-color:rgba(251,191,36,.55)!important;color:#fde68a!important;background:rgba(251,191,36,.08)!important;margin-top:2px}
#payModal #qrOwner,#payModal #qrSister{order:2;width:96px!important;height:auto!important;aspect-ratio:1;align-self:center;border-radius:14px!important;padding:6px;background:#fff;box-shadow:0 0 0 3px rgba(251,191,36,.35),0 8px 20px rgba(0,0,0,.35)}
#payModal #qrOwner svg,#payModal #qrSister svg{display:block;width:100%;height:100%}
#payModal #payGift{display:flex;gap:8px;align-items:flex-start;background:rgba(16,185,129,.1);border:1px solid rgba(16,185,129,.35);border-radius:12px;padding:9px 11px;font-size:.8rem!important;line-height:1.45}
#payModal .pm-steps{list-style:none;counter-reset:pms;margin:4px 0 12px!important;padding:0;display:grid;gap:7px}
#payModal .pm-steps li{counter-increment:pms;position:relative;padding:7px 10px 7px 40px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:12px;line-height:1.4!important;font-size:.8rem;color:#cbd5e1}
#payModal .pm-steps li:before{content:counter(pms);position:absolute;left:9px;top:50%;transform:translateY(-50%);width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:.72rem;font-weight:900;color:#1e1b4b;background:linear-gradient(135deg,#fde68a,#f59e0b)}
#payModal .pm-legal{font-size:.68rem!important;line-height:1.45;opacity:.85;text-align:center}
#payModal .pm>.btn-gold{border-radius:14px;padding:13px;font-size:1rem;box-shadow:0 8px 22px rgba(251,191,36,.25)}
@media (max-width:440px){#payModal #qrOwner,#payModal #qrSister{width:84px!important}#payModal #cardNumber{font-size:.93rem!important;letter-spacing:.2px!important}#payModal .pm-cardrow{gap:10px!important}}
@media (max-width:360px){#payModal #qrOwner,#payModal #qrSister{width:80px!important}#payModal #cardNumber{font-size:.9rem!important;letter-spacing:0!important}}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  mc.classList.add('pm');
  const title = document.getElementById('payTargetTitle'), price = document.getElementById('payTargetPrice'), benefit = document.getElementById('payBenefit');
  const hero = document.createElement('div'); hero.className = 'pm-hero'; hero.setAttribute('data-notr', '');
  const kick = document.createElement('span'); kick.className = 'pm-kick';
  title.parentNode.insertBefore(hero, title);
  hero.appendChild(kick); hero.appendChild(title); hero.appendChild(price); if(benefit) hero.appendChild(benefit);
  // блок Click ставим сразу под шапкой (иначе он попадёт внутрь неё)
  if(!document.getElementById('clickBox')) { const cb = document.createElement('div'); cb.id = 'clickBox'; cb.style.display = 'none'; cb.setAttribute('data-notr', ''); hero.insertAdjacentElement('afterend', cb); }

  const num = document.getElementById('cardNumber');
  const bank = num && num.parentElement, row = bank && bank.parentElement;
  if(row && bank) { row.classList.add('pm-cardrow'); bank.classList.add('pm-bank'); const chip = document.createElement('div'); chip.className = 'pm-chip'; bank.insertBefore(chip, bank.firstChild); }
  const steps = mc.querySelector('ol'); if(steps) steps.classList.add('pm-steps');
  const legal = [...mc.querySelectorAll('p')].find(p => /оферт|ofert|showLegal/i.test(p.innerHTML)); if(legal) legal.classList.add('pm-legal');

  function dress(t){
    const s = String(t || '');
    const k = /^Психолог/i.test(s) ? 'psy' : /VIP/i.test(s) ? 'vip' : 'pro';
    hero.setAttribute('data-k', k);
    kick.textContent = k === 'psy' ? L('🧠 Услуга', '🧠 Xizmat', '🧠 Service') : k === 'vip' ? L('👑 Тариф VIP', '👑 VIP tarif', '👑 VIP plan') : L('💎 Ваш тариф', '💎 Sizning tarifingiz', '💎 Your plan');
    title.textContent = s;
  }
  const _pm = openPayModal; openPayModal = function(t){ const r = _pm.apply(this, arguments); try { dress(t); } catch(e) {} return r; };
})();
