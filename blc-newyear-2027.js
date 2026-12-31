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
    .blc-ny-brandline{display:flex;align-items:center;gap:clamp(13px,2.1vw,27px);margin:0 0 14px;max-width:100%;white-space:nowrap}
    .blc-ny-logo-lockup{flex-shrink:0;display:flex;align-items:center;justify-content:center;border-left:1px solid rgba(255,215,132,.38);padding-left:clamp(10px,1.8vw,24px)}
    .blc-ny-logo{display:block;width:clamp(120px,12vw,166px);height:106px;object-fit:contain;filter:brightness(1.15) drop-shadow(0 0 12px rgba(255,198,56,.35))}
    .blc-ny-year{font-family:Georgia,"Times New Roman",serif;font-size:clamp(79px,8.5vw,121px);font-weight:700;line-height:.96;letter-spacing:-.064em;margin:0;color:#f6d796;background:linear-gradient(155deg,#fffbed 0%,#fce09d 34%,#b98128 66%,#ffeab2 93%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 14px rgba(224,166,56,.19));text-shadow:none;display:inline-block}
    .blc-ny-greeting{margin:0;color:#fff9ee;font-size:clamp(26px,3.1vw,45px);font-weight:750;letter-spacing:-.046em;line-height:1.1;text-wrap:balance}
    .blc-ny-copy{color:#e2dbcf;line-height:1.6;font-size:clamp(15px,1.35vw,18px);margin:13px 0 0;max-width:49ch}
    .blc-ny-signature{color:#ffe0a0;font-size:clamp(15px,1.4vw,19px);font-weight:750;letter-spacing:.035em;margin:19px 0 0;display:flex;align-items:center;gap:11px}
    .blc-ny-signature::before{content:"";width:30px;height:1px;background:linear-gradient(90deg,#b27f35,#ffe0a0)}
    .blc-ny-compact{padding-top:20px}
    .blc-ny-compact .blc-ny-card{min-height:64px;justify-content:space-between;gap:12px;padding:11px 22px;border-radius:15px;background-image:linear-gradient(90deg,rgba(5,9,14,.85),rgba(5,9,14,.6) 75%,rgba(5,9,14,.38)),url('/blc-newyear-winter.webp');background-position:center 44%}
    .blc-ny-compact .blc-ny-intro{display:flex;gap:15px;align-items:center;width:auto;flex:1}
    .blc-ny-compact .blc-ny-brandline{margin:0;gap:9px;flex-shrink:0}
    .blc-ny-compact .blc-ny-logo-lockup{padding-left:10px}
    .blc-ny-compact .blc-ny-logo{width:75px;height:43px}
    .blc-ny-compact .blc-ny-year{margin:0;font-size:37px;line-height:1;letter-spacing:-.055em;flex-shrink:0}
    .blc-ny-compact .blc-ny-greeting{font-size:17px;letter-spacing:0;line-height:1.2}

    /* Early booking offer — shown on the homepage only and cleared with the seasonal theme. */
    .blc-ny-offer{box-sizing:border-box;position:relative;z-index:1;width:100%;max-width:80rem;margin:0 auto;padding:18px 1.1rem 0;color:#fff;font-family:system-ui,-apple-system,sans-serif}
    .blc-ny-offer *{box-sizing:border-box}
    .blc-ny-offer-inner{isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,290px);align-items:center;gap:clamp(24px,5vw,72px);padding:clamp(22px,4vw,48px);border:1px solid rgba(238,180,65,.55);border-radius:24px;background:radial-gradient(ellipse at 87% 18%,rgba(153,19,29,.33),transparent 64%),linear-gradient(125deg,#190b10,#0b1019 65%);box-shadow:0 17px 47px rgba(0,0,0,.3)}
    .blc-ny-offer-copy{min-width:0}
    .blc-ny-offer-tag{color:#ffda91;font-weight:750;font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin:0 0 14px}
    .blc-ny-offer h2{margin:0;color:#fff8ed;font-weight:820;font-size:clamp(29px,4vw,52px);line-height:1.12;letter-spacing:-.04em;text-wrap:balance}
    .blc-ny-offer h2 em{font-style:normal;color:#ffcd6e}
    .blc-ny-offer-text{color:#e4d9d7;font-size:clamp(15px,1.4vw,18px);line-height:1.6;margin:14px 0 24px;max-width:50ch}
    .blc-ny-offer-link{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:12px 22px;border-radius:12px;background:#efbd57;color:#141014;text-decoration:none;font-weight:800;line-height:1.3;transition:background .2s,transform .2s;box-shadow:0 8px 22px rgba(223,156,41,.15)}
    .blc-ny-offer-link:hover{background:#ffe19a;transform:translateY(-2px)}
    .blc-ny-offer-link:focus-visible{outline:3px solid #fff;outline-offset:4px}
    .blc-ny-offer-link svg{width:20px;height:20px;flex-shrink:0}
    .blc-ny-offer-phone{color:#d0c1c2;font-size:13px;margin:13px 0 0}
    .blc-ny-offer-poster{display:block;position:relative;isolation:isolate;width:100%;max-width:278px;aspect-ratio:743/1318;overflow:hidden;justify-self:center;border-radius:15px;box-shadow:0 0 0 1px rgba(250,210,130,.56),0 13px 28px rgba(0,0,0,.36);background:#400b12}
    .blc-ny-offer-poster img{position:absolute;display:block;width:124.765%;height:auto;max-width:none;left:-12.38%;top:-5.16%;border:0}
    @media(max-width:760px){
      .blc-ny-offer{padding:16px 12px 0}
      .blc-ny-offer-inner{grid-template-columns:minmax(0,1fr);padding:23px 18px 22px;border-radius:19px;gap:23px;text-align:center}
      .blc-ny-offer-poster{grid-row:1;max-width:265px}
      .blc-ny-offer h2{font-size:clamp(27px,7vw,34px)}
      .blc-ny-offer-text{margin:10px auto 18px}
      .blc-ny-offer-link{width:100%;max-width:300px}
    }
    @media(prefers-reduced-motion:reduce){.blc-ny-offer-link{transition:none}}

    .blc-ny-wrap [hidden]{display:none!important}
    .blc-ny-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70;opacity:.92}
    .blc-ny-paused .blc-ny-lights i{animation:none}
    @media(max-width:760px){
      .blc-ny-wrap{padding:23px 12px 0}
      .blc-ny-card{min-height:370px;align-items:center;padding:28px 20px 33px;border-radius:19px;background-position:74% center;background-image:linear-gradient(90deg,rgba(5,9,14,.96) 0%,rgba(5,9,14,.76) 62%,rgba(5,9,14,.32) 100%),url('/blc-newyear-winter.webp')}
      .blc-ny-intro{width:min(100%,480px)}
      .blc-ny-brandline{gap:11px;margin-bottom:16px}
      .blc-ny-logo-lockup{padding-left:11px}
      .blc-ny-logo{width:clamp(88px,26vw,123px);height:79px}
      .blc-ny-year{font-size:clamp(64px,18vw,94px);margin:0}
      .blc-ny-greeting{font-size:clamp(26px,7.2vw,36px)}
      .blc-ny-copy{font-size:15px;line-height:1.55;max-width:34ch}
        .blc-ny-compact .blc-ny-card{min-height:66px;flex-wrap:wrap;gap:9px;padding:11px 14px}
      .blc-ny-compact .blc-ny-intro{gap:9px}
      .blc-ny-compact .blc-ny-brandline{gap:7px}
      .blc-ny-compact .blc-ny-logo-lockup{padding-left:7px}
      .blc-ny-compact .blc-ny-logo{width:58px;height:37px}
      .blc-ny-compact .blc-ny-year{font-size:32px}
      .blc-ny-compact .blc-ny-greeting{font-size:16px}
      .blc-ny-lights i:nth-child(even){display:none}
    }

    /* Small decorative snowman with a Santa hat; no image requests or interaction. */
    .blc-ny-snowman{position:fixed;right:clamp(9px,1.6vw,24px);bottom:calc(10px + env(safe-area-inset-bottom,0px));width:112px;height:143px;z-index:35;pointer-events:none;user-select:none;transform-origin:bottom right;filter:drop-shadow(0 7px 11px rgba(0,0,0,.35))}
    .blc-ny-snowman span{display:block;position:absolute;box-sizing:border-box}
    .blc-sm-ground{left:4px;bottom:0;width:104px;height:18px;border-radius:50%;background:radial-gradient(ellipse at center,#f7fbff 0%,#d1ddea 56%,rgba(206,221,238,0) 75%)}
    .blc-sm-arm{top:83px;width:33px;height:4px;border-radius:8px;background:linear-gradient(#b0845b,#704526)}
    .blc-sm-arm::after{content:"";position:absolute;left:3px;bottom:0;width:4px;height:14px;background:#956d49;border-radius:4px;transform:rotate(34deg);transform-origin:bottom}
    .blc-sm-arm.left{left:1px;transform:rotate(31deg)}
    .blc-sm-arm.right{right:0;transform:rotate(-31deg) scaleX(-1)}
    .blc-sm-body{bottom:9px;left:17px;width:80px;height:68px;border:1px solid #d5e2ed;border-radius:48% 48% 46% 46% / 49% 49% 43% 43%;background:radial-gradient(circle at 31% 22%,#fff 8%,#f7fbff 43%,#dde7f2 75%,#b9c9db 100%);box-shadow:inset -4px -7px 9px rgba(117,146,175,.14)}
    .blc-sm-body::before,.blc-sm-body::after{content:"";position:absolute;left:36px;width:7px;height:7px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#63738a,#293543 62%)}
    .blc-sm-body::before{top:26px}.blc-sm-body::after{top:43px}
    .blc-sm-head{left:27px;top:39px;width:61px;height:56px;border:1px solid #d6e3ee;border-radius:48%;background:radial-gradient(circle at 32% 25%,#fff 18%,#f7fbff 49%,#dbe6f1 82%);box-shadow:inset -4px -3px 8px rgba(118,150,177,.13)}
    .blc-sm-eye{top:58px;width:6px;height:7px;border-radius:50%;background:radial-gradient(circle at 30% 24%,#66788d,#1c2835 70%)}
    .blc-sm-eye.left{left:44px}.blc-sm-eye.right{left:65px}
    .blc-sm-nose{top:67px;left:56px;width:22px;height:9px;background:linear-gradient(175deg,#ffb34f,#e77728 72%);clip-path:polygon(0 0,100% 49%,0 100%);transform:rotate(-6deg)}
    .blc-sm-smile{left:45px;top:72px;width:24px;height:11px;border-bottom:3px dotted #47515c;border-radius:0 0 60% 60%;transform:rotate(-5deg)}
    .blc-sm-scarf{left:27px;top:86px;width:61px;height:13px;border-radius:38% 37% 22% 25%;background:linear-gradient(#d34445,#a51c31);box-shadow:0 2px 3px rgba(74,18,20,.24);transform:rotate(-3deg)}
    .blc-sm-scarf-tail{left:70px;top:91px;width:16px;height:27px;border-radius:2px 2px 4px 4px;background:repeating-linear-gradient(180deg,#ad1d31 0 9px,#ed7270 9px 11px,#ffd98b 11px 12px,#ad1d31 12px 20px);transform:rotate(-11deg);box-shadow:1px 3px 4px rgba(76,23,20,.16);border-bottom:3px dotted #ffdb95}
    .blc-sm-hat{left:27px;top:11px;width:64px;height:42px;background:linear-gradient(135deg,#f06b65 0%,#d72b3d 42%,#9a182d 100%);border-radius:65% 90% 12% 12% / 95% 90% 8% 8%;transform:rotate(8deg);box-shadow:inset 0 4px 6px rgba(255,192,166,.22)}
    .blc-sm-hat::before{content:"";position:absolute;right:-7px;top:8px;width:22px;height:25px;border-radius:6px 25px 13px 10px;transform:rotate(-31deg);background:linear-gradient(90deg,#b91f30,#d73a45)}
    .blc-sm-brim{left:23px;top:42px;width:71px;height:15px;border-radius:14px;transform:rotate(8deg);background:linear-gradient(#fff,#eef5fb 70%,#dce5ef);box-shadow:0 2px 4px rgba(20,34,47,.22)}
    .blc-sm-pom{right:9px;top:25px;width:17px;height:17px;border-radius:50%;background:radial-gradient(circle at 29% 24%,#fff,#e9f0f7 63%,#d0dbe8);box-shadow:0 2px 4px rgba(58,20,26,.18)}

    /* A lightweight, stationary-position mascot animation. */
    .blc-sm-figure{position:absolute;inset:0;transform-origin:50% 92%;animation:blc-sm-bob 3.4s ease-in-out infinite;will-change:transform}
    .blc-sm-arm.right{transform-origin:4px center;transform:rotate(-31deg);animation:blc-sm-wave 4.7s ease-in-out infinite}
    .blc-sm-arm.right::after{left:auto;right:3px;transform:rotate(-28deg)}
    .blc-sm-eye{transform-origin:center;animation:blc-sm-blink 5.1s ease-in-out infinite}
    .blc-sm-scarf-tail{transform-origin:center top;animation:blc-sm-scarf-sway 2.8s ease-in-out infinite}
    .blc-sm-pom{animation:blc-sm-pom-sway 3.4s ease-in-out infinite}
    @keyframes blc-sm-bob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
    @keyframes blc-sm-wave{0%,36%,100%{transform:rotate(-31deg)}45%,61%,77%{transform:rotate(-70deg)}53%,69%,85%{transform:rotate(-24deg)}94%{transform:rotate(-31deg)}}
    @keyframes blc-sm-blink{0%,45%,51%,84%,90%,100%{transform:scaleY(1)}48%,87%{transform:scaleY(.12)}}
    @keyframes blc-sm-scarf-sway{0%,100%{transform:rotate(-11deg)}50%{transform:rotate(8deg)}}
    @keyframes blc-sm-pom-sway{0%,100%{transform:translate(0,0)}50%{transform:translate(2px,-2px)}}
    @media(prefers-reduced-motion:reduce){.blc-sm-figure,.blc-sm-arm.right,.blc-sm-eye,.blc-sm-scarf-tail,.blc-sm-pom{animation:none!important;will-change:auto}}
    @media(max-width:760px){.blc-ny-snowman{right:7px;bottom:calc(6px + env(safe-area-inset-bottom,0px));transform:scale(.62)}}
    @media(max-height:500px){.blc-ny-snowman{transform:scale(.5)}}
    @media print{.blc-ny-snowman{display:none}}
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
        <div class="blc-ny-brandline"><div class="blc-ny-year">2027</div><div class="blc-ny-logo-lockup"><img class="blc-ny-logo" src="/blcajans.png" alt="BLC Ajans" width="166" height="106"></div></div>
        <h2 class="blc-ny-greeting">${home ? "Yeni yıl, yeni hikâyeler." : "Mutlu Yıllar!"}</h2>
        ${home ? '<p class="blc-ny-copy">Yeni yılda sevdiklerinizle sağlık, huzur ve mutluluk dolu anılar biriktirmenizi dileriz. 2027, hayallerinizin gerçeğe dönüştüğü bir yıl olsun.</p><p class="blc-ny-signature">BLC Ajans ailesinden mutlu yıllar!</p>' : ""}
      </div>
    </div>`;
  header.after(wrapper);

  let offer = null;
  if (home) {
    offer = document.createElement("section");
    offer.id = "blc-ny-early-booking";
    offer.className = "blc-ny-offer";
    offer.setAttribute("aria-labelledby", "blc-ny-offer-title");
    offer.innerHTML = `
      <div class="blc-ny-offer-inner">
        <div class="blc-ny-offer-copy">
          <p class="blc-ny-offer-tag">2027 · Sezon Finali</p>
          <h2 id="blc-ny-offer-title">Erken rezervasyon <em>fırsatları!</em></h2>
          <p class="blc-ny-offer-text">Düğün çekimleriniz için erken rezervasyon fırsatlarını keşfedin. Karadeniz Ereğli ve tüm iller.</p>
          <a class="blc-ny-offer-link" href="https://wa.me/905393437499" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a9 9 0 0 1-13.9 7.6L3 20.5l1.4-4.1A9 9 0 1 1 21 11.5Z"/><path d="M8 8c0 4 4 8 8 8M8 8l2-1 1 3-1 1m6 5 1-2-3-1-1 1"/></svg>
            WhatsApp'tan bilgi al
          </a>
          <p class="blc-ny-offer-phone">0 (539) 343 74 99</p>
        </div>
        <div class="blc-ny-offer-poster">
          <img src="/blc-2027-erken-rezervasyon.webp" alt="Tolunay Balcı Media — Sezon finali 2027 erken rezervasyon fırsatları, KDZ Ereğli ve tüm iller." width="927" height="1536" loading="eager" decoding="async">
        </div>
      </div>`;
    wrapper.after(offer);
  }

  const canvas = document.createElement("canvas");
  canvas.className = "blc-ny-snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const snowman = document.createElement("div");
  snowman.className = "blc-ny-snowman";
  snowman.setAttribute("aria-hidden", "true");
  snowman.innerHTML = '<span class="blc-sm-ground"></span><div class="blc-sm-figure"><span class="blc-sm-arm left"></span><span class="blc-sm-arm right"></span><span class="blc-sm-body"></span><span class="blc-sm-head"></span><span class="blc-sm-eye left"></span><span class="blc-sm-eye right"></span><span class="blc-sm-nose"></span><span class="blc-sm-smile"></span><span class="blc-sm-scarf-tail"></span><span class="blc-sm-scarf"></span><span class="blc-sm-hat"></span><span class="blc-sm-brim"></span><span class="blc-sm-pom"></span></div>';
  document.body.append(snowman);
  const ctx = canvas.getContext("2d");

  function motionAllowed() { return active && !reduced.matches && !!ctx; }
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
    if(!enabled || document.hidden) stopMotion();
    else if(!animation) { lastFrame=0; animation=requestAnimationFrame(frame); }
  }
  function finish() {
    active=false;
    clearInterval(timer);
    stopMotion();
    window.removeEventListener("resize",size);
    document.removeEventListener("visibilitychange",refreshMotion);
    if (reduced.removeEventListener) reduced.removeEventListener("change",refreshMotion);
    else if (reduced.removeListener) reduced.removeListener(refreshMotion);
    lights.remove();wrapper.remove();if(offer) offer.remove();canvas.remove();snowman.remove();styles.remove();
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
  window.addEventListener("resize",size,{passive:true});
  document.addEventListener("visibilitychange",refreshMotion);
  if(reduced.addEventListener) reduced.addEventListener("change",refreshMotion);
  else if(reduced.addListener) reduced.addListener(refreshMotion);
  size();refreshMotion();tick();
  if(active) timer=setInterval(tick,1000);
})();
