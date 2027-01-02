/* ===== Simulations (master hub): toolkit, registry and page. Each simulation is registered with SIM(id,title,lessons,description,run) ===== */
const SIMS={};
function SIM(id,t,forL,d,run){SIMS[id]={id,t,for:forL,d,run}}
function simsFor(sub,no){return Object.values(SIMS).filter(s=>(s.for[sub]||[]).includes(String(no)))}
/* lighten (a>0) or darken (a<0) a #rrggbb colour */
function SH(h,a){const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=a<0?0:255,p=Math.abs(a);r=Math.round(r+(t-r)*p);g=Math.round(g+(t-g)*p);b=Math.round(b+(t-b)*p);return"#"+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
/* four control styles the teacher can choose from; the choice is saved on the device */
const SIMSTYLES=[["raised","Raised"],["glass","Glass"],["lab","Laboratory"],["soft","Soft"]];
function simStyle(){let v="";try{v=localStorage.getItem("simstyle")||""}catch(e){}if(!v)v=window.__simstyle||"";return SIMSTYLES.some(x=>x[0]===v)?v:"raised"}
function setSimStyle(v,D){window.__simstyle=v;try{localStorage.setItem("simstyle",v)}catch(e){}[document,D].forEach(d=>{if(!d)return;d.querySelectorAll("style[data-s3]").forEach(t=>{t.textContent=SIMCSS(t.dataset.s3)});d.querySelectorAll("select.s3sty").forEach(x=>{x.value=v})})}
const SIMSTYCSS={raised:()=>"",
glass:A=>{const K=SH(A,-.4),L=SH(A,.55),M=SH(A,.2);return `
.s3p{background:linear-gradient(160deg,${SH(A,.92)},${SH(A,.78)} 60%,${SH(A,.64)});border-color:${SH(A,.5)}}
.s3b{border-radius:22px;border-color:${K};background:linear-gradient(180deg,${L} 0%,${M} 46%,${SH(A,-.1)} 52%,${SH(A,.12)} 100%);box-shadow:inset 0 2px 2px rgba(255,255,255,.95),inset 0 -6px 9px rgba(255,255,255,.3),0 5px 10px rgba(16,24,40,.38)}
.s3b.lt{border-color:${SH(A,.45)};background:linear-gradient(180deg,#fff 0%,${SH(A,.95)} 46%,${SH(A,.82)} 52%,#fff 100%);box-shadow:inset 0 2px 2px #fff,0 5px 10px rgba(16,24,40,.26)}
.s3b:active,.s3b.lt:active{transform:translateY(2px);filter:brightness(.88);box-shadow:inset 0 4px 9px rgba(0,10,50,.5)}
.s3k{width:36px;height:36px;border-radius:50%;color:#fff;border-color:${K};background:radial-gradient(circle at 50% 16%,#fff 0%,${L} 30%,${M} 64%,${A} 100%);text-shadow:0 1px 2px rgba(0,10,50,.85);box-shadow:inset 0 2px 3px rgba(255,255,255,.9),0 4px 7px rgba(16,24,40,.4)}
.s3k:active{transform:translateY(2px);box-shadow:inset 0 3px 7px rgba(0,10,50,.55)}
.s3r{--h:15px}
.s3r::-webkit-slider-runnable-track{border-color:${SH(A,.3)};background:linear-gradient(180deg,rgba(0,0,0,.22),rgba(255,255,255,.35) 70%),linear-gradient(90deg,${A} var(--p),#dfe8f0 var(--p));box-shadow:inset 0 2px 4px rgba(20,35,50,.4),0 1px 0 #fff}
.s3r::-webkit-slider-thumb{width:30px;height:30px;margin-top:-10px;border-radius:50%;border-color:${K};background:radial-gradient(circle at 50% 18%,#fff 0%,${L} 30%,${M} 66%,${A} 100%);box-shadow:inset 0 -3px 5px rgba(255,255,255,.35),0 4px 7px rgba(16,24,40,.45)}
.s3r::-moz-range-track{border-color:${SH(A,.3)};background:linear-gradient(90deg,${A} var(--p),#dfe8f0 var(--p));box-shadow:inset 0 2px 4px rgba(20,35,50,.4)}
.s3r::-moz-range-thumb{width:28px;height:28px;border-radius:50%;border-color:${K};background:radial-gradient(circle at 50% 18%,#fff 0%,${L} 30%,${M} 66%,${A} 100%)}
.s3v{color:${K};background:linear-gradient(180deg,#fff,${SH(A,.86)});border-color:${SH(A,.5)};text-shadow:none;box-shadow:inset 0 2px 3px rgba(20,40,90,.28)}
.s3g{background:rgba(255,255,255,.55);box-shadow:inset 0 2px 3px rgba(40,70,120,.22),0 1px 0 #fff}
.s3l{border-radius:20px;border-color:${SH(A,.45)}}
`},
lab:()=>`
.s3p{background:linear-gradient(170deg,#56636e,#37424b 55%,#252e35);border-color:#171d22;box-shadow:inset 0 2px 1px rgba(255,255,255,.35),inset 0 -4px 6px rgba(0,0,0,.45),0 9px 18px rgba(0,0,0,.35)}
.s3p .s3t,.s3p .s3c{color:#eef3f6;text-shadow:0 1px 1px #000}
.s3g{color:#ffd27a;text-shadow:0 1px 1px #000;background:linear-gradient(180deg,#1d252b,#323d45);box-shadow:inset 0 2px 4px rgba(0,0,0,.7),0 1px 0 rgba(255,255,255,.2)}
.s3b{border-color:#7a4a05;background:linear-gradient(180deg,#ffd58a,#f0a020 50%,#c87a08);color:#2c1b02;text-shadow:0 1px 0 rgba(255,255,255,.5);box-shadow:inset 0 1px 0 #fff2cf,0 4px 0 #7a4a05,0 8px 11px rgba(0,0,0,.4)}
.s3b.lt{border-color:#4a565f;background:linear-gradient(180deg,#f2f5f7,#b9c4cc 50%,#8d9aa4);color:#1f2933;box-shadow:inset 0 1px 0 #fff,0 4px 0 #4a565f,0 8px 11px rgba(0,0,0,.35)}
.s3b:active{box-shadow:inset 0 3px 7px rgba(60,30,0,.6),0 0 0 #7a4a05;filter:brightness(.9)}
.s3b.lt:active{box-shadow:inset 0 3px 7px rgba(0,0,0,.5),0 0 0 #4a565f}
.s3k{border-color:#2a3238;box-shadow:inset 0 1px 0 #fff,0 3px 0 #1d252b,0 6px 8px rgba(0,0,0,.5)}
.s3k:active{box-shadow:inset 0 2px 5px rgba(0,0,0,.6),0 0 0 #1d252b}
.s3r::-webkit-slider-runnable-track{background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(255,255,255,.1)),linear-gradient(90deg,#f0a020 var(--p),#141a1e var(--p));border-color:#0c1013;box-shadow:inset 0 2px 5px #000,0 1px 0 rgba(255,255,255,.25)}
.s3r:active::-webkit-slider-thumb{box-shadow:0 1px 3px #000,0 0 0 5px rgba(240,160,32,.35)}
.s3r::-moz-range-track{background:linear-gradient(90deg,#f0a020 var(--p),#141a1e var(--p));border-color:#0c1013}
.s3v{color:#7dffb0;background:#07120c;border-color:#000;box-shadow:inset 0 2px 4px #000,0 1px 0 rgba(255,255,255,.25)}
.s3c input:checked{background:linear-gradient(180deg,#a86808,#f0a020);border-color:#3a2402}
.s3l{border-color:#2a3238;box-shadow:inset 0 1px 0 #fff,0 4px 0 #1d252b,0 7px 9px rgba(0,0,0,.4)}
.s3l.sp{color:#1f2933;border-color:#4a565f;box-shadow:inset 0 1px 0 #fff,0 4px 0 #4a565f,0 8px 11px rgba(0,0,0,.35)}
`,
soft:()=>`
.s3w{background:#e9eff5;border-color:#d5dee7}
.s3p{background:#e6ecf3;border-color:#dbe3ec;border-radius:24px;padding:16px;box-shadow:7px 7px 16px #b9c4d0,-5px -5px 12px #fff}
.s3g{background:none;box-shadow:none;color:#1b6a3e;padding-left:3px}
.s3b{border-color:#26854f;border-radius:17px;background:#24854f;text-shadow:none;box-shadow:4px 5px 10px #aab7c4,-3px -3px 8px #fff,inset 3px 3px 6px rgba(255,255,255,.4),inset -4px -4px 7px rgba(0,60,25,.32)}
.s3b.lt{background:#f1f5f9;border-color:#c9d4de;color:#1b6a3e;box-shadow:4px 5px 10px #aab7c4,-3px -3px 8px #fff,inset 2px 2px 4px #fff,inset -3px -3px 6px rgba(120,140,160,.28)}
.s3b:active{transform:none;box-shadow:inset 5px 5px 9px rgba(0,60,25,.55),inset -3px -3px 7px rgba(255,255,255,.35)}
.s3b.lt:active{box-shadow:inset 4px 4px 8px rgba(110,130,150,.5),inset -3px -3px 6px #fff}
.s3k{width:36px;height:36px;border-radius:50%;border-color:#c9d4de;background:#f1f5f9;color:#1b6a3e;box-shadow:3px 4px 8px #aab7c4,-3px -3px 7px #fff,inset 2px 2px 3px #fff,inset -2px -2px 4px rgba(120,140,160,.28)}
.s3k:active{transform:none;box-shadow:inset 3px 3px 6px rgba(110,130,150,.5),inset -2px -2px 4px #fff}
.s3r{--h:15px}
.s3r::-webkit-slider-runnable-track{height:14px;border-color:#b9c5d1;background:linear-gradient(90deg,#2f9e63 var(--p),#d6dfe8 var(--p));box-shadow:inset 3px 3px 5px rgba(60,80,100,.4),inset -2px -2px 4px rgba(255,255,255,.7)}
.s3r::-webkit-slider-thumb{width:30px;height:30px;margin-top:-9px;border-radius:50%;border-color:#b3c0cc;background:#f7fafc;box-shadow:3px 4px 8px rgba(60,80,100,.55),inset 2px 2px 3px #fff,inset -3px -3px 5px rgba(120,140,160,.35)}
.s3r:active::-webkit-slider-thumb{box-shadow:1px 1px 3px rgba(60,80,100,.6),0 0 0 6px rgba(47,158,99,.22)}
.s3r::-moz-range-track{border-color:#b9c5d1;background:linear-gradient(90deg,#2f9e63 var(--p),#d6dfe8 var(--p))}
.s3r::-moz-range-thumb{width:28px;height:28px;border-radius:50%;border-color:#b3c0cc;background:#f7fafc}
.s3v{color:#1b6a3e;background:#dde5ee;border-color:#cbd6e0;text-shadow:none;box-shadow:inset 3px 3px 5px #b9c5d1,inset -2px -2px 4px #fff}
.s3c input:checked{background:#2f9e63;border-color:#26854f}
.s3l{border-color:#c9d4de;border-radius:17px;box-shadow:4px 5px 10px #aab7c4,-3px -3px 8px #fff}
.s3l.sp{color:#1b6a3e}
`};
/* raised 3D look for the simulation controls: buttons, sliders, switches, lists and panels */
function SIMCSS(A){const L=SH(A,.34),K=SH(A,-.34),KK=SH(A,-.5),P=SH(A,.9);return `
.s3w{background:linear-gradient(160deg,#fff 0%,#eef2f6 55%,#dfe6ed 100%);box-shadow:inset 0 1px 0 #fff,inset 0 -2px 0 rgba(120,140,160,.28),0 2px 3px rgba(16,24,40,.12),0 10px 22px rgba(16,24,40,.16);border:1px solid #c9d3dd;border-radius:18px}
.s3s{padding:7px;border-radius:16px;background:linear-gradient(145deg,#c3cdd7,#f4f7fa 45%,#aab7c4);box-shadow:inset 0 1px 1px rgba(255,255,255,.95),0 3px 8px rgba(16,24,40,.2)}
.s3s canvas{border-radius:10px!important;border:1px solid #8d9cab!important;box-shadow:0 0 0 1px rgba(255,255,255,.65)}
.s3p{background:linear-gradient(165deg,#fdfefe 0%,#e9eef3 60%,#d6dfe7 100%);border:1px solid #bcc8d3;border-radius:16px;padding:14px 13px;box-shadow:inset 0 2px 1px #fff,inset 0 -3px 4px rgba(110,130,150,.22),0 2px 2px rgba(16,24,40,.12),0 8px 16px rgba(16,24,40,.16)}
.s3g{display:block;font-weight:700;font-size:12.5px;letter-spacing:.04em;text-transform:uppercase;color:${K};text-shadow:0 1px 0 #fff;padding:5px 10px;margin:3px -3px 0;border-radius:9px;background:linear-gradient(180deg,#d3dce5,#eaf0f5);box-shadow:inset 0 2px 3px rgba(60,80,100,.25),0 1px 0 #fff}
.s3b{font:inherit;font-weight:700;padding:7px 14px;border-radius:12px;cursor:pointer;min-height:40px;display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1.1;position:relative;color:#fff;border:1px solid ${K};background:linear-gradient(180deg,${L} 0%,${A} 48%,${SH(A,-.14)} 100%);text-shadow:0 1px 1px rgba(0,0,0,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -2px 3px rgba(0,0,0,.14),0 4px 0 ${KK},0 7px 10px rgba(16,24,40,.28);transform:translateY(0);transition:transform .07s,box-shadow .07s,filter .15s;margin-bottom:4px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.s3b.lt{color:${K};border-color:#aebbc8;background:linear-gradient(180deg,#fff 0%,#f1f5f8 50%,#dbe3ea 100%);text-shadow:0 1px 0 #fff;box-shadow:inset 0 1px 0 #fff,inset 0 -2px 3px rgba(90,110,130,.16),0 4px 0 #96a5b3,0 7px 10px rgba(16,24,40,.2)}
.s3b.sm{min-height:34px;padding:5px 12px}
.s3b:hover{filter:brightness(1.05)}
.s3b:active{transform:translateY(4px);box-shadow:inset 0 2px 5px rgba(0,0,0,.3),0 0 0 ${KK},0 1px 2px rgba(16,24,40,.3)}
.s3b.lt:active{box-shadow:inset 0 2px 5px rgba(60,80,100,.35),0 0 0 #96a5b3,0 1px 2px rgba(16,24,40,.2)}
.s3b:focus-visible,.s3k:focus-visible,.s3l:focus-visible,.s3c input:focus-visible,.s3r:focus-visible{outline:3px solid ${L};outline-offset:2px}
.s3t{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:600;text-shadow:0 1px 0 #fff}
.s3v{flex:none;min-width:46px;text-align:center;padding:2px 9px;border-radius:8px;font-size:14px;color:#d9fbe9;background:linear-gradient(180deg,#14252e,#24404c);border:1px solid #0d1a20;box-shadow:inset 0 2px 4px rgba(0,0,0,.65),0 1px 0 #fff;text-shadow:0 0 5px rgba(130,255,200,.45)}
.s3q{display:flex;align-items:center;gap:8px;margin-top:5px}
.s3k{flex:none;width:36px;height:34px;border-radius:9px;cursor:pointer;font:700 20px/1 Arial,sans-serif;padding:0 0 2px;color:#1f2933;border:1px solid #6d7b87;background:linear-gradient(180deg,#f6f8fa 0%,#c3cdd5 50%,#98a5af 100%);text-shadow:0 1px 0 rgba(255,255,255,.8);box-shadow:inset 0 1px 0 #fff,0 3px 0 #5b6873,0 6px 8px rgba(16,24,40,.35);transition:transform .07s,box-shadow .07s;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.s3k:active{transform:translateY(3px);box-shadow:inset 0 2px 5px rgba(20,35,50,.55),0 0 0 #5b6873}
.s3r{-webkit-appearance:none;appearance:none;flex:1;min-width:0;width:100%;height:40px;margin:0;background:transparent;cursor:pointer;--p:50%;--h:11px}
.s3r::-webkit-slider-runnable-track{height:12px;border-radius:7px;border:1px solid #141b20;background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(255,255,255,.14)),linear-gradient(90deg,${SH(A,.12)} var(--p),#27323a var(--p));box-shadow:inset 0 2px 5px rgba(0,0,0,.85),0 1px 0 rgba(255,255,255,.85)}
.s3r::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:36px;margin-top:-13px;border-radius:5px;border:1px solid #2a343b;background:linear-gradient(90deg,transparent 42%,#c0392b 42%,#c0392b 58%,transparent 58%),linear-gradient(180deg,#fff,#bcc7cf 48%,#87949e 52%,#e2e8ec);box-shadow:inset 0 1px 0 #fff,0 4px 7px rgba(0,0,0,.5)}
.s3r:active::-webkit-slider-thumb{box-shadow:inset 0 1px 0 #fff,0 1px 3px rgba(0,0,0,.6),0 0 0 5px rgba(${parseInt(A.slice(1,3),16)},${parseInt(A.slice(3,5),16)},${parseInt(A.slice(5,7),16)},.25)}
.s3r::-moz-range-track{height:10px;border-radius:7px;border:1px solid #141b20;background:linear-gradient(90deg,${SH(A,.12)} var(--p),#27323a var(--p));box-shadow:inset 0 2px 5px rgba(0,0,0,.85)}
.s3r::-moz-range-thumb{width:20px;height:34px;border-radius:5px;border:1px solid #2a343b;background:linear-gradient(90deg,transparent 42%,#c0392b 42%,#c0392b 58%,transparent 58%),linear-gradient(180deg,#fff,#bcc7cf 48%,#87949e 52%,#e2e8ec);box-shadow:0 4px 7px rgba(0,0,0,.5)}
.s3l{-webkit-appearance:none;appearance:none;font:inherit;font-weight:600;color:#1f2933;padding:7px 34px 7px 12px;width:100%;min-height:42px;border-radius:12px;cursor:pointer;border:1px solid #aebbc8;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='%23${K.slice(1)}' stroke-width='2.4' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat right 12px center,linear-gradient(180deg,#fff 0%,#f1f5f8 50%,#dbe3ea 100%);box-shadow:inset 0 1px 0 #fff,0 3px 0 #96a5b3,0 6px 9px rgba(16,24,40,.18);margin:4px 0 4px}
.s3l.sp{width:auto;min-height:40px;margin:0 0 4px;color:${K};font-weight:700}
.s3c{display:flex;align-items:center;gap:10px;min-height:36px;cursor:pointer;font-weight:600;text-shadow:0 1px 0 #fff}
.s3c input{-webkit-appearance:none;appearance:none;flex:none;width:52px;height:28px;margin:0;border-radius:15px;cursor:pointer;border:1px solid #93a2b0;background:radial-gradient(circle at 36% 26%,#fff 0%,#eef2f5 40%,#b3c0cc 100%) 2px 1px/24px 24px no-repeat,linear-gradient(180deg,#aab7c3,#d5dde5);background-clip:padding-box;border-radius:15px;box-shadow:inset 0 2px 5px rgba(20,35,50,.45),0 1px 0 #fff;position:relative;transition:background-color .15s}
.s3c input::before{content:"";position:absolute;left:2px;top:1px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 36% 26%,#fff 0%,#eef2f5 40%,#b3c0cc 100%);box-shadow:0 2px 4px rgba(16,24,40,.5),inset 0 1px 1px #fff;transition:left .15s}
.s3c input{background:linear-gradient(180deg,#a3b1be,#d2dbe3)}
.s3c input:checked{background:linear-gradient(180deg,${SH(A,-.25)},${SH(A,.12)});border-color:${KK}}
.s3c input:checked::before{left:24px}
.s3right .s3out{margin:0!important;padding:11px 12px;border-radius:14px;background:linear-gradient(165deg,#fff,#eaf2fb);border:1px solid #b9cde6;box-shadow:inset 0 2px 1px #fff,0 2px 2px rgba(16,24,40,.1),0 7px 14px rgba(16,24,40,.14);min-height:0!important}
.s3h{background:linear-gradient(165deg,#fffdf3,#fdeebf 70%,#f4dc92);border:1px solid #d9ba58;border-radius:16px;padding:12px;box-shadow:inset 0 2px 1px #fff,inset 0 -3px 4px rgba(170,130,30,.2),0 2px 2px rgba(16,24,40,.1),0 7px 14px rgba(16,24,40,.14)}
`+SIMSTYCSS[simStyle()](A)}
function simMount(host,id){
  const def=SIMS[id];if(!def)return()=>{};
  const D=host.ownerDocument,Wn=D.defaultView||window;
  const el=(t,css,txt)=>{const e=D.createElement(t);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e};
  host.innerHTML="";
  let AC="#0a6c74";try{const v=(Wn.getComputedStyle(D.documentElement).getPropertyValue("--accent")||"").trim();if(/^#[0-9a-f]{6}$/i.test(v))AC=v}catch(e){}
  const BT=(pri,sm)=>"s3b"+(pri?"":" lt")+(sm?" sm":"");
  const sty=el("style");sty.dataset.s3=AC;sty.textContent=SIMCSS(AC);const wrap=el("div",`color:#1f2933;padding:14px;max-width:1180px;margin:0 auto;font:15px/1.4 "HubSans","Open Sans",system-ui,Segoe UI,Arial,sans-serif;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;box-sizing:border-box;overflow:auto`);
  wrap.className="s3w";const scr=el("div");scr.className="s3s";const left=el("div","flex:1 1 520px;min-width:0"),right=el("div","flex:1 1 250px;max-width:350px;min-width:240px;display:flex;flex-direction:column;gap:12px");
  const cv=el("canvas","width:100%;height:auto;aspect-ratio:9/5;display:block;border-radius:12px;background:#f7f9fb;touch-action:none;border:1px solid #e3e8ee");cv.width=1440;cv.height=800;
  cv.setAttribute("role","img");cv.setAttribute("aria-label",def.t+" simulation");
  const out=el("div","margin-top:8px;font-weight:600;min-height:1.4em");out.setAttribute("aria-live","polite");out.className="s3out";
  const note=el("div","margin-top:6px;font-size:14px;color:#52606d");
  const rec=el("div","margin-top:10px");
  const bar=el("div","display:flex;flex-wrap:wrap;gap:8px");
  const ctl=el("div","display:flex;flex-direction:column;gap:12px");ctl.className="s3p";
  const chal=el("div","");
  right.className="s3right";scr.appendChild(cv);left.append(scr,out,note,rec);right.append(bar,ctl,chal);wrap.append(sty,left,right);host.appendChild(wrap);
  const g=cv.getContext("2d");let RS=2;
  /* sharp on any screen (4K boards): the drawing surface follows the real pixel size */
  const setRes=()=>{const w=cv.clientWidth||720,dpr=Wn.devicePixelRatio||1;const k=Math.max(1.5,Math.min(Wn.__SIMCAP||6,Math.round(w*dpr/720*4)/4));if(k!==RS||cv.width!==Math.round(720*k)){RS=k;cv.width=Math.round(720*k);cv.height=Math.round(400*k)}g.setTransform(RS,0,0,RS,0,0)};
  let looping=false;try{if(Wn.ResizeObserver){const ro=new Wn.ResizeObserver(()=>{if(!alive){ro.disconnect();return}const k=RS,w0=cv.width;setRes();if(!looping&&(k!==RS||w0!==cv.width)&&S._re)S._re()});ro.observe(cv)}}catch(e){}
  let alive=true,raf=0,gen=0,speed=1,paused=false;
  const tb=(label,fn,pri)=>{const b=el("button","",label);b.className=BT(pri);b.type="button";b.onclick=fn;bar.appendChild(b);return b};
  const S={cv,g,W:720,H:400,D,
    group(label){const d=el("div","",label);d.className="s3g";ctl.appendChild(d);return{show:v=>{d.style.display=v?"block":"none"}}},
    slider(label,min,max,val,step,unit){const o={v:val},l=el("label","display:block"),top=el("div"),s=el("input"),r=el("b"),row=el("div");top.className="s3t";r.className="s3v";s.className="s3r";row.className="s3q";
      s.type="range";s.min=min;s.max=max;s.step=step||1;s.value=val;const sh=()=>{r.textContent=(+s.value)+(unit||"");const a=+s.min,b=+s.max,q=b>a?(s.value-a)/(b-a):0;s.style.setProperty("--p",`calc(var(--h) + (100% - var(--h) - var(--h))*${q.toFixed(4)})`)};
      s.oninput=()=>{o.v=+s.value;sh();if(o.on)o.on(o.v)};
      /* round − and + keys: one press moves one step, holding them repeats */
      const key=(t,d)=>{const b=el("button","",t);b.type="button";b.className="s3k";b.setAttribute("aria-label",(d<0?"Decrease ":"Increase ")+label);let w=0,n=0;const go=()=>{const q=s.value;if(d<0)s.stepDown();else s.stepUp();if(s.value!==q)s.oninput()},stop=()=>{Wn.clearTimeout(w);w=0},again=()=>{w=Wn.setTimeout(()=>{if(!b.isConnected)return;n++;go();again()},n>12?35:n?90:380)};
        b.onpointerdown=e=>{if(e.button)return;n=0;go();b._p=1;again()};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onclick=e=>{e.preventDefault();if(b._p){b._p=0;return}go()};b.oncontextmenu=e=>e.preventDefault();return b};
      sh();const nm=el("span","",label);top.append(nm,r);row.append(key("−",-1),s,key("+",1));l.append(top,row);ctl.appendChild(l);o.set=v=>{s.value=v;o.v=+v;sh()};o.label=t=>{nm.textContent=t};o.show=v=>{l.style.display=v?"block":"none"};o.range=(a,b)=>{s.min=a;s.max=b;sh()};return o},
    select(label,opts,val){const o={v:val==null?(Array.isArray(opts[0])?opts[0][0]:opts[0]):val},l=el("label","display:block"),s=el("select");s.className="s3l";
      opts.forEach(x=>{const op=el("option");op.value=Array.isArray(x)?x[0]:x;op.textContent=Array.isArray(x)?x[1]:x;s.appendChild(op)});s.value=o.v;
      s.onchange=()=>{o.v=s.value;if(o.on)o.on(o.v)};const fill=list=>{s.innerHTML="";list.forEach(x=>{const op=el("option");op.value=Array.isArray(x)?x[0]:x;op.textContent=Array.isArray(x)?x[1]:x;s.appendChild(op)})};{const h=el("div","",label);h.className="s3t";l.append(h,s)}ctl.appendChild(l);o.set=v=>{s.value=v;o.v=s.value};o.options=list=>{fill(list);o.v=s.value};o.show=v=>{l.style.display=v?"block":"none"};return o},
    check(label,val){const o={v:!!val},l=el("label"),c=el("input");l.className="s3c";c.type="checkbox";c.checked=!!val;c.onchange=()=>{o.v=c.checked;if(o.on)o.on(o.v)};l.append(c,el("span","",label));ctl.appendChild(l);o.set=v=>{c.checked=!!v;o.v=!!v};o.show=v=>{l.style.display=v?"flex":"none"};return o},
    button(label,fn){const b=el("button","",label);b.className=BT(1);b.type="button";b.onclick=fn;ctl.appendChild(b);return b},
    out(h){out.innerHTML=h},note(h){note.innerHTML=h},
    /* record(cols,fn): adds a results table. fn returns one row of values */
    record(cols,fn){rec.innerHTML="";const rows=[],box=el("div","overflow-x:auto"),tbl=el("table","border-collapse:collapse;font-size:13px;width:100%"),bb=el("div","display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px");
      const draw=()=>{tbl.innerHTML="<tr>"+cols.map(c=>`<th style="border:1px solid #d3dae2;padding:3px 6px;background:#eef2f6;text-align:left">${c}</th>`).join("")+"</tr>"+rows.map(r=>"<tr>"+r.map(v=>`<td style="border:1px solid #d3dae2;padding:3px 6px">${v}</td>`).join("")+"</tr>").join("")};
      const mk=(t,f,p)=>{const b=el("button","",t);b.className=BT(p,1);b.type="button";b.onclick=f;bb.appendChild(b)};
      mk("Record this reading",()=>{const r=fn();if(!r)return;rows.push(r.map(v=>typeof v==="number"?+v.toFixed(2):v));if(rows.length>40)rows.shift();draw()},1);mk("Clear table",()=>{rows.length=0;draw()});
      mk("Download CSV",()=>{const csv="﻿"+[cols].concat(rows).map(r=>r.map(v=>'"'+String(v).replace(/<[^>]+>/g,"").replace(/"/g,'""')+'"').join(",")).join("\r\n"),a=D.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=id+"-results.csv";D.body.appendChild(a);a.click();a.remove()});
      box.appendChild(tbl);rec.append(el("div","font-weight:700;margin-bottom:4px","Results table"),bb,box);draw();S.rows=rows},
    /* challenge([[question,answer],...]) */
    challenge(list){chal.innerHTML="";let k=0;const box=el("div"),q=el("div","font-weight:600"),a=el("div","margin-top:6px;color:#0a5c2e;font-weight:600"),_h=(box.className="s3h"),row=el("div","display:flex;gap:6px;margin-top:8px;flex-wrap:wrap");
      const show=()=>{q.textContent=`Challenge ${k+1} of ${list.length}: ${list[k][0]}`;a.textContent=""};
      const mk=(t,f)=>{const b=el("button","",t);b.className=BT(0,1);b.type="button";b.onclick=f;row.appendChild(b)};
      mk("Show answer",()=>{a.textContent=list[k][1]});mk("Next challenge",()=>{k=(k+1)%list.length;show()});box.append(q,a,row);chal.appendChild(box);show()},
    clear(c){g.fillStyle=c||"#f6fafb";g.fillRect(0,0,720,400)},
    circ(x,y,r,f,s,w){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);
      /* small solid-coloured circles (particles, atoms, ions) are drawn as shaded spheres */
      if(f&&typeof f==="string"&&/^#[0-9a-f]{6}$/i.test(f)&&r>=3.5&&r<=22&&!S.flat){const gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.08,x,y,r);gr.addColorStop(0,SH(f,.55));gr.addColorStop(.45,f);gr.addColorStop(1,SH(f,-.28));g.fillStyle=gr;g.fill();
        if(s){g.strokeStyle=(s==="#16252b"||s==="#000"||s==="#1f2933")?SH(f,-.45):s;g.lineWidth=Math.min(w||1.2,1.4);g.stroke()}return}
      if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w||1.5;g.stroke()}},
    rect(x,y,w,h,f,s,lw){if(f){g.fillStyle=f;g.fillRect(x,y,w,h)}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.strokeRect(x,y,w,h)}},
    rrect(x,y,w,h,r,f,s,lw){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}},
    ell(x,y,rx,ry,f,s,lw,rot){g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot||0,0,7);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}},
    poly(pts,f,s,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}},
    ln(x1,y1,x2,y2,c,w,dash){g.beginPath();g.setLineDash(dash||[]);g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c||"#16252b";g.lineWidth=w||1.5;g.stroke();g.setLineDash([])},
    txt(s,x,y,size,c,al,b){g.font=(b?"700 ":"")+(size||14)+'px "HubSans","Open Sans",system-ui,Segoe UI,Arial';g.fillStyle=c||"#16252b";g.textAlign=al||"left";g.fillText(s,x,y)},
    arrow(x1,y1,x2,y2,c,w){S.ln(x1,y1,x2,y2,c,w||2);const a=Math.atan2(y2-y1,x2-x1);g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-9*Math.cos(a-.4),y2-9*Math.sin(a-.4));g.lineTo(x2-9*Math.cos(a+.4),y2-9*Math.sin(a+.4));g.closePath();g.fillStyle=c||"#16252b";g.fill()},
    bar(x,y,w,h,frac,c,label){S.rect(x,y,w,h,"#fff","#16252b");S.rect(x,y+h*(1-Math.max(0,Math.min(1,frac))),w,h*Math.max(0,Math.min(1,frac)),c||"#2fa3a3");if(label)S.txt(label,x+w/2,y+h+15,11,"#3d5560","center")},
    legend(x,y,items){items.forEach((it,i)=>{S.rect(x,y+i*18-9,14,10,it[1]);S.txt(it[0],x+20,y+i*18,12)})},
    plot(b,o,series,marks){const X=v=>b.x+(v-o.xmin)/(o.xmax-o.xmin)*b.w,Y=v=>b.y+b.h-(v-o.ymin)/(o.ymax-o.ymin)*b.h;
      S.rect(b.x,b.y,b.w,b.h,"#fff","#9bb");S.txt(o.xl||"",b.x+b.w/2,b.y+b.h+30,13,"#3d5560","center");
      g.save();g.translate(b.x-34,b.y+b.h/2);g.rotate(-Math.PI/2);S.txt(o.yl||"",0,0,13,"#3d5560","center");g.restore();
      for(let i=0;i<=4;i++){const xv=o.xmin+(o.xmax-o.xmin)*i/4,yv=o.ymin+(o.ymax-o.ymin)*i/4,f=v=>Math.abs(v)>=100?Math.round(v):+v.toFixed(Math.abs(v)<1?2:1);
        S.txt(String(f(xv)),X(xv),b.y+b.h+14,11,"#3d5560","center");S.txt(String(f(yv)),b.x-5,Y(yv)+4,11,"#3d5560","right");S.ln(X(xv),b.y,X(xv),b.y+b.h,"#e3eced",1);S.ln(b.x,Y(yv),b.x+b.w,Y(yv),"#e3eced",1)}
      g.save();g.beginPath();g.rect(b.x,b.y,b.w,b.h);g.clip();
      (series||[]).forEach(s=>{g.beginPath();g.setLineDash(s.dash||[]);let first=true;const pts=s.pts||Array.from({length:121},(_,i)=>{const x=o.xmin+(o.xmax-o.xmin)*i/120;return[x,s.f(x)]});
        pts.forEach(p=>{if(p[1]==null||isNaN(p[1])){first=true;return}const px=X(p[0]),py=Y(p[1]);if(first){g.moveTo(px,py);first=false}else g.lineTo(px,py)});g.strokeStyle=s.c||"#0a6c74";g.lineWidth=s.w||2.5;g.stroke();g.setLineDash([])});
      (marks||[]).forEach(m=>S.circ(X(m.x),Y(m.y),m.r||6,m.c||"#d9482b","#fff",2));g.restore();return{X,Y}},
    loop(fn){looping=true;const my=gen;let last=0,gap=0,gn=-20;const step=t=>{if(!alive||my!==gen||!cv.isConnected)return;if(last&&!paused){gap+=Math.min(400,t-last);if(++gn>=40){if(gap/gn>58&&RS>2){Wn.__SIMCAP=Math.max(2,Math.round(RS*.72*4)/4);setRes()}gap=0;gn=0}}const dt=paused?0:Math.min(.05,last?(t-last)/1000:.016)*speed;last=t;try{fn(dt,t/1000)}catch(e){console.error(e);return}raf=Wn.requestAnimationFrame(step)};raf=Wn.requestAnimationFrame(step)},
    pointer(fn){S._ptr=fn},
    rnd:(a,b)=>a+Math.random()*(b-a)};
  if(typeof SIMART==="function")SIMART(S,g);
  const ph=e=>{if(!S._ptr)return;const r=cv.getBoundingClientRect();S._ptr((e.clientX-r.left)*720/r.width,(e.clientY-r.top)*400/r.height,e.type)};
  cv.addEventListener("pointerdown",ph);cv.addEventListener("pointermove",ph);cv.addEventListener("pointerup",ph);
  const start=()=>{gen++;looping=false;S._re=null;ctl.innerHTML="";rec.innerHTML="";chal.innerHTML="";out.innerHTML="";note.innerHTML="";S._ptr=null;paused=false;pb.textContent="⏸ Pause";setRes();
    try{def.run(S)}catch(e){console.error(e);out.textContent="This simulation could not start."}};
  const pb=tb("⏸ Pause",()=>{paused=!paused;pb.textContent=paused?"▶ Play":"⏸ Pause"},1);
  tb("↺ Reset",start);
  const sp=el("select");sp.className="s3l sp";[["0.25","¼ speed"],["0.5","½ speed"],["1","Normal speed"],["2","2× speed"],["4","4× speed"]].forEach(x=>{const o=el("option","",x[1]);o.value=x[0];sp.appendChild(o)});sp.value="1";sp.onchange=()=>{speed=+sp.value};sp.setAttribute("aria-label","Speed");bar.appendChild(sp);
  const ss=el("select");ss.className="s3l sp s3sty";SIMSTYLES.forEach((x,i)=>{const o=el("option","","Style "+(i+1)+": "+x[1]);o.value=x[0];ss.appendChild(o)});ss.value=simStyle();ss.setAttribute("aria-label","Style of the buttons and sliders");ss.onchange=()=>setSimStyle(ss.value,D);
  tb("⛶ Full screen",()=>{try{if(D.fullscreenElement)D.exitFullscreen();else wrap.requestFullscreen()}catch(e){}});bar.appendChild(ss);
  start();
  return()=>{alive=false;try{Wn.cancelAnimationFrame(raf)}catch(e){}};
}
/* page: list of simulations for the current subject */
function SIMUI(app,env,openId){
  const sub=env.subKey,list=Object.values(SIMS).filter(s=>s.for[sub]);
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  app.innerHTML=`<section class="hero"><div class="eyebrow">Teacher hub</div><h1>Simulations</h1><p>Interactive models for the ideas learners cannot see. Open one here or from the Explore and Explain stage of its lesson, then show it on the projector.</p></section>
<div id="simstage"></div><div class="grid" id="simgrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:16px">${list.map(s=>`<article class="card" style="padding:14px"><h3 style="margin:0 0 6px">${esc(s.t)}</h3><p class="meta" style="margin:0 0 6px">Lesson ${s.for[sub].join(", ")}</p><p style="margin:0 0 10px">${esc(s.d)}</p><button class="btn pri sm" type="button" data-sim="${s.id}">Open</button> <button class="btn sm" type="button" data-simp="${s.id}">Project</button></article>`).join("")||"<p>No simulations for this subject yet.</p>"}</div>
<p class="meta" style="margin:18px 0 0;font-size:12px">Some pictures in the simulations come from open collections, with thanks: Servier Medical Art by Servier (CC BY 3.0), DBCLS TogoTV (CC BY 4.0), Bioicons (CC0), Google Noto Emoji (Apache 2.0) and Microsoft Fluent Emoji (MIT). Some were cropped or resized.</p>`;
  let stop=null;
  const open=id=>{if(stop)stop();const st=app.querySelector("#simstage");st.innerHTML=`<div class="row" style="justify-content:space-between;align-items:center;margin:14px 0 8px"><h2 style="margin:0">${esc(SIMS[id].t)}</h2><span><button class="btn sm" type="button" id="simpj">Project</button> <button class="btn sm" type="button" id="simx">Close</button></span></div><div id="simhost"></div>`;
    stop=simMount(st.querySelector("#simhost"),id);st.querySelector("#simx").onclick=()=>{if(stop)stop();st.innerHTML=""};st.querySelector("#simpj").onclick=()=>simProject(id);st.scrollIntoView({behavior:"smooth",block:"start"})};
  app.querySelectorAll("[data-sim]").forEach(b=>b.onclick=()=>open(b.dataset.sim));
  app.querySelectorAll("[data-simp]").forEach(b=>b.onclick=()=>simProject(b.dataset.simp));
  if(openId&&SIMS[openId])open(openId);
}
function simProject(id){if(typeof PROJ==="undefined"||!SIMS[id])return;PROJ.show("sim:"+id,el=>{el.innerHTML=`<h1 style="margin:0 0 10px">${SIMS[id].t}</h1><div></div>`;simMount(el.lastElementChild,id)})}
