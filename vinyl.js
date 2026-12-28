/* Apple Glass vinyl turntable visual layer (inspired by dinggao.design, native implementation) */
(function(){
var css=document.createElement('style');
css.textContent=[
'.vt-wrap{position:fixed;right:26px;top:64px;width:392px;z-index:60;font-family:Inter,system-ui,sans-serif;user-select:none}',
'.vt-plinth{position:relative;height:392px;border-radius:28px;background:linear-gradient(145deg,rgba(255,255,255,.92),rgba(226,232,240,.78) 55%,rgba(203,213,225,.85));backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);border:1px solid rgba(255,255,255,.95);box-shadow:inset 0 1px 0 #fff,inset 0 -18px 34px rgba(100,116,139,.18),0 30px 70px rgba(0,0,0,.55),0 0 70px rgba(96,165,250,.22);overflow:hidden}',
'.vt-plinth:before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.55) 45%,transparent 60%);pointer-events:none}',
'.vt-platter{position:absolute;left:26px;top:26px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#334155 0 58%,#1e293b 72%,#0f172a 100%);box-shadow:0 18px 36px rgba(15,23,42,.45),inset 0 2px 3px rgba(255,255,255,.5)}',
'.vt-strobe{position:absolute;inset:5px;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.85) 0 2deg,transparent 2deg 6deg);-webkit-mask:radial-gradient(circle,transparent 0 93%,#000 94% 97%,transparent 98%);mask:radial-gradient(circle,transparent 0 93%,#000 94% 97%,transparent 98%);opacity:.55}',
'.vt-disc{position:absolute;inset:14px;border-radius:50%;background:repeating-radial-gradient(circle,#05070c 0 2px,#111827 2px 4px,#030712 4px 6px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 0 44px rgba(0,0,0,.9);animation:vtspin 1.818s linear infinite;animation-play-state:paused;overflow:hidden;cursor:pointer}',
'.vt-disc:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 210deg,transparent 0deg,rgba(125,211,252,.20) 24deg,rgba(244,114,182,.16) 48deg,transparent 78deg,transparent 180deg,rgba(167,139,250,.18) 214deg,rgba(52,211,153,.14) 240deg,transparent 272deg);mix-blend-mode:screen}',
'.vt-disc:after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 24%,rgba(255,255,255,.28),transparent 34%)}',
'.vt-playing .vt-disc{animation-play-state:running}',
'@keyframes vtspin{to{transform:rotate(360deg)}}',
'.vt-label{position:absolute;left:50%;top:50%;width:104px;height:104px;transform:translate(-50%,-50%);border-radius:50%;background:linear-gradient(135deg,#38bdf8,#a78bfa 52%,#fb7185);background-size:cover;background-position:center;box-shadow:0 0 0 5px rgba(255,255,255,.08),inset 0 2px 8px rgba(255,255,255,.55),0 8px 20px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;letter-spacing:.18em;text-shadow:0 1px 6px rgba(0,0,0,.7);text-align:center;padding:10px;box-sizing:border-box}',
'.vt-spindle{position:absolute;left:50%;top:50%;width:14px;height:14px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#cbd5e1 45%,#64748b);box-shadow:0 2px 6px rgba(0,0,0,.5);z-index:3}',
'.vt-armbase{position:absolute;right:22px;top:20px;width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff,#e2e8f0 42%,#94a3b8 78%,#64748b);box-shadow:0 12px 24px rgba(15,23,42,.35),inset 0 2px 4px #fff;z-index:5}',
'.vt-armbase:before{content:"";position:absolute;inset:17px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#f8fafc,#cbd5e1 55%,#7c8da6);box-shadow:inset 0 1px 3px #fff,0 3px 8px rgba(0,0,0,.3)}',
'.vt-arm{position:absolute;right:55px;top:54px;width:9px;height:228px;border-radius:99px;background:linear-gradient(90deg,#f8fafc,#94a3b8 48%,#e2e8f0 72%,#64748b);box-shadow:3px 8px 16px rgba(15,23,42,.35);transform-origin:50% 4px;transform:rotate(24deg);transition:transform 1.25s cubic-bezier(.34,1.2,.4,1);z-index:6}',
'.vt-playing .vt-arm{transform:rotate(43deg)}',
'.vt-counter{position:absolute;left:50%;top:-30px;width:34px;height:34px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#cbd5e1 50%,#64748b);box-shadow:0 6px 14px rgba(0,0,0,.35)}',
'.vt-head{position:absolute;left:50%;bottom:-24px;width:20px;height:42px;transform:translateX(-50%) rotate(-18deg);border-radius:7px;background:linear-gradient(145deg,#f8fafc,#cbd5e1 55%,#7c8da6);box-shadow:0 8px 16px rgba(15,23,42,.4)}',
'.vt-head:before{content:"";position:absolute;left:50%;bottom:-9px;width:3px;height:12px;transform:translateX(-50%);background:#334155;border-radius:2px}',
'.vt-head:after{content:"";position:absolute;left:50%;top:7px;width:8px;height:8px;transform:translateX(-50%);border-radius:50%;background:#fb7185;box-shadow:0 0 10px rgba(251,113,133,.9)}',
'.vt-rest{position:absolute;right:34px;top:196px;width:22px;height:34px;border-radius:8px;background:linear-gradient(#f1f5f9,#94a3b8);box-shadow:0 6px 14px rgba(15,23,42,.3);z-index:4}',
'.vt-brand{position:absolute;left:28px;bottom:20px;color:#475569;font-size:11px;letter-spacing:.28em;font-weight:700}',
'.vt-controls{position:absolute;right:20px;bottom:16px;display:flex;gap:8px;align-items:center;z-index:7}',
'.vt-btn{border:1px solid rgba(255,255,255,.95);background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(226,232,240,.82));color:#334155;border-radius:999px;padding:8px 13px;font-size:11px;font-weight:800;letter-spacing:.08em;cursor:pointer;box-shadow:inset 0 1px 0 #fff,0 6px 16px rgba(100,116,139,.28);transition:transform .18s,box-shadow .18s}',
'.vt-btn:hover{transform:translateY(-1px)}',
'.vt-btn:active{transform:scale(.94)}',
'.vt-btn.on{background:linear-gradient(180deg,#4ade80,#16a34a);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 0 18px rgba(34,197,94,.55)}',
'.vt-pitch{position:absolute;right:24px;top:132px;width:8px;height:92px;border-radius:99px;background:linear-gradient(#cbd5e1,#94a3b8);box-shadow:inset 0 2px 5px rgba(15,23,42,.35);z-index:4}',
'.vt-pitch i{position:absolute;left:50%;top:42%;width:24px;height:13px;transform:translate(-50%,-50%);border-radius:5px;background:linear-gradient(#fff,#cbd5e1);box-shadow:0 4px 10px rgba(15,23,42,.35)}',
'.vt-spec{margin-top:12px;height:64px;border-radius:22px;background:rgba(255,255,255,.10);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);border:1px solid rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 18px 40px rgba(0,0,0,.35);overflow:hidden}',
'.vt-spec canvas{width:100%;height:100%;display:block}',
'.vt-title{margin-top:10px;text-align:center;color:rgba(255,255,255,.92);font-size:13px;letter-spacing:.06em;text-shadow:0 2px 12px rgba(0,0,0,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'@media(max-width:900px){.vt-wrap{transform:scale(.58);transform-origin:top right;right:8px;top:52px}}',
'@media(prefers-reduced-motion:reduce){.vt-disc{animation:none}.vt-arm{transition:none}}'
].join('');
document.head.appendChild(css);
var wrap=document.createElement('div');wrap.className='vt-wrap';
wrap.innerHTML='<div class="vt-plinth"><div class="vt-platter"><div class="vt-strobe"></div><div class="vt-disc"><div class="vt-label">VINYL</div></div><div class="vt-spindle"></div></div><div class="vt-armbase"></div><div class="vt-rest"></div><div class="vt-pitch"><i></i></div><div class="vt-arm"><div class="vt-counter"></div><div class="vt-head"></div></div><div class="vt-brand">APPLE GLASS · TURNTABLE</div><div class="vt-controls"><button class="vt-btn vt-speed on">33</button><button class="vt-btn vt-speed45">45</button><button class="vt-btn vt-toggle">START</button></div></div><div class="vt-spec"><canvas width="760" height="128"></canvas></div><div class="vt-title">♪</div>';
document.body.appendChild(wrap);
var disc=wrap.querySelector('.vt-disc'),label=wrap.querySelector('.vt-label'),title=wrap.querySelector('.vt-title'),toggle=wrap.querySelector('.vt-toggle');
function audio(){return document.querySelector('audio')}
function togglePlay(){var a=audio();if(a){if(a.paused){a.play()}else{a.pause()}}else{var b=document.querySelector('.aplayer-play');if(b)b.click()}}
toggle.addEventListener('click',togglePlay);
disc.addEventListener('click',togglePlay);
wrap.querySelector('.vt-speed').addEventListener('click',function(){disc.style.animationDuration='1.818s';this.classList.add('on');wrap.querySelector('.vt-speed45').classList.remove('on')});
wrap.querySelector('.vt-speed45').addEventListener('click',function(){disc.style.animationDuration='1.333s';this.classList.add('on');wrap.querySelector('.vt-speed').classList.remove('on')});
var lastPic='';
setInterval(function(){var a=audio();var playing=a&&!a.paused;wrap.classList.toggle('vt-playing',!!playing);toggle.textContent=playing?'STOP':'START';toggle.classList.toggle('on',!!playing);var pic=document.querySelector('.aplayer-pic');if(pic){var bg=getComputedStyle(pic).backgroundImage;var m=bg.match(/url\("?([^")]+)"?\)/);if(m&&m[1]!==lastPic){lastPic=m[1];label.style.backgroundImage='url('+m[1]+')';label.textContent=''}}var t=document.querySelector('.aplayer-title');if(t&&t.textContent)title.textContent='♪ '+t.textContent},500);
var cv=wrap.querySelector('canvas'),ctx=cv.getContext('2d'),bars=new Array(56).fill(0),t0=0;
function draw(){requestAnimationFrame(draw);if(document.hidden)return;var a=audio(),playing=a&&!a.paused;t0+=0.045;ctx.clearRect(0,0,760,128);for(var i=0;i<56;i++){var target=playing?(Math.abs(Math.sin(t0*1.7+i*.55))*.55+Math.abs(Math.sin(t0*3.1+i*1.3))*.3+Math.random()*.18):0.04;bars[i]+=(target-bars[i])*.22;var h=Math.max(4,bars[i]*104),x=14+i*13.1,y=116-h;var g=ctx.createLinearGradient(0,y,0,116);g.addColorStop(0,'#7dd3fc');g.addColorStop(.55,'#a78bfa');g.addColorStop(1,'#fb7185');ctx.fillStyle=g;ctx.shadowColor='rgba(167,139,250,.8)';ctx.shadowBlur=playing?12:0;ctx.beginPath();if(ctx.roundRect){ctx.roundRect(x,y,7,h,4)}else{ctx.rect(x,y,7,h)}ctx.fill()}}
requestAnimationFrame(draw);
})();

/* sync patch: APlayer playing class + spectrum overlay */
(function(){
var wrap=document.querySelector('.vt-wrap');if(!wrap)return;
var brand=wrap.querySelector('.vt-brand');if(brand)brand.textContent='APPLE GLASS';
var spec=wrap.querySelector('.vt-spec');spec.style.position='relative';
var cv=document.createElement('canvas');cv.width=760;cv.height=128;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';spec.appendChild(cv);
var ctx=cv.getContext('2d'),bars=new Array(56).fill(0),t=0;
function isPlaying(){if(document.querySelector('.aplayer-playing'))return true;var as=document.querySelectorAll('audio');for(var i=0;i<as.length;i++){if(!as[i].paused&&!as[i].ended)return true}return false}
setInterval(function(){var p=isPlaying();wrap.classList.toggle('vt-playing',p);var tg=wrap.querySelector('.vt-toggle');if(tg){tg.textContent=p?'STOP':'START';tg.classList.toggle('on',p)}},400);
function draw(){requestAnimationFrame(draw);if(document.hidden)return;var p=isPlaying();t+=0.05;ctx.clearRect(0,0,760,128);for(var i=0;i<56;i++){var target=p?(Math.abs(Math.sin(t*1.8+i*.55))*.55+Math.abs(Math.sin(t*3.2+i*1.25))*.3+Math.random()*.18):0.03;bars[i]+=(target-bars[i])*.24;var h=Math.max(4,bars[i]*104),x=14+i*13.1,y=116-h;var g=ctx.createLinearGradient(0,y,0,116);g.addColorStop(0,'#7dd3fc');g.addColorStop(.55,'#a78bfa');g.addColorStop(1,'#fb7185');ctx.fillStyle=g;ctx.shadowColor='rgba(167,139,250,.85)';ctx.shadowBlur=p?13:0;ctx.beginPath();if(ctx.roundRect){ctx.roundRect(x,y,7,h,4)}else{ctx.rect(x,y,7,h)}ctx.fill()}}
requestAnimationFrame(draw);
})();

/* sync patch 2: detect playing by progress time advancing */
(function(){
var wrap=document.querySelector('.vt-wrap');if(!wrap)return;
var last='',lastChange=0,playing=false;
var spec=wrap.querySelector('.vt-spec');var cv=document.createElement('canvas');cv.width=760;cv.height=128;cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:2';spec.appendChild(cv);
var ctx=cv.getContext('2d'),bars=new Array(56).fill(0),t=0;
setInterval(function(){var pt=document.querySelector('.aplayer-ptime');var cur=pt?pt.textContent:'';var now=Date.now();if(cur&&cur!==last){last=cur;lastChange=now}playing=(now-lastChange<1800);wrap.classList.toggle('vt-playing',playing);var disc=wrap.querySelector('.vt-disc');if(disc)disc.style.animationPlayState=playing?'running':'paused';var arm=wrap.querySelector('.vt-arm');if(arm)arm.style.transform=playing?'rotate(43deg)':'rotate(24deg)';var tg=wrap.querySelector('.vt-toggle');if(tg){tg.textContent=playing?'STOP':'START';tg.classList.toggle('on',playing)}},250);
function draw(){requestAnimationFrame(draw);if(document.hidden)return;t+=0.05;ctx.clearRect(0,0,760,128);for(var i=0;i<56;i++){var target=playing?(Math.abs(Math.sin(t*1.8+i*.55))*.55+Math.abs(Math.sin(t*3.2+i*1.25))*.3+Math.random()*.18):0.03;bars[i]+=(target-bars[i])*.24;var h=Math.max(4,bars[i]*104),x=14+i*13.1,y=116-h;var g=ctx.createLinearGradient(0,y,0,116);g.addColorStop(0,'#7dd3fc');g.addColorStop(.55,'#a78bfa');g.addColorStop(1,'#fb7185');ctx.fillStyle=g;ctx.shadowColor='rgba(167,139,250,.85)';ctx.shadowBlur=playing?13:0;ctx.beginPath();if(ctx.roundRect){ctx.roundRect(x,y,7,h,4)}else{ctx.rect(x,y,7,h)}ctx.fill()}}
requestAnimationFrame(draw);
})();

/* fullscreen integrated player */
(function(){
var old=document.querySelector('.vt-wrap');if(old)old.style.display='none';
var css=document.createElement('style');css.textContent=[
'.fp{position:fixed;inset:0;z-index:200;overflow-y:auto;color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;background:radial-gradient(120% 90% at 50% 0%,var(--c1,#334155),transparent 60%),linear-gradient(180deg,var(--c2,#111827),#05070d 78%);transition:background 1.2s}',
'.fp-bg{position:fixed;inset:-60px;background-size:cover;background-position:center;filter:blur(70px) saturate(160%);opacity:.38;pointer-events:none;transition:opacity 1s}',
'.fp-in{position:relative;max-width:620px;margin:0 auto;padding:34px 22px 48px;display:flex;flex-direction:column;align-items:center}',
'.fp-song{font-size:30px;font-weight:800;text-align:center;line-height:1.25;text-shadow:0 4px 24px rgba(0,0,0,.6)}',
'.fp-artist{margin-top:8px;color:rgba(255,255,255,.72);font-size:16px;text-align:center}',
'.fp-stage{position:relative;margin-top:34px;width:min(78vw,400px);aspect-ratio:1}',
'.fp-ring{position:absolute;inset:-14px;border-radius:50%;background:conic-gradient(from 0deg,rgba(125,211,252,.0),rgba(125,211,252,.55),rgba(244,114,182,.5),rgba(167,139,250,.0) 70%);filter:blur(18px);opacity:.75;animation:fprotr 14s linear infinite}',
'@keyframes fprotr{to{transform:rotate(360deg)}}',
'.fp-disc{position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,#05070c 0 2px,#141b2a 2px 4px,#030712 4px 7px);box-shadow:0 34px 80px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.16),inset 0 0 60px rgba(0,0,0,.92);animation:fpspin 14s linear infinite;animation-play-state:paused;overflow:hidden;cursor:pointer}',
'.fp-disc:before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 205deg,transparent 0deg,rgba(255,255,255,.20) 26deg,rgba(125,211,252,.16) 50deg,transparent 84deg,transparent 185deg,rgba(255,255,255,.14) 214deg,transparent 258deg);mix-blend-mode:screen;z-index:2}',
'.fp-disc:after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.30),transparent 36%);z-index:3}',
'.fp-playing .fp-disc{animation-play-state:running}',
'@keyframes fpspin{to{transform:rotate(360deg)}}',
'.fp-cover{position:absolute;left:50%;top:50%;width:58%;height:58%;transform:translate(-50%,-50%);border-radius:50%;background-size:cover;background-position:center;background-color:#1f2937;box-shadow:0 0 0 6px rgba(255,255,255,.07),inset 0 2px 10px rgba(255,255,255,.5),0 14px 34px rgba(0,0,0,.55);z-index:1}',
'.fp-hole{position:absolute;left:50%;top:50%;width:18px;height:18px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#cbd5e1 48%,#64748b);box-shadow:0 2px 8px rgba(0,0,0,.6);z-index:4}',
'.fp-arm{position:absolute;right:-6px;top:-38px;width:12px;height:52%;border-radius:99px;background:linear-gradient(90deg,#fff,#cbd5e1 45%,#f8fafc 70%,#94a3b8);box-shadow:4px 10px 22px rgba(0,0,0,.5);transform-origin:50% 16px;transform:rotate(-32deg);transition:transform 1.3s cubic-bezier(.34,1.25,.4,1);z-index:6}',
'.fp-playing .fp-arm{transform:rotate(-8deg)}',
'.fp-pivot{position:absolute;right:-24px;top:-56px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff,#e2e8f0 45%,#94a3b8 80%,#64748b);box-shadow:0 12px 26px rgba(0,0,0,.5),inset 0 2px 4px #fff;z-index:7}',
'.fp-pivot:before{content:"";position:absolute;inset:15px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#f8fafc,#cbd5e1 55%,#7c8da6)}',
'.fp-head{position:absolute;left:50%;bottom:-20px;width:24px;height:44px;transform:translateX(-50%) rotate(14deg);border-radius:8px;background:linear-gradient(145deg,#fff,#cbd5e1 55%,#7c8da6);box-shadow:0 10px 20px rgba(0,0,0,.5)}',
'.fp-head:after{content:"";position:absolute;left:50%;top:8px;width:9px;height:9px;transform:translateX(-50%);border-radius:50%;background:#fb7185;box-shadow:0 0 12px rgba(251,113,133,.95)}',
'.fp-spec{width:min(88vw,520px);height:56px;margin-top:26px}',
'.fp-spec canvas{width:100%;height:100%;display:block}',
'.fp-prog{width:min(88vw,520px);margin-top:8px}',
'.fp-prog input{width:100%;accent-color:#fff;height:26px;cursor:pointer}',
'.fp-times{display:flex;justify-content:space-between;color:rgba(255,255,255,.72);font-size:13px;margin-top:-2px}',
'.fp-ctrl{display:flex;align-items:center;gap:20px;margin-top:18px}',
'.fp-btn{width:52px;height:52px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.10);backdrop-filter:blur(16px) saturate(180%);-webkit-backdrop-filter:blur(16px) saturate(180%);color:#fff;font-size:20px;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 12px 28px rgba(0,0,0,.35);transition:transform .18s,background .18s}',
'.fp-btn:hover{transform:translateY(-2px)} .fp-btn:active{transform:scale(.92)}',
'.fp-btn.on{background:rgba(74,222,128,.85);color:#052e16}',
'.fp-play{width:76px;height:76px;font-size:30px;background:linear-gradient(180deg,#fff,#e2e8f0);color:#111827;box-shadow:inset 0 1px 0 #fff,0 18px 40px rgba(0,0,0,.45),0 0 34px rgba(255,255,255,.28)}',
'.fp-tabs{display:flex;gap:10px;margin-top:34px}',
'.fp-tab{border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;border-radius:999px;padding:9px 22px;font-size:14px;cursor:pointer;backdrop-filter:blur(14px)}',
'.fp-tab.on{background:#fff;color:#111827;font-weight:700}',
'.fp-panel{width:min(92vw,560px);height:42vh;margin-top:16px;border-radius:24px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);overflow-y:auto;padding:14px 18px;box-sizing:border-box;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 24px 50px rgba(0,0,0,.35)}',
'.fp-lrc p{margin:10px 0;text-align:center;color:rgba(255,255,255,.55);font-size:16px;line-height:1.55;transition:color .3s,transform .3s}',
'.fp-lrc p.cur{color:#fff;font-size:19px;font-weight:700;transform:scale(1.04)}',
'.fp-item{display:flex;justify-content:space-between;gap:14px;padding:11px 10px;border-radius:14px;cursor:pointer;color:rgba(255,255,255,.82);font-size:15px}',
'.fp-item:hover{background:rgba(255,255,255,.09)}',
'.fp-item.cur{background:rgba(255,255,255,.16);color:#fff;font-weight:700}',
'.fp-item span:last-child{color:rgba(255,255,255,.5);font-size:13px;white-space:nowrap}',
'@media(max-width:640px){.fp-in{padding-top:26px}.fp-song{font-size:25px}.fp-ctrl{gap:13px}.fp-btn{width:46px;height:46px;font-size:17px}.fp-play{width:68px;height:68px;font-size:27px}}',
'@media(prefers-reduced-motion:reduce){.fp-disc,.fp-ring{animation:none}.fp-arm{transition:none}}'
].join('');document.head.appendChild(css);
var fp=document.createElement('div');fp.className='fp';
fp.innerHTML='<div class="fp-bg"></div><div class="fp-in"><div class="fp-song">♪</div><div class="fp-artist"></div><div class="fp-stage"><div class="fp-ring"></div><div class="fp-disc"><div class="fp-cover"></div></div><div class="fp-hole"></div><div class="fp-pivot"></div><div class="fp-arm"><div class="fp-head"></div></div></div><div class="fp-spec"><canvas width="900" height="112"></canvas></div><div class="fp-prog"><input type="range" min="0" max="1000" value="0"><div class="fp-times"><span class="fp-pt">00:00</span><span class="fp-dt">00:00</span></div></div><div class="fp-ctrl"><button class="fp-btn fp-shuffle" title="随机">🔀</button><button class="fp-btn fp-prev" title="上一首">⏮</button><button class="fp-btn fp-play" title="播放/暂停">▶</button><button class="fp-btn fp-next" title="下一首">⏭</button><button class="fp-btn fp-loop" title="循环">🔁</button></div><div class="fp-tabs"><button class="fp-tab fp-tab-lrc on">歌词</button><button class="fp-tab fp-tab-list">列表</button></div><div class="fp-panel fp-lrc"></div><div class="fp-panel fp-list" style="display:none"></div></div>';
document.body.appendChild(fp);
function q(s){return fp.querySelector(s)}
function items(){return Array.prototype.slice.call(document.querySelectorAll('.aplayer-list li'))}
function curIdx(){var ls=items();for(var i=0;i<ls.length;i++){if(ls[i].classList.contains('aplayer-list-light'))return i}return 0}
function playIdx(i){var ls=items();if(!ls.length)return;i=(i+ls.length)%ls.length;ls[i].click()}
var shuffle=false,loopMode=0,playing=false,lastT='',lastChange=0;
function toggle(){var a=document.querySelector('audio');var b=document.querySelector('.aplayer-play');if(b){b.click()}else if(a){if(a.paused)a.play();else a.pause()}}
q('.fp-play').addEventListener('click',toggle);q('.fp-disc').addEventListener('click',toggle);
q('.fp-prev').addEventListener('click',function(){playIdx(curIdx()-1)});
q('.fp-next').addEventListener('click',function(){if(shuffle){playIdx(Math.floor(Math.random()*items().length))}else{playIdx(curIdx()+1)}});
q('.fp-shuffle').addEventListener('click',function(){shuffle=!shuffle;this.classList.toggle('on',shuffle)});
q('.fp-loop').addEventListener('click',function(){loopMode=(loopMode+1)%3;this.classList.toggle('on',loopMode>0);this.textContent=loopMode===2?'🔂':'🔁';var ic=document.querySelector('.aplayer-icon-loop');if(ic)ic.click()});
q('.fp-tab-lrc').addEventListener('click',function(){q('.fp-lrc').style.display='';q('.fp-list').style.display='none';this.classList.add('on');q('.fp-tab-list').classList.remove('on')});
q('.fp-tab-list').addEventListener('click',function(){q('.fp-list').style.display='';q('.fp-lrc').style.display='none';this.classList.add('on');q('.fp-tab-lrc').classList.remove('on');buildList()});
function parseT(s){var p=(s||'').split(':');if(p.length!==2)return 0;return (+p[0])*60+(+p[1])}
var range=q('.fp-prog input'),seeking=false;
range.addEventListener('input',function(){seeking=true});
range.addEventListener('change',function(){var dt=parseT((document.querySelector('.aplayer-dtime')||{}).textContent);var target=dt*(+range.value)/1000;var a=document.querySelector('audio');if(a&&a.duration){a.currentTime=target}else{var bar=document.querySelector('.aplayer-bar-wrap');if(bar){var r=bar.getBoundingClientRect();bar.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width*(+range.value)/1000,clientY:r.top+r.height/2}))}}seeking=false});
function buildList(){var box=q('.fp-list');var ls=items();if(box.childElementCount===ls.length&&ls.length){syncList();return}box.innerHTML='';ls.forEach(function(li,i){var d=document.createElement('div');d.className='fp-item';var t=li.querySelector('.aplayer-list-title');var au=li.querySelector('.aplayer-list-author');d.innerHTML='<span></span><span></span>';d.children[0].textContent=(i+1)+'. '+(t?t.textContent:li.textContent.trim());d.children[1].textContent=au?au.textContent:'';d.addEventListener('click',function(){playIdx(i)});box.appendChild(d)});syncList()}
function syncList(){var idx=curIdx();var box=q('.fp-list');Array.prototype.forEach.call(box.children,function(d,i){d.classList.toggle('cur',i===idx)})}
var lastCover='',lastTitle='';
function setColor(url,title){var img=new Image();img.crossOrigin='anonymous';img.onload=function(){try{var c=document.createElement('canvas');c.width=24;c.height=24;var x=c.getContext('2d');x.drawImage(img,0,0,24,24);var d=x.getImageData(0,0,24,24).data,r=0,g=0,b=0,n=0;for(var i=0;i<d.length;i+=16){r+=d[i];g+=d[i+1];b+=d[i+2];n++}r=Math.round(r/n);g=Math.round(g/n);b=Math.round(b/n);fp.style.setProperty('--c1','rgb('+r+','+g+','+b+')');fp.style.setProperty('--c2','rgb('+Math.round(r*.45)+','+Math.round(g*.45)+','+Math.round(b*.55)+')')}catch(e){fallback(title)}};img.onerror=function(){fallback(title)};img.src=url}
function fallback(title){var h=0;for(var i=0;i<title.length;i++)h=(h*31+title.charCodeAt(i))%360;fp.style.setProperty('--c1','hsl('+h+',55%,38%)');fp.style.setProperty('--c2','hsl('+((h+40)%360)+',60%,18%)')}
setInterval(function(){
var pt=document.querySelector('.aplayer-ptime'),dt=document.querySelector('.aplayer-dtime');
var cur=pt?pt.textContent:'';var now=Date.now();if(cur&&cur!==lastT){lastT=cur;lastChange=now}
playing=(now-lastChange<1800);
fp.classList.toggle('fp-playing',playing);
q('.fp-play').textContent=playing?'⏸':'▶';
q('.fp-pt').textContent=cur||'00:00';q('.fp-dt').textContent=dt?dt.textContent:'00:00';
if(!seeking){var d=parseT(dt?dt.textContent:'');range.value=d?Math.round(parseT(cur)/d*1000):0}
var title=(document.querySelector('.aplayer-title')||{}).textContent||'';
var author=(document.querySelector('.aplayer-author')||{}).textContent||'';
if(title&&title!==lastTitle){lastTitle=title;q('.fp-song').textContent=title;q('.fp-artist').textContent=author.replace(/^\s*-\s*/,'');syncList()}
var pic=document.querySelector('.aplayer-pic');
if(pic){var m=getComputedStyle(pic).backgroundImage.match(/url\("?([^")]+)"?\)/);if(m&&m[1]!==lastCover){lastCover=m[1];q('.fp-cover').style.backgroundImage='url('+m[1]+')';q('.fp-bg').style.backgroundImage='url('+m[1]+')';setColor(m[1],title)}}
var lp=document.querySelectorAll('.aplayer-lrc-contents p');
var box=q('.fp-lrc');
if(lp.length&&box.childElementCount!==lp.length){box.innerHTML='';Array.prototype.forEach.call(lp,function(p){var np=document.createElement('p');np.textContent=p.textContent;box.appendChild(np)})}
var ci=-1;Array.prototype.forEach.call(lp,function(p,i){if(p.classList.contains('aplayer-lrc-current'))ci=i});
Array.prototype.forEach.call(box.children,function(p,i){p.classList.toggle('cur',i===ci)});
if(ci>=0&&box.children[ci]&&box.style.display!=='none'){var target=box.children[ci].offsetTop-box.clientHeight/2+30;if(Math.abs(box.scrollTop-target)>60)box.scrollTop=target}
if(items().length&&!q('.fp-list').childElementCount)buildList();
},600);
var cv=q('.fp-spec canvas'),ctx=cv.getContext('2d'),bars=new Array(64).fill(0),tt=0;
function draw(){requestAnimationFrame(draw);if(document.hidden)return;tt+=0.05;ctx.clearRect(0,0,900,112);for(var i=0;i<64;i++){var target=playing?(Math.abs(Math.sin(tt*1.8+i*.5))*.55+Math.abs(Math.sin(tt*3.1+i*1.2))*.3+Math.random()*.18):0.03;bars[i]+=(target-bars[i])*.24;var h=Math.max(4,bars[i]*96),x=16+i*13.6,y=104-h;var g=ctx.createLinearGradient(0,y,0,104);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.55,'rgba(167,139,250,.9)');g.addColorStop(1,'rgba(251,113,133,.9)');ctx.fillStyle=g;ctx.shadowColor='rgba(167,139,250,.8)';ctx.shadowBlur=playing?12:0;ctx.beginPath();if(ctx.roundRect){ctx.roundRect(x,y,7,h,4)}else{ctx.rect(x,y,7,h)}ctx.fill()}}
requestAnimationFrame(draw);
})();

/* darken backdrop for readability */
(function(){var s=document.createElement('style');s.textContent='.fp{background:linear-gradient(180deg,rgba(5,7,13,.42),rgba(5,7,13,.78) 82%),radial-gradient(120% 90% at 50% 0%,var(--c1,#334155),transparent 62%),linear-gradient(180deg,var(--c2,#111827),#05070d 80%)!important}.fp-bg{opacity:.22!important}';document.head.appendChild(s)})();

/* centered Apple Glass turntable layout */
(function(){
var fp=document.querySelector('.fp'),wrap=document.querySelector('.vt-wrap');if(!fp||!wrap)return;
['.fp-stage','.fp-ctrl'].forEach(function(s){var el=fp.querySelector(s);if(el)el.style.display='none'});
var pitch=wrap.querySelector('.vt-pitch');if(pitch)pitch.style.display='none';
wrap.style.display='block';wrap.style.position='relative';wrap.style.right='auto';wrap.style.top='auto';wrap.style.margin='6px auto 0';wrap.style.transform='none';
var spec=fp.querySelector('.fp-spec');var inner=fp.querySelector('.fp-in');
inner.insertBefore(wrap,spec);
var s=document.createElement('style');
s.textContent='.vt-wrap{width:min(92vw,430px)!important}.vt-plinth{height:min(92vw,430px)!important}.vt-platter{width:76%!important;height:76%!important;left:6%!important;top:6%!important}.vt-spec{display:none!important}.fp-spec{margin-top:20px}.fp-song{font-size:26px}.vt-title{font-size:15px;margin-top:12px}@media(max-width:640px){.vt-arm{height:56%!important}}';
document.head.appendChild(s);
})();

/* START/STOP real linkage via APlayer play button */
(function(){
document.addEventListener('click',function(e){if(e.target.closest('.vt-toggle')||e.target.closest('.vt-disc')){e.stopPropagation();e.preventDefault();var b=document.querySelector('.aplayer-play');if(b)b.click()}},true);
})();
