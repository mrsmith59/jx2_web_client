/*! Copyright (c) VoLam2US. All rights reserved. */
import"./c-KRBFJWXH.js";var s={sky:[700,318],stars:[{name:"T\xF9 Ng\u01B0u",x:71,y:140},{name:"Nhai X\u1EBF",x:154,y:189},{name:"Tr\xE0o Phong",x:253,y:227},{name:"B\u1ED3 Lao",x:230,y:140},{name:"Toan Ngh\xEA",x:315,y:70},{name:"B\xE1 H\u1EA1",x:431,y:104},{name:"B\u1EC7 Ng\u1EA1n",x:547,y:204},{name:"Ph\u1EE5 H\xED",x:592,y:270},{name:"Li V\u1EABn",x:644,y:165},{name:"Thanh Long",x:511,y:102}],rounds:3,starNum:10,levelMax:14,cost:{lingpo:{item:[2,1,31239],base:[2,4,6]},huixian:{item:[2,1,30847],base:[5,10,15]}},cd:{11:1,12:1,13:2,14:3},attrs:["\u0110i\u1EC3m sinh l\u1EF1c","Ph\xE1 \u0110\u1ECBch T\u0103ng","V\xF4 C\u1EE5 T\u0103ng","T\u0103ng t\u1EC9 l\u1EC7 N\u1ED9i Ngo\u1EA1i C\xF4ng","C\xF4ng Ng\u0169 H\xE0nh-Kim","C\xF4ng Ng\u0169 H\xE0nh-M\u1ED9c","C\xF4ng Ng\u0169 H\xE0nh-Th\u1EE7y","C\xF4ng Ng\u0169 H\xE0nh-H\u1ECFa","C\xF4ng Ng\u0169 H\xE0nh-Th\u1ED5","Th\u1EE7 Ng\u0169 H\xE0nh-Kim","Th\u1EE7 Ng\u0169 H\xE0nh-M\u1ED9c","Th\u1EE7 Ng\u0169 H\xE0nh-Th\u1EE7y","Th\u1EE7 Ng\u0169 H\xE0nh-H\u1ECFa","Th\u1EE7 Ng\u0169 H\xE0nh-Th\u1ED5","Gi\u1EDBi H\u1EA1n Ti\u1EC1m N\u0103ng T\u0103ng"],help:[["\u0110i\u1EC1u ki\u1EC7n m\u1EDF:","Nh\xE2n v\u1EADt CS 10 Lv99 tr\u1EDF l\xEAn, ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5 ti\u1EC1n \u0111\u1EC1 s\u1EBD m\u1EDF H\xF3a C\u1EA3nh.","C\u1EA5p H\xF3a C\u1EA3nh: S\u1EED d\u1EE5ng Linh Ph\xE1ch \u0110\u01A1n v\xE0 H\u1ED3i Ti\xEAn \u0110\u01A1n l\u1EA7n l\u01B0\u1EE3t h\u1EA5p th\u1EE5 s\u1EE9c m\u1EA1nh tinh t\xFA, l\u1EB7p l\u1EA1i 3 l\u1EA7n c\xF3 th\u1EC3 t\u0103ng 1 c\u1EA5p H\xF3a C\u1EA3nh."],["C\u1EA5p H\xF3a C\u1EA3nh s\u1EBD ti\u1EBFp t\u1EE5c m\u1EDF th\xEAm gi\u1EDBi h\u1EA1n","Thu\u1ED9c t\xEDnh nh\u1EADn \u0111\u01B0\u1EE3c: M\u1ED7i l\u1EA7n h\u1EA5p thu s\u1EE9c m\u1EA1nh tinh t\xFA v\xE0 t\u0103ng c\u1EA5p H\xF3a C\u1EA3nh \u0111\u1EC1u nh\u1EADn \u0111\u01B0\u1EE3c thu\u1ED9c t\xEDnh t\u01B0\u01A1ng \u1EE9ng"],["Nh\xE2n S\u0129 \u0111\u1EE7 \u0111i\u1EC1u ki\u1EC7n c\xF3 th\u1EC3 \u0111\u1EBFn NPC Tr\u01B0\u1EDFng L\xE3o B\xE1ch Hi\u1EC3u Sinh t\u1EA1i V\xF5 L\xE2m Minh \u0111\u1EC3 nh\u1EADn nhi\u1EC7m v\u1EE5 m\u1EDF c\u1EA5p H\xF3a C\u1EA3nh."]]};var et="/assets/ui/page3/hc/starmap.webp",[y,$]=s.sky,rt=`
#jxfair{left:50%;top:50%;transform:translate(-50%,-50%);width:min(1000px,calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px)));height:min(660px,calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px)));color:#F2F3F5;font:13px/1.4 var(--lg-font)}
#jxfair .jxp-head{height:44px}
#jxfair .fs-lv{position:absolute;left:12px;top:50%;transform:translateY(-50%);display:inline-flex;align-items:center;gap:5px;height:26px;padding:0 10px;border-radius:13px;background:#2A2C30;border:1px solid rgba(255,255,255,.1);font:600 12px/24px var(--lg-font);color:#E8EAED;white-space:nowrap;box-sizing:border-box}
#jxfair .fs-lv .fs-lvn{color:#F2D9A6}
#jxfair .fs-lv .ph{display:none}
#jxfair .fs-hb{position:absolute;right:48px;top:50%;transform:translateY(-50%);display:flex;gap:8px}
#jxfair .fs-hb button{height:30px!important;min-height:0!important;padding:0 16px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.1)!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;font:600 13px/28px var(--lg-font)!important;white-space:nowrap}
#jxfair .fs-hb .fs-q{width:32px;height:32px!important;padding:0!important;border:0!important;color:#D5D8DD!important;font-size:14px!important}
#jxfair .jxp-body{flex-direction:column;gap:10px;padding:10px;min-height:0;overflow:auto;scrollbar-width:thin}
#jxfair .jxp-body>*{flex:none}
#jxfair .fs-row{display:flex;align-items:center;gap:8px;min-width:0}
#jxfair .fs-m{color:#8C9199}
#jxfair .fs-fill{flex:1}
#jxfair .fs-g{color:#8FCB9B;font-weight:600}
#jxfair .fs-r{color:#E8837A}
#jxfair .fs-top{font-size:12.5px}
#jxfair .fs-top .fs-note{margin-left:auto;font-size:12px;color:#8C9199;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#jxfair .fs-rounds{display:flex;gap:6px;align-items:center;flex:none}
#jxfair .fs-rounds i{width:26px;height:6px;border-radius:3px;background:rgba(255,255,255,.1)}
#jxfair .fs-main{display:flex;align-items:stretch;gap:10px;min-height:0}
#jxfair .fs-left{flex:none;display:flex;flex-direction:column;gap:6px;width:min(700px,calc(100% - 280px))}
#jxfair .fs-sky{position:relative;width:100%;aspect-ratio:${y}/${$};border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.06);background:#18191C;container-type:inline-size;box-sizing:border-box}
#jxfair .fs-sky>img,#jxfair .fs-sky>svg{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
#jxfair .fs-sn{position:absolute;transform:translate(-50%,0);font:600 11px var(--lg-font);white-space:nowrap;color:#8C9199;text-shadow:0 1px 3px #000;pointer-events:none}
#jxfair .fs-sn.lit{color:#F2D9A6}#jxfair .fs-sn.nx{color:#F2F3F5}
@container (max-width:520px){#jxfair .fs-sn{display:none}}
#jxfair .fs-hit{position:absolute;width:max(30px,6%);aspect-ratio:1;transform:translate(-50%,-50%);padding:0!important;min-width:0!important;min-height:0!important;border:0!important;border-radius:50%!important;background:transparent!important;box-shadow:none!important;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#jxfair .fs-hit.nx{cursor:pointer}
#jxfair .fs-hit.nx:focus-visible{outline:2px solid #F2D9A6!important}
#jxfair .fs-tip{position:absolute;transform:translate(-50%,-100%);margin-top:-14px;padding:3px 8px;border-radius:6px;background:rgba(14,15,17,.92);border:1px solid rgba(255,255,255,.12);color:#F2F3F5;font:600 12px var(--lg-font);white-space:nowrap;pointer-events:none}
#jxfair .fs-ring{transform-box:fill-box;transform-origin:center;animation:fs-pulse 1.8s ease-in-out infinite}
#jxfair .fs-burst{transform-box:fill-box;transform-origin:center;animation:fs-burst .9s ease-out both}
@keyframes fs-pulse{50%{opacity:.55;transform:scale(1.12)}}
@keyframes fs-burst{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(2.6)}}
@media (prefers-reduced-motion:reduce){#jxfair .fs-ring,#jxfair .fs-burst{animation:none}}
#jxfair .fs-well{background:#18191C;border:1px solid rgba(255,255,255,.06);border-radius:12px}
#jxfair .fs-card{background:#202225;border:1px solid rgba(255,255,255,.06);border-radius:10px}
#jxfair .fs-sec{font-size:10.5px;font-weight:700;letter-spacing:.05em;color:#8C9199;text-transform:uppercase}
#jxfair .fs-next{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px;padding:12px;box-sizing:border-box}
#jxfair .fs-nm{font-size:17px;font-weight:600}
#jxfair .fs-at{padding:8px 10px;font-size:12.5px;line-height:19px}
#jxfair .fs-cost{display:flex;align-items:center;gap:10px;font-size:12.5px}
#jxfair .fs-cell{position:relative;width:42px;height:42px;border-radius:8px;background:#2A2C30;border:1px solid rgba(255,255,255,.1);display:grid;place-items:center;overflow:hidden;flex:none;box-sizing:border-box}
#jxfair .fs-cell img{width:100%;height:100%;object-fit:cover}
#jxfair .fs-cell small{position:absolute;right:3px;bottom:1px;font:700 10px var(--lg-font);color:#F2F3F5;text-shadow:0 1px 2px #000}
#jxfair .fs-req{font-size:12px}
#jxfair .fs-wait{font-size:11.5px;color:#8C9199}
#jxfair .fs-msg{font-size:12px;color:#E8837A}
#jxfair .fs-empty{margin:auto 0;color:#B9BDC4;font-size:13px;line-height:1.5}
#jxfair .fs-go{height:44px!important;min-height:0!important;width:100%;flex:none;border-radius:8px!important;border:1px solid #E6C27A!important;background:#E6C27A!important;box-shadow:none!important;color:#1B1A17!important;font:600 14px var(--lg-font)!important;text-shadow:none!important;touch-action:manipulation}
#jxfair .fs-go:disabled{opacity:.4!important}
#jxfair .fs-tot{padding:12px;flex:1 0 auto!important}
#jxfair .fs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 18px;font-size:12px;color:#B9BDC4}
#jxfair .fs-grid div{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.04);min-width:0}
#jxfair .fs-grid span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#jxfair .fs-grid b{color:#F2F3F5;font-weight:600;flex:none}
#jxfair .fs-sum,#jxfair .fs-main3{display:none}
#jxfair .fs-sum>span{white-space:nowrap}
#jxfair .fs-btn{height:28px!important;min-height:0!important;padding:0 12px!important;border-radius:8px!important;border:1px solid rgba(255,255,255,.1)!important;background:#2A2C30!important;box-shadow:none!important;color:#F2F3F5!important;font:600 12px/26px var(--lg-font)!important;white-space:nowrap;flex:none}
#jxfair .fs-main3{padding:6px 10px;font-size:12px;color:#B9BDC4;gap:14px;flex-wrap:wrap}
#jxfair .fs-main3 b{color:#F2F3F5}
#jxfair .fs-sheet{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(10,11,12,.55);border-radius:inherit}
#jxfair .fs-sheet[hidden]{display:none}
#jxfair .fs-pane{width:min(560px,100%);max-height:100%;display:flex;flex-direction:column;gap:8px;padding:12px 14px 14px;box-sizing:border-box;background:#202225;border:1px solid rgba(255,255,255,.1);border-radius:12px;box-shadow:0 18px 40px rgba(0,0,0,.55)}
#jxfair .fs-pane.fs-ph{width:min(420px,100%)}   /* not .help: glass sizes .jxp .help to a 26 px dot */
#jxfair .fs-pane>div{overflow:auto;min-height:0;scrollbar-width:thin}
#jxfair .fs-pane h3{margin:0;flex:1;font:600 15px var(--lg-font);color:#F2F3F5}
#jxfair .fs-pane p{margin:0 0 8px;font-size:13px;line-height:1.55;color:#D5D8DD}
#jxfair .fs-pane p b{color:#E6C27A}
#jxfair .fs-pane .fs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
#jxfair .fs-px{width:30px;height:30px!important;min-height:0!important;padding:0!important;border-radius:8px!important;border:0!important;background:#2A2C30!important;box-shadow:none!important;color:#D5D8DD!important;font:600 14px var(--lg-font)!important;flex:none}
/* phone held sideways (board: 844\xD7390): sky at 68 %, its round line and three totals under it, the next star on the right */
@media (max-height:520px){
  #jxfair{width:calc(100vw - 88px - var(--sa-l,0px) - var(--sa-r,0px));height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxfair .jxp-head{height:38px}
  #jxfair .fs-lv{height:24px;font-size:12px}
  #jxfair .fs-lv .pc{display:none}#jxfair .fs-lv .ph{display:inline}
  #jxfair .fs-hb .fs-helpb,#jxfair .fs-top,#jxfair .fs-tot,#jxfair .fs-wait.cd{display:none}
  #jxfair .jxp-body{padding:6px 8px 8px;gap:6px}
  #jxfair .fs-main{flex:1 1 auto;gap:8px}
  #jxfair .fs-left{width:min(calc(100% - 250px),calc((100dvh - 158px - var(--sa-t,0px) - var(--sa-b,0px)) * ${(y/$).toFixed(4)}))}
  #jxfair .fs-sum{display:flex;font-size:12px}
  #jxfair .fs-main3{display:flex}
  #jxfair .fs-next{padding:9px;gap:6px}
  #jxfair .fs-nm{font-size:15px}
  #jxfair .fs-go{height:40px!important}
  #jxfair .fs-pane .fs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
}
/* phone upright: one column, the body scrolls */
@media (max-width:640px) and (orientation:portrait){
  #jxfair{width:calc(100vw - 12px - var(--sa-l,0px) - var(--sa-r,0px));height:auto;max-height:calc(100dvh - 12px - var(--sa-t,0px) - var(--sa-b,0px))}
  #jxfair .fs-sum{gap:6px}#jxfair .fs-sum .fs-rounds{gap:4px}#jxfair .fs-sum .fs-rounds i{width:16px}
  #jxfair .fs-sheet{align-items:flex-end}
  #jxfair .jxp-head{height:40px}
  #jxfair .fs-hb .fs-helpb,#jxfair .fs-top,#jxfair .fs-tot,#jxfair .fs-wait.cd,#jxfair .fs-lv .pc{display:none}
  #jxfair .fs-lv .ph{display:inline}
  #jxfair .jxp-body{padding:8px;gap:8px}
  #jxfair .fs-main{flex-direction:column}
  #jxfair .fs-left{width:100%}
  #jxfair .fs-sum{display:flex;font-size:12px}
  #jxfair .fs-main3{display:flex}
  #jxfair .fs-next{flex:none}
  #jxfair .fs-pane .fs-grid{grid-template-columns:minmax(0,1fr)}
}`;function lt({frame:U,send:W,getState:X,text:z,escape:_,icon:J,toast:Q}){let H=document.createElement("style");H.id="fair-star-style",H.textContent=rt,document.head.appendChild(H);let x=U("jxfair","H\xF3a C\u1EA3nh"),C=x.querySelector(".jxp-body"),T=x.querySelector(".jxp-head"),l=t=>_(String(t??""));T.insertAdjacentHTML("afterbegin",'<span class="fs-lv"></span>'),T.insertAdjacentHTML("beforeend",'<div class="fs-hb"><button type="button" class="fs-helpb" data-fs="help">H\u01B0\u1EDBng d\u1EABn H\xF3a C\u1EA3nh</button><button type="button" class="fs-q" data-fs="help" aria-label="H\u01B0\u1EDBng d\u1EABn" title="H\u01B0\u1EDBng d\u1EABn">?</button></div>');let f=document.createElement("div");f.className="fs-sheet",f.hidden=!0,x.appendChild(f);let i=null,d="",j=!1,k=!1,N=!1,A=-1,w=null,D=0,F=0,E=0,R=()=>{x.hidden=!0,f.hidden=!0,clearInterval(F),F=0};x.querySelector(".jxp-x").onclick=R;function L(t){return j=!0,N=!1,u(),Promise.resolve().then(()=>W("fair",{op:t})).then(a=>{a?.fair&&B(a.fair),t==="light"?a?.ok?(d="",Q?.(a.msg||"Th\u1EAFp sao th\xE0nh c\xF4ng")):d=a?.msg||"Kh\xF4ng th\u1EAFp \u0111\u01B0\u1EE3c sao":a?.fair||(d=a?.msg||"H\xF3a C\u1EA3nh ch\u01B0a m\u1EDF")},a=>{N=!0,d=String(a?.message||a||"L\u1ED7i k\u1EBFt n\u1ED1i")}).finally(()=>{j=!1,k=!0,u()})}function B(t){let a=n=>n?(n.level||0)*s.rounds*s.starNum+((n.round||1)-1)*s.starNum+(n.star||0):0;i&&t&&a(t)===a(i)+1&&(A=((t.star||0)+s.starNum-1)%s.starNum),i=t,E=Date.now()}let q=(t,a="")=>{if(t==null||t==="")return"\u2014";if(typeof t!="number")return String(t);let n=t.toLocaleString("vi-VN");return`${t>0?"+":""}${n}${/tỉ lệ|%/i.test(a)?"%":""}`},Z=t=>{let a=String(t).replace(/^Điểm\s+/i,"").replace(/\s+tăng$/i,"");return a.charAt(0).toUpperCase()+a.slice(1)},S=t=>(z?z(String(t??"")):String(t??"")).replace(/<[^>]*>/g,""),P=()=>i?.totals?.length?i.totals:s.attrs.map(t=>({name:t.replace(/\s+Tăng$/i,""),value:null})),V=t=>{if(typeof t.have=="number")return t.have;let a=X?.()?.inventory;return Array.isArray(a)?a.filter(n=>n.g===t.g&&n.d===t.d&&n.p===t.p).reduce((n,e)=>n+(e.n||1),0):null},tt=()=>Math.max(0,(i?.next?.waitSec||0)-Math.floor((Date.now()-E)/1e3)),at=t=>{let a=Math.floor(t/86400),n=Math.floor(t%86400/3600),e=Math.ceil(t%3600/60);return a?`${a} ng\xE0y ${n} gi\u1EDD`:n?`${n} gi\u1EDD ${e} ph\xFAt`:`${Math.max(1,e)} ph\xFAt`},K=(()=>{let t=Object.keys(s.cd).map(Number);if(!t.length)return"";let a=Object.values(s.cd);return`Kh\xF4ng c\u1EA7n ch\u1EDD (c\u1EA5p \u2264 ${Math.min(...t)-1}). C\u1EA5p ${Math.min(...t)}\u2013${Math.max(...t)} ch\u1EDD ${Math.min(...a)}\u2013${Math.max(...a)} ng\xE0y gi\u1EEFa hai l\u1EA7n.`})();function M(){let t=s.starNum,a=i?.next,n=Math.max(0,Math.min(t,i?.star||0)),e=a?n%t:-1;return a&&n>=t&&(n=0),{lit:n,next:e}}function nt(){let{lit:t,next:a}=M(),n=s.stars,e="",p="",m="",v="";for(let r=0;r+1<n.length;r++)r+1<t&&(e+=`<line x1="${n[r].x}" y1="${n[r].y}" x2="${n[r+1].x}" y2="${n[r+1].y}"/>`);n.forEach((r,g)=>{let o=i?.stars?.[g]||r.name,c=g<t,b=g===a;c&&(p+=`<circle cx="${r.x}" cy="${r.y}" r="17" fill="url(#fs-glow)"/><circle cx="${r.x}" cy="${r.y}" r="8.5" fill="#F6DFA9" stroke="#FFF4DA" stroke-width="1.5"/>`),g===A&&(p+=`<circle class="fs-burst" cx="${r.x}" cy="${r.y}" r="10" fill="none" stroke="#F2D9A6" stroke-width="2.5"/>`),b&&(p+=`<circle cx="${r.x}" cy="${r.y}" r="7.5" fill="rgba(24,25,28,.55)" stroke="#E6C27A" stroke-width="2"/><circle class="fs-ring" cx="${r.x}" cy="${r.y}" r="13" fill="none" stroke="#E6C27A" stroke-width="2"/>`),m+=`<span class="fs-sn ${c?"lit":b?"nx":""}" style="left:${(r.x/y*100).toFixed(2)}%;top:${((r.y+14)/$*100).toFixed(2)}%">${l(o)}</span>`,v+=`<button type="button" class="fs-hit ${b?"nx":""}" data-star="${g}" style="left:${(r.x/y*100).toFixed(2)}%;top:${(r.y/$*100).toFixed(2)}%" aria-label="${l(o)}${b?" \xB7 Th\u1EAFp sao":c?" \xB7 \u0111\xE3 th\u1EAFp":""}" title="${l(o)}"></button>`});let h=w!=null?s.stars[w]:null;return`<div class="fs-sky"><img src="${et}" alt="Th\u1EA7n Long tinh \u0111\u1ED3" draggable="false">
      <svg viewBox="0 0 ${y} ${$}" aria-hidden="true"><defs><radialGradient id="fs-glow"><stop offset="0" stop-color="#FFE6A8" stop-opacity=".75"/><stop offset=".45" stop-color="#E6C27A" stop-opacity=".32"/><stop offset="1" stop-color="#E6C27A" stop-opacity="0"/></radialGradient></defs>
      <g stroke="#E6C27A" stroke-width="3" stroke-linecap="round" opacity=".92">${e}</g>${p}</svg>${m}${v}
      ${h?`<span class="fs-tip" style="left:${(h.x/y*100).toFixed(2)}%;top:${(h.y/$*100).toFixed(2)}%">${l(i?.stars?.[w]||h.name)}</span>`:""}</div>`}let Y=()=>{let t=i?.round||0,a=Math.min(s.starNum,i?.star||0);return`<div class="fs-rounds" aria-hidden="true">${Array.from({length:s.rounds},(n,e)=>{let p=i?e+1<t?100:e+1===t?Math.round(a/s.starNum*100):0:0;return`<i style="background:${p>=100?"#E6C27A":p>0?`linear-gradient(90deg,#E6C27A ${p}%,rgba(255,255,255,.1) ${p}%)`:"rgba(255,255,255,.1)"}"></i>`}).join("")}</div>`};function st(){let t=i?.next;if(!i)return`<span class="fs-sec">Sao ti\u1EBFp theo</span><p class="fs-empty">${j&&!k?"\u0110ang t\u1EA3i\u2026":l(d||"H\xF3a C\u1EA3nh ch\u01B0a m\u1EDF")}</p>
      ${k&&!N?'<span class="fs-wait">C\u1EA7n \u0111\u1EA1t chuy\u1EC3n sinh 10 c\u1EA5p 99, nh\u1EADn nhi\u1EC7m v\u1EE5 \u1EDF Tr\u01B0\u1EDFng L\xE3o B\xE1ch Hi\u1EC3u Sinh (V\xF5 L\xE2m Minh).</span>':""}`;if(!t)return`<span class="fs-sec">Sao ti\u1EBFp theo</span><p class="fs-empty">H\xF3a C\u1EA3nh \u0111\xE3 \u0111\u1EA1t c\u1EA5p t\u1ED1i \u0111a: sao \u0111\xE3 k\xEDch ho\u1EA1t ho\xE0n to\xE0n, kh\xF4ng th\u1EC3 t\u0103ng ti\u1EBFp.</p>${d?`<span class="fs-msg">${l(d)}</span>`:""}`;let{next:a}=M(),n=i.star>=s.starNum?Math.min(s.rounds,(i.round||1)+1):i.round||1,e=tt(),p=t.cost||[],m=t.req||[],v=p.some(o=>{let c=V(o);return c!=null&&c<o.n}),h=!j&&!e&&!v&&m.every(o=>o.ok),r=(t.attrs||[]).map(o=>l(S(o)).replace(/([+\-−]\s?\d[\d.,]*%?)\s*$/,'<b class="fs-g">$1</b>')).join("<br>"),g=p.map(o=>{let c=V(o),b=J?.(o);return`<div class="fs-cost"><span class="fs-cell">${b?`<img src="${l(b)}" alt="">`:""}<small>${o.n}</small></span><span>${l(S(o.name))} \xD7${o.n}${c!=null?` <span class="${c<o.n?"fs-r":"fs-m"}">(c\xF3 ${c})</span>`:""}</span></div>`}).join("");return`<span class="fs-sec">Sao ti\u1EBFp theo</span>
      <div class="fs-row"><b class="fs-nm">${l(t.name||s.stars[a]?.name)}</b><span class="fs-fill"></span><span class="fs-m" style="font-size:12px">v\xF2ng ${n} \xB7 sao ${a+1}</span></div>
      ${r?`<div class="fs-card fs-at">${r}</div>`:""}
      ${g?`<span class="fs-sec">Ti\xEAu hao</span>${g}`:""}
      ${m.map(o=>`<div class="fs-req ${o.ok?"fs-g":"fs-r"}">${o.ok?"\u2713":"\u2717"} ${l(S(o.text))}</div>`).join("")}
      ${e?`<span class="fs-wait">C\u1EA7n \u0111\u1EE3i ${at(e)} n\u1EEFa m\u1EDBi c\xF3 th\u1EC3 k\xEDch ho\u1EA1t sao n\xE0y.</span>`:K?`<span class="fs-wait cd">${K}</span>`:""}
      ${d?`<span class="fs-msg">${l(d)}</span>`:""}
      <span class="fs-fill"></span><button type="button" class="fs-go" data-fs="light" ${h?"":"disabled"}>${j?"\u0110ang th\u1EAFp\u2026":"Th\u1EAFp sao"}</button>`}let G=t=>`<div class="fs-grid">${t.map(a=>`<div><span>${l(a.name)}</span><b>${l(q(a.value,a.name))}</b></div>`).join("")}</div>`;function u(){if(x.hidden)return;let t=i?.level??0,a=i?.maxLevel||s.levelMax,n=i?.round||0,e=Math.min(s.starNum,i?.star||0);T.querySelector(".fs-lv").innerHTML=`<span class="pc">H\xF3a C\u1EA3nh c\u1EA5p</span><span class="ph">C\u1EA5p</span> <span class="fs-lvn">${i?t:"\u2013"}</span> / ${a}`;let p=P(),m=i?`<b>${n}</b> / ${s.rounds} \xB7 sao <b>${e}</b> / ${s.starNum}`:`\u2013 / ${s.rounds}`,v=C.scrollTop;C.innerHTML=`
      <div class="fs-row fs-top"><span class="fs-m">V\xF2ng</span>${Y()}<span>${m}</span>
        <span class="fs-note">Th\u1EA7n Long tinh \u0111\u1ED3 \xB7 \u0111\u1EE7 ${s.rounds} v\xF2ng l\xEAn 1 c\u1EA5p H\xF3a C\u1EA3nh \xB7 gi\u1EDBi h\u1EA1n ti\u1EC1m n\u0103ng +50 m\u1ED7i ${s.starNum} sao</span></div>
      <div class="fs-main">
        <div class="fs-left">${nt()}
          <div class="fs-row fs-sum">${Y()}<span>V\xF2ng ${i?`<b>${n}</b>/${s.rounds} \xB7 sao <b>${e}</b>/${s.starNum}`:`\u2013/${s.rounds}`}</span><span class="fs-fill"></span><button type="button" class="fs-btn" data-fs="totals">T\u1ED5ng thu\u1ED9c t\xEDnh \u25B8</button></div>
          <div class="fs-card fs-row fs-main3">${p.slice(0,3).map(h=>`<span>${l(Z(h.name))} <b>${l(q(h.value,h.name))}</b></span>`).join("")}</div>
        </div>
        <div class="fs-well fs-next">${st()}</div>
      </div>
      <div class="fs-well fs-tot"><div class="fs-row" style="margin-bottom:8px"><span class="fs-sec">T\u1ED5ng thu\u1ED9c t\xEDnh t\u0103ng</span></div>${G(p)}</div>`,C.scrollTop=v,A=-1,!f.hidden&&f.dataset.kind==="totals"&&I("totals")}function I(t){f.dataset.kind=t,f.hidden=!1;let a=t==="help"?s.help.map(n=>`<p>${n.map((e,p)=>p===0&&/:$/.test(e)?`<b>${l(e)}</b>`:l(e)).join("<br>")}</p>`).join(""):G(P());f.innerHTML=`<div class="fs-pane ${t==="help"?"fs-ph":""}" role="dialog" aria-label="${t==="help"?"H\u01B0\u1EDBng d\u1EABn H\xF3a C\u1EA3nh":"T\u1ED5ng thu\u1ED9c t\xEDnh t\u0103ng"}">
      <div class="fs-row"><h3>${t==="help"?"H\u01B0\u1EDBng d\u1EABn H\xF3a C\u1EA3nh":"T\u1ED5ng thu\u1ED9c t\xEDnh t\u0103ng"}</h3><button type="button" class="fs-px" data-fs="shut" aria-label="\u0110\xF3ng">\u2715</button></div><div>${a}</div></div>`}function it(t){w=t,clearTimeout(D),D=setTimeout(()=>{w=null,u()},1800),u()}function O(){!j&&i?.next&&(d="",L("light"))}return x.addEventListener("click",t=>{let a=t.target.closest("button");if(!a||!x.contains(a)){t.target===f&&(f.hidden=!0);return}let n=a.dataset.fs;if(n==="help"||n==="totals")I(n);else if(n==="shut")f.hidden=!0;else if(n==="light")O();else if(a.dataset.star!=null){let e=Number(a.dataset.star),{next:p}=M();getComputedStyle(C.querySelector(".fs-sn")||a).display!=="none"||it(e),e===p&&O()}}),x.addEventListener("keydown",t=>{t.key==="Escape"&&!f.hidden&&(f.hidden=!0,t.stopPropagation())}),{open(){x.hidden=!1,d="",f.hidden=!0,u(),L("state"),clearInterval(F),F=setInterval(()=>{!x.hidden&&i?.next?.waitSec&&u()},3e4)},isOpen:()=>!x.hidden,el:x,onEvent(t){let a=t?.state||t;!a||typeof a!="object"||(B(a),k=!0,u())}}}export{lt as createFairStar};
