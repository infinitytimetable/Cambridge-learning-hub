/* Chosen look (colour scheme) applied before the page draws: clean (default), ocean, forest, royal, slate */
(function(){var l="clean";try{l=localStorage.getItem("hublook")||"clean"}catch(e){}
document.documentElement.setAttribute("data-look",l);

try{if(localStorage.getItem("hubside")==="hide")document.documentElement.classList.add("side-hide")}catch(e){}
try{if(localStorage.getItem("hubmore")==="1")document.documentElement.classList.add("side-more")}catch(e){}
try{if(localStorage.getItem("hubtabs")==="1")document.documentElement.classList.add("side-mini")}catch(e){}})();
