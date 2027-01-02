/* ===== Simulations B: Biology (0610 and shared with 9700) ===== */
SIM("osmosis","Osmosis in cells",{bio:["3.2"],alevel:["4.5","4.8"]},"Put a plant or animal cell in solutions of different concentration and see which way water moves.",S=>{
  const K=S.select("Cell",[["p","Plant cell (potato)"],["a","Animal cell (red blood cell)"]]),C=S.slider("Sucrose solution outside",0,1,0.3,0.05," mol/dm³");let r=1;const iso=.3,chg=c=>Math.max(-30,(iso-c)*55);
  S.loop((dt,t)=>{const d=iso-C.v,target=1+Math.max(-.32,Math.min(.3,d*.9));r+=(target-r)*dt*2;S.clear();const cx=195,cy=200,g=S.g;S.rrect(26,36,338,328,14,S.grad(0,36,0,364,[[0,"#eef7fc"],[1,"#d5eaf5"]]),"#9fb9c9",2);
    for(let i=0;i<46;i++){const k=(i*.618)%1;S.ball(40+((i*71+t*9*(k+.3))%310),50+((i*43+t*7*(1-k))%300),2.4,"#58a9dd")}
    for(let i=0;i<Math.round(C.v*44);i++)S.ball(44+((i*97+t*5)%302),54+((i*53+t*4)%292),5,"#e39a1c");
    if(K.v==="p"){const bow=Math.max(-3,(r-1)*34),sc=r>.86?1:1-(.86-r)*1.5,W=104,H=92;
      const box=(w,h,bw,f,s,lw)=>{g.beginPath();g.moveTo(cx-w+12,cy-h);g.quadraticCurveTo(cx,cy-h-bw,cx+w-12,cy-h);g.quadraticCurveTo(cx+w,cy-h,cx+w,cy-h+12);g.quadraticCurveTo(cx+w+bw,cy,cx+w,cy+h-12);g.quadraticCurveTo(cx+w,cy+h,cx+w-12,cy+h);g.quadraticCurveTo(cx,cy+h+bw,cx-w+12,cy+h);g.quadraticCurveTo(cx-w,cy+h,cx-w,cy+h-12);g.quadraticCurveTo(cx-w-bw,cy,cx-w,cy-h+12);g.quadraticCurveTo(cx-w,cy-h,cx-w+12,cy-h);g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw;g.stroke()}};
      box(W,H,bow,sc<1?"rgba(213,234,245,.95)":"#eef6e2","#5b8f3a",9);box(W,H,bow,null,"#a9cf86",4);
      const pw=(W-6)*sc,ph=(H-6)*sc;if(sc<1){const q=[];for(let i=0;i<18;i++){const a=i/18*6.283,c=Math.cos(a),s2=Math.sin(a),m=1/Math.pow(Math.pow(Math.abs(c),3.2)+Math.pow(Math.abs(s2),3.2),1/3.2),j=1+Math.sin(i*2.7)*.045;q.push([cx+c*m*pw*j,cy+s2*m*ph*j])}S.blob(q,S.grad(cx-pw,cy-ph,cx+pw,cy+ph,[[0,"#f3f6dc"],[1,"#dfe9b9"]]),"#b98a2a",2.2)}else box(pw,ph,bow,"#eff3d3","#b98a2a",2);
      const vr=Math.max(.5,Math.min(1,.62+(r-.68)*.95)),vw=(W-30)*Math.min(sc,1)*vr,vh=(H-26)*Math.min(sc,1)*vr;S.ell(cx+4,cy+4,vw,vh,S.grad(cx-vw,cy-vh,cx+vw,cy+vh,[[0,"#dff1fb"],[1,"#9fd0ea"]]),"#4f93b8",1.8);S.txt("vacuole",cx+4,cy+8,13,"#1f4f68","center",1);
      const nx=cx-pw+22,ny=cy-ph+20;S.ell(nx,ny,13,11,S.grad(nx-13,ny-11,nx+13,ny+11,[[0,"#cdb6e6"],[1,"#8f6cb8"]]),"#5f4487",1.2);S.circ(nx+2,ny+1,3.2,"#5f4487");
      for(let i=0;i<4;i++)S.ell(cx+pw-16-(i%2)*9,cy+ph-14-i*9,5,3.6,"#fffbe8","#b9a86a",.9,i);
      S.lab("cell wall",64,62,cx-W+6,cy-H+4,{al:"left"});S.lab("cell membrane",352,346,cx+pw-10,cy+ph-2,{al:"right"});S.lab("nucleus",44,352,nx-4,ny+8,{al:"left"})}
    else{const burst=C.v<.1;if(burst){const gr=g.createRadialGradient(cx,cy,10,cx,cy,135);gr.addColorStop(0,"rgba(217,54,43,.45)");gr.addColorStop(1,"rgba(217,54,43,0)");g.fillStyle=gr;g.fillRect(60,70,270,260);for(let i=0;i<7;i++){const a=i*.9+.2,R=78+(i%2)*16;S.curve([[cx+Math.cos(a)*R,cy+Math.sin(a)*R],[cx+Math.cos(a+.3)*(R+9),cy+Math.sin(a+.3)*(R+9)],[cx+Math.cos(a+.62)*(R-5),cy+Math.sin(a+.62)*(R-5)]],"#b5342a",6)}S.halo("haemoglobin leaks out",cx,cy+4,13,"#8a2019","center",1)}
      else if(d>.03){const R=86*Math.min(1.16,r),gr=g.createRadialGradient(cx-30,cy-34,8,cx,cy,R);gr.addColorStop(0,"#ff9a8c");gr.addColorStop(.55,"#ea4f3f");gr.addColorStop(1,"#b8281d");g.beginPath();g.arc(cx,cy,R,0,7);g.fillStyle=gr;g.fill();g.strokeStyle="#8a1f16";g.lineWidth=2;g.stroke();S.txt("swollen cell",cx,cy+6,13,"#fff","center",1)}
      else if(d<-.03)S.pic("rbcshrunk",cx,cy,Math.max(120,176*r)*1.05);else S.pic("rbc",cx,cy,172)}
    const n=Math.round(Math.abs(d)*10);for(let i=0;i<n;i++){const a=(i+.5)/n*6.283+Math.sin(t)*.05,mv=((t*.7+i*.3)%1)*12,r1=d>0?156-mv:98+mv,r2=d>0?122-mv:132+mv;S.arrow(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1*.9,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2*.9,"#1f78c1",3.5)}
    S.legend(440,372,[["sucrose","#e39a1c"]]);S.legend(530,372,[["water","#58a9dd"]]);
    S.plot({x:440,y:50,w:250,h:250},{xmin:0,xmax:1,ymin:-30,ymax:20,xl:"Sucrose concentration / mol/dm³",yl:"Change in mass / %"},[{f:chg},{f:()=>0,c:"#9bb",w:1,dash:[4,4]}],[{x:C.v,y:chg(C.v)}]);
    const st=Math.abs(d)<.03?"no net movement of water (same water potential inside and outside)":d>0?"water enters the cell by osmosis":"water leaves the cell by osmosis";
    S.out(`${st.charAt(0).toUpperCase()+st.slice(1)}. ${K.v==="p"?(d>.03?"The cell becomes <b>turgid</b>; the cell wall stops it bursting.":d<-.2?"The cell is <b>plasmolysed</b>: the membrane pulls away from the cell wall.":d<-.03?"The cell becomes <b>flaccid</b>.":""):(C.v<.1?"The animal cell <b>bursts</b> (lysis): it has no cell wall.":d<-.03?"The cell shrinks and becomes <b>crenated</b>.":"")}`)});
  S.note("Water moves from a region of higher water potential (dilute solution) to lower water potential through a partially permeable membrane. Where does the graph cross zero, and what does that tell us?")});

SIM("enzyme","Enzymes: temperature and pH",{bio:["5.1","5.2"],alevel:["3.1","3.2","3.3"]},"Change temperature and pH and watch the active site and the rate of reaction.",S=>{
  const E={amy:["Salivary amylase",37,7],pep:["Pepsin (stomach)",37,2],try:["Trypsin (small intestine)",37,8.5],thermo:["Enzyme from hot-spring bacteria",75,7]};
  const K=S.select("Enzyme",Object.keys(E).map(k=>[k,E[k][0]])),T=S.slider("Temperature",0,100,37,1," °C"),PH=S.slider("pH",1,12,7,0.5);
  const fT=(t,o)=>t<=o?Math.pow(2,(t-o)/10):Math.max(0,1-Math.pow((t-o)/14,2)),fP=(p,o)=>Math.exp(-Math.pow((p-o)/1.4,2));let ph=0;
  S.loop(dt=>{const e=E[K.v],rt=fT(T.v,e[1]),rp=fP(PH.v,e[2]),rate=rt*rp,den=T.v>e[1]+6||Math.abs(PH.v-e[2])>2.2;ph=(ph+dt*(.3+rate*1.5))%1;S.clear();
    const cx=150,cy=185,g=S.g;
    const EZ=S.grad(cx-95,cy-95,cx+80,cy+95,[[0,"#a8e0d2"],[.5,"#5fb8a6"],[1,"#348a7a"]]);g.beginPath();
    if(!den){g.moveTo(cx+76,cy-30);g.lineTo(cx+38,cy-30);g.lineTo(cx+20,cy-12);g.lineTo(cx+36,cy);g.lineTo(cx+20,cy+12);g.lineTo(cx+38,cy+30);g.lineTo(cx+76,cy+30)}else{g.moveTo(cx+80,cy-12);g.lineTo(cx+58,cy-26);g.lineTo(cx+30,cy-6);g.lineTo(cx+52,cy+6);g.lineTo(cx+44,cy+34);g.lineTo(cx+68,cy+46)}
    const wob=den?1:0;g.bezierCurveTo(cx+70+wob*14,cy+96,cx-10,cy+104-wob*18,cx-58,cy+78+wob*12);g.bezierCurveTo(cx-112+wob*16,cy+46,cx-108,cy-44+wob*20,cx-62,cy-78);g.bezierCurveTo(cx-12,cy-108+wob*18,cx+66+wob*18,cy-96,den?cx+80:cx+76,den?cy-12:cy-30);g.closePath();g.fillStyle=EZ;g.fill();g.strokeStyle="#1f5f54";g.lineWidth=2.2;g.stroke();
    S.g.beginPath();S.g.ellipse(cx-42,cy-48,24,12,-.6,0,7);S.g.fillStyle="rgba(255,255,255,.35)";S.g.fill();S.txt("enzyme",cx-34,cy+8,14,"#0f3f37","center",1);if(den)S.txt("(denatured)",cx-34,cy+26,13,"#0f3f37","center",1);
    S.lab("active site",cx+24,cy-112,cx+(den?48:32),cy-(den?4:14),{al:"center"});
    const half=(x,y,top,rot)=>{g.save();g.translate(x,y);g.rotate(rot||0);g.beginPath();const k=top?-1:1;g.moveTo(16,k*28);g.lineTo(0,k*11);g.lineTo(14,0);g.lineTo(56,0);g.lineTo(56,k*28);g.closePath();g.fillStyle=top?S.grad(0,-28,56,0,[[0,"#ffd58a"],[1,"#f0a230"]]):S.grad(0,0,56,28,[[0,"#ffb37a"],[1,"#dd6f2a"]]);g.fill();g.strokeStyle="#8a4a12";g.lineWidth=1.8;g.stroke();g.restore()};
    const dock=cx+22;if(!den){if(ph<.4){const k=ph/.4,x=dock+150*(1-k)*(1-k);half(x,cy,1);half(x,cy,0);S.halo("substrate",x+30,cy+48,12,"#3d4f5c","center")}
        else if(ph<.62){half(dock,cy,1);half(dock,cy,0);S.halo("enzyme–substrate complex",cx+14,cy+122,13,"#1a56c4","center",1)}
        else{const k=(ph-.62)/.38;half(dock+k*120,cy-k*46,1,-k*.5);half(dock+k*120,cy+k*46,0,k*.5);S.halo("products",dock+k*120+30,cy-k*46-40,12,"#3d4f5c","center")}}
    else{const k=Math.abs(((ph*2)%1)-.5)*2,x=cx+92+k*60;half(x,cy,1,.1);half(x,cy,0,.1);S.halo("substrate no longer fits",cx+110,cy+62,12,"#c0392b","center",1)}
    S.plot({x:405,y:20,w:290,h:130},{xmin:0,xmax:100,ymin:0,ymax:1,xl:"Temperature / °C",yl:"Rate"},[{f:t=>fT(t,e[1])*rp}],[{x:T.v,y:rate}]);
    S.plot({x:405,y:222,w:290,h:130},{xmin:1,xmax:12,ymin:0,ymax:1,xl:"pH",yl:"Rate"},[{f:p=>fP(p,e[2])*rt}],[{x:PH.v,y:rate}]);
    S.out(`Relative rate: <b>${(rate*100).toFixed(0)}%</b>. Optimum: ${e[1]} °C and pH ${e[2]}. ${den?"<b>Denatured</b>: the shape of the active site has changed, so the substrate no longer fits.":T.v<e[1]-10?"Low temperature: less kinetic energy, so fewer successful collisions. The enzyme is not denatured.":"Enzyme and substrate collide often and form enzyme-substrate complexes."}`)});
  S.note("Ask: why does the rate fall quickly above the optimum temperature but slowly below it? Use the words kinetic energy, collisions, active site and denatured.")});

SIM("photosynthesis","Limiting factors in photosynthesis",{bio:["6.2"],alevel:["13.2"]},"Change light, carbon dioxide and temperature for a piece of pondweed and count the oxygen bubbles.",S=>{
  const L=S.slider("Light intensity",0,100,40,1," %"),C=S.slider("Carbon dioxide",0,0.2,0.04,0.01," %"),T=S.slider("Temperature",5,50,25,1," °C");
  const fT=t=>t<=30?Math.pow(2,(t-30)/10):Math.max(0,1-Math.pow((t-30)/14,2)),rate=(l,c,t)=>Math.min(l/60,c/.1,1)*fT(t)*100;let B=[],acc=0;
  S.loop(dt=>{const r=rate(L.v,C.v,T.v);S.clear();const g=S.g;
    /* lamp with glow */
    S.bench(362);const gl=g.createRadialGradient(290,120,4,290,120,80+L.v*1.9);gl.addColorStop(0,`rgba(255,226,120,${.15+L.v/130})`);gl.addColorStop(1,"rgba(255,226,120,0)");g.fillStyle=gl;g.fillRect(30,0,350,362);
    if(L.v>0){g.beginPath();g.moveTo(282,98);g.lineTo(118,110);g.lineTo(118,320);g.lineTo(290,142);g.closePath();g.fillStyle=`rgba(255,236,150,${L.v/420})`;g.fill()}
    S.rrect(302,350,72,14,5,S.grad(0,350,0,364,[[0,"#59646c"],[1,"#2b3237"]]),null);S.ln(340,352,340,62,"#59646c",6);S.ln(340,62,312,96,"#59646c",6);S.poly([[280,92],[316,78],[330,116],[290,150]],S.grad(280,80,330,140,[[0,"#7c8891"],[1,"#2f383e"]]),"#262e33",1.3);S.ball(286,122,15,L.v?"#ffe27a":"#c9d1d7");if(L.v)S.glow(286,122,34,"#fff3b0",.35+L.v/200);
    S.beaker(44,128,190,232,{level:.84,liquid:"#bfe3f2",alpha:.45,marks:false});S.therm(210,104,190,(T.v-0)/60);
    S.tube(104,62,60,288,{level:.9,liquid:"#cdeaf5",alpha:.5,inside:()=>{
      const st=S.smooth([[134,344],[128,300],[139,250],[129,205],[136,150]],8);S.curve(st,"#3f7a34",4.5);for(let i=0;i<13;i++){const q=S.along(st,.04+i*.075),sw=Math.sin((S._t||0)*1.1+i)*.06;for(let j=0;j<5;j++)S.leaf(q[0],q[1],17-i*.35,-Math.PI/2+(j-2)*.62+sw,i%2?"#4f9a45":"#3f8f3a")}}});
    S.halo("lamp",352,46,12.5,"#3d4f5c","center",1);S.lab("pondweed",62,96,118,232,{al:"center",b:1});S.lab("oxygen bubbles",196,44,140,88,{al:"center",b:1});S.halo("water bath at "+T.v+" °C",138,380,12,"#3a2a10","center",1);
    acc+=dt*r/40;while(acc>1){acc--;B.push({x:136+S.rnd(-4,4),y:150,r:S.rnd(2.6,4)})}B.forEach(b=>b.y-=70*dt);B=B.filter(b=>b.y>90);B.forEach(b=>{S.g.beginPath();S.g.arc(b.x+Math.sin(b.y*.12)*2,b.y,b.r,0,7);S.g.fillStyle="rgba(255,255,255,.75)";S.g.fill();S.g.strokeStyle="rgba(70,120,160,.9)";S.g.lineWidth=1;S.g.stroke()});
    S.plot({x:428,y:24,w:276,h:300},{xmin:0,xmax:100,ymin:0,ymax:100,xl:"Light intensity / %",yl:"Rate of photosynthesis"},[{f:l=>rate(l,C.v,T.v)},{f:l=>rate(l,.2,30),c:"#9bb",dash:[5,5],w:1.5}],[{x:L.v,y:r}]);
    S.halo("dashed: best conditions",700,42,11.5,"#52606d","right");
    const lim=T.v>38?"temperature (enzymes are being denatured)":L.v/60<=Math.min(C.v/.1,1)&&L.v<60?"light intensity":C.v<.1?"carbon dioxide concentration":"temperature (or another factor such as chlorophyll)";
    S.out(`Rate: <b>${r.toFixed(0)}</b> (about ${Math.round(r/40*60)} bubbles per minute). Limiting factor now: <b>${lim}</b>.`)});
  S.note("The dashed line shows the best possible conditions. Raise the light until the curve levels off, then ask: what must be limiting now, and how could we test it?")});

SIM("potometer","Transpiration and the potometer",{bio:["8.2"],alevel:["7.2"]},"Change wind, light, humidity and temperature and measure how fast the bubble moves.",S=>{
  const W=S.slider("Wind speed",0,10,2,1," m/s"),L=S.slider("Light",0,100,60,5," %"),Hm=S.slider("Humidity",20,100,50,5," %"),T=S.slider("Temperature",10,40,25,1," °C");let x=640,t=0;S.button("Reset bubble",()=>{x=640;t=0});
  S.loop(dt=>{const r=(.4+L.v/100*1.2)*(1+W.v*.14)*(1.1-Hm.v/100)*(.5+T.v/40)*9;if(x>200){x-=r*dt;t+=dt}S.clear();
    const g=S.g,tm=S._t||0;
    /* capillary tube, scale, reservoir */
    S.rrect(118,300,578,15,7,"rgba(225,240,249,.9)","rgba(120,160,190,.95)",2);S.rect(122,304,570,7,"rgba(120,185,225,.55)");S.rrect(190,318,490,26,4,"#fffdf2","#b9a97a",1.2);for(let i=0;i<=110;i++){const X=200+i*4;S.ln(X,318,X,i%10?i%5?323:327:331,"#3d4f5c",i%10?.7:1.2);if(i%10===0)S.txt(String(110-i),X,341,10.5,"#1f2933","center")}S.txt("scale / mm",430,362,11.5,"#52606d","center");
    S.vessel([[300,300],[300,250]],8,"#b9d6e8");S.rrect(284,206,32,46,6,"rgba(225,240,249,.9)","rgba(120,160,190,.95)",2);S.rect(287,218,26,32,"rgba(120,185,225,.55)");S.rrect(292,262,24,9,3,"#c0392b","#7a1f12",1);S.halo("reservoir and tap",324,232,11.5,"#3d4f5c","left");S.beaker(660,306,50,66,{level:.66,liquid:"#9fd3ef",marks:false});
    S.tube(96,246,40,82,{level:.97,liquid:"#bfe3f4",alpha:.6});S.rrect(92,236,48,18,4,S.grad(92,0,140,0,[[0,"#7a4a2e"],[.5,"#b98a5f"],[1,"#6b3f26"]]),"#4a2c18",1.2);
    /* leafy shoot: bends in the wind */
    const wd=W.v*1.5+Math.sin(tm*(1+W.v*.5))*W.v*.7,st=S.smooth([[116,290],[115,236],[112+wd*.2,190],[119+wd*.5,140],[114+wd,84],[118+wd*1.4,40]],8);S.curve(st,"#3f7a34",6.5);S.curve(st,"#6aa84f",3);[[.28,1],[.36,-1],[.46,1],[.55,-1],[.65,1],[.74,-1],[.84,1],[.92,-1],[.99,1]].forEach((l,i)=>{const q=S.along(st,l[0]),fl=Math.sin(tm*(2+W.v*.6)+i)*.02*W.v;S.leaf(q[0],q[1],72-i*4.5,l[1]>0?-.42+W.v*.03+fl:Math.PI+.42-W.v*.06+fl,i%2?"#4f9a45":"#3f8f3a")});
    /* water vapour leaving the leaves */
    for(let i=0;i<Math.round(r*1.3);i++){const u=(tm*.35+i*.177)%1,k=(i*.618)%1;S.circ(60+k*110+u*(8+W.v*16)+Math.sin(i+tm)*4,200-k*130-u*34,3.2*(1-u*.4),`rgba(79,160,214,${.85*(1-u)})`)}S.halo("water vapour",206,28,12,"#1a6a9c","center",1);
    /* weather controls: lamp, fan */
    S.card(430,10,278,178);S.glow(478,58,20+L.v*.35,"#ffd84a",.15+L.v/130);S.pic("sunimg",478,58,38,{alpha:.25+L.v/135});S.txt("light "+L.v+"%",478,106,12,"#3d4f5c","center",1);
    const fa=tm*W.v*2.4;S.circ(570,58,30,"#eef3f7","#8a97a3",2);for(let k=0;k<4;k++)S.ell(570+Math.cos(fa+k*1.571)*14,58+Math.sin(fa+k*1.571)*14,14,6,"#8fb4dc","#4f7fb0",.8,fa+k*1.571);S.ball(570,58,5,"#59646c");S.ln(570,88,570,94,"#59646c",4);S.txt("wind "+W.v+" m/s",570,112,12,"#3d4f5c","center",1);
    S.therm(660,24,62,(T.v)/45);S.txt(T.v+" °C",660,112,12,"#3d4f5c","center",1);S.txt("humidity of the air",446,142,12,"#3d4f5c","left",1);S.rrect(446,150,246,16,8,"#e5eaef",null);S.rrect(446,150,246*Hm.v/100,16,8,"#5f9fc4",null);S.txt(Hm.v+"%",566,163,11.5,"#1f2933","center",1);
    const bx=Math.max(200,x);S.rrect(bx-9,303,18,9,4.5,"#ffffff","#4f6f84",1.4);S.halo("air bubble",bx,294,12,"#1f2933","center",1);if(x>200)S.arrow(bx-14,284,bx-44,284,"#1a56c4",3);S.halo("leafy shoot",48,226,12,"#2f6b3a","center",1);S.halo("airtight bung",46,262,11.5,"#5e3b24","center");
    const moved=(640-x)/4;S.out(`Bubble moved <b>${moved.toFixed(0)} mm</b> in ${t.toFixed(0)} s. Rate of water uptake = <b>${t>1?(moved/t*60).toFixed(0):"…"} mm per minute</b>.`)});
  S.note("Change one factor at a time. Wind and low humidity keep a steep water vapour gradient; light opens the stomata; warmth gives water molecules more kinetic energy.")});

SIM("cardiac","The heart and the cardiac cycle",{bio:["9.1"],alevel:["8.3"]},"Follow the pressure in the left atrium, left ventricle and aorta through one heartbeat and see when the valves open and close.",S=>{
  const HR=S.slider("Heart rate",50,150,75,5," bpm"),run=S.check("Run",true);let u=0;
  const lv=x=>x<.1?2+x*30:x<.15?5+(x-.1)*1500:x<.32?80+40*Math.sin((x-.15)/.17*2.2):x<.4?112-(x-.32)*1362:x<.45?3:2+(x-.45)*3,la=x=>x<.1?4+Math.sin(x/.1*Math.PI)*4:x<.4?3+(x-.1)*20:x<.45?9-(x-.4)*100:3+(x-.45)*2;
  const aoF=x=>x>=.15&&x<.32?lv(x)-1:x<.15?87.6-x*50.8:112-(x-.32)*50.8;
  S.loop(dt=>{if(run.v)u=(u+dt*HR.v/60*.8)%.8;const x=u,av=la(x)>lv(x),sl=lv(x)>aoF(x),sys=x>=.1&&x<.4;S.clear();
    const P=S.plot({x:58,y:20,w:290,h:318},{xmin:0,xmax:.8,ymin:0,ymax:130,xl:"Time / s (one cycle at 75 bpm)",yl:"Pressure / mmHg"},[{f:lv,c:"#d9482b"},{f:aoF,c:"#3b82c4"},{f:la,c:"#2f9e63"}]);S.ln(P.X(x),20,P.X(x),338,"#16252b",1.5,[4,3]);
    S.halo("aorta",62,90,12,"#1a56c4","left",1);S.halo("left ventricle",P.X(.335),54,12,"#d9482b","left",1);S.halo("left atrium",P.X(.5),316,12,"#1f7a45","left",1);
    /* picture of the whole heart at this stage; all four pictures are lined up on the same scale */
    const g=S.g,st=x<.15?4:x<.32?1:x<.4?2:3,I={1:[703,900,.2945,16,18.9],2:[706,900,.2935,16,0],3:[669,900,.2765,0,0],4:[673,900,.2765,0,0]}[st],U=1.16,x0=468,y0=32,w=I[0]*I[2]*U,hh=I[1]*I[2]*U,bt=sys&&x<.34?1-.02*Math.sin((x-.1)/.24*3.14):1;S.pic("heart"+st,x0-I[3]*U+w/2,y0-I[4]*U+hh/2,w*bt,{h:hh*bt});[1,2,3,4].forEach(k=>{if(k!==st)S.pic("heart"+k,-900,0,w)});
    S.lab("aorta",430,56,x0+92,70,{al:"right",b:1,c:"#a3382a"});S.lab("vena cava",430,92,x0+26,76,{al:"right",c:"#1f5f9a",b:1});S.lab("right atrium",430,150,x0+46,142,{al:"right"});S.lab("septum",430,300,609,224,{al:"right"});S.lab("right ventricle",430,244,x0+84,212,{al:"right"});S.halo("pulmonary artery",716,24,12,"#1f5f9a","right",1);S.ln(676,28,x0+150,80,"rgba(61,79,92,.75)",1);S.halo("left atrium",716,122,12,"#3d4f5c","right");S.ln(676,126,x0+158,138,"rgba(61,79,92,.75)",1);S.halo("left ventricle",716,300,12,"#3d4f5c","right");S.ln(676,288,x0+150,212,"rgba(61,79,92,.75)",1);
    [["Atrioventricular valves",av,364,346],["Semilunar valves",sl,546,346]].forEach(z=>{S.rrect(z[2],z[3],170,44,10,z[1]?"#dff3e2":"#eef1f4",z[1]?"#2f9e63":"#b9c4ce",1.5);S.txt(z[0],z[2]+85,z[3]+17,12,"#3d4f5c","center",1);S.txt(z[1]?"OPEN":"closed",z[2]+85,z[3]+36,15,z[1]?"#1f7a45":"#8a97a3","center",1)});
    {const k=1+Math.max(0,Math.sin((x-.1)/.24*3.14))*(x>.1&&x<.34?.3:0);S.txt("♥",28,386,18*k,"#d9362b","center",1);S.txt(HR.v+" beats per minute",46,386,13,"#3d4f5c","left",1)}
    S.out(`<b>${x<.1?"Atrial systole":x<.4?"Ventricular systole":"Diastole"}</b>: ${x<.1?"atria contract and push blood into the ventricles.":x<.15?"ventricles start to contract; the atrioventricular valve closes (first heart sound).":x<.32?"ventricle pressure is above aorta pressure, so the semilunar valve opens and blood leaves the heart.":x<.4?"ventricles relax; the semilunar valve closes (second heart sound).":"heart muscle relaxes and the chambers fill with blood from the veins."}`)});
  S.note("Untick Run to stop at any moment. Ask: what makes each valve open or close? (A difference in pressure on its two sides.)")});

SIM("glucose","Blood glucose control",{bio:["14.4"],alevel:["14.1"]},"Give the person a meal or exercise and watch insulin and glucagon return blood glucose to normal.",S=>{
  const dia=S.check("Type 1 diabetes (no insulin made)",false);let g=90,ins=10,glu=10,t=0,G=[],I=[],U=[];S.button("Eat a meal",()=>{g+=55});S.button("Exercise",()=>{g-=30});S.button("Inject insulin",()=>{ins+=75});
  S.loop(dt=>{const d=dt*6;t+=d;const it=dia.v?0:Math.max(0,(g-90)*1.4),gt=Math.max(0,(85-g)*1.6);if(dia.v)ins=Math.max(0,ins-ins*d*.05);else ins+=(it+8-ins)*d*.25;glu+=(gt+8-glu)*d*.25;
    g+=(-(ins-8)*.045*(g/90)+(glu-8)*.05+(dia.v?.25:0)-(g>180?(g-180)*.01:0))*d;g=Math.max(35,Math.min(320,g));
    G.push([t,g]);I.push([t,ins]);U.push([t,glu]);if(G.length>700){G.shift();I.shift();U.shift()}const x0=G[0][0],x1=Math.max(x0+120,t);S.clear();
    S.plot({x:62,y:22,w:360,h:150},{xmin:x0,xmax:x1,ymin:40,ymax:260,xl:"",yl:"Glucose / mg per 100 cm³",noxt:1},[{pts:G,c:"#d9482b"},{f:()=>90,c:"#8a97a3",dash:[5,5],w:1.4}]);S.halo("set point 90",416,134,11,"#52606d","right");
    S.plot({x:62,y:222,w:360,h:120},{xmin:x0,xmax:x1,ymin:0,ymax:90,xl:"Time / min",yl:"Hormone level"},[{pts:I,c:"#1a56c4"},{pts:U,c:"#2f9e63"}]);S.halo("insulin",72,238,12,"#1a56c4","left",1);S.halo("glucagon",126,238,12,"#2f9e63","left",1);
    /* body diagram: pancreas, blood vessel, liver */
    const tm=S._t||0,hi=ins>16,lo=glu>16;S.card(446,14,262,350);S.pic("pancreas",577,68,150);S.txt("pancreas",577,32,12,"#3d4f5c","center",1);S.pic("liver",560,300,150,{});S.txt("liver",684,262,12,"#3d4f5c","right",1);
    S.rect(456,150,242,58,S.grad(0,150,0,208,[[0,"#f3b0a6"],[.5,"#fbd9d2"],[1,"#eda196"]]));S.ln(456,150,698,150,"#b5483c",4);S.ln(456,208,698,208,"#b5483c",4);S.halo("blood",690,144,11,"#8a2f25","right");
    for(let i=0;i<Math.round(g/8);i++)S.ball(458+((i*53+tm*46)%238),158+((i*29)%43),4.2,"#f0a51e");
    if(hi)for(let i=0;i<Math.min(9,ins/8);i++){const u=(tm*.35+i/9)%1;S.ball(548+Math.sin(i*2)*26,92+u*175,3.6,"#1a56c4")}if(lo)for(let i=0;i<Math.min(9,glu/6);i++){const u=(tm*.35+i/9)%1;S.ball(612+Math.sin(i*2)*22,92+u*175,3.6,"#2f9e63")}
    if(hi&&!lo){S.arrow(520,212,520,252,"#f0a51e",5);S.halo("glucose → glycogen",572,346,12.5,"#1a56c4","center",1)}else if(lo){S.arrow(520,252,520,214,"#f0a51e",5);S.halo("glycogen → glucose",572,346,12.5,"#2f9e63","center",1)}
    S.out(`Blood glucose: <b>${g.toFixed(0)}</b> (set point about 90). ${g>110?(dia.v&&ins<12?"High, and no insulin is being made, so it stays high. Inject insulin.":(dia.v?"High, but the <b>injected insulin</b> is working: the liver":"High: the pancreas secretes <b>insulin</b>; the liver")+" and muscles take up glucose and store it as glycogen."):g<75?"Low: the pancreas secretes <b>glucagon</b>; the liver converts glycogen to glucose.":"Within the normal range."}${dia.v?" Without its own insulin the body cannot control this by negative feedback.":" This is negative feedback."}`)});
  S.note("Ask learners to predict the graph before each button. With diabetes ticked, why does glucose stay high after a meal?")});

SIM("reflex","The reflex arc",{bio:["14.1"]},"Follow a nerve impulse from receptor to effector when a hand touches a hot object.",S=>{
  const N=[[0,0,"Receptor","in the skin detects heat and starts an electrical impulse"],[0,0,"Sensory neurone","carries the impulse to the spinal cord"],[0,0,"Relay neurone","passes the impulse across the spinal cord"],[0,0,"Motor neurone","carries the impulse to the effector"],[0,0,"Effector","the biceps muscle contracts and pulls the hand away"]];let p=-1;S.button("Touch the hot object",()=>{p=0});
  const SN=S.smooth([[112,292],[160,246],[224,196],[284,140],[338,88],[398,78],[462,92]]),RN=S.smooth([[470,96],[486,112],[482,130],[470,142]]),MN=S.smooth([[462,150],[410,166],[344,178],[306,206],[300,246],[316,276]]);
  S.loop((dt,t)=>{if(p>=0&&p<4)p=Math.min(4,p+dt*.75);const g=S.g,away=p>=4?Math.min(1,(S._aw=(S._aw||0)+dt*3)):(S._aw=0);S.clear();
    /* candle */
    S.shadow(66,384,42);S.rrect(50,318,32,62,4,S.grad(50,0,82,0,[[0,"#e9ddc4"],[.5,"#fffaf0"],[1,"#d8c8a8"]]),"#b9a681",1);S.ln(66,318,66,308,"#3a3026",2);S.glow(66,290,44,"#ffb52e",.45);const fl=Math.sin(t*11)*2;g.beginPath();g.moveTo(66+fl,262);g.quadraticCurveTo(82,292,66,311);g.quadraticCurveTo(50,292,66+fl,262);g.fillStyle=S.grad(0,262,0,311,[[0,"#ffd54a"],[.6,"#ff9a1f"],[1,"#e8541c"]]);g.fill();
    /* arm: muscle and hand */
    const hx=172+away*46,hy=300-away*20;S.pic("hand",hx,hy,62,{rot:-1.57});
    S.pic("muscle",372,304,40+ (p>=4?16:0),{rot:1.45,h:170-(p>=4?26:0)});
    /* spinal cord in section */
    const sx=520,sy=116;S.ell(sx,sy,128,84,S.grad(sx-128,sy-84,sx+128,sy+84,[[0,"#fffaf0"],[1,"#eadfc8"]]),"#b9a681",2.5);
    const but=(k)=>[[sx,sy-10],[sx+k*26,sy-16],[sx+k*58,sy-52],[sx+k*70,sy-40],[sx+k*46,sy-4],[sx+k*66,sy+30],[sx+k*46,sy+46],[sx+k*24,sy+18],[sx,sy+12]];g.beginPath();[1,-1].forEach(k=>{const b=but(k);g.moveTo(b[0][0],b[0][1]);for(let i=1;i<b.length-1;i++)g.quadraticCurveTo(b[i][0],b[i][1],(b[i][0]+b[i+1][0])/2,(b[i][1]+b[i+1][1])/2);g.lineTo(b[8][0],b[8][1]);g.closePath()});g.fillStyle="#d9b9a4";g.fill();S.circ(sx,sy,4,"rgba(255,255,255,.9)","#a5836b",1);
    /* neurones: yellow axon with myelin beads */
    const nerve=(pts,on,my)=>{S.curve(pts,on?"#e07b00":"#d9a21b",4);if(my){g.beginPath();g.setLineDash([17,5]);pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=on?"#f7c27a":"#b9c0ea";g.lineWidth=9;g.stroke();g.setLineDash([]);pts.length&&S.curve(pts,on?"#e07b00":"#d9a21b",2)}};
    nerve(SN,p>=0&&p<2,1);nerve(MN,p>=3,1);nerve(RN,p>=2&&p<3,0);
    const body=(x,y,r,on)=>{for(let i=0;i<6;i++){const a=i*1.05+.3;S.curve([[x,y],[x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3],[x+Math.cos(a+.2)*r*1.9,y+Math.sin(a+.2)*r*1.9]],on?"#e07b00":"#d9a21b",2)}S.ball(x,y,r,on?"#f08c1a":"#f2c14e");S.circ(x,y,r*.38,"#8a5a12")};
    S.curve([[338,88],[334,104],[334,112]],"#d9a21b",3);S.ball(334,118,10,p>=1&&p<2?"#f08c1a":"#f2c14e");S.circ(334,118,3.6,"#8a5a12");body(484,118,6,p>=2&&p<3);body(456,151,9,p>=3);
    [[112,292],[108,300],[118,286]].forEach(q=>S.ln(q[0],q[1],q[0]-9,q[1]+6,"#d9a21b",2));[[316,276],[326,282],[306,280]].forEach(q=>S.ln(q[0],q[1],q[0]+8,q[1]+14,"#d9a21b",2));
    /* labels */
    const L=(t2,x,y,tx,ty,i,al)=>S.lab(t2,x,y,tx,ty,{al,c:p>=i&&p<i+1||(i===4&&p>=4)?"#d9482b":"#1f2933",b:1,size:13});
    L("receptor",66,232,110,290,0,"center");L("sensory neurone",140,150,246,176,1,"center");L("relay neurone",560,232,486,122,2,"center");L("motor neurone",352,232,306,214,3,"left");L("effector (biceps)",470,356,420,308,4,"center");
    S.lab("cell body",262,66,328,112,{al:"center",size:11.5});S.txt("spinal cord (cross-section)",sx+4,24,12.5,"#5f4a2e","center",1);S.lab("synapses",668,214,472,94,{al:"center",size:11.5});S.ln(668,200,466,144,"rgba(61,79,92,.75)",1);S.txt("grey matter",sx+40,sy+4,10.5,"#6b4c38","center");S.txt("hot object",66,396,12,"#c0392b","center",1);
    if(p>=0&&p<4){const i=Math.floor(p),f=p-i;let q;if(i===0)q=S.along(SN,f*.45);else if(i===1)q=S.along(SN,.45+f*.55);else if(i===2)q=S.along(RN,f);else q=S.along(MN,f);S.glow(q[0],q[1],20,"#ff5a1f",.8);S.ball(q[0],q[1],6,"#e5341c")}
    if(p>=4)S.halo("hand pulled away",226,372,14,"#1a56c4","center",1);
    const i=p<0?-1:Math.min(4,Math.floor(p+.05));S.out(i<0?"Stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response.":`<b>${N[i][2]}</b>: ${N[i][3]}.${p>=4?" The response is fast and automatic because the brain is not needed to decide.":""}`)});
  S.note("Ask: why is a reflex faster than a voluntary action? Where are the synapses, and what crosses them?")});

SIM("genetics","Genetic crosses and Punnett squares",{bio:["17.3","17.4"],alevel:["16.2"]},"Choose a cross, read the Punnett square, then breed offspring and compare the numbers with the expected ratio.",S=>{
  const X={mono:{n:"Monohybrid: Tt × Tt (tall is dominant)",a:["T","t"],b:["T","t"],ph:g=>/T/.test(g)?"tall":"short"},test:{n:"Test cross: Tt × tt",a:["T","t"],b:["t","t"],ph:g=>/T/.test(g)?"tall":"short"},
    co:{n:"Codominance: blood groups IᴬIᵒ × IᴮIᵒ",a:["Iᴬ","Iᵒ"],b:["Iᴮ","Iᵒ"],ph:g=>/Iᴬ/.test(g)&&/Iᴮ/.test(g)?"group AB":/Iᴬ/.test(g)?"group A":/Iᴮ/.test(g)?"group B":"group O"},
    cb:{n:"Sex linkage: red-green colour blindness, XᴮXᵇ × XᴮY",a:["Xᴮ","Xᵇ"],b:["Xᴮ","Y"],ph:g=>/Y/.test(g)?(/Xᵇ/.test(g)?"colour blind male":"normal male"):(/Xᵇ/.test(g)?"carrier female":"normal female")},
    sex:{n:"Sex linkage: haemophilia, XᴴXʰ × XᴴY",a:["Xᴴ","Xʰ"],b:["Xᴴ","Y"],ph:g=>/Y/.test(g)?(/Xʰ/.test(g)?"haemophiliac male":"normal male"):(/Xʰ/.test(g)?"carrier female":"normal female")},
    di:{n:"Dihybrid: RrYy × RrYy (round, yellow dominant)",a:["RY","Ry","rY","ry"],b:["RY","Ry","rY","ry"],ph:g=>(/R/.test(g)?"round":"wrinkled")+" "+(/Y/.test(g)?"yellow":"green")}};
  const K=S.select("Cross",Object.keys(X).map(k=>[k,X[k].n])),N=S.select("Offspring to breed",["20","100","400","1600"],"100");let cnt=null;K.on=()=>{cnt=null;draw()};
  const pr=(x,y)=>(x===x.toLowerCase()&&y!==y.toLowerCase())||x==="Iᵒ"?y+x:x+y,comb=(a,b)=>a.length>1&&/^[A-Za-z]{2}$/.test(a)?pr(a[0],b[0])+pr(a[1],b[1]):pr(a,b);
  S.button("Breed offspring",()=>{const x=X[K.v];cnt={};for(let i=0;i<+N.v;i++){const p=x.ph(comb(x.a[Math.floor(Math.random()*x.a.length)],x.b[Math.floor(Math.random()*x.b.length)]));cnt[p]=(cnt[p]||0)+1}draw()});
  const ico=(p,x,y,s)=>{const g=S.g;if(p==="tall"||p==="short"){const h=(p==="tall"?34:17)*s;S.curve([[x,y+17*s],[x+2*s,y+17*s-h*.5],[x,y+17*s-h]],"#4d8a3a",2.4*s);for(let i=0;i<(p==="tall"?4:2);i++){const yy=y+17*s-h*(i+1)/(p==="tall"?4.4:2.4);S.leaf(x,yy,13*s,i%2?-.5:Math.PI+.5,"#4f9a45")}S.ball(x,y+17*s-h,3.4*s,"#c86fc0")}
    else if(/group/.test(p)){g.beginPath();g.moveTo(x,y-15*s);g.bezierCurveTo(x+14*s,y+2*s,x+11*s,y+14*s,x,y+14*s);g.bezierCurveTo(x-11*s,y+14*s,x-14*s,y+2*s,x,y-15*s);g.fillStyle=S.grad(x-12*s,0,x+12*s,0,[[0,"#f26a5c"],[1,"#b3241a"]]);g.fill();S.txt(p.slice(6),x,y+8*s,12*s,"#fff","center",1)}
    else if(/male/.test(p)){const f=/female/.test(p),c=/haemo|blind/.test(p)?"#d9482b":/carrier/.test(p)?"#e39a1c":"#4f86c6";S.circ(x,y-9*s,5.5*s,c);if(f)S.poly([[x,y-3*s],[x+10*s,y+15*s],[x-10*s,y+15*s]],c);else S.rrect(x-7*s,y-2*s,14*s,17*s,4*s,c)}
    else{const w=/wrinkled/.test(p),c=/yellow/.test(p)?"#f2cf3a":"#7dbb4a",q=[];for(let i=0;i<12;i++){const a=i/12*6.283,r=11*s*(w?1+.16*Math.sin(i*3.1)+(i%2?.1:-.1):1);q.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}const gr=g.createRadialGradient(x-4*s,y-4*s,1,x,y,12*s);gr.addColorStop(0,SH(c,.5));gr.addColorStop(1,SH(c,-.15));S.blob(q,gr,SH(c,-.4),1);if(w)for(let i=0;i<3;i++)S.curve([[x-6*s,y-4*s+i*4*s],[x,y-6*s+i*4*s],[x+6*s,y-3*s+i*4*s]],SH(c,-.3),.9)}};
  function draw(){S._re=draw;const x=X[K.v],n=x.a.length,cs=n>2?62:100,ox=n>2?30:60,oy=n>2?44:50;S.clear();const exp={};
    x.b.forEach((b,j)=>S.txt(b,ox+cs*(j+1)+cs/2,oy+cs/2+6,n>2?15:20,"#3b82c4","center",1));x.a.forEach((a,i)=>S.txt(a,ox+cs/2,oy+cs*(i+1)+cs/2+6,n>2?15:20,"#d9482b","center",1));
    x.a.forEach((a,i)=>x.b.forEach((b,j)=>{const g=comb(a,b),p=x.ph(g);exp[p]=(exp[p]||0)+1;const X0=ox+cs*(j+1),Y0=oy+cs*(i+1);S.rrect(X0+1.5,Y0+1.5,cs-3,cs-3,7,"#fff","#c5d0da",1.4);S.txt(g,X0+cs/2,Y0+(n>2?15:20),n>2?12.5:17,null,"center",1);ico(p,X0+cs/2,Y0+(n>2?36:48),n>2?1:1.05);if(n<=2)S.txt(p,X0+cs/2,Y0+cs-7,11,"#3d4f5c","center")}));
    S.txt("gametes of parent 2 →",ox+cs,oy+14,12,"#1a56c4");S.txt("parent 1 ↓",ox-6,oy+cs-8,12,"#d9482b");S.txt("Expected",470,56,15,"#0a6c74","left",1);const tot=n*x.b.length,ks=Object.keys(exp);let chi=0;
    ks.forEach((k,i)=>{ico(k,482,82+i*26,.62);S.txt(`${k}: ${exp[k]} in ${tot}`,500,87+i*26,13);if(cnt){const E=exp[k]/tot*+N.v,O=cnt[k]||0;chi+=(O-E)*(O-E)/E}});
    if(cnt){S.txt("Observed ("+N.v+" offspring)",470,206,15,"#0a6c74","left",1);ks.forEach((k,i)=>{const mx=Math.max(...ks.map(q=>Math.max(cnt[q]||0,exp[q]/tot*+N.v)));S.rrect(470,212+i*25,Math.max(2,226*(cnt[k]||0)/mx),20,4,"#a9c6f2",null);const ex=470+226*(exp[k]/tot*+N.v)/mx;S.ln(ex,210+i*25,ex,234+i*25,"#d9482b",2);S.txt(`${k}: ${cnt[k]||0} (expected ${+(exp[k]/tot*+N.v).toFixed(1)})`,476,227+i*25,12)});
      const crit=[0,3.84,5.99,7.82][ks.length-1];S.txt(`χ² = ${chi.toFixed(2)}, ${ks.length-1} degree${ks.length>2?"s":""} of freedom`,470,232+ks.length*25,13,null,"left",1);S.txt(`critical value (p = 0.05) = ${crit}`,470,250+ks.length*25,12.5);
      S.out(chi<crit?"χ² is below the critical value: the difference from the expected ratio is due to chance.":"χ² is above the critical value: the difference is significant (this happens by chance about 1 time in 20). Breed again.")}
    else S.out("Ratio of phenotypes expected: "+ks.map(k=>exp[k]).join(" : ")+" ("+ks.join(" : ")+"). Press Breed offspring to compare real numbers with this ratio.")}
  draw();S.note("Breed 20 and then 1600 offspring. Ask: why are small samples further from the expected ratio? A Level: use the chi-squared value to decide.")});

SIM("selection","Natural selection: peppered moths",{bio:["18.3"],alevel:["17.2"]},"Change the colour of the tree bark and watch predators change the moth population over generations.",S=>{
  const B=S.slider("Bark darkness",0,100,20,5," %"),auto=S.check("Run generations",false);let dark=.2,gen=0,pts=[[0,20]],M=[],acc=0;
  const mk=()=>{M=Array.from({length:40},(_,i)=>({x:S.rnd(40,330),y:S.rnd(50,340),d:i<Math.round(dark*40)}))};mk();
  const next=()=>{const b=B.v/100,sD=.35+.6*b,sL=.35+.6*(1-b),w=dark*sD+(1-dark)*sL;dark=dark*sD/w;dark=Math.max(.02,Math.min(.98,dark+S.rnd(-.02,.02)));gen++;pts.push([gen,dark*100]);mk()};
  S.button("Next generation",next);S.button("Reset",()=>{dark=.2;gen=0;pts=[[0,20]];mk()});
  S.loop(dt=>{if(auto.v){acc+=dt;if(acc>.7&&gen<60){acc=0;next()}}S.clear();const g=S.g,bk=B.v/100,mixc=(a,c)=>{const A=parseInt(a.slice(1),16),C2=parseInt(c.slice(1),16);return"#"+[16,8,0].map(z=>Math.round(((A>>z)&255)+(((C2>>z)&255)-((A>>z)&255))*bk).toString(16).padStart(2,"0")).join("")};
    g.save();g.beginPath();g.rect(30,40,320,320);g.clip();S.rect(30,40,320,320,S.grad(30,0,350,0,[[0,mixc("#a99f8b","#26221e")],[.35,mixc("#d8d0bd","#4a423a")],[.7,mixc("#cfc6b2","#3f3831")],[1,mixc("#9a907c","#1f1b18")]]));
    for(let i=0;i<34;i++){const x=34+i*9.6,q=[];for(let k=0;k<=8;k++)q.push([x+Math.sin(k*1.7+i*2.1)*5,36+k*42]);S.curve(q,mixc("#8c8270","#15120f"),1+(i%4)*.9)}
    for(let i=0;i<46;i++){const k=(i*.618)%1,x=38+((i*83)%306),y=48+((i*47)%304);if(bk<.75){g.globalAlpha=(.75-bk)*.9;S.ell(x,y,6+k*11,4+k*7,i%3?"#e6ead6":"#c3d3b4",null,0,k*3);g.globalAlpha=1}}g.restore();S.rect(30,40,320,320,null,"#5d5347",2.5);
    const moth=(x,y,dk,a)=>{const c=dk?"#2f2a26":"#ece6d8",c2=dk?"#161310":"#6b6355",w=dk?"#4d453d":"#a79d8b";g.save();g.translate(x,y);g.rotate(a);[1,-1].forEach(s=>{g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(s*9,2,s*12,10);g.quadraticCurveTo(s*6,13,0,7);g.closePath();g.fillStyle=SH(c,dk?.06:-.07);g.fill();g.strokeStyle=c2;g.lineWidth=.6;g.stroke();g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(s*11,-9,s*18,-5);g.quadraticCurveTo(s*16,5,s*3,4);g.closePath();g.fillStyle=c;g.fill();g.stroke();for(let i=0;i<7;i++){g.fillStyle=i%2?c2:w;g.fillRect(s*(4+(i*3.7)%11),-5+((i*2.3)%7),1.3,1.1)}g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(s*3,-12,s*6,-12);g.stroke()});S.ell(0,1,2.3,8,dk?"#1c1815":"#cfc6b4",c2,.6);g.restore()};
    M.forEach((m,i)=>moth(m.x,m.y,m.d,(i*.7)%1.2-.6));S.pic("bird",196+Math.sin((S._t||0)*.8)*120,22+Math.cos((S._t||0)*1.6)*5,34,{flip:Math.cos((S._t||0)*.8)>0});S.halo("predator",300,24,11,"#52606d");
    S.plot({x:430,y:50,w:260,h:260},{xmin:0,xmax:Math.max(20,gen),ymin:0,ymax:100,xl:"Generation",yl:"Dark moths / %"},[{pts}]);
    S.out(`Generation ${gen}: <b>${(dark*100).toFixed(0)}% dark</b>, ${(100-dark*100).toFixed(0)}% pale. ${B.v>55?"On dark bark the pale moths are easier for birds to see, so more dark moths survive and pass on their alleles.":B.v<45?"On pale bark the dark moths are easier to see, so more pale moths survive and reproduce.":"Neither colour has a clear advantage."}`)});
  S.note("Start with pale bark, then darken it (pollution) and run 20 generations. Ask learners to explain the change using variation, survival, reproduction and alleles.")});

SIM("foodweb","Food web: remove an organism",{bio:["19.1"]},"Click an organism to remove it and watch the populations of the others change.",S=>{
  const N=[["Grass",360,346,[]],["Cricket",150,262,[0]],["Rabbit",360,250,[0]],["Mouse",575,262,[0]],["Lizard",92,148,[1]],["Snake",300,146,[1,3]],["Fox",560,146,[2,3]],["Eagle",330,48,[4,5,2]]],PW={Cricket:66,Rabbit:60,Mouse:54,Lizard:88,Snake:52,Fox:48,Eagle:54};let pop=N.map(()=>1),gone=N.map(()=>false);S.button("Put them all back",()=>{pop=N.map(()=>1);gone=N.map(()=>false)});
  S.pointer((x,y,t)=>{if(t!=="pointerdown")return;N.forEach((n,i)=>{if(Math.hypot(x-n[1],y-n[2])<36)gone[i]=!gone[i]})});
  S.loop(dt=>{N.forEach((n,i)=>{let tg;if(gone[i])tg=0;else{const food=n[3].length?n[3].reduce((a,j)=>a+pop[j],0)/n[3].length:1,preds=N.map((m,j)=>m[3].includes(i)?j:-1).filter(j=>j>=0),pp=preds.length?preds.reduce((a,j)=>a+pop[j],0)/preds.length:1;tg=Math.max(0,Math.min(2.2,food*(1.6-.6*pp)))}pop[i]+=(tg-pop[i])*dt*.5});
    S.clear();const g=S.g;S.rect(0,330,720,70,S.grad(0,330,0,400,[[0,"rgba(150,196,110,.25)"],[1,"rgba(120,170,80,.45)"]]));
    N.forEach((n,i)=>n[3].forEach(j=>{const dx=n[1]-N[j][1],dy=n[2]-N[j][2],L=Math.hypot(dx,dy),r1=42,r2=46;S.arrow(N[j][1]+dx/L*r1,N[j][2]+dy/L*r1,n[1]-dx/L*r2,n[2]-dy/L*r2,gone[i]||gone[j]?"#cfd6dc":"#5f8f4e",gone[i]||gone[j]?1.5:3.2)}));
    N.forEach((n,i)=>{const q=Math.max(0,pop[i]),c=gone[i]?"#eceff2":q>1.15?"#dff3e2":q<.85?"#fbe3dd":"#ffffff";g.save();g.shadowColor="rgba(16,24,40,.14)";g.shadowBlur=8;S.circ(n[1],n[2],37,c);g.restore();S.circ(n[1],n[2],37,null,gone[i]?"#b9c4ce":q>1.15?"#2f9e63":q<.85?"#d9482b":"#9fb0bd",2.2);const sc=Math.max(.35,Math.min(1.12,.55+q*.45));
      if(n[0]==="Grass"){const a=gone[i]?.25:1;g.save();g.globalAlpha=a;for(let k=0;k<15;k++){const x=n[1]-25+k*3.6,h=(14+((k*7)%11))*sc*1.25;S.curve([[x,n[2]+15],[x+(k%3-1)*2,n[2]+15-h*.6],[x+(k%3-1)*7,n[2]+15-h]],k%2?"#4f9a45":"#6db356",2.6)}g.restore()}
      else S.pic(n[0].toLowerCase(),n[1],n[2]-4,PW[n[0]]*sc,{alpha:gone[i]?.22:1});
      S.halo(n[0],n[1],n[2]+33,12.5,gone[i]?"#8a97a3":"#1f2933","center",1);if(gone[i]){S.ln(n[1]-20,n[2]-24,n[1]+20,n[2]+14,"#d9482b",3.5);S.ln(n[1]+20,n[2]-24,n[1]-20,n[2]+14,"#d9482b",3.5)}
      else if(q>1.15||q<.85){S.arrow(n[1]+44,n[2]+(q>1?9:-9),n[1]+44,n[2]+(q>1?-9:9),q>1?"#2f9e63":"#d9482b",3)}});
    const up=N.filter((n,i)=>!gone[i]&&pop[i]>1.15).map(n=>n[0]),dn=N.filter((n,i)=>!gone[i]&&pop[i]<.85).map(n=>n[0]);
    S.out(gone.some(Boolean)?`Removed: ${N.filter((n,i)=>gone[i]).map(n=>n[0]).join(", ")}. Increasing: <b>${up.join(", ")||"none"}</b>. Decreasing: <b>${dn.join(", ")||"none"}</b>.`:"Arrows show the direction of energy transfer. Click any organism to remove it from the food web.")});
  S.note("Before removing an organism, ask learners to predict which populations rise and which fall, with a reason for each.")});
