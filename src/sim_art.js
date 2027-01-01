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
  /* remember time for animated artwork */
  const L=S.loop;S.loop=fn=>L((dt,t)=>{S._t=t;fn(dt,t)});
}
