(function(){
  var lb=document.getElementById('lightbox'); if(!lb) return;
  var img=lb.querySelector('img');
  document.addEventListener('click',function(e){
    var a=e.target.closest('a.zoom'); if(!a) return;
    e.preventDefault(); img.src=a.getAttribute('href'); lb.hidden=false;
  });
  function close(){lb.hidden=true; img.removeAttribute('src');}
  lb.addEventListener('click',function(e){ if(e.target!==img) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  document.querySelectorAll('.site-nav a').forEach(function(a){a.addEventListener('click',function(){var t=document.getElementById('nav-toggle'); if(t) t.checked=false;});});
})();
