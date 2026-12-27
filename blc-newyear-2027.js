/* BLC Ajans — 2027 sezon teması. Türkiye saatiyle 2 Ocak'ta kendini kaldırır.
   Tüm görsel efektler bu dosyadadır; özgün sayfa içeriğini değiştirmez. */
(() => {
  "use strict";
  const START = Date.parse("2026-12-24T00:00:00+03:00");
  const NEW_YEAR = Date.parse("2027-01-01T00:00:00+03:00");
  const END = Date.parse("2027-01-02T00:00:00+03:00");
  const now = Date.now();
  if (now < START || now >= END || document.getElementById("blc-ny-style")) return;
  const header = document.querySelector("header");
  if (!header) return;
  const home = document.currentScript.dataset.blcNewYear === "home";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storageKey = "blc-ny-2027-effects";
  let off = false;
  try { off = localStorage.getItem(storageKey) === "off"; } catch (_) {}
  let active = true, animation = 0, timer = 0, lastFrame = 0, counterYear = false;
  let celebrated = false, burstUntil = 0, lastBurst = 0;
  let width = 0, height = 0, snow = [], sparks = [];

  const styles = document.createElement("style");
  styles.id = "blc-ny-style";
  styles.textContent = `
    .blc-ny-lights{position:absolute;left:0;right:0;bottom:-6px;height:14px;display:flex;justify-content:space-around;align-items:flex-start;pointer-events:none;z-index:2;overflow:hidden;border-top:1px solid rgba(255,218,135,.48)}
    .blc-ny-lights i{width:5px;height:9px;border-radius:3px 3px 5px 5px;background:#ffdc86;box-shadow:0 0 8px 2px rgba(249,179,57,.7);transform-origin:top;animation:blc-ny-glimmer 3.5s ease-in-out infinite alternate;animation-delay:var(--delay)}
    .blc-ny-lights i:nth-child(3n){background:#fff7d6;box-shadow:0 0 8px 1px rgba(255,246,198,.72)}
    .blc-ny-lights i:nth-child(5n){background:#efb84e}
    @keyframes blc-ny-glimmer{0%,20%{opacity:.55}90%,100%{opacity:1}}
    .blc-ny-wrap{font-family:system-ui,-apple-system,sans-serif;color:#faf4e8;box-sizing:border-box;position:relative;z-index:1;width:100%;max-width:80rem;margin:0 auto;padding:29px 1.1rem 0;text-align:left}
    .blc-ny-wrap *{box-sizing:border-box}
    .blc-ny-card{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);gap:clamp(20px,4vw,62px);align-items:center;padding:clamp(25px,4vw,50px);border:1px solid rgba(237,180,65,.45);border-radius:23px;background:radial-gradient(ellipse at 86% 0%,rgba(163,111,19,.22),transparent 60%),radial-gradient(ellipse at 12% 93%,rgba(139,89,16,.18),transparent 50%),linear-gradient(125deg,#101522 0%,#111218 54%,#201707 100%);box-shadow:0 15px 50px rgba(0,0,0,.2),inset 0 0 40px rgba(246,188,64,.025)}
    .blc-ny-card::before,.blc-ny-card::after{content:"";position:absolute;z-index:-1;pointer-events:none;border-radius:50%;border:1px solid rgba(255,215,132,.16)}
    .blc-ny-card::before{width:430px;height:430px;right:-170px;top:-285px;box-shadow:0 0 0 25px rgba(243,189,76,.025),0 0 0 55px rgba(243,189,76,.02),0 0 0 90px rgba(243,189,76,.016)}
    .blc-ny-card::after{width:320px;height:320px;bottom:-288px;left:-40px;box-shadow:0 0 0 36px rgba(243,189,76,.025),0 0 0 60px rgba(243,189,76,.02)}
    .blc-ny-intro{position:relative;min-width:0}
    .blc-ny-eyebrow{display:flex;align-items:center;gap:8px;color:#e9c782;font-size:clamp(11px,1.15vw,13px);font-weight:700;letter-spacing:.15em;line-height:1.3;text-transform:uppercase}
    .blc-ny-eyebrow .blc-ny-star{font-size:18px;color:#ffe09a}
    .blc-ny-year{font-family:Georgia,"Times New Roman",serif;font-size:clamp(70px,8.2vw,122px);font-weight:700;line-height:.94;letter-spacing:-.065em;margin:10px 0 13px;color:#f6d796;background:linear-gradient(145deg,#fff6dd 0%,#ffdf93 28%,#b6781c 57%,#ffebad 80%,#e4af55 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 7px 22px rgba(224,166,56,.17))}
    .blc-ny-greeting{margin:0;color:#fff9ee;font-size:clamp(18px,2.05vw,29px);font-weight:750;letter-spacing:-.032em;line-height:1.2}
    .blc-ny-copy{color:#d8cdb8;line-height:1.55;font-size:clamp(14px,1.25vw,16px);margin:8px 0 0;max-width:40ch}
    .blc-ny-countdown{min-width:0;position:relative}
    .blc-ny-label{margin:0 0 13px;font-weight:700;color:#e8d6b1;font-size:15px;letter-spacing:.02em}
    .blc-ny-digits{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(5px,1vw,12px)}
    .blc-ny-unit{min-width:0;display:grid;gap:3px;text-align:center;padding:clamp(9px,1.5vw,17px) 2px 11px;border-radius:12px;background:linear-gradient(155deg,rgba(250,217,137,.105),rgba(255,232,177,.022));border:1px solid rgba(255,216,135,.24);box-shadow:inset 0 1px rgba(255,244,203,.08)}
    .blc-ny-unit b{font-size:clamp(23px,3.5vw,47px);font-weight:650;line-height:1.04;font-variant-numeric:tabular-nums;color:#fff3d2;display:block}
    .blc-ny-unit small{font-size:12px;line-height:1.35;color:#bfb39d;display:block}
    .blc-ny-actions{display:flex;align-items:center;justify-content:flex-end;gap:12px;margin-top:13px}
    .blc-ny-control{appearance:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,220,153,.24);background:rgba(6,10,16,.32);color:#ead9b9;font:600 12px/1.2 system-ui,sans-serif;white-space:nowrap}
    .blc-ny-control:hover{background:rgba(238,185,77,.13);color:#fff3d2}
    .blc-ny-control:focus-visible{outline:2px solid #ffda82;outline-offset:3px}
    .blc-ny-compact{padding-top:20px}
    .blc-ny-compact .blc-ny-card{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 20px;border-radius:14px}
    .blc-ny-compact .blc-ny-intro{display:flex;gap:12px;align-items:center}
    .blc-ny-compact .blc-ny-year{margin:0;font-size:37px;line-height:1;letter-spacing:-.055em}
    .blc-ny-compact .blc-ny-greeting{font-size:16px;letter-spacing:0}
    .blc-ny-compact .blc-ny-countdown{display:flex;align-items:center;gap:10px}
    .blc-ny-compact .blc-ny-label{display:none}
    .blc-ny-compact .blc-ny-digits{gap:5px}
    .blc-ny-compact .blc-ny-unit{border:none;background:transparent;box-shadow:none;padding:0 4px}
    .blc-ny-compact .blc-ny-unit b{font-size:18px}
    .blc-ny-compact .blc-ny-unit small{font-size:11px}
    .blc-ny-compact .blc-ny-actions{margin:0}
    .blc-ny-celebration{padding:13px 0;color:#ffe8b6;font-size:clamp(20px,2.2vw,30px);font-weight:700;line-height:1.3}
    .blc-ny-compact .blc-ny-celebration{font-size:15px;padding:0}
    .blc-ny-wrap [hidden]{display:none!important}
    .blc-ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70;opacity:.86}
    .blc-ny-paused .blc-ny-lights i{animation:none}
    @media(max-width:760px){.blc-ny-wrap{padding:23px 12px 0}.blc-ny-card{grid-template-columns:1fr;gap:22px;padding:25px 18px 18px;border-radius:17px}.blc-ny-year{font-size:clamp(70px,18vw,100px)}.blc-ny-actions{margin-top:10px}.blc-ny-compact .blc-ny-card{flex-wrap:wrap;gap:10px;padding:11px 13px}.blc-ny-compact .blc-ny-year{font-size:32px}.blc-ny-compact .blc-ny-countdown{flex:1;justify-content:space-between}.blc-ny-control{min-height:38px}.blc-ny-lights i:nth-child(even){display:none}}
    @media(prefers-reduced-motion:reduce){.blc-ny-lights i{animation:none}.blc-ny-snow{display:none}}
  `;
  document.head.append(styles);

  const lights = document.createElement("div");
  lights.className = "blc-ny-lights";
  lights.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 52; i++) {
    const bulb = document.createElement("i");
    bulb.style.setProperty("--delay", (-i * 0.27) + "s");
    lights.append(bulb);
  }
  header.append(lights);

  const wrapper = document.createElement("section");
  wrapper.className = "blc-ny-wrap" + (home ? "" : " blc-ny-compact");
  wrapper.id = "blc-ny-season";
  wrapper.setAttribute("aria-label", "BLC Ajans 2027 yılbaşı kutlaması");
  wrapper.innerHTML = `
    <div class="blc-ny-card">
      <div class="blc-ny-intro">
        ${home ? '<div class="blc-ny-eyebrow"><span aria-hidden="true" class="blc-ny-star">✦</span>BLC AJANS · YENİ YIL</div>' : ""}
        <div class="blc-ny-year">2027</div>
        <h2 class="blc-ny-greeting">Mutlu Yıllar!</h2>
        ${home ? '<p class="blc-ny-copy">Yeni yılda sağlık, mutluluk ve unutulmaz anılar dileriz.</p>' : ""}
      </div>
      <div class="blc-ny-countdown">
        <div>
          <p class="blc-ny-label" id="blc-ny-label">Yeni yıla kalan süre · Türkiye saati</p>
          <div class="blc-ny-digits" role="group" aria-label="2027 yılına geri sayım">
            ${["Gün","Saat","Dakika","Saniye"].map((part,i)=>'<div class="blc-ny-unit"><b id="blc-ny-time-'+i+'">00</b><small>'+part+'</small></div>').join("")}
          </div>
          <div class="blc-ny-celebration" hidden>Hoş geldin 2027! ✦</div>
        </div>
        <div class="blc-ny-actions"><button type="button" class="blc-ny-control" aria-pressed="true"><span aria-hidden="true">❄</span><span class="blc-ny-state">Efektleri kapat</span></button></div>
      </div>
    </div>`;
  header.after(wrapper);
  const digits = wrapper.querySelector(".blc-ny-digits");
  const values = Array.from(digits.querySelectorAll("b"));
  const label = wrapper.querySelector(".blc-ny-label");
  const celebration = wrapper.querySelector(".blc-ny-celebration");
  const control = wrapper.querySelector(".blc-ny-control");
  const stateText = wrapper.querySelector(".blc-ny-state");
  const canvas = document.createElement("canvas");
  canvas.className = "blc-ny-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);
  const ctx = canvas.getContext("2d");

  function motionAllowed() { return active && !off && !reduced.matches && !!ctx; }
  function size() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(1.7, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    snow = Array.from({length: Math.max(20, Math.min(85, Math.round(width / 16)))}, () => ({
      x: Math.random() * width, y: Math.random() * height, r: .8 + Math.random() * 1.9,
      speed: 14 + Math.random() * 27, sway: 10 + Math.random() * 13,
      phase: Math.random() * Math.PI * 2, opacity: .24 + Math.random() * .62,
      gold: Math.random() < .15
    }));
    sparks = [];
  }
  function burst(t) {
    let x = width * (.13 + Math.random() * .74), y = height * (.12 + Math.random() * .35);
    for(let i=0;i<46;i++) {
      let a = Math.random() * Math.PI * 2, speed = 48 + Math.random() * 138;
      sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:1.1+Math.random()*.7,
        age:0, color:["#ffe5a1","#ffb943","#f9f4df","#ddbe80"][i%4]});
    }
    lastBurst = t;
  }
  function frame(t) {
    if (!motionAllowed() || document.hidden) { animation=0; return; }
    const dt = Math.min(.04, (t - (lastFrame || t))/1000);
    lastFrame=t;
    ctx.clearRect(0,0,width,height);
    for(const s of snow) {
      s.y += s.speed * dt;
      s.x += Math.sin(t/1700+s.phase)*s.sway*dt;
      if(s.y > height+6) {s.y=-6;s.x=Math.random()*width;}
      if(s.x < -6) s.x=width+6; else if(s.x > width+6) s.x=-6;
      ctx.globalAlpha=s.opacity;
      ctx.fillStyle=s.gold?"#ffdf97":"#ffffff";
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();
    }
    if (Date.now() < burstUntil && t - lastBurst > 850) burst(t);
    for(const p of sparks) {
      p.age += dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 58*dt;
      ctx.globalAlpha=Math.max(0,1-p.age/p.life);
      ctx.fillStyle=p.color;
      ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,Math.PI*2);ctx.fill();
    }
    sparks=sparks.filter(p=>p.age<p.life);
    ctx.globalAlpha=1;
    animation=requestAnimationFrame(frame);
  }
  function stopMotion() {
    if(animation) cancelAnimationFrame(animation);
    animation=0; lastFrame=0; sparks=[]; burstUntil=0;
    if(ctx) ctx.clearRect(0,0,width,height);
  }
  function refreshMotion() {
    const enabled=motionAllowed();
    document.documentElement.classList.toggle("blc-ny-paused",!enabled);
    canvas.hidden=!enabled;
    control.hidden=reduced.matches || !ctx;
    control.setAttribute("aria-pressed", String(enabled));
    stateText.textContent=enabled?"Efektleri kapat":"Efektleri aç";
    if(!enabled || document.hidden) stopMotion();
    else if(!animation) { lastFrame=0; animation=requestAnimationFrame(frame); }
  }
  function toggle() {
    off=!off;
    try { localStorage.setItem(storageKey,off?"off":"on"); } catch (_) {}
    refreshMotion();
  }
  function finish() {
    active=false;
    clearInterval(timer);
    stopMotion();
    window.removeEventListener("resize",size);
    document.removeEventListener("visibilitychange",refreshMotion);
    if (reduced.removeEventListener) reduced.removeEventListener("change",refreshMotion);
    else if (reduced.removeListener) reduced.removeListener(refreshMotion);
    lights.remove();wrapper.remove();canvas.remove();styles.remove();
    document.documentElement.classList.remove("blc-ny-paused");
  }
  function tick() {
    const t=Date.now();
    if(t<START || t>=END) { finish();return; }
    if(t>=NEW_YEAR) {
      if(!counterYear) {
        counterYear=true;
        digits.hidden=true;label.hidden=true;celebration.hidden=false;
      }
      if(!celebrated) {
        celebrated=true;
        let already=false;
        try {already=sessionStorage.getItem("blc-ny-celebrated")==="1";} catch (_) {}
        if(!already && motionAllowed()) {
          burstUntil=t+9000;
          try { sessionStorage.setItem("blc-ny-celebrated","1"); } catch (_) {}
        }
      }
      return;
    }
    let seconds=Math.ceil((NEW_YEAR-t)/1000);
    const numbers=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
    numbers.forEach((n,i)=>{ const v=String(n).padStart(2,"0"); if(values[i].textContent!==v) values[i].textContent=v; });
  }
  control.addEventListener("click",toggle);
  window.addEventListener("resize",size,{passive:true});
  document.addEventListener("visibilitychange",refreshMotion);
  if(reduced.addEventListener) reduced.addEventListener("change",refreshMotion);
  else if(reduced.addListener) reduced.addListener(refreshMotion);
  size();refreshMotion();tick();
  if(active) timer=setInterval(tick,250);
})();
