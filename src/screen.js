/* Smart boards (Android, large touch screens): lay the page out at a sensible width and let Chromium draw it at the screen's full resolution (crisp on 4K).
   Choice kept in localStorage "lots-vw": "auto" (default), "device", or a width in pixels. */
(function(){
  var ua=navigator.userAgent||"",d=window.devicePixelRatio||1;
  var cw=Math.max(screen.width,screen.height),ch=Math.min(screen.width,screen.height);   /* CSS pixels */
  var pw=Math.round(cw*d),ph=Math.round(ch*d);                                            /* physical pixels */
  var touch=(navigator.maxTouchPoints||0)>0||("ontouchstart" in window);
  var android=/Android/i.test(ua)||(/Linux/i.test(ua)&&touch&&!/Windows|Macintosh|CrOS/i.test(ua));
  var board=android&&touch&&cw>=1200&&pw>=1900;
  var pick="auto";try{pick=localStorage.getItem("lots-vw")||"auto"}catch(e){}
  var W=0;
  if(pick==="device")W=0;
  else if(pick!=="auto"&&+pick>0)W=+pick;
  else if(board)W=pw>=3000?Math.round(pw/2):pw;            /* 4K: 1920-wide layout drawn at 2x; 1080p: 1920 at 1x */
  if(W){
    var sw=(window.innerWidth>window.innerHeight)===(screen.width>screen.height)?screen.width:screen.height;
    var s=Math.round(sw/W*1000)/1000;
    var m=document.querySelector('meta[name="viewport"]');
    if(!m){m=document.createElement("meta");m.name="viewport";document.head.appendChild(m)}
    m.setAttribute("content","width="+W+",initial-scale="+s+",minimum-scale="+(s/2)+",maximum-scale="+(s*3)+",viewport-fit=cover");
  }
  window.LOTS_SCREEN={board:board,pick:pick,width:W,cssW:cw,cssH:ch,physW:pw,physH:ph,dpr:d};
  if(board)document.documentElement.classList.add("is-board");
})();
