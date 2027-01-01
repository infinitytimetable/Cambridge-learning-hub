/* ===== Side menu (like Google Classroom): the header becomes a left menu with icons; tools sit under the sections ===== */
(function(){
  const S='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
  const P={
    home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    papers:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>',
    plan:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 13h5M7 17h8"/>',
    assess:'<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/><path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="m8.5 13 2.5 2.5L16 11"/>',
    overview:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"/>',
    studypack:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    library:'<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/><path d="M8 7h7"/>',
    practicals:'<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3"/><path d="M7.5 15h9"/>',
    sims:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
    ibl:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5"/>',
    progress:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    games:'<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r=".8" fill="currentColor"/><circle cx="17.5" cy="13.5" r=".8" fill="currentColor"/>',
    jokes:'<circle cx="12" cy="12" r="9"/><path d="M8 14.5s1.5 2 4 2 4-2 4-2"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',
    pjbtn:'<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    dspbtn:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    theme:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    setbtn:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    toolbtn:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8V21h3.2l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    tabbtn:'<path d="M4 6h16M4 12h10M4 18h16"/><path d="m18 10-2 2 2 2"/>',
    fsbtn:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    instbtn:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    sw:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    tmbtn:'<path d="M2 8l10-5 10 5-10 5z"/><path d="M6 10.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/>',
    ttbtn:'<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-6h6v6"/><path d="M3 21h18"/>',
    dot:'<circle cx="12" cy="12" r="3"/>'
  };
  const icon=k=>S+(P[k]||P.dot)+'</svg>';
  function deco(el,k){
    if(el.querySelector(":scope > .ico"))return;
    const txt=el.textContent.replace(/^[\s⤓☰✕]+/,"").trim();
    el.innerHTML=icon(k)+'<span class="lbl">'+txt.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</span>';
    el.title=txt;
  }
  let busy=false;
  function run(){
    if(busy)return;busy=true;
    try{
      const h=document.querySelector("header.top");if(!h)return;
      h.querySelectorAll(".nav a[data-k]").forEach(a=>deco(a,a.dataset.k));
      h.querySelectorAll(".nav a[id]:not([data-k])").forEach(a=>deco(a,a.id));
      h.querySelectorAll(":scope > button.theme[id]").forEach(b=>{if(b.id!=="mnbtn")deco(b,b.id)});
      const t=document.getElementById("tabbtn");
      if(t){const mini=document.documentElement.classList.contains("side-mini");const l=t.querySelector(".lbl");const want=mini?"Expand menu":"Collapse menu";if(l&&l.textContent!==want){l.textContent=want;t.title=want}}
      if(!h.querySelector(".side-sep")){const n=h.querySelector(".nav");if(n){const s=document.createElement("div");s.className="side-sep";s.setAttribute("aria-hidden","true");n.after(s)}}
    }finally{busy=false}
  }
  /* the collapse button keeps its old job (Hide tabs) but now folds the menu to icons */
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#tabbtn");if(!b)return;
    setTimeout(()=>{const on=document.body.classList.contains("tabs-hidden");document.documentElement.classList.toggle("side-mini",on);run()},0)},true);
  function sideToggle(hide){const d=document.documentElement;if(hide===undefined)hide=!d.classList.contains("side-hide");d.classList.toggle("side-hide",hide);try{localStorage.setItem("hubside",hide?"hide":"")}catch(e){}
    const a=document.getElementById("sbtog"),b=document.getElementById("sbopen");[a,b].forEach(x=>{if(x){x.setAttribute("aria-expanded",String(!hide));x.title=hide?"Show the menu":"Hide the menu"}});setTimeout(()=>dispatchEvent(new Event("resize")),220)}
  function burger(h){
    const svg=S+'<path d="M4 6h16M4 12h16M4 18h16"/></svg>';
    if(!document.getElementById("sbtog")){const t=document.createElement("button");t.type="button";t.id="sbtog";t.className="sb-burger";t.setAttribute("aria-label","Show or hide the menu");t.innerHTML=svg;t.onclick=()=>sideToggle(true);h.insertBefore(t,h.firstChild)}
    if(!document.getElementById("sbopen")){const o=document.createElement("button");o.type="button";o.id="sbopen";o.className="sb-burger";o.setAttribute("aria-label","Show the menu");o.innerHTML=svg;o.onclick=()=>sideToggle(false);document.body.appendChild(o)}
    sideToggle(document.documentElement.classList.contains("side-hide"));
  }
  window.HUBSIDE=sideToggle;
  function start(){
    try{if(typeof HUB!=="undefined"&&!HUB.teacher)document.documentElement.classList.add("learner")}catch(e){}
    const h=document.querySelector("header.top");if(!h)return;
    if(document.body.classList.contains("tabs-hidden"))document.documentElement.classList.add("side-mini");
    burger(h);run();new MutationObserver(()=>run()).observe(h,{childList:true,subtree:true,characterData:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(start,60));else setTimeout(start,60);
  window.HUBSHELL={run,icon};
})();
