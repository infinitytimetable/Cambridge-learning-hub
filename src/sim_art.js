/* ===== Simulation artwork kit (v5.2): realistic lab glassware, apparatus and living things, shared by all simulations ===== */
function SIMART(S,g){
  const GL="rgba(120,160,190,.9)",GLF="rgba(220,236,246,.35)";
  const path=(pts)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};
  const lg=(x1,y1,x2,y2,stops)=>{const l=g.createLinearGradient(x1,y1,x2,y2);stops.forEach(([o,c])=>l.addColorStop(o,c));return l};
  const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
  /* glass highlight stripe */
  const shine=(x,y,w,h)=>{g.save();g.globalAlpha=.55;g.fillStyle=lg(x,0,x+w,0,[[0,"rgba(255,255,255,0)"],[.5,"rgba(255,255,255,.95)"],[1,"rgba(255,255,255,0)"]]);g.fillRect(x,y,w,h);g.restore()};
  /* liquid with a meniscus, drawn inside a clip */
  const liquid=(x,y,w,h,col,alpha)=>{if(h<=0)return;g.fillStyle=lg(x,0,x+w,0,[[0,rgba(SH(col,-.18),alpha)],[.35,rgba(SH(col,.15),alpha)],[1,rgba(SH(col,-.25),alpha)]]);g.fillRect(x,y,w,h);
    g.beginPath();g.moveTo(x,y-3);g.quadraticCurveTo(x+w/2,y+4,x+w,y-3);g.lineTo(x+w,y+1);g.lineTo(x,y+1);g.closePath();g.fillStyle=rgba(SH(col,-.3),Math.min(1,alpha+.15));g.fill()};
  Object.assign(S,{
    /* beaker: x,y = top-left of the glass; o.level 0..1, o.liquid colour, o.marks */
    beaker(x,y,w,h,o){o=o||{};const r=8;
      g.save();path([[x,y],[x,y+h-r],[x+r,y+h],[x+w-r,y+h],[x+w,y+h-r],[x+w,y]]);g.closePath();g.fillStyle=GLF;g.fill();g.clip();
      if(o.level>0)liquid(x,y+h*(1-o.level),w,h*o.level+2,o.liquid||"#9fd3ef",o.alpha||.75);
      if(o.inside)o.inside();g.restore();
      if(o.marks!==false)for(let i=1;i<=4;i++){const yy=y+h-h*i/5;S.ln(x+6,yy,x+(i%2?18:13),yy,"rgba(70,100,120,.7)",1.2)}
      shine(x+w*.72,y+10,w*.1,h-20);
      g.beginPath();g.moveTo(x-6,y-4);g.quadraticCurveTo(x-2,y-2,x,y+4);g.lineTo(x,y+h-r);g.quadraticCurveTo(x,y+h,x+r,y+h);g.lineTo(x+w-r,y+h);g.quadraticCurveTo(x+w,y+h,x+w,y+h-r);g.lineTo(x+w,y+2);g.quadraticCurveTo(x+w,y-2,x+w+3,y-3);
      g.strokeStyle=GL;g.lineWidth=2.4;g.lineJoin="round";g.stroke()},
    /* test tube: x = left, y = top */
    tube(x,y,w,h,o){o=o||{};const r=w/2;
      g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-r);g.arc(x+r,y+h-r,r,Math.PI,0,true);g.lineTo(x+w,y);g.closePath();g.fillStyle=GLF;g.fill();g.clip();
      if(o.level>0)liquid(x,y+h*(1-o.level),w,h*o.level+r,o.liquid||"#9fd3ef",o.alpha||.8);
      if(o.solid){g.fillStyle=o.solid;g.beginPath();g.ellipse(x+r,y+h-r*.55,r*.85,r*.5,0,0,7);g.fill()}
      if(o.inside)o.inside();g.restore();
      shine(x+w*.62,y+6,w*.16,h-r-6);
      g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h-r);g.arc(x+r,y+h-r,r,Math.PI,0,true);g.lineTo(x+w,y);g.strokeStyle=GL;g.lineWidth=2.2;g.stroke();
      S.ell(x+r,y,r+2,3,"rgba(255,255,255,.6)",GL,1.6)},
    /* conical flask: cx = centre, y = top of neck */
    flask(cx,y,w,h,o){o=o||{};const nw=w*.26,nh=h*.28;const pts=[[cx-nw/2,y],[cx-nw/2,y+nh],[cx-w/2,y+h-6],[cx-w/2+6,y+h],[cx+w/2-6,y+h],[cx+w/2,y+h-6],[cx+nw/2,y+nh],[cx+nw/2,y]];
      g.save();path(pts);g.closePath();g.fillStyle=GLF;g.fill();g.clip();if(o.level>0)liquid(cx-w/2,y+h-(h-nh)*o.level,w,(h-nh)*o.level+2,o.liquid||"#9fd3ef",o.alpha||.75);if(o.inside)o.inside();g.restore();
      g.save();g.globalAlpha=.5;g.strokeStyle="#fff";g.lineWidth=4;g.beginPath();g.moveTo(cx+nw/2-4,y+nh+6);g.lineTo(cx+w/2-14,y+h-12);g.stroke();g.restore();
      path(pts);g.strokeStyle=GL;g.lineWidth=2.4;g.lineJoin="round";g.stroke();S.ell(cx,y,nw/2+3,3,"rgba(255,255,255,.6)",GL,1.6)},
    /* burette: x,y top-left; o.level 0..1; o.open tap */
    burette(x,y,w,h,o){o=o||{};
      g.save();g.beginPath();g.rect(x,y,w,h);g.fillStyle=GLF;g.fill();g.clip();if(o.level>0)liquid(x,y+h*(1-o.level),w,h*o.level,o.liquid||"#cfe3f7",o.alpha||.8);g.restore();
      for(let i=0;i<=50;i++){const yy=y+6+(h-12)*i/50;S.ln(x,yy,x+(i%5?5:10),yy,"rgba(40,60,80,.8)",i%5?.8:1.2);if(i%10===0)S.txt(String(i),x+w+4,yy+4,9,"#3d4f5c")}
      shine(x+w*.6,y+4,w*.2,h-8);g.strokeStyle=GL;g.lineWidth=2;g.strokeRect(x,y,w,h);
      S.poly([[x,y+h],[x+w,y+h],[x+w*.62,y+h+14],[x+w*.38,y+h+14]],GLF,GL,1.6);
      S.rrect(x-7,y+h+12,w+14,9,3,"#5b6770","#2f3a42",1);S.rrect(x+w/2-3,y+h+7,6,19,2,o.open?"#c0392b":"#7a8791",null);
      S.ln(x+w/2,y+h+21,x+w/2,y+h+36,GL,3)},
    /* Bunsen burner: cx, base y; o.flame "blue" | "yellow" | 0 */
    bunsen(cx,y,o){o=o||{};const t=(S._t||0);
      if(o.color){const fh=60,c=o.color,wob=Math.sin(t*18)*3;g.beginPath();g.moveTo(cx-11,y-92);g.quadraticCurveTo(cx-15,y-92-fh*.5,cx+wob,y-92-fh);g.quadraticCurveTo(cx+15,y-92-fh*.5,cx+11,y-92);g.closePath();
        g.fillStyle=lg(cx,y-92-fh,cx,y-92,[[0,rgba(c,0)],[.35,rgba(c,.85)],[1,rgba(SH(c,-.2),.95)]]);g.fill();g.beginPath();g.moveTo(cx-5,y-92);g.quadraticCurveTo(cx,y-92-fh*.45,cx+5,y-92);g.fillStyle="rgba(90,140,255,.8)";g.fill()}
      else if(o.flame){const f=o.flame==="yellow";const fh=f?70:52,fl=lg(cx,y-92-fh,cx,y-92,f?[[0,"rgba(255,220,120,0)"],[.35,"rgba(255,190,60,.9)"],[1,"rgba(255,140,30,.95)"]]:[[0,"rgba(120,160,255,0)"],[.4,"rgba(90,130,255,.75)"],[1,"rgba(40,80,220,.95)"]]);
        const wob=Math.sin(t*18)*2;g.beginPath();g.moveTo(cx-9,y-92);g.quadraticCurveTo(cx-12,y-92-fh*.5,cx+wob,y-92-fh);g.quadraticCurveTo(cx+12,y-92-fh*.5,cx+9,y-92);g.closePath();g.fillStyle=fl;g.fill();
        if(!f){g.beginPath();g.moveTo(cx-5,y-92);g.quadraticCurveTo(cx,y-92-fh*.55,cx+5,y-92);g.fillStyle="rgba(120,220,255,.85)";g.fill()}}
      S.rrect(cx-8,y-94,16,74,3,lg(cx-8,0,cx+8,0,[[0,"#7d8a93"],[.4,"#d9e0e5"],[1,"#5f6b73"]]),"#3e4950",1);
      S.rrect(cx-11,y-36,22,10,3,"#8b969e","#3e4950",1);
      S.poly([[cx-34,y],[cx+34,y],[cx+26,y-10],[cx-26,y-10]],lg(0,y-10,0,y,[[0,"#4a555d"],[1,"#262e33"]]),"#1d2327",1)},
    /* tripod and gauze over a burner */
    tripod(cx,y,w,h){S.ln(cx-w/2,y+h,cx-w/2+10,y,"#3b444b",4);S.ln(cx+w/2,y+h,cx+w/2-10,y,"#3b444b",4);S.ln(cx,y+h-6,cx,y,"#2b3237",4);
      S.rrect(cx-w/2-6,y-5,w+12,6,2,"#9aa4ab","#4a545b",1);for(let i=0;i<10;i++)S.ln(cx-w/2+i*w/9,y-5,cx-w/2+i*w/9,y+1,"#5b656c",.6)},
    /* rising bubbles inside a box (animated by S._t) */
    bubbles(x,y,w,h,n,o){o=o||{};const t=S._t||0,sp=o.speed||40;for(let i=0;i<n;i++){const k=(i*0.6180339)%1,yy=y+h-((t*sp*(0.6+k)+i*37)%h),xx=x+w*((k*7.3+i*.13)%1)+Math.sin(t*3+i)*2;const r=(o.r||2.4)*(0.7+k*.6);
      g.beginPath();g.arc(xx,yy,r,0,7);g.fillStyle="rgba(255,255,255,.55)";g.fill();g.strokeStyle="rgba(90,130,160,.8)";g.lineWidth=.8;g.stroke()}},
    /* a leaf: base x,y, length, angle (radians), colour */
    leaf(x,y,len,ang,col){col=col||"#3f8f3a";g.save();g.translate(x,y);g.rotate(ang);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.45,-len*.32,len,0);g.quadraticCurveTo(len*.45,len*.32,0,0);
      g.fillStyle=lg(0,-len*.3,0,len*.3,[[0,SH(col,.25)],[.5,col],[1,SH(col,-.25)]]);g.fill();g.strokeStyle=SH(col,-.4);g.lineWidth=1;g.stroke();
      g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.5,-len*.02,len*.95,0);g.strokeStyle=SH(col,.35);g.lineWidth=1.1;g.stroke();
      for(let i=1;i<5;i++){const px=len*i/5.5;g.beginPath();g.moveTo(px,0);g.lineTo(px+len*.1,-len*.12*(1-i/6));g.moveTo(px,0);g.lineTo(px+len*.1,len*.12*(1-i/6));g.strokeStyle=rgba(SH(col,.35),.8);g.lineWidth=.7;g.stroke()}g.restore()},
    /* smooth curved tube (vessel, gut, tubule) through points, with a 3-D shaded look */
    vessel(pts,w,col){const draw=(lw,c)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;g.quadraticCurveTo(pts[i][0],pts[i][1],mx,my)}const L=pts[pts.length-1];g.lineTo(L[0],L[1]);g.lineWidth=lw;g.strokeStyle=c;g.lineCap="round";g.lineJoin="round";g.stroke()};
      draw(w+3,SH(col,-.45));draw(w,col);draw(w*.35,SH(col,.35));g.lineCap="butt"},
    /* soft shadow under an object */
    shadow(cx,y,rx){g.save();const r=g.createRadialGradient(cx,y,1,cx,y,rx);r.addColorStop(0,"rgba(0,0,0,.18)");r.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=r;g.beginPath();g.ellipse(cx,y,rx,rx*.22,0,0,7);g.fill();g.restore()},
    /* bench surface */
    bench(y){g.fillStyle=lg(0,y,0,400,[[0,"#d9c3a0"],[1,"#b99a6e"]]);g.fillRect(0,y,720,400-y);S.ln(0,y,720,y,"#9c7f57",1.5)},
    grad:lg,rgba,shine,
    hex(c){if(/^#/.test(c))return c;const m=c.match(/\d+/g);return"#"+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,"0")).join("")}
  });

  /* ---- v5.3: pictures, labels, molecules, membranes, cells ---- */
  const PC=window.__SIMPIC||(window.__SIMPIC={});
  Object.assign(S,{
    /* draw a picture from SIMIMG. x,y = centre; w = width; o: {h,rot,flip,alpha} (kept sharp and fast with a size cache) */
    pic(name,x,y,w,o){o=o||{};if(typeof SIMIMG==="undefined"||!SIMIMG[name])return 0;let p=PC[name];
      if(!p){p=PC[name]={im:new Image(),ok:false,wait:[],c:{}};p.im.onload=()=>{p.ok=true;p.wait.forEach(f=>{try{f()}catch(e){}});p.wait=[]};p.im.src=SIMIMG[name][0]}
      const a=SIMIMG[name][2]/SIMIMG[name][1],h=o.h||w*a;if(!p.ok){if(S._re&&p.wait.indexOf(S._re)<0)p.wait.push(S._re);return h}
      const k=g.getTransform?Math.abs(g.getTransform().a)||2:2,px=Math.min(SIMIMG[name][1],Math.max(8,Math.round(w*k/16)*16));let c=p.c[px];
      if(!c){c=document.createElement("canvas");c.width=px;c.height=Math.max(1,Math.round(px*a));const q=c.getContext("2d");q.imageSmoothingQuality="high";q.drawImage(p.im,0,0,c.width,c.height);const ks=Object.keys(p.c);if(ks.length>6)delete p.c[ks[0]];p.c[px]=c}
      g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.flip)g.scale(-1,1);if(o.alpha!=null)g.globalAlpha=o.alpha;g.drawImage(c,-w/2,-h/2,w,h);g.restore();return h},
    /* label with a thin leader line that ends in a dot on the part */
    lab(t,x,y,tx,ty,o){o=o||{};const al=o.al||(tx>x?"right":"left"),c=o.c||"#3d4f5c",sz=o.size||12;g.font=(o.b?"700 ":"")+sz+'px "HubSans","Open Sans",system-ui,Arial';
      const w=g.measureText(t).width,sx=al==="right"?x+4:al==="center"?x:x-4,sy=al==="center"?(ty<y?y-sz:y+4):y-sz*.35;
      S.ln(sx,sy,tx,ty,"rgba(61,79,92,.75)",1);g.beginPath();g.arc(tx,ty,2,0,7);g.fillStyle="#3d4f5c";g.fill();S.halo(t,x,y,sz,c,al,o.b)},
    /* text with a soft light edge so it can be read over artwork */
    halo(t,x,y,sz,c,al,b){sz=Math.max(11,sz||12);g.font=(b?"700 ":"")+sz+'px "HubSans","Open Sans",system-ui,Arial';g.textAlign=al||"left";g.lineJoin="round";g.lineWidth=3.5;g.strokeStyle="rgba(255,255,255,.88)";g.strokeText(t,x,y);g.fillStyle=c||"#1f2933";g.fillText(t,x,y)},
    /* white information card */
    card(x,y,w,h,f){g.save();g.shadowColor="rgba(16,24,40,.22)";g.shadowBlur=10;g.shadowOffsetY=4*(Math.abs(g.getTransform?g.getTransform().a:2)||2);S.rrect(x,y,w,h,10,f||"#fff",null);g.restore();S.rrect(x,y,w,h,10,f||lg(x,y,x,y+h,[[0,"#ffffff"],[.75,"#fbfcfe"],[1,"#edf2f7"]]),null);S.rrect(x,y,w,h,10,null,"#cdd7e0",1.2);S.rrect(x+1.3,y+1.3,w-2.6,h-2.6,8.8,null,"rgba(255,255,255,.9)",1.2)},
    /* smooth closed blob through points */
    blob(pts,f,s,lw){const n=pts.length;g.beginPath();for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(!i){const z=pts[n-1];g.moveTo((z[0]+a[0])/2,(z[1]+a[1])/2)}g.quadraticCurveTo(a[0],a[1],mx,my)}g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||1.5;g.stroke()}},
    /* smooth open line through points */
    curve(pts,c,w,dash){g.beginPath();g.setLineDash(dash||[]);g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++)g.quadraticCurveTo(pts[i][0],pts[i][1],(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2);const L=pts[pts.length-1];g.lineTo(L[0],L[1]);g.strokeStyle=c;g.lineWidth=w||2;g.lineCap="round";g.lineJoin="round";g.stroke();g.lineCap="butt";g.setLineDash([])},
    /* position at fraction u (0..1) along a list of points, by distance */
    along(pts,u){let T=0;const d=[];for(let i=1;i<pts.length;i++){const q=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(q);T+=q}let s=Math.max(0,Math.min(1,u))*T;for(let i=0;i<d.length;i++){if(s<=d[i]||i===d.length-1){const k=d[i]?s/d[i]:0;return[pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k,Math.atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0])]}s-=d[i]}return pts[0]},
    /* turn corner points into a smooth dense path */
    smooth(pts,n){n=n||12;const o=[];for(let i=0;i<pts.length-1;i++){const p0=pts[Math.max(0,i-1)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(pts.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*((2*p1[j])+(-p0[j]+p2[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(-p0[j]+3*p1[j]-3*p2[j]+p3[j])*t3)))}}o.push(pts[pts.length-1]);return o},
    /* phospholipid bilayer: y = centre, from x0 to x1; gaps = [[a,b],..] left empty for proteins */
    bilayer(y,x0,x1,o){o=o||{};const th=o.h||22,st=o.step||11,hc=o.head||"#f0c04a",tc=o.tail||"#c98a2b",r=o.r||4.6,gaps=o.gaps||[];g.fillStyle=o.core||"rgba(250,232,190,.9)";g.fillRect(x0,y-th+2,x1-x0,th*2-4);
      for(let x=x0+st/2,i=0;x<x1;x+=st,i++){if(gaps.some(q=>x>q[0]-2&&x<q[1]+2))continue;const wb=Math.sin((S._t||0)*2+i*1.3)*.9;
        [-1,1].forEach(s=>{const hy=y+s*th;g.strokeStyle=tc;g.lineWidth=1.3;g.beginPath();g.moveTo(x-1.8,hy);g.quadraticCurveTo(x-2.6+wb,hy-s*th*.5,x-1.8-wb*.5,y+s*2.2);g.moveTo(x+1.8,hy);g.quadraticCurveTo(x+2.8-wb,hy-s*th*.5,x+2+wb*.5,y+s*2.2);g.stroke();
          g.beginPath();g.arc(x,hy,r,0,7);g.fillStyle=hc;g.fill();g.strokeStyle=SH(hc,-.35);g.lineWidth=.8;g.stroke();g.beginPath();g.arc(x-r*.3,hy-r*.35,r*.3,0,7);g.fillStyle="rgba(255,255,255,.75)";g.fill()})}},
    /* membrane protein; o.pore = channel width (0 closed), o.label */
    protein(x,y,w,h,col,o){o=o||{};const e=Math.min(w,h)*.38;const half=(s,pw)=>{g.beginPath();const a=x+s*pw/2,b=x+s*w/2;g.moveTo(a,y-h/2+e*.5);g.quadraticCurveTo(a,y-h/2,(a+b)/2,y-h/2);g.quadraticCurveTo(b,y-h/2,b,y-h/2+e);g.quadraticCurveTo(b-s*w*.07,y,b,y+h/2-e);g.quadraticCurveTo(b,y+h/2,(a+b)/2,y+h/2);g.quadraticCurveTo(a,y+h/2,a,y+h/2-e*.5);g.closePath();g.fillStyle=lg(x-w/2,y-h/2,x+w/2,y+h/2,[[0,SH(col,.4)],[.5,col],[1,SH(col,-.22)]]);g.fill();g.strokeStyle=SH(col,-.45);g.lineWidth=1.4;g.stroke()};
      if(o.pore!=null){half(-1,Math.max(1,o.pore));half(1,Math.max(1,o.pore))}else{S.rrect(x-w/2,y-h/2,w,h,e,lg(x-w/2,y-h/2,x+w/2,y+h/2,[[0,SH(col,.4)],[.5,col],[1,SH(col,-.22)]]),SH(col,-.45),1.4);g.beginPath();g.ellipse(x-w*.18,y-h*.26,w*.16,h*.1,-.5,0,7);g.fillStyle="rgba(255,255,255,.4)";g.fill()}
      if(o.label)S.txt(o.label,x,y+4,o.size||11,o.tc||"#1f2933","center",1)},
    /* space-filling molecules; s = scale (1 = oxygen radius 9) */
    mol(t,x,y,s,rot){s=s||1;const C={H:["#f4f6f8",6.4],O:["#d9362b",9],C:["#4a5258",9.6],N:["#3f6fd1",9.2],Cl:["#58b947",11.5],S:["#e3c02c",11],Br:["#9a3b1f",12.5],Mg:["#8fa3ad",12],Na:["#b98ad9",12.5],Fe:["#a8703f",12],Al:["#aab6bd",12],Ca:["#d9b25a",13]};
      const M={H2:[["H",-4.6,0],["H",4.6,0]],O2:[["O",-6.4,0],["O",6.4,0]],N2:[["N",-5.8,0],["N",5.8,0]],Cl2:[["Cl",-8.6,0],["Cl",8.6,0]],Br2:[["Br",-9.6,0],["Br",9.6,0]],HCl:[["Cl",3,0],["H",-10,0]],HBr:[["Br",3,0],["H",-11,0]],H2O:[["H",-8,6.4],["H",8,6.4],["O",0,0]],CO2:[["O",-12,0],["O",12,0],["C",0,0]],CO:[["C",-5.5,0],["O",5.5,0]],CH4:[["H",-9,-6],["H",9,-6],["H",-7,8.6],["C",0,0],["H",6.5,8.4]],NH3:[["H",-9,4.5],["H",9,4.5],["N",0,0],["H",0,9.5]],
        C2H4:[["H",-14,-8],["H",-14,8],["H",14,-8],["H",14,8],["C",-6,0],["C",6,0]],C2H6:[["H",-14,-7],["H",-15,7],["H",14,-7],["H",15,7],["C",-6.5,0],["C",6.5,0],["H",-4,11],["H",4,-11]],MgO:[["Mg",-9,0],["O",8,0]],Mg:[["Mg",0,0]],Na:[["Na",0,0]],Fe:[["Fe",0,0]],Al:[["Al",0,0]],NaOH:[["Na",-15,0],["O",3,0],["H",13,-4]],Fe2O3:[["O",0,-11],["Fe",-12,-3],["Fe",12,-3],["O",-17,11],["O",17,11]],AlCl3:[["Cl",0,-17],["Cl",-15,9],["Cl",15,9],["Al",0,0]],CaCl2:[["Cl",-18,0],["Cl",18,0],["Ca",0,0]],CaCO3:[["Ca",-16,0],["O",9,-13],["O",9,13],["O",21,0],["C",9,0]],C6H12O6:[["H",-34,0],["O",-26,8],["H",26,-20],["C",-14,-10],["C",0,-16],["C",14,-10],["C",14,8],["C",0,14],["O",-14,8],["O",0,-30],["H",8,-36],["O",26,-14],["O",26,14],["H",34,18],["O",0,28],["H",8,34],["H",-22,-16],["H",-7,-24],["H",19,-20],["H",20,1],["H",-8,20],["C",-25,-5],["H",-30,-14],["H",6,6]],C3H8:[["H",-19,-6],["H",-17,9],["H",19,-6],["H",17,9],["H",-4,-14],["H",5,-14],["C",-11,2],["C",11,2],["C",0,-5],["H",-10,12],["H",10,12]]}[t];
      if(!M)return;const c=Math.cos(rot||0),q=Math.sin(rot||0);M.forEach(a=>{const X=a[1]*c-a[2]*q,Y=a[1]*q+a[2]*c;S.ball(x+X*s,y+Y*s,C[a[0]][1]*s,C[a[0]][0])})},
    ball(x,y,r,c){const gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.08,x,y,r);gr.addColorStop(0,SH(c,.7));gr.addColorStop(.5,c);gr.addColorStop(1,SH(c,-.3));g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=gr;g.fill();g.strokeStyle=SH(c,-.45);g.lineWidth=.8;g.stroke()},
    /* an ion: shaded ball with its symbol */
    ion(t,x,y,r,c,tc){S.ball(x,y,r,c);S.txt(t,x,y+r*.36,Math.max(8,r*.95),tc||"#fff","center",1)},
    /* animal cell outline with soft cytoplasm */
    cell(x,y,rx,ry,o){o=o||{};const pts=[];for(let i=0;i<14;i++){const a=i/14*6.283,k=1+Math.sin(i*2.3+(o.seed||0))*.035;pts.push([x+Math.cos(a)*rx*k*1.04,y+Math.sin(a)*ry*k*1.04])}const c=o.c||"#f8e3cf";const gr=g.createRadialGradient(x-rx*.25,y-ry*.3,rx*.1,x,y,rx*1.1);gr.addColorStop(0,SH(c,.55));gr.addColorStop(1,c);S.blob(pts,gr,o.s||SH(c,-.35),o.lw||2.5)},
    /* mitochondrion */
    mito(x,y,w,rot){S.pic("mito",x,y,w,{rot:rot||0})},
    /* lamp / sun glow */
    glow(x,y,r,c,a){const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,rgba(c,a));gr.addColorStop(1,rgba(c,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()},
    /* light-bulb that glows with brightness b 0..1 */
    bulb(x,y,r,b){if(b>0)S.glow(x,y,r*(1.6+b*2),"#ffd84a",.25+.55*b);g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=b>0?rgba("#ffe78a",.55+.45*b):"rgba(235,242,247,.9)";g.fill();g.strokeStyle="#7f8b94";g.lineWidth=1.6;g.stroke();g.beginPath();g.moveTo(x-r*.45,y+r*.5);g.lineTo(x-r*.25,y-r*.15);g.lineTo(x,y+r*.15);g.lineTo(x+r*.25,y-r*.15);g.lineTo(x+r*.45,y+r*.5);g.strokeStyle=b>0?"#e07b00":"#59646c";g.lineWidth=1.5;g.stroke();S.rrect(x-r*.5,y+r*.86,r,r*.62,2,lg(x-r*.5,0,x+r*.5,0,[[0,"#8b959c"],[.5,"#dfe4e8"],[1,"#7a848b"]]),"#59646c",1)},
    /* thermometer: fraction f full */
    therm(x,y,h,f){S.rrect(x-4,y,8,h,4,"rgba(255,255,255,.92)","#93a0aa",1.2);S.ball(x,y+h+4,8,"#d9362b");const k=Math.max(0,Math.min(1,f))*(h-8);S.rect(x-1.8,y+h-k,3.6,k+2,"#d9362b");for(let i=0;i<=10;i++)S.ln(x+4,y+4+i*(h-8)/10,x+(i%5?7:9),y+4+i*(h-8)/10,"#59646c",.9)}
  });
  /* graph with round-number scales */
  const nice=(a,b,n)=>{const r=(b-a)/n,m=Math.pow(10,Math.floor(Math.log10(r))),q=r/m;return(q<1.5?1:q<2.25?2:q<3.5?2.5:q<7.5?5:10)*m};
  S.plot=(b,o,series,marks)=>{const X=v=>b.x+(v-o.xmin)/(o.xmax-o.xmin)*b.w,Y=v=>b.y+b.h-(v-o.ymin)/(o.ymax-o.ymin)*b.h;
    S.rect(b.x,b.y,b.w,b.h,"#fff","#b9c4ce",1.2);const fm=v=>{v=Math.abs(v)<1e-9?0:v;return o.plain?String(Math.round(v)):Math.abs(v)>=1000?Math.round(v).toLocaleString("en-GB"):String(+v.toFixed(3)).replace("-","−")};
    const sx=o.xstep||nice(o.xmin,o.xmax,b.w<160?3:5),sy=o.ystep||nice(o.ymin,o.ymax,b.h<130?3:5);let wmax=0;
    for(let v=Math.ceil(o.xmin/sx-1e-6)*sx;v<=o.xmax+sx*1e-6;v+=sx){const x=X(v);if(x>b.x+1&&x<b.x+b.w-1)S.ln(x,b.y,x,b.y+b.h,"#e6ecf1",1);S.ln(x,b.y+b.h,x,b.y+b.h+4,"#7f8b94",1);if(!o.noxt)S.txt(fm(v),x,b.y+b.h+16,11,"#3d4f5c","center")}
    for(let v=Math.ceil(o.ymin/sy-1e-6)*sy;v<=o.ymax+sy*1e-6;v+=sy){const y=Y(v);if(y>b.y+1&&y<b.y+b.h-1)S.ln(b.x,y,b.x+b.w,y,"#e6ecf1",1);S.ln(b.x-4,y,b.x,y,"#7f8b94",1);if(!o.noyt){S.txt(fm(v),b.x-7,y+4,11,"#3d4f5c","right");wmax=Math.max(wmax,g.measureText(fm(v)).width)}}
    if(o.ymin<0&&o.ymax>0)S.ln(b.x,Y(0),b.x+b.w,Y(0),"#9aa7b2",1.2);
    if(o.xl)S.txt(o.xl,b.x+b.w/2,b.y+b.h+(o.noxt?16:32),12.5,"#3d4f5c","center");if(o.yl){g.save();g.translate(b.x-wmax-16,b.y+b.h/2);g.rotate(-Math.PI/2);S.txt(o.yl,0,0,12.5,"#3d4f5c","center");g.restore()}
    g.save();g.beginPath();g.rect(b.x,b.y-3,b.w,b.h+6);g.clip();
    (series||[]).forEach(s=>{g.beginPath();g.setLineDash(s.dash||[]);let first=true;const pts=s.pts||Array.from({length:161},(_,i)=>{const x=o.xmin+(o.xmax-o.xmin)*i/160;return[x,s.f(x)]});
      pts.forEach(p=>{if(p[1]==null||isNaN(p[1])){first=true;return}const px=X(p[0]),py=Y(p[1]);if(first){g.moveTo(px,py);first=false}else g.lineTo(px,py)});g.strokeStyle=s.c||"#1a56c4";g.lineWidth=s.w||2.6;g.lineJoin="round";g.stroke();g.setLineDash([])});
    g.restore();(marks||[]).forEach(m=>{g.beginPath();g.arc(X(m.x),Y(m.y),m.r||6,0,7);g.fillStyle=m.c||"#d9482b";g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke()});return{X,Y}};
  /* level gauge */
  S.bar=(x,y,w,h,frac,c,label)=>{const f=Math.max(0,Math.min(1,frac||0));S.rrect(x,y,w,h,5,"#eef2f6","#b9c4ce",1.2);if(f>0){g.save();g.beginPath();g.rect(x+1,y+h*(1-f),w-2,h*f-1);g.clip();S.rrect(x+1,y+1,w-2,h-2,4,lg(x,0,x+w,0,[[0,SH(S.hex(c||"#2fa3a3"),.25)],[1,SH(S.hex(c||"#2fa3a3"),-.1)]]),null);g.restore()}if(label)S.txt(label,x+w/2,y+h+15,11,"#3d4f5c","center")};
  S.arrow=(x1,y1,x2,y2,c,w)=>{w=w||2;const a=Math.atan2(y2-y1,x2-x1),h=6.5+w*1.9,L=Math.hypot(x2-x1,y2-y1),hh=Math.min(h,L*.7),bx=x2-Math.cos(a)*hh*.8,by=y2-Math.sin(a)*hh*.8;S.ln(x1,y1,bx,by,c,w);g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-hh*Math.cos(a-.46),y2-hh*Math.sin(a-.46));g.lineTo(bx,by);g.lineTo(x2-hh*Math.cos(a+.46),y2-hh*Math.sin(a+.46));g.closePath();g.fillStyle=c||'#1f2933';g.fill()};
  const T0=S.txt;S.txt=(s,x,y,sz,c,al,b)=>T0(s,x,y,sz&&sz<8?sz:Math.max(sz||14,S.tiny?8:10.5),c,al,b);
  S.ion=(t,x,y,r,c,tc)=>{S.ball(x,y,r,c);T0(t,x,y+r*.34,Math.max(7,r*.92),tc||"#fff","center",1)};
  /* filter funnel with paper: o.residue colour, o.liquid */
  S.funnel=(cx,y,w,o)=>{o=o||{};const h=w*.62;if(o.residue||o.liquid){g.beginPath();g.moveTo(cx-w*.43,y+6);g.lineTo(cx,y+h-4);g.lineTo(cx+w*.43,y+6);g.closePath();g.fillStyle="#fbfaf4";g.fill();g.strokeStyle="#cfc9b4";g.lineWidth=1;g.stroke()}if(o.liquid){const k=.42;g.beginPath();g.moveTo(cx-w*.43*(1-k),y+6+(h-10)*k);g.lineTo(cx,y+h-6);g.lineTo(cx+w*.43*(1-k),y+6+(h-10)*k);g.closePath();g.fillStyle=rgba(S.hex(o.liquid),.75);g.fill()}if(o.residue)for(let i=0;i<46;i++){const k=(i*.618)%1,yy=y+h*(.52+k*.38),hw=w*.43*(1-(yy-y)/h)*.95;S.ball(cx+hw*(((i*.7548)%1)*2-1),yy,2.8,o.residue)}
    path([[cx-w/2,y],[cx-5,y+h],[cx-5,y+h+w*.34],[cx+5,y+h+w*.27],[cx+5,y+h],[cx+w/2,y]]);g.closePath();g.fillStyle=GLF;g.fill();g.strokeStyle=GL;g.lineWidth=2.4;g.lineJoin="round";g.stroke()};
  /* evaporating basin */
  S.basin=(cx,y,w,o)=>{o=o||{};const h=w*.34;const bowl=()=>{g.beginPath();g.moveTo(cx-w/2,y);g.quadraticCurveTo(cx-w*.42,y+h,cx,y+h);g.quadraticCurveTo(cx+w*.42,y+h,cx+w/2,y);g.closePath()};bowl();g.fillStyle=lg(cx-w/2,0,cx+w/2,0,[[0,"#dfe3e6"],[.4,"#ffffff"],[1,"#c3c9ce"]]);g.fill();S.ell(cx,y,w/2,w*.085,"#eef1f3","#9aa5ad",1.6);if(o.liquid)S.ell(cx,y+w*.022,w*.42,w*.055,rgba(S.hex(o.liquid),.9));bowl();g.strokeStyle="#9aa5ad";g.lineWidth=1.8;g.stroke()};
  S.crystal=(x,y,s,c)=>{S.poly([[x-s*.6,y+s*.5],[x-s*.75,y-s*.15],[x-s*.1,y-s*.8],[x+s*.6,y-s*.35],[x+s*.7,y+s*.4]],lg(x-s,y-s,x+s,y+s,[[0,SH(c,.6)],[1,c]]),SH(c,-.35),1);S.ln(x-s*.1,y-s*.8,x,y,SH(c,.5),1);S.ln(x,y,x+s*.7,y+s*.4,SH(c,.5),1);S.ln(x,y,x-s*.6,y+s*.5,SH(c,-.15),1)};
  S.steam=(x,y,n,w)=>{const t=S._t||0;for(let i=0;i<n;i++){const u=(t*.3+i/n)%1,X=x+(i-(n-1)/2)*(w||22);S.curve([[X,y-u*46],[X+6,y-u*46-9],[X-4,y-u*46-18],[X+4,y-u*46-27]],`rgba(140,165,185,${.75*(1-u)})`,3)}};
  /* DNA double helix seen from the side, and single nucleotides */
  const BC={A:"#f2a93b",T:"#e0685b",U:"#c86fc0",C:"#5f9fe0",G:"#5dbb78"};S.BC=BC;
  S.helix=(x0,x1,y,amp,per,ph,o)=>{o=o||{};const w=x=>(x-x0)/per*6.283+ph,bs="ATGCCGTAGCAT";for(let x=x0+4,i=0;x<x1;x+=per/10,i++){const a1=Math.sin(w(x))*amp,b=bs[i%12],c={A:"T",T:"A",G:"C",C:"G"}[b];if(Math.abs(a1)<amp*.16)continue;S.ln(x,y+a1,x,y,BC[b],o.bw||3.2);S.ln(x,y,x,y-a1,BC[c],o.bw||3.2)}
    const seg=(sg,c)=>{for(let x=x0;x<x1;x+=3){const d=Math.cos(w(x))*sg;S._hs.push([d,x,y+sg*Math.sin(w(x))*amp,Math.min(x1,x+3.4),y+sg*Math.sin(w(Math.min(x1,x+3.4)))*amp,c])}};S._hs=[];seg(1,o.c1||"#3f6fb5");seg(-1,o.c2||"#7a5ea8");S._hs.sort((p,q)=>p[0]-q[0]).forEach(h=>{g.lineCap="round";S.ln(h[1],h[2],h[3],h[4],SH(h[5],h[0]<0?.35:0),o.w||6)});g.lineCap="butt"};
  /* one nucleotide: x = left, y = backbone side, dir = 1 points down, -1 points up; purines are longer */
  S.nuc=(b,x,y,dir,w,o)=>{o=o||{};const c=BC[b],L=(b==="A"||b==="G"?27:19)*(o.k||1),m=x+w/2,e=y+dir*L,r=w/2-1.5;g.beginPath();g.moveTo(m-r,y);g.lineTo(m-r,e);if(b==="A"||b==="G"){if(b==="A"){g.lineTo(m,e-dir*6);g.lineTo(m+r,e)}else{g.quadraticCurveTo(m,e-dir*10,m+r,e)}}else{if(b==="C"){g.quadraticCurveTo(m,e+dir*10,m+r,e)}else{g.lineTo(m,e+dir*6);g.lineTo(m+r,e)}}g.lineTo(m+r,y);g.closePath();g.fillStyle=lg(m-r,0,m+r,0,[[0,SH(c,.3)],[1,c]]);g.fill();g.strokeStyle=o.hot?"#c0241a":SH(c,-.4);g.lineWidth=o.hot?3:1;g.stroke();if(w>13)T0(b,m,y+dir*L*.5+w*.17+(dir<0?-1:1),Math.min(15,w*.55),"#1f2933","center",1)};
  /* sugar-phosphate backbone */
  S.spine=(x0,x1,y,c)=>{S.rrect(x0,y-4,x1-x0,8,4,c||"#8fa3b8",SH(c||"#8fa3b8",-.3),1);for(let x=x0+7;x<x1-3;x+=14)S.circ(x,y,2.6,"rgba(255,255,255,.7)")};
  /* ---- v5.5: more apparatus ---- */
  /* clear glass tube along points */
  S.glass=(pts,w,inC)=>{const d=(lw,c)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineWidth=lw;g.strokeStyle=c;g.lineJoin="round";g.lineCap="butt";g.stroke()};d(w+3.2,"#86a4b8");d(w,"#f2f8fb");if(inC)d(w*.72,inC);d(w*.2,"rgba(255,255,255,.95)")};
  /* retort stand with base at yb */
  S.stand=(x,yb,h,bw)=>{bw=bw||74;S.rrect(x-3.5,yb-h,7,h,3,lg(x-3.5,0,x+3.5,0,[[0,"#6f7c86"],[.4,"#e6ebee"],[1,"#59656e"]]),"#4a545b",.8);S.rrect(x-bw*.3,yb-10,bw,10,3,lg(0,yb-10,0,yb,[[0,"#56626b"],[1,"#2b343a"]]),"#1d2429",1)};
  S.clamp=(x,y,x2)=>{S.rrect(Math.min(x,x2),y-2.5,Math.abs(x2-x),5,2,lg(0,y-3,0,y+3,[[0,"#d3dade"],[1,"#6f7c86"]]),"#4a545b",.8);S.rrect(x-7,y-7,14,14,3,"#68757e","#39434a",1);S.rrect(x2-5,y-6,10,12,3,"#7d8a93","#39434a",1)};
  /* round-bottomed flask: centre of the bulb, radius, neck height */
  S.rflask=(cx,cy,r,nh,o)=>{o=o||{};const nw=r*.3,a=Math.asin(nw/r),sh=()=>{g.beginPath();g.moveTo(cx-nw,cy-r-nh);g.lineTo(cx-nw,cy-r*Math.cos(a));g.arc(cx,cy,r,-Math.PI/2-a,-Math.PI/2+a,true);g.lineTo(cx+nw,cy-r-nh);g.closePath()};g.save();sh();g.fillStyle=GLF;g.fill();g.clip();if(o.level>0)liquid(cx-r,cy+r-2*r*o.level,2*r,2*r*o.level+2,o.liquid||"#9fd3ef",o.alpha||.78);if(o.inside)o.inside();g.restore();
    g.save();g.globalAlpha=.6;g.strokeStyle="#fff";g.lineWidth=r*.1;g.beginPath();g.arc(cx,cy,r*.8,Math.PI*1.02,Math.PI*1.42);g.stroke();g.restore();sh();g.strokeStyle=GL;g.lineWidth=2.4;g.stroke();S.ell(cx,cy-r-nh,nw+3,3,"rgba(255,255,255,.6)",GL,1.6)};
  /* Liebig condenser from (x1,y1) down to (x2,y2), with cooling water in at the bottom and out at the top */
  S.condenser=(x1,y1,x2,y2,w)=>{w=w||24;const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1),t=S._t||0;g.save();g.translate(x1,y1);g.rotate(a);const A=L*.16,B=L*.84;S.rrect(A,-w/2,B-A,w,w*.4,lg(0,-w/2,0,w/2,[[0,"#d6eefa"],[.4,"#a9d8f0"],[1,"#6fb4d8"]]),"#5f93b0",1.8);for(let i=0;i<10;i++){const u=1-((t*.12+i*.1)%1);S.circ(A+8+(B-A-16)*u,(i%2?-1:1)*w*.33,1.5,"rgba(255,255,255,.85)")}S.rrect(0,-5,L,10,3,"rgba(246,251,254,.95)","#7f9fb3",1.4);S.rect(4,-3.4,L-8,2,"rgba(255,255,255,.95)");S.rrect(A+6,-w/2-12,8,13,2,"#a9d8f0","#5f93b0",1.3);S.rrect(B-16,w/2-1,8,13,2,"#a9d8f0","#5f93b0",1.3);g.restore();
    const P=(u,v)=>[x1+Math.cos(a)*u-Math.sin(a)*v,y1+Math.sin(a)*u+Math.cos(a)*v];return{out:P(A+10,-w/2-12),in:P(B-12,w/2+12)}};
  /* electric heating mantle for a round flask; heat 0..1 makes it glow */
  S.mantle=(cx,y,w,h,heat)=>{S.rrect(cx-w/2,y,w,h,8,lg(0,y,0,y+h,[[0,"#8b97a1"],[.25,"#c9d2d9"],[1,"#5d6a74"]]),"#39444c",1.5);if(heat>0)S.glow(cx,y+2,w*.42,"#ff6a2a",.25+heat*.5);S.ell(cx,y+3,w*.36,6,heat>0?S.hex(`rgb(${Math.round(90+heat*150)},${Math.round(50+heat*50)},40)`):"#3c444a","#2a3136",1.4);S.circ(cx+w*.34,y+h*.62,7,"#2c353b","#11171a",1.2);S.ln(cx+w*.34,y+h*.62,cx+w*.34+Math.cos(-2.4+heat*4)*6,y+h*.62+Math.sin(-2.4+heat*4)*6,"#fff",2);S.circ(cx-w*.34,y+h*.62,4,heat>0?"#ff4b3a":"#5b2420","#2a1210",1)};
  /* liquid-crystal number display */
  S.lcd=(x,y,w,h,t,sz)=>{S.rrect(x,y,w,h,4,lg(0,y,0,y+h,[[0,"#b9cbb0"],[1,"#d6e4cc"]]),"#4c5a4a",1.6);S.rect(x+2,y+2,w-4,2,"rgba(0,0,0,.18)");S.txt(t,x+w-7,y+h*.5+(sz||15)*.36,sz||15,"#1b2a1c","right",1)};
  /* top-pan balance: top of the pan at y */
  S.balance=(cx,y,w,t)=>{const h=46;S.shadow(cx,y+h+12,w*.6);S.ell(cx,y+4,w*.42,6,lg(cx-w*.4,0,cx+w*.4,0,[[0,"#9aa6ae"],[.4,"#f6f9fa"],[1,"#8b979f"]]),"#5f6b73",1.3);S.rrect(cx-9,y+6,18,9,2,"#7d8a93",null);S.poly([[cx-w*.44,y+14],[cx+w*.44,y+14],[cx+w*.5,y+h+10],[cx-w*.5,y+h+10]],lg(0,y+14,0,y+h+10,[[0,"#f4f7f9"],[.5,"#d7dfe5"],[1,"#a9b5be"]]),"#6b7881",1.5);S.lcd(cx-w*.3,y+22,w*.6,24,t,16)};
  /* gas syringe lying flat; f = 0..1 full; max = scale */
  S.syringe=(x,y,w,h,f,max)=>{f=Math.max(0,Math.min(1,f));const px=x+8+f*(w-26);S.rrect(px,y+h*.38,w*.52,h*.24,2,lg(0,y+h*.38,0,y+h*.62,[[0,"#f4f8fa"],[1,"#a9b9c4"]]),"#6f8392",1);S.rrect(px+w*.52-4,y+h*.1,8,h*.8,3,"#c5d1d9","#6f8392",1.2);S.rrect(x,y,w,h,5,"rgba(226,239,247,.5)",GL,2.2);S.rrect(px,y+3,13,h-6,3,lg(px,0,px+13,0,[[0,"#4d5a63"],[.5,"#a5b1b9"],[1,"#3b464d"]]),"#2b343a",1);S.rect(x+w-3,y-4,6,h+8,"rgba(190,210,222,.9)",GL,1.4);for(let i=0;i<=20;i++){const q=x+14+i*(w-26)/20;S.ln(q,y+h,q,y+h-(i%5?5:10),"rgba(40,60,80,.85)",i%5?.8:1.3);if(i%5===0)S.txt(String(Math.round(max*i/20)),q,y+h+13,10.5,"#3d4f5c","center")}shine(x+10,y+4,w-20,4);S.rrect(x-15,y+h/2-4,16,8,2,"#e9f2f7",GL,1.5)};
  /* measuring cylinder */
  S.cyl=(x,y,w,h,f,c,o)=>{o=o||{};g.save();g.beginPath();g.rect(x,y,w,h);g.fillStyle=GLF;g.fill();g.clip();if(o.inv){liquid(x,y+h*f,w,h*(1-f)+4,c||"#9fd3ef",.72)}else if(f>0)liquid(x,y+h*(1-f),w,h*f+2,c||"#9fd3ef",.78);if(o.inside)o.inside();g.restore();for(let i=1;i<10;i++){const yy=y+h*i/10;S.ln(x+w,yy,x+w-(i%5?7:12),yy,"rgba(40,60,80,.8)",i%5?.9:1.4)}shine(x+w*.2,y+4,w*.2,h-8);S.ln(x,y,x,y+h,GL,2.2);S.ln(x+w,y,x+w,y+h,GL,2.2);if(o.inv)S.ln(x,y,x+w,y,GL,2.4);else{S.ln(x,y+h,x+w,y+h,GL,2.4);S.poly([[x-7,y+h+7],[x+w+7,y+h+7],[x+w+2,y+h],[x-2,y+h]],"rgba(200,220,232,.95)",GL,1.5)}};
  /* rubber bung */
  S.bung=(cx,y,w,h)=>S.poly([[cx-w/2-2,y],[cx+w/2+2,y],[cx+w/2-2,y+h],[cx-w/2+2,y+h]],lg(cx-w/2,0,cx+w/2,0,[[0,"#7a4a36"],[.4,"#b57a5e"],[1,"#5f3626"]]),"#47271a",1.2);
  /* mix two #rrggbb colours */
  S.mix=(a,b,k)=>{k=Math.max(0,Math.min(1,k));const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,"0")).join("")};
  /* word-wrapped text; returns the next y */
  S.wrap=(t,x,y,w,sz,c,al,b,lh)=>{sz=Math.max(10.5,sz||12);g.font=(b?"700 ":"")+sz+'px "HubSans","Open Sans",system-ui,Segoe UI,Arial';let l="";for(const q of String(t).split(" ")){const m=l?l+" "+q:q;if(l&&g.measureText(m).width>w){S.txt(l,x,y,sz,c,al,b);y+=lh||sz*1.32;l=q;g.font=(b?"700 ":"")+sz+'px "HubSans","Open Sans",system-ui,Segoe UI,Arial'}else l=m}if(l)S.txt(l,x,y,sz,c,al,b);return y+(lh||sz*1.32)};
  /* remember time for animated artwork */
  const L=S.loop;S.loop=fn=>L((dt,t)=>{S._t=t;fn(dt,t)});
}
