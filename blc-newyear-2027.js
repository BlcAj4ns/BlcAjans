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
  let active = true, animation = 0, timer = 0, lastFrame = 0;
  let celebrated = false, burstUntil = 0, lastBurst = 0;
  let width = 0, height = 0, snow = [], sparks = [];

  const styles = document.createElement("style");
  styles.id = "blc-ny-style";
  styles.textContent = `
    .blc-ny-lights{position:absolute;left:0;right:0;bottom:-7px;height:16px;display:flex;justify-content:space-around;align-items:flex-start;pointer-events:none;z-index:2;overflow:hidden;border-top:1px solid rgba(255,218,135,.5)}
    .blc-ny-lights i{width:5px;height:10px;border-radius:2px 2px 6px 6px;background:#ffdc86;box-shadow:0 0 10px 2px rgba(249,179,57,.75);transform-origin:top;animation:blc-ny-glimmer 3.8s ease-in-out infinite alternate;animation-delay:var(--delay)}
    .blc-ny-lights i:nth-child(3n){background:#fff7d6;box-shadow:0 0 9px 1px rgba(255,246,198,.72)}
    .blc-ny-lights i:nth-child(5n){background:#efb84e}
    @keyframes blc-ny-glimmer{0%,20%{opacity:.55}90%,100%{opacity:1}}
    .blc-ny-wrap{font-family:system-ui,-apple-system,sans-serif;color:#fff;box-sizing:border-box;position:relative;z-index:1;width:100%;max-width:80rem;margin:0 auto;padding:28px 1.1rem 0;text-align:left}
    .blc-ny-wrap *{box-sizing:border-box}
    .blc-ny-card{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:340px;padding:clamp(28px,4vw,56px);border:1px solid rgba(237,180,65,.57);border-radius:24px;background-color:#080d15;background-image:linear-gradient(90deg,rgba(5,9,14,.26) 0%,rgba(5,9,14,.09) 49%,transparent 100%),url('/blc-newyear-winter.webp');background-size:cover;background-position:center;box-shadow:0 19px 60px rgba(0,0,0,.37),0 0 32px rgba(218,159,54,.08)}
    .blc-ny-intro{position:relative;min-width:0;width:min(66%,660px);text-shadow:0 2px 15px rgba(0,0,0,.72)}
    .blc-ny-year{font-family:Georgia,"Times New Roman",serif;font-size:clamp(79px,8.5vw,121px);font-weight:700;line-height:.96;letter-spacing:-.064em;margin:0 0 14px;color:#f6d796;background:linear-gradient(155deg,#fffbed 0%,#fce09d 34%,#b98128 66%,#ffeab2 93%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 14px rgba(224,166,56,.19));text-shadow:none;display:inline-block}
    .blc-ny-greeting{margin:0;color:#fff9ee;font-size:clamp(26px,3.1vw,45px);font-weight:750;letter-spacing:-.046em;line-height:1.1;text-wrap:balance}
    .blc-ny-copy{color:#e2dbcf;line-height:1.6;font-size:clamp(15px,1.35vw,18px);margin:13px 0 0;max-width:49ch}
    .blc-ny-signature{color:#ffe0a0;font-size:clamp(15px,1.4vw,19px);font-weight:750;letter-spacing:.035em;margin:19px 0 0;display:flex;align-items:center;gap:11px}
    .blc-ny-signature::before{content:"";width:30px;height:1px;background:linear-gradient(90deg,#b27f35,#ffe0a0)}
    .blc-ny-actions{position:absolute;bottom:19px;right:19px;display:flex;align-items:center}
    .blc-ny-control{appearance:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:7px 12px;border-radius:999px;border:1px solid rgba(255,220,153,.38);background:rgba(6,10,16,.74);backdrop-filter:blur(6px);color:#f4e5c8;font:600 12px/1.2 system-ui,sans-serif;white-space:nowrap}
    .blc-ny-control:hover{background:rgba(36,28,17,.95);color:#fff3d2}
    .blc-ny-control:focus-visible{outline:2px solid #ffda82;outline-offset:3px}
    .blc-ny-compact{padding-top:20px}
    .blc-ny-compact .blc-ny-card{min-height:64px;justify-content:space-between;gap:12px;padding:11px 22px;border-radius:15px;background-image:linear-gradient(90deg,rgba(5,9,14,.85),rgba(5,9,14,.6) 75%,rgba(5,9,14,.38)),url('/blc-newyear-winter.webp');background-position:center 44%}
    .blc-ny-compact .blc-ny-intro{display:flex;gap:15px;align-items:center;width:auto;flex:1}
    .blc-ny-compact .blc-ny-year{margin:0;font-size:37px;line-height:1;letter-spacing:-.055em;flex-shrink:0}
    .blc-ny-compact .blc-ny-greeting{font-size:17px;letter-spacing:0;line-height:1.2}
    .blc-ny-compact .blc-ny-actions{position:static;flex-shrink:0}
    .blc-ny-wrap [hidden]{display:none!important}
    .blc-ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70;opacity:.92}
    .blc-ny-paused .blc-ny-lights i{animation:none}
    @media(max-width:760px){
      .blc-ny-wrap{padding:23px 12px 0}
      .blc-ny-card{min-height:370px;align-items:center;padding:28px 20px 66px;border-radius:19px;background-position:74% center;background-image:linear-gradient(90deg,rgba(5,9,14,.96) 0%,rgba(5,9,14,.76) 62%,rgba(5,9,14,.32) 100%),url('/blc-newyear-winter.webp')}
      .blc-ny-intro{width:min(100%,480px)}
      .blc-ny-year{font-size:clamp(76px,20vw,100px);margin-bottom:13px}
      .blc-ny-greeting{font-size:clamp(26px,7.2vw,36px)}
      .blc-ny-copy{font-size:15px;line-height:1.55;max-width:34ch}
      .blc-ny-actions{bottom:15px;right:15px}
      .blc-ny-compact .blc-ny-card{min-height:66px;flex-wrap:wrap;gap:9px;padding:11px 14px}
      .blc-ny-compact .blc-ny-intro{gap:9px}
      .blc-ny-compact .blc-ny-year{font-size:32px}
      .blc-ny-compact .blc-ny-greeting{font-size:16px}
      .blc-ny-compact .blc-ny-control{min-height:36px;padding:6px 8px;font-size:11px}
      .blc-ny-lights i:nth-child(even){display:none}
    }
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
        <div class="blc-ny-year">2027</div>
        <h2 class="blc-ny-greeting">${home ? "Yeni yıl, yeni hikâyeler." : "Mutlu Yıllar!"}</h2>
        ${home ? '<p class="blc-ny-copy">Yeni yılda sevdiklerinizle sağlık, huzur ve mutluluk dolu anılar biriktirmenizi dileriz. 2027, hayallerinizin gerçeğe dönüştüğü bir yıl olsun.</p><p class="blc-ny-signature">BLC Ajans ailesinden mutlu yıllar!</p>' : ""}
      </div>
      <div class="blc-ny-actions"><button type="button" class="blc-ny-control" aria-pressed="true"><span aria-hidden="true">❄</span><span class="blc-ny-state">Kar efektini kapat</span></button></div>
    </div>`;
  header.after(wrapper);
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
    snow = Array.from({length: Math.max(42, Math.min(120, Math.round(width / 11)))}, () => ({
      x: Math.random() * width, y: Math.random() * height, r: 1 + Math.random() * 2.6,
      speed: 18 + Math.random() * 35, sway: 12 + Math.random() * 17,
      phase: Math.random() * Math.PI * 2, opacity: .27 + Math.random() * .65,
      gold: Math.random() < .09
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
    stateText.textContent=enabled?"Kar efektini kapat":"Kar efektini aç";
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
  }
  control.addEventListener("click",toggle);
  window.addEventListener("resize",size,{passive:true});
  document.addEventListener("visibilitychange",refreshMotion);
  if(reduced.addEventListener) reduced.addEventListener("change",refreshMotion);
  else if(reduced.addListener) reduced.addListener(refreshMotion);
  size();refreshMotion();tick();
  if(active) timer=setInterval(tick,1000);
})();
