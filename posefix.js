/* keep chaplin on the shipped pose files */
(function(){
  function fix(){
    var i=document.querySelector('.ch-btn img');
    if(!i) return;
    if(i.getAttribute('src') && i.getAttribute('src').indexOf('-v2.png')>-1){
      i.src='assets/chaplin-01-idle.png';
    }
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fix);}else{fix();}
  setTimeout(fix,400); setTimeout(fix,1200);
})();
