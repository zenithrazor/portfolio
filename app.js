(function(){
"use strict";
var EMAIL="contact@zenithrazor.com";
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var root=document.documentElement,FILE=location.protocol==="file:";
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
var smooth=fine&&!rm,pos=scrollY,tgt=scrollY,mx=.5,my=.5;

/* THEME (light by default, saved in localStorage) */
function isDark(){return root.getAttribute("data-theme")==="dark"}
function themeColor(){var m=$("meta[name=theme-color]");if(m)m.setAttribute("content",isDark()?"#000000":"#ffffff")}
themeColor();
$("#th").onclick=function(){var n=isDark()?"light":"dark";root.setAttribute("data-theme",n);try{localStorage.setItem("zr-theme-v1",n)}catch(e){}themeColor()};

/* MENU */
var mn=$("#menu"),bg=$("#bg");
function tm(o){mn.classList.toggle("o",o);bg.classList.toggle("x",o);root.classList.toggle("mo",o);bg.setAttribute("aria-expanded",o);bg.setAttribute("aria-label",o?"Close menu":"Open menu")}
bg.onclick=function(){tm(!mn.classList.contains("o"))};
addEventListener("keydown",function(e){if(e.key==="Escape"&&mn.classList.contains("o")){tm(false);bg.focus()}});

/* ROUTER: clean URLs via pushState, per-page title, meta, canonical */
var R=["home","about","work","artics","contact"],cur=null,pend=null,ORIGIN="https://zenithrazor.com",firstRun=true;
var META={
home:["ZenithRazor | Coder & Developer, Head of Artics","ZenithRazor is a coder and developer focused on Discord bots, hosting and cloud infrastructure, and the Head of Artics."],
about:["About | ZenithRazor","About ZenithRazor: a coder and developer focused on Discord bots, hosting and cloud infrastructure."],
work:["Work | ZenithRazor","What ZenithRazor does: Artics, marketing, hosting, web and app development, coding and Discord bots."],
artics:["Head of Artics | ZenithRazor","ZenithRazor is the Head of Artics, a creative marketing agency. Visit artics.in."],
contact:["Contact | ZenithRazor","Get in touch with ZenithRazor about Discord bots, hosting or cloud infrastructure."]};
function setm(q,v,a){var e=$(q);if(e)e.setAttribute(a||"content",v)}
function meta(h){var m=META[h]||META.home,u=ORIGIN+(h==="home"?"/":"/"+h);document.title=m[0];setm("meta[name=description]",m[1]);setm("link[rel=canonical]",u,"href");setm('meta[property="og:url"]',u);setm('meta[property="og:title"]',m[0]);setm('meta[property="og:description"]',m[1]);setm('meta[name="twitter:title"]',m[0]);setm('meta[name="twitter:description"]',m[1])}
var BASE="/";
if(!FILE&&/\.github\.io$/.test(location.hostname)){var seg=location.pathname.split("/")[1];if(seg&&R.indexOf(seg)<0&&seg.indexOf(".")<0)BASE="/"+seg+"/"}
function relPath(){var p=location.pathname;if(p.indexOf(BASE)===0)p=p.slice(BASE.length);return p.replace(/^\/+|\/+$/g,"")}
function pathOf(h){return BASE+(h==="home"?"":h)}
function fromLoc(){var p=FILE?(location.hash||"").slice(1):relPath();if(!p&&location.hash.length>1)p=location.hash.slice(1);return R.indexOf(p)<0?"home":p}
function hrefRoute(hr){if(!hr||hr.indexOf("//")===0||hr.indexOf(BASE)!==0)return null;var s=hr.slice(BASE.length).replace(/\/+$/,"");return s===""?"home":(R.indexOf(s)>-1?s:null)}
$$("a[href^='/']").forEach(function(a){var h=a.getAttribute("href"),r=h==="/"?"home":h.slice(1);if(R.indexOf(r)>-1)a.setAttribute("href",FILE?"#"+r:pathOf(r))});
function route(x){
  var h=typeof x==="string"?x:fromLoc();if(R.indexOf(h)<0)h="home";
  if(h===cur||h===pend)return;
  var go=function(){
    $$(".page").forEach(function(p){p.classList.toggle("on",p.id===h)});
    $$("nav.d a").forEach(function(a){var on=a.dataset.r===h;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    tm(false);scrollTo(0,0);tgt=pos=0;cur=h;pend=null;meta(h);
    if(!firstRun)$("#main").focus({preventScroll:true});firstRun=false;
  };
  if(firstRun){go();return}
  pend=h;
  if(rm){go();return}
  var c=$("#curtain");c.classList.remove("go");void c.offsetWidth;c.classList.add("go");setTimeout(go,550);
}
addEventListener("hashchange",function(){route()});
addEventListener("popstate",function(){route()});
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest("a[href]");if(!a||a.target==="_blank")return;
  var hr=a.getAttribute("href"),h=FILE&&hr&&hr.charAt(0)==="#"?hr.slice(1):hrefRoute(hr);
  if(!h||R.indexOf(h)<0)return;
  e.preventDefault();
  if(h===cur){tm(false);tgt=0;scrollTo({top:0,behavior:rm?"auto":"smooth"});return}
  if(FILE){try{location.hash=h}catch(x){}}else{try{history.pushState({},"",pathOf(h))}catch(x){}}
  route(h);
});
if(!FILE&&relPath()!==""&&R.indexOf(relPath())<0){try{history.replaceState({},"",BASE)}catch(x){}}

/* SCROLL REVEAL (.rv) + COUNTERS */
var io=null;
function show(el){el.classList.add("v");var c=el.querySelector("[data-c]");if(c&&!c.done){c.done=1;var t=+c.dataset.c,i=0;if(rm){c.textContent=t;return}(function st(){i++;c.textContent=Math.round(t*Math.min(i/40,1));if(i<40)requestAnimationFrame(st)})()}}
if("IntersectionObserver" in window){io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.15});$$(".rv").forEach(function(e){io.observe(e)})}
else $$(".rv").forEach(show);

/* CUSTOM CURSOR + MAGNETIC BUTTONS */
var cu=$("#cur");
if(fine&&!rm){
  addEventListener("mousemove",function(e){cu.classList.add("on");cu.style.transform="translate3d("+e.clientX+"px,"+e.clientY+"px,0) translate(-50%,-50%)"},{passive:true});
  document.addEventListener("mouseover",function(e){cu.classList.toggle("h",!!(e.target.closest&&e.target.closest("a,button,.card,.val,.ct,summary")))});
  document.addEventListener("mouseleave",function(){cu.classList.remove("on")});
  var lastB=null;
  document.addEventListener("mousemove",function(e){var b=e.target.closest&&e.target.closest(".btn");if(lastB&&lastB!==b)lastB.style.translate="";lastB=b;if(b){var r=b.getBoundingClientRect();b.style.translate=(e.clientX-r.left-r.width/2)*.22+"px "+(e.clientY-r.top-r.height/2)*.22+"px"}},{passive:true});
}

/* WEBGL SHADER BACKGROUND (capped to ~30fps, paused when the tab is hidden) */
var cv=$("#gl"),gl=null;
try{gl=cv.getContext("webgl",{antialias:false,powerPreference:"low-power"})}catch(e){}
addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight},{passive:true});
if(gl){
  var vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var fs="precision mediump float;uniform vec2 r,m;uniform float t,d;"+
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}"+
  "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}"+
  "float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}"+
  "void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(u-.5)*vec2(r.x/r.y,1.)*3.;"+
  "float q=fbm(p+t*.15);float w=fbm(p+q*2.+vec2(t*.2,-t*.1)+(m-.5)*1.5);"+
  "float md=smoothstep(.5,0.,distance(u,m));"+
  "vec3 y=vec3(.55);vec3 base=mix(vec3(1.),vec3(.04),d);"+
  "float k=smoothstep(.3,.9,w+md*.4);vec3 c=mix(base,y,k);gl_FragColor=vec4(c,1.);}";
  var sh=function(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.style.display="none"}
  else{
    gl.useProgram(pr);
    var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var lc=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(lc);gl.vertexAttribPointer(lc,2,gl.FLOAT,false,0,0);
    var U=function(k){return gl.getUniformLocation(pr,k)},ur=U("r"),um=U("m"),ut=U("t"),ud=U("d"),dv=isDark()?1:0,sm=[.5,.5],lastT=0;
    var draw=function(t){gl.uniform2f(ur,cv.width,cv.height);gl.uniform2f(um,sm[0],sm[1]);gl.uniform1f(ut,t/1000);gl.uniform1f(ud,dv);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
    var rs=function(){var k=.5;cv.width=Math.max(1,Math.round(innerWidth*k));cv.height=Math.max(1,Math.round(innerHeight*k));gl.viewport(0,0,cv.width,cv.height);if(rm)draw(4000)};
    rs();addEventListener("resize",rs);
    if(!rm)(function loop(t){requestAnimationFrame(loop);if(document.hidden||t-lastT<32)return;lastT=t;dv+=((isDark()?1:0)-dv)*.1;sm[0]+=(mx-sm[0])*.08;sm[1]+=(my-sm[1])*.08;draw(t)})(0);
    else $("#th").addEventListener("click",function(){dv=isDark()?1:0;draw(4000)});
  }
}

/* SMOOTH WHEEL SCROLL + CURSOR TRAIL + ORBIT PARALLAX (one shared frame loop) */
var pts=[],tc=$("#tr"),tx=tc.getContext("2d"),orb=$(".orbit"),dirty=false,ox=0,oy=0;
function tsz(){tc.width=innerWidth;tc.height=innerHeight}tsz();addEventListener("resize",tsz);
if(!rm)addEventListener("pointermove",function(e){if(e.pointerType!=="touch"){pts.push({x:e.clientX,y:e.clientY,l:1});if(pts.length>46)pts.shift()}},{passive:true});
if(smooth){
  root.style.scrollBehavior="auto";
  addEventListener("wheel",function(e){
    if(e.ctrlKey||e.defaultPrevented||mn.classList.contains("o"))return;
    var el=e.target;if(el.closest&&el.closest("textarea,input"))return;
    e.preventDefault();var d=e.deltaMode===1?e.deltaY*32:(e.deltaMode===2?e.deltaY*innerHeight:e.deltaY),m=root.scrollHeight-innerHeight;
    tgt=Math.max(0,Math.min(m,tgt+d));
  },{passive:false});
  addEventListener("scroll",function(){if(Math.abs(scrollY-pos)>3){pos=tgt=scrollY}},{passive:true});
}
if(!rm)(function f(){
  requestAnimationFrame(f);
  if(pts.length||dirty){tx.clearRect(0,0,tc.width,tc.height);dirty=pts.length>0;
    var c=isDark()?"255,255,255":"0,0,0";
    for(var i=pts.length-1;i>=0;i--){var p=pts[i];p.l-=.035;if(p.l<=0){pts.splice(i,1);continue}tx.fillStyle="rgba("+c+","+p.l*.5+")";tx.beginPath();tx.arc(p.x,p.y,9*p.l,0,6.283);tx.fill()}}
  if(smooth){pos+=(tgt-pos)*.1;if(Math.abs(tgt-pos)>.4)scrollTo(0,pos)}
  if(orb){var nx=(.5-mx)*40,ny=(my-.5)*40;if(Math.abs(nx-ox)>.05||Math.abs(ny-oy)>.05){ox+=(nx-ox)*.1;oy+=(ny-oy)*.1;orb.style.transform="translate3d("+ox+"px,"+oy+"px,0)"}}
})();

/* CONTACT */
var em=$("#em");em.textContent=EMAIL;em.href="mailto:"+EMAIL;
$("#cpe").dataset.copy=EMAIL;
$$("[data-copy]").forEach(function(b){b.onclick=function(){var t=b.textContent;var done=function(m){b.textContent=m;setTimeout(function(){b.textContent=t},1800)};try{navigator.clipboard.writeText(b.dataset.copy).then(function(){done("Copied ✓")},function(){done("Copy failed")})}catch(e){done("Copy failed")}}});
var gm=$("#gm"),ml=$("#ml"),cc=$("#cc"),st=$("#st");
function vals(){return {t:$("#n").value.trim(),m:$("#m").value.trim()}}
var UA=navigator.userAgent,IOS=/iPad|iPhone|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),AND=/Android/i.test(UA),INAPP=/FBAN|FBAV|Instagram|Line\/|Snapchat|Discord|Twitter|LinkedInApp|MicroMessenger/i.test(UA),APP=(IOS||AND)&&!INAPP;
function build(){var v=vals(),su=encodeURIComponent(v.t),bd=encodeURIComponent(v.m),to=encodeURIComponent(EMAIL);
  var web="https://mail.google.com/mail/?view=cm&fs=1&to="+to+"&su="+su+"&body="+bd;
  if(APP&&IOS)gm.href="googlegmail:///co?to="+to+"&subject="+su+"&body="+bd;
  else if(APP&&AND)gm.href="intent:mailto:"+EMAIL+"?subject="+su+"&body="+bd+"#Intent;action=android.intent.action.SENDTO;package=com.google.android.gm;S.browser_fallback_url="+encodeURIComponent(web)+";end";
  else gm.href=web;
  gm.target=APP?"_self":"_blank";
  ml.href="mailto:"+EMAIL+"?subject="+su+"&body="+bd}
build();
["n","m"].forEach(function(id){$("#"+id).addEventListener("input",build)});
[gm,ml].forEach(function(a){a.addEventListener("click",function(e){var v=vals();
  if(!v.t||!v.m){e.preventDefault();st.textContent="Write a topic and a message first.";(v.t?$("#m"):$("#n")).focus();return}
  build();
  if(a===gm&&APP&&IOS){setTimeout(function(){if(!document.hidden)location.href=ml.href},1500)}
  st.textContent=a===gm?(APP?"Opening the Gmail app with your message. If it does not open, use Copy message.":"Opening Gmail with your topic and message. Press Send there."):"Opening your email app. If nothing opens, use Copy message and paste it into an email to "+EMAIL+"."})});
cc.onclick=function(){var v=vals();if(!v.t||!v.m){st.textContent="Write a topic and a message first.";return}
  var txt="To: "+EMAIL+"\nSubject: "+v.t+"\n\n"+v.m;
  try{navigator.clipboard.writeText(txt).then(function(){st.textContent="Copied. Paste it into a new email."},function(){st.textContent="Copy failed. Select the text and copy it yourself."})}catch(e){st.textContent="Copy failed. Select the text and copy it yourself."}};

/* PROGRESS BAR, BACK TO TOP, LOADER */
var pg=$("#pg"),up=$("#up");
addEventListener("scroll",function(){var h=root.scrollHeight-innerHeight;pg.style.width=(h>0?scrollY/h*100:0)+"%";up.classList.toggle("s",scrollY>400)},{passive:true});
up.onclick=function(){tgt=0;scrollTo({top:0,behavior:rm?"auto":"smooth"})};
route();
setTimeout(function(){$("#load").classList.add("out")},rm?100:1500);
})();
