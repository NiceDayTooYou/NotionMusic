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
