/*! Copyright (c) VoLam2US. All rights reserved. */
async function v(r,t={}){let{timeout:e=/^\/api\/(?:account\/(?:login|register)|session|characters)(?:\?|$)/.test(r)?3e4:1e4,...s}=t,o=(s.method||"GET").toUpperCase()==="GET"&&r==="/api/session";for(let i=0;;i++){let c=s.signal?null:new AbortController,n=c&&setTimeout(()=>c.abort(),e),a;try{a=await fetch(r,{credentials:"same-origin",...s,signal:s.signal||c.signal});let l;try{l=await a.json()}catch(p){throw c?.signal.aborted||p?.name==="AbortError"||p?.name==="TimeoutError"?p:new Error(`HTTP ${a.status}`)}if(!a.ok)throw new Error(l.error||`HTTP ${a.status}`);return l}catch(l){let p=c?.signal.aborted||l?.name==="AbortError"||l?.name==="TimeoutError",b=l instanceof TypeError;if(o&&!s.signal&&i===0&&(p||b))continue;throw p?new Error("M\xE1y ch\u1EE7 kh\xF4ng tr\u1EA3 l\u1EDDi"):b?new Error("M\u1EA5t k\u1EBFt n\u1ED1i server"):l}finally{n&&clearTimeout(n)}}}var y="jx2.module-import-reload",k=r=>/importing (?:a )?module script failed|failed to fetch dynamically imported module|error loading dynamically imported module|failed to load module script|^load failed\.?$/i.test(String(r?.message||r||""));function w(r,t=Date.now()){try{let e=Number(r.getItem(y));return e>0&&t-e<12e4?!1:(r.setItem(y,String(t)),!0)}catch{return!1}}async function E(){let r=document.querySelector("#loader"),t=(o,i,c)=>{let n=document.querySelector(`#boot-steps [data-step="${o}"]`);n&&(n.className=i,n.querySelector("b").textContent=c)},e=null,s=!1;try{let o=await v("/api/session"),i={known:o,portal:null};globalThis.jx2Boot=i;let c=()=>e||=(async()=>{r.hidden=!1,t("portal","active","\u0110ang t\u1EA3i game");try{await import("./c-H7GKB7JN.js");try{sessionStorage.removeItem(y)}catch{}}catch(a){if(e=null,k(a)){let l=!1;try{l=w(sessionStorage)}catch{}throw l&&(t("portal","active","\u0110ang t\u1EA3i l\u1EA1i b\u1EA3n c\u1EADp nh\u1EADt game"),location.reload(),await new Promise(()=>{})),r.hidden=!0,Object.assign(new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c b\u1EA3n c\u1EADp nh\u1EADt game. H\xE3y t\u1EA3i l\u1EA1i trang \u0111\u1EC3 th\u1EED l\u1EA1i."),{code:"CLIENT_MODULE_LOAD",cause:a})}throw r.hidden=!0,a}})();if(t("connect","done","Xong"),o.exists){await c();return}t("assets","wait","Khi v\xE0o game"),t("version","wait","Khi v\xE0o game");let n=()=>(o.exists=!0,c());i.portal=new f({request:v,onAuthenticated:n,onGuestPlay:async()=>{if(!(e||s)){s=!0;try{await i.portal.handleGuestPlay()}finally{s=!1}}}}),r.hidden=!0,t("portal","done","Xong"),i.portal.show();try{let a=sessionStorage.getItem("jx2_notice");a&&(i.portal.showAlert(a),sessionStorage.removeItem("jx2_notice"))}catch{}}catch(o){o.code==="CLIENT_MODULE_LOAD"?t("portal","fail","Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c game"):t("connect","fail","Ch\u01B0a k\u1EBFt n\u1ED1i"),r.hidden=!1,document.querySelector("#loader-msg").textContent=o.message;let i=document.querySelector("#boot-fail");i.hidden=!1,i.querySelector("p").textContent=o.message,document.querySelector("#boot-retry").onclick=()=>location.reload()}}var h={USERNAME_REQUIRED:"Vui l\xF2ng nh\u1EADp t\xEAn \u0111\u0103ng nh\u1EADp.",PASSWORD_REQUIRED:"Vui l\xF2ng nh\u1EADp m\u1EADt kh\u1EA9u.",PASSWORD_MISMATCH:"M\u1EADt kh\u1EA9u x\xE1c nh\u1EADn kh\xF4ng kh\u1EDBp.",INVALID_USERNAME:"T\xEAn \u0111\u0103ng nh\u1EADp t\u1EEB 3 \u0111\u1EBFn 32 k\xFD t\u1EF1 (ch\u1EEF th\u01B0\u1EDDng, s\u1ED1, d\u1EA5u ch\u1EA5m ho\u1EB7c g\u1EA1ch d\u01B0\u1EDBi).",INVALID_PASSWORD:"M\u1EADt kh\u1EA9u t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1.",WEAK_PASSWORD:"M\u1EADt kh\u1EA9u c\u1EA7n t\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1 \u0111\u1EC3 b\u1EA3o v\u1EC7 t\xE0i kho\u1EA3n.",NAME_TAKEN:"T\xEAn hi\u1EC7p kh\xE1ch n\xE0y \u0111\xE3 c\xF3 ng\u01B0\u1EDDi s\u1EED d\u1EE5ng trong giang h\u1ED3.",USERNAME_TAKEN:"T\xEAn t\xE0i kho\u1EA3n n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u0103ng k\xFD, vui l\xF2ng ch\u1ECDn t\xEAn kh\xE1c.",USER_EXISTS:"T\xEAn t\xE0i kho\u1EA3n n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u0103ng k\xFD.",USER_NOT_FOUND:"T\xEAn t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng ch\xEDnh x\xE1c.",INVALID_CREDENTIALS:"T\xEAn t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng ch\xEDnh x\xE1c.",LOGIN_FAILED:"T\xEAn t\xE0i kho\u1EA3n ho\u1EB7c m\u1EADt kh\u1EA9u kh\xF4ng ch\xEDnh x\xE1c.",ALREADY_REGISTERED:"T\xE0i kho\u1EA3n n\xE0y \u0111\xE3 \u0111\u01B0\u1EE3c \u0111\u0103ng k\xFD tr\u01B0\u1EDBc \u0111\xF3.",NOT_REGISTERED:"T\xE0i kho\u1EA3n ch\u01B0a \u0111\u01B0\u1EE3c \u0111\u0103ng k\xFD.",RATE_LIMIT:"Thao t\xE1c qu\xE1 nhanh. Vui l\xF2ng th\u1EED l\u1EA1i sau gi\xE2y l\xE1t.",SESSION_LIMIT:"M\xE1y ch\u1EE7 \u0111ang \u0111\u1EA7y phi\xEAn, vui l\xF2ng th\u1EED l\u1EA1i sau gi\xE2y l\xE1t.",IP_LIMIT:"\u0110\u1ECBa ch\u1EC9 m\u1EA1ng n\xE0y \u0111\xE3 c\xF3 qu\xE1 nhi\u1EC1u phi\xEAn ch\u01A1i c\xF9ng l\xFAc. H\xE3y \u0111\xF3ng b\u1EDBt c\u1EEDa s\u1ED5 game.",INVALID_NAME:"T\xEAn nh\xE2n v\u1EADt ch\u1EC9 g\u1ED3m ch\u1EEF v\xE0 s\u1ED1 (t\u1ED1i \u0111a 24 k\xFD t\u1EF1), kh\xF4ng gi\u1EA3 danh GM.",ACCOUNT_ONLINE:"T\xE0i kho\u1EA3n \u0111ang tr\u1EF1c tuy\u1EBFn \u1EDF n\u01A1i kh\xE1c. H\xE3y \u0111\u0103ng nh\u1EADp l\u1EA1i \u0111\u1EC3 tho\xE1t phi\xEAn \u0111\xF3.",ACCOUNT_ELSEWHERE:"T\xE0i kho\u1EA3n v\u1EEBa \u0111\u01B0\u1EE3c \u0111\u0103ng nh\u1EADp \u1EDF n\u01A1i kh\xE1c. H\xE3y \u0111\u0103ng nh\u1EADp l\u1EA1i.",LOGIN_REQUIRED:"Phi\xEAn ch\u01A1i \u0111\xE3 k\u1EBFt th\xFAc. H\xE3y \u0111\u0103ng nh\u1EADp l\u1EA1i.",ACCOUNTS_DISABLED:'M\xE1y ch\u1EE7 n\xE0y ch\u01B0a m\u1EDF t\xE0i kho\u1EA3n. H\xE3y b\u1EA5m "Ch\u01A1i ngay".'},g=[{id:0,label:"Nam ti\xEAu chu\u1EA9n",desc:"Ki\u1EBFm kh\xE1ch ch\xEDnh ph\xE1i, v\xF3c d\xE1ng c\xE2n \u0111\u1ED1i",icon:"\u2694\uFE0F"},{id:1,label:"Nam kh\xF4i ng\xF4",desc:"Chi\u1EBFn t\u01B0\u1EDBng uy d\u0169ng, th\xE2n th\u1EE7 v\u1EA1m v\u1EE1",icon:"\u{1F6E1}\uFE0F"},{id:2,label:"N\u1EEF g\u1EE3i c\u1EA3m",desc:"Hi\u1EC7p n\u1EEF thanh tao, d\xE1ng ng\u1ECDc th\u01B0\u1EDBt tha",icon:"\u{1F338}"},{id:3,label:"Ki\u1EC1u n\u1EEF",desc:"Ti\u1EC3u th\u01B0 lanh l\u1EE3i, th\xE2n ph\xE1p nh\u1EB9 nh\xE0ng",icon:"\u{1F33A}"}],u=r=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,d={user:u('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),lock:u('<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),eye:u('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),pen:u('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>'),sword:u('<path d="M14 4h6v6L9 21l-6-6z"/><path d="M5 13l6 6"/>'),plus:u('<path d="M12 5v14M5 12h14"/>'),trash:u('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),undo:u('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>')},m=["\u6807\u51C6\u7537\u4E3B\u89D2","\u9B41\u68A7\u7537\u4E3B\u89D2","\u6027\u611F\u5973\u4E3B\u89D2","\u5A07\u5C0F\u5973\u4E3B\u89D2"],S=r=>{let t=Number(r);return Number.isInteger(t)&&t>=0&&t<m.length?Promise.resolve(`/assets/ui/brand/look-${t}.webp`):import("./c-ALHBFZHC.js").then(e=>e.characterPicture({look:{type:m[r]||m[0],head:0,body:0,lower:0}})).catch(()=>"")},f=class{constructor({request:t,onAuthenticated:e,onGuestPlay:s}){this.request=t,this.onAuthenticated=e,this.onGuestPlay=s,this.container=null,this.mode="login",this.init()}init(){if(document.getElementById("auth-portal")){this.container=document.getElementById("auth-portal");return}let t=document.createElement("div");t.id="auth-portal",t.className="auth-portal-overlay",t.hidden=!0,t.innerHTML=`
      <div class="ls-start">
        <div class="cs-topleft">
          <div class="cs-age"><span class="cs-age-badge">18<sup>+</sup></span><p>Ch\u01A1i qu\xE1 180 ph\xFAt m\u1ED9t ng\xE0y s\u1EBD \u1EA3nh h\u01B0\u1EDFng x\u1EA5u \u0111\u1EBFn s\u1EE9c kh\u1ECFe</p></div>
          <button type="button" class="cs-round-btn" id="ls-exit" title="Tho\xE1t">
            <span class="cs-round-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7.5H15a4.5 4.5 0 0 1 0 9h-4" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M10 3.5 5.5 7.5 10 11.5Z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg></span>
            <span class="cs-round-label">Tho\xE1t</span>
          </button>
        </div>
        <h1 class="ls-logo">
          <img class="game-wordmark" src="/assets/ui/brand/hiep-khach-truyen-ky.webp"
            srcset="/assets/ui/brand/hiep-khach-truyen-ky-small.webp 480w, /assets/ui/brand/hiep-khach-truyen-ky.webp 960w"
            sizes="(max-width: 760px) 92vw, 560px" width="960" height="417"
            alt="Hi\u1EC7p Kh\xE1ch Truy\u1EC1n K\u1EF3" draggable="false" fetchpriority="high">
        </h1>
        <div class="ls-bottom">
          <div class="ls-server">
            <i class="ls-dot"></i>
            <span class="ls-server-name" id="ls-server-name">M\xE1y ch\u1EE7 S1</span>
            <button type="button" class="ls-server-change" id="ls-server-change">\u0110\u1ED5i m\xE1y ch\u1EE7</button>
          </div>
          <button type="button" class="cs-gold ls-login" id="ls-login">\u0110\u0103ng nh\u1EADp</button>
          <p class="ls-note" id="ls-note" hidden></p>
        </div>
      </div>

      <div class="auth-card" data-mode="login">
        <button type="button" class="auth-close" id="auth-close" aria-label="\u0110\xF3ng" title="\u0110\xF3ng">\xD7</button>
        <div class="auth-ornament top-left"></div>
        <div class="auth-ornament top-right"></div>
        <div class="auth-ornament bottom-left"></div>
        <div class="auth-ornament bottom-right"></div>

        <div class="auth-tabs" role="tablist">
          <button type="button" class="auth-tab active" data-tab="login">\u0110\u0103ng nh\u1EADp</button>
          <button type="button" class="auth-tab" data-tab="register">\u0110\u0103ng k\xFD</button>
        </div>

        <div id="auth-alert" class="auth-alert" hidden></div>

        <!-- FORM \u0110\u0102NG NH\u1EACP -->
        <form id="form-login" class="auth-form" autocomplete="on">
          <div class="auth-field">
            <label for="login-username">T\xEAn t\xE0i kho\u1EA3n</label>
            <div class="input-wrap">
              <span class="field-icon">${d.user}</span>
              <input id="login-username" name="username" type="text" autocomplete="username" spellcheck="false"
                maxlength="32" placeholder="Nh\u1EADp t\xEAn t\xE0i kho\u1EA3n" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="login-password">M\u1EADt kh\u1EA9u</label>
            <div class="input-wrap">
              <span class="field-icon">${d.lock}</span>
              <input id="login-password" name="password" type="password" autocomplete="current-password"
                maxlength="128" placeholder="Nh\u1EADp m\u1EADt kh\u1EA9u" required>
              <button type="button" class="pw-eye" data-eye="login-password" aria-label="Hi\u1EC7n m\u1EADt kh\u1EA9u" title="Hi\u1EC7n m\u1EADt kh\u1EA9u">${d.eye}</button>
            </div>
          </div>

          <div class="auth-row-options">
            <label class="checkbox-label">
              <input type="checkbox" id="login-remember" checked>
              <span>Ghi nh\u1EDB t\xE0i kho\u1EA3n</span>
            </label>
          </div>

          <button type="submit" class="auth-btn-submit primary">
            <span>V\xE0o giang h\u1ED3</span>
          </button>

          <div class="auth-or"><span>ho\u1EB7c</span></div>
          <div class="auth-quick-play">
            <button type="button" id="btn-guest-play" class="auth-btn-secondary">
              ${d.sword}<span>Ch\u01A1i ngay, kh\xF4ng c\u1EA7n t\xE0i kho\u1EA3n</span>
            </button>
          </div>
        </form>

        <!-- FORM \u0110\u0102NG K\xDD -->
        <form id="form-register" class="auth-form" autocomplete="off" hidden>
          <div class="auth-field">
            <label for="reg-username">T\xEAn t\xE0i kho\u1EA3n m\u1EDBi</label>
            <div class="input-wrap">
              <span class="field-icon">${d.user}</span>
              <input id="reg-username" name="username" type="text" autocomplete="off" spellcheck="false"
                maxlength="32" placeholder="3\u201332 k\xFD t\u1EF1: a-z, 0-9, . ho\u1EB7c _" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-password">M\u1EADt kh\u1EA9u</label>
            <div class="input-wrap">
              <span class="field-icon">${d.lock}</span>
              <input id="reg-password" name="password" type="password" autocomplete="new-password"
                maxlength="128" placeholder="T\u1ED1i thi\u1EC3u 8 k\xFD t\u1EF1" required>
              <button type="button" class="pw-eye" data-eye="reg-password" aria-label="Hi\u1EC7n m\u1EADt kh\u1EA9u" title="Hi\u1EC7n m\u1EADt kh\u1EA9u">${d.eye}</button>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-password-confirm">Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u</label>
            <div class="input-wrap">
              <span class="field-icon">${d.lock}</span>
              <input id="reg-password-confirm" name="passwordConfirm" type="password" autocomplete="new-password"
                maxlength="128" placeholder="Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u" required>
            </div>
          </div>

          <div class="auth-field">
            <label for="reg-charname">T\xEAn nh\xE2n v\u1EADt <small>(kh\xF4ng b\u1EAFt bu\u1ED9c)</small></label>
            <div class="input-wrap">
              <span class="field-icon">${d.pen}</span>
              <input id="reg-charname" name="charName" type="text" autocomplete="off" spellcheck="false"
                maxlength="24" placeholder="\u0110\u1EC3 tr\u1ED1ng s\u1EBD l\u1EA5y theo t\xEAn t\xE0i kho\u1EA3n">
            </div>
          </div>

          <div class="auth-field auth-field-looks">
            <label>D\xE1ng nh\xE2n v\u1EADt</label>
            <div class="auth-look-grid" role="radiogroup" aria-label="D\xE1ng nh\xE2n v\u1EADt">
              ${g.map(e=>`
                <label class="look-choice-card ${e.id===0?"selected":""}" title="${e.label}: ${e.desc}">
                  <input type="radio" name="reg-look" value="${e.id}" ${e.id===0?"checked":""}>
                  <span class="look-pic"><img alt="" draggable="false" data-look="${e.id}" hidden></span>
                  <span class="look-title">${e.label}</span>
                </label>
              `).join("")}
            </div>
            <p class="look-desc-line"><b>${g[0].label}</b> \xB7 ${g[0].desc}</p>
          </div>

          <button type="submit" class="auth-btn-submit primary">
            <span>T\u1EA1o t\xE0i kho\u1EA3n v\xE0 v\xE0o game</span>
          </button>
        </form>

        <div class="auth-footer auth-server">
          <i class="ls-dot"></i><b class="auth-server-name">M\xE1y ch\u1EE7 S1</b><span class="auth-server-online"></span>
        </div>
      </div>
    `,document.body.appendChild(t),this.container=t,this.bindEvents(),this.loadSavedUsername()}openCard(t=!0){this.container.classList.toggle("show-card",t),t&&matchMedia("(pointer:fine)").matches?setTimeout(()=>this.container.querySelector(this.mode==="register"?"#reg-username":"#login-username")?.focus({preventScroll:!0}),50):this.clearAlert()}startNote(t){let e=this.container.querySelector("#ls-note");e.textContent=t,e.hidden=!1,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>{e.hidden=!0},3e3)}bindStart(){let t=this.container;t.querySelector("#ls-login").addEventListener("click",()=>this.openCard(!0)),t.querySelector("#auth-close").addEventListener("click",()=>this.openCard(!1)),t.addEventListener("click",e=>{e.target===t&&t.classList.contains("show-card")&&this.openCard(!1)}),t.addEventListener("keydown",e=>{e.key==="Escape"&&t.classList.contains("show-card")&&this.openCard(!1)}),t.querySelector("#ls-server-change").addEventListener("click",()=>this.startNote("Hi\u1EC7n ch\u1EC9 c\xF3 m\u1ED9t m\xE1y ch\u1EE7.")),t.querySelector("#ls-exit").addEventListener("click",()=>{if(t.classList.contains("show-card"))return this.openCard(!1);window.close(),setTimeout(()=>this.startNote("H\xE3y \u0111\xF3ng th\u1EBB tr\xECnh duy\u1EC7t \u0111\u1EC3 tho\xE1t game."),150)}),fetch("/api/health").then(e=>e.json()).then(e=>{let s=Number(e?.online)>0?` \xB7 ${e.online} ng\u01B0\u1EDDi \u0111ang ch\u01A1i`:"";t.querySelector("#ls-server-name").textContent="M\xE1y ch\u1EE7 S1"+s;let o=t.querySelector(".auth-server-online");o&&(o.textContent=s)}).catch(()=>{})}bindEvents(){this.bindStart(),this.container.querySelectorAll(".auth-tab").forEach(n=>{n.addEventListener("click",()=>{let a=n.dataset.tab;this.switchMode(a)})});let e=this.container.querySelectorAll(".look-choice-card"),s=this.container.querySelector(".look-desc-line");e.forEach(n=>{n.addEventListener("click",()=>{e.forEach(l=>l.classList.remove("selected")),n.classList.add("selected");let a=g[Number(n.querySelector("input")?.value)||0];s&&a&&(s.innerHTML=`<b>${a.label}</b> \xB7 ${a.desc}`)})}),this.container.querySelectorAll(".pw-eye").forEach(n=>n.addEventListener("click",()=>{let a=this.container.querySelector("#"+n.dataset.eye);if(!a)return;let l=a.type==="password";a.type=l?"text":"password",n.classList.toggle("on",l),n.setAttribute("aria-label",l?"\u1EA8n m\u1EADt kh\u1EA9u":"Hi\u1EC7n m\u1EADt kh\u1EA9u"),n.title=n.getAttribute("aria-label")})),this.container.querySelector("#form-login").addEventListener("submit",async n=>{n.preventDefault(),await this.handleLogin()}),this.container.querySelector("#form-register").addEventListener("submit",async n=>{n.preventDefault(),await this.handleRegister()});let c=this.container.querySelector("#btn-guest-play");c&&c.addEventListener("click",async()=>{this.onGuestPlay?await this.onGuestPlay():await this.handleGuestPlay()})}loadSavedUsername(){try{let t=localStorage.getItem("jx2_saved_user");if(t){let e=this.container.querySelector("#login-username");e&&(e.value=t)}}catch{}}switchMode(t){this.mode=t,this.clearAlert(),this.container.querySelector(".auth-card")?.setAttribute("data-mode",t),this.container.querySelectorAll(".auth-tab").forEach(i=>i.classList.toggle("active",i.dataset.tab===t));let s=this.container.querySelector("#form-login"),o=this.container.querySelector("#form-register");t==="login"?(s.hidden=!1,o.hidden=!0,this.container.querySelector("#login-username")?.focus()):(s.hidden=!0,o.hidden=!1,this.container.querySelector("#reg-username")?.focus(),this.drawLooks())}drawLooks(){this.looksDrawn||(this.looksDrawn=!0,this.container.querySelectorAll(".look-pic img[data-look]").forEach(t=>S(Number(t.dataset.look)).then(e=>{e&&(t.src=e,t.hidden=!1)})))}showAlert(t,e="error"){let s=this.container.querySelector("#auth-alert");s.textContent=t,s.className=`auth-alert ${e}`,s.hidden=!1}clearAlert(){let t=this.container.querySelector("#auth-alert");t.hidden=!0,t.textContent=""}async handleLogin(){this.clearAlert();let t=this.container.querySelector("#login-username").value.trim().toLowerCase(),e=this.container.querySelector("#login-password").value,s=this.container.querySelector("#login-remember").checked;if(!t)return this.showAlert(h.USERNAME_REQUIRED);if(!e)return this.showAlert(h.PASSWORD_REQUIRED);let o=this.container.querySelector('#form-login button[type="submit"]');o.disabled=!0,o.classList.add("loading");try{if(await this.request("/api/account/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:t,password:e})}),s)try{localStorage.setItem("jx2_saved_user",t)}catch{}else try{localStorage.removeItem("jx2_saved_user")}catch{}this.showAlert("\u0110\u0103ng nh\u1EADp th\xE0nh c\xF4ng! \u0110ang chuy\u1EC3n v\xE0o s\u1EA3nh giang h\u1ED3...","success"),this.onAuthenticated?await this.onAuthenticated({username:t}):location.reload()}catch(i){o.disabled=!1,o.classList.remove("loading");let c=h[i.message]||i.message||"\u0110\u0103ng nh\u1EADp kh\xF4ng th\xE0nh c\xF4ng.";this.showAlert(c)}}async handleRegister(){this.clearAlert();let t=this.container.querySelector("#reg-username").value.trim().toLowerCase(),e=this.container.querySelector("#reg-password").value,s=this.container.querySelector("#reg-password-confirm").value,o=this.container.querySelector("#reg-charname").value.trim()||t,i=this.container.querySelector('input[name="reg-look"]:checked'),c=Number(i?.value||0);if(!t)return this.showAlert(h.USERNAME_REQUIRED);if(!/^[a-z0-9_.]{3,32}$/.test(t))return this.showAlert(h.INVALID_USERNAME);if(!e)return this.showAlert(h.PASSWORD_REQUIRED);if(e.length<8)return this.showAlert(h.WEAK_PASSWORD);if(e!==s)return this.showAlert(h.PASSWORD_MISMATCH);let n=this.container.querySelector('#form-register button[type="submit"]');n.disabled=!0,n.classList.add("loading");try{let a=await this.request("/api/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:o,look:c})});await this.request("/api/account/register",{method:"POST",headers:{"Content-Type":"application/json","x-jx2-csrf":a.csrf},body:JSON.stringify({username:t,password:e})}),this.showAlert("\u0110\u0103ng k\xFD th\xE0nh c\xF4ng! \u0110ang chuy\u1EC3n v\xE0o giang h\u1ED3...","success");try{localStorage.setItem("jx2_saved_user",t)}catch{}this.onAuthenticated?await this.onAuthenticated({username:t}):location.reload()}catch(a){n.disabled=!1,n.classList.remove("loading");let l=h[a.message]||a.message||"\u0110\u0103ng k\xFD kh\xF4ng th\xE0nh c\xF4ng.";this.showAlert(l)}}async handleGuestPlay(){this.clearAlert();let t="L\xE3ngT\u1EED_"+Math.floor(1e3+Math.random()*9e3);try{await this.request("/api/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:t,look:0})}),this.showAlert("\u0110ang v\xE0o game v\u1EDBi t\u01B0 c\xE1ch hi\u1EC7p kh\xE1ch...","success"),this.onAuthenticated?await this.onAuthenticated({guest:!0}):location.reload()}catch(e){let s=h[e.message]||e.message||"Kh\xF4ng th\u1EC3 t\u1EA1o phi\xEAn kh\xE1ch.";this.showAlert(s)}}show(){this.container||this.init(),this.container.hidden=!1,this.openCard(!0)}hide(){this.container&&(this.container.hidden=!0)}};export{v as a,k as b,w as c,E as d,h as e,g as f,d as g,m as h,S as i,f as j};
