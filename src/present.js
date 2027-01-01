/* ===== v4.10 Present mode (smart boards): one screen at a time, big Back / Next, a Jump pop-up, and Explore & Explain as 5 simple steps ===== */
(function(){
  if(typeof HUB==="undefined"||!HUB.teacher)return;
  const D=document,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
  const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function mode(){try{return localStorage.getItem("lots-present")||"auto"}catch(e){return "auto"}}
  function enabled(){const m=mode();return m==="on"||(m==="auto"&&D.documentElement.classList.contains("is-board"))}
  function apply(){D.documentElement.classList.toggle("pres-on",enabled())}
  apply();
  window.HUBPRESENT={mode,setMode(m){try{localStorage.setItem("lots-present",m)}catch(e){}apply();inject()},open:()=>open()};

  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const stageBtns=()=>$$(".x4hdr .stg");
  const stageName=b=>b.textContent.replace(/^\d+/,"").trim();
  const curStage=()=>{const b=$(".x4hdr .stg[aria-selected=true]");return b?b.dataset.t:null};
  async function showStage(t){const b=$('.x4hdr .stg[data-t="'+t+'"]');if(!b)return;if(b.getAttribute("aria-selected")!=="true"){b.click();await wait(120)}}

  /* what the steps of the stage on screen are */
  const EE=[["x4-conn","Recall","Connect to what you know"],["x4-hook","Wonder","The big question"],["x4-explore","Explore","Find out"],["PARTS","Learn",""],["x4-summary","Sum up","Back to the big question"]];
  function collect(t,label){
    const out=[];
    if($(".x4main")){
      EE.forEach(([id,short,sub])=>{
        if(id==="PARTS"){const tabs=$$("#x4tabs [data-x4part]");const n=tabs.length||1;
          for(let k=0;k<n;k++){const ttl=tabs[k]?(tabs[k].getAttribute("title")||""):"";out.push({t,stage:label,kind:"part",id:"x4-explain",k,short:"Learn",name:"Question "+(k+1)+" of "+n,sub:ttl+(/Ext/.test(tabs[k]?tabs[k].textContent:"")?" (Extended)":"")})}return}
        const sec=D.getElementById(id);if(!sec)return;const cb=$('input[type=checkbox]',sec.querySelector(".x4sec-h")||sec);if(cb&&!cb.checked)return;
        out.push({t,stage:label,kind:"sec",id,short,name:short,sub})});
    }else{
      $$("main .slide").filter(s=>s.offsetParent!==null&&!s.closest("#pres")).forEach((s,i)=>{const p=$(".pill",s),h=$(".sl-title,h2,h3",s);
        out.push({t,stage:label,kind:"slide",i,short:(p?p.textContent:"").replace(/\s*\|.*$/,"").trim()||"Slide "+(i+1),name:(p?p.textContent:"Slide "+(i+1)).trim(),sub:h?h.textContent.trim():""})});
    }
    return out;
  }
  function locate(st){
    if(st.kind==="slide")return $$("main .slide").filter(s=>s.offsetParent!==null||s.closest("#pres"))[st.i]||null;
    return D.getElementById(st.id);
  }

  let P=null;  /* {steps, idx, node, ph, startStage} */
  /* the screen's content stays where it is in the page (so all its buttons keep working); a wrapper pins it full screen */
  function restore(){if(!P||!P.node)return;const w=P.ph;if(w&&w.parentNode){w.parentNode.insertBefore(P.node,w);w.remove()}P.node.classList.remove("pres-node");P.node.style.zoom="";P.node.style.width="";P.node=null;P.ph=null}
  async function go(i){
    if(!P)return;i=Math.max(0,Math.min(P.steps.length-1,i));const st=P.steps[i];
    restore();await showStage(st.t);
    if(st.kind==="part"){const b=$('#x4tabs [data-x4part="'+st.k+'"]');if(b&&b.getAttribute("aria-pressed")!=="true"){b.click();await wait(60)}}
    const n=locate(st);P.idx=i;
    const slot=$("#pres .pr-slot");slot.innerHTML=n?"":'<p class="mute">This part is not available.</p>';
    if(n){const w=D.createElement("div");w.className="pres-wrap";n.parentNode.insertBefore(w,n);w.appendChild(n);P.ph=w;P.node=n;n.classList.add("pres-node");w.scrollTop=0}
    draw();bars();fit();
  }
  function bars(){const t=$("#pres .pr-top"),b=$("#pres .pr-bot");if(t)D.documentElement.style.setProperty("--prtop",t.offsetHeight+"px");if(b)D.documentElement.style.setProperty("--prbot",b.offsetHeight+"px")}
  /* make the screen's content fill the space: grow it (zoom) until it just fits the height */
  function fit(){
    if(!P||!P.node||!P.ph)return;const body=P.ph,slot=P.node;
    const W=body.clientWidth-8,H=body.clientHeight-8;
    const h=z=>{slot.style.zoom=z;slot.style.width=(W/z)+"px";return slot.scrollHeight*z};
    if(h(.8)>=H){h(.8);return}
    let lo=.8,hi=2.2;for(let i=0;i<7;i++){const m=(lo+hi)/2;if(h(m)<=H)lo=m;else hi=m}
    h(lo);
  }
  let rz=0;addEventListener("resize",()=>{if(!P)return;clearTimeout(rz);rz=setTimeout(fit,150)});
  function draw(){
    const st=P.steps[P.idx],inStage=P.steps.filter(s=>s.t===st.t),pos=inStage.indexOf(st);
    $("#pres .pr-stages").innerHTML=P.stages.map(s=>`<button type="button" class="pr-stg" data-go="${P.steps.findIndex(x=>x.t===s.t)}" aria-current="${s.t===st.t}">${esc(s.label)}</button>`).join("");
    $("#pres .pr-where").innerHTML=`<b>${esc(st.stage)}</b> · ${esc(st.kind==="part"?"Learn · "+st.name:st.name)}${st.sub&&st.kind!=="slide"?` · <span>${esc(st.sub)}</span>`:""}`;
    $("#pres .pr-dots").innerHTML=inStage.map((s,k)=>`<button type="button" class="pr-dot" data-go="${P.steps.indexOf(s)}" aria-current="${k===pos}" title="${esc(s.name)}"><span>${esc(s.kind==="part"?"Q"+(s.k+1):s.short)}</span></button>`).join("");
    const prev=P.steps[P.idx-1],next=P.steps[P.idx+1];
    const bk=$("#pres .pr-back"),nx=$("#pres .pr-next");
    bk.disabled=!prev;nx.innerHTML=next?(next.t!==st.t?"Next: "+esc(next.stage)+" ▶":"Next ▶"):"Finish ✓";
    bk.innerHTML="◀ Back";
  }
  function jump(){
    const j=$("#pres .pr-jump");if(!j.hidden){j.hidden=true;return}
    j.innerHTML=`<div class="pr-jcard"><div class="pr-jh"><b>Go to</b><button type="button" class="btn" data-jx>✕ Close</button></div>`+P.stages.map(s=>`<div class="pr-jst"><h3>${esc(s.label)}</h3><div class="pr-jgrid">${P.steps.map((x,i)=>[x,i]).filter(([x])=>x.t===s.t).map(([x,i])=>`<button type="button" class="pr-jb" data-go="${i}" aria-current="${i===P.idx}"><b>${esc(x.kind==="part"?"Learn · "+x.name:x.name)}</b>${x.sub?`<span>${esc(x.sub)}</span>`:""}</button>`).join("")}</div></div>`).join("")+`</div>`;
    j.hidden=false;
  }
  async function open(){
    if(P)return;const start=curStage();if(!start)return;
    const ov=D.createElement("div");ov.id="pres";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Present lesson");
    const title=($(".deck-hero h1")||{}).textContent||"";
    ov.innerHTML=`<div class="pr-top"><div class="pr-head"><div class="pr-title">${esc(title)}</div><div class="pr-where"></div></div><div class="pr-stages"></div><button type="button" class="pr-x" title="Close (Esc)">✕ Close</button></div>
<div class="pr-body"><div class="pr-slot"><p class="mute">Getting the lesson ready…</p></div></div>
<div class="pr-bot"><button type="button" class="pr-back pr-big">◀ Back</button><div class="pr-dots"></div><button type="button" class="pr-jbtn pr-big">☰ Jump</button><button type="button" class="pr-next pr-big pri">Next ▶</button></div><div class="pr-jump" hidden></div>`;
    D.body.appendChild(ov);D.documentElement.classList.add("presenting");
    try{const el=D.documentElement;const rf=el.requestFullscreen||el.webkitRequestFullscreen;if(rf&&!(D.fullscreenElement||D.webkitFullscreenElement)){const r=rf.call(el);P_FS=true;if(r&&r.catch)r.catch(()=>{P_FS=false})}}catch(e){}
    P={steps:[],idx:0,node:null,ph:null,start,stages:[]};
    const stages=stageBtns().map(b=>({t:b.dataset.t,label:stageName(b)}));P.stages=stages;
    for(const s of stages){await showStage(s.t);P.steps.push(...collect(s.t,s.label))}
    const first=P.steps.findIndex(s=>s.t===start);
    ov.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){$("#pres .pr-jump").hidden=true;go(+g.dataset.go);return}
      if(e.target.closest(".pr-x")||e.target.closest("[data-jx]")&&false)close();
      if(e.target.closest("[data-jx]")){$("#pres .pr-jump").hidden=true}
      if(e.target.closest(".pr-back"))go(P.idx-1);
      if(e.target.closest(".pr-next")){if(P.idx>=P.steps.length-1)close();else go(P.idx+1)}
      if(e.target.closest(".pr-jbtn"))jump();
      });
    D.addEventListener("click",e=>{if(P&&P.ph&&P.ph.contains(e.target)){setTimeout(fit,80);setTimeout(fit,450)}});
    await go(first<0?0:first);
  }
  let P_FS=false;
  function close(){if(!P)return;if(P_FS){P_FS=false;try{const x=D.exitFullscreen||D.webkitExitFullscreen;if((D.fullscreenElement||D.webkitFullscreenElement)&&x)x.call(D)}catch(e){}}restore();const ov=$("#pres");if(ov)ov.remove();D.documentElement.classList.remove("presenting");P=null}
  D.addEventListener("keydown",e=>{if(!P)return;if(/INPUT|TEXTAREA|SELECT/.test((e.target.tagName||""))&&e.key!=="Escape")return;
    if(e.key==="Escape"){const j=$("#pres .pr-jump");if(j&&!j.hidden)j.hidden=true;else close();e.preventDefault()}
    else if(e.key==="ArrowRight"||e.key==="PageDown"){go(P.idx+1);e.preventDefault()}
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){go(P.idx-1);e.preventDefault()}},true);
  addEventListener("hashchange",()=>{if(P)close()});

  /* the ▶ Present button beside the lesson tabs */
  function inject(){
    const h=$(".x4hdr .hdr-1");const b=$("#presbtn");
    if(!enabled()){if(b)b.remove();return}
    if(h&&!b){const x=D.createElement("button");x.type="button";x.id="presbtn";x.className="btn pri";x.innerHTML="▶ Present";x.title="Show the lesson one screen at a time";x.onclick=()=>open();h.appendChild(x)}
  }
  let q=0;new MutationObserver(()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;inject()})}).observe(D.body,{childList:true,subtree:true});
  inject();
})();
