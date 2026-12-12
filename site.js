// shared motion helpers: reveal, counters, bars, parallax, sliders
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal + counters + bars when an element enters the viewport
  function fmt(n,dec){return n.toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec})}
  function count(el){
    var to=parseFloat(el.dataset.count),dec=(el.dataset.count.split('.')[1]||'').length,from=parseFloat(el.dataset.from||0);
    if(reduce){el.textContent=fmt(to,dec);return}
    var t0=null,d=+(el.dataset.dur||1400);
    function step(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/d);k=1-Math.pow(1-k,4);el.textContent=fmt(from+(to-from)*k,dec);if(k<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  }
  var els=document.querySelectorAll('.rv,[data-count],[data-in]');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.dataset.count)count(e)});}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');if(t.dataset.count)count(t);io.unobserve(t)})},{rootMargin:'0px 0px -10% 0px'});
    els.forEach(function(e){io.observe(e)});
  }

  // scroll-linked: [data-par] translate, [data-prog] sets --p (0..1) while the element crosses the viewport
  var par=[].slice.call(document.querySelectorAll('[data-par]')),prog=[].slice.call(document.querySelectorAll('[data-prog]'));
  if(!reduce&&(par.length||prog.length)){
    var ticking=false;
    function upd(){ticking=false;var vh=innerHeight;
      par.forEach(function(e){var r=e.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;var c=(r.top+r.height/2-vh/2)/vh;e.style.transform='translate3d(0,'+(c*parseFloat(e.dataset.par)*100).toFixed(1)+'px,0)'});
      prog.forEach(function(e){var r=e.getBoundingClientRect();var p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height)));e.style.setProperty('--p',p.toFixed(3))});
    }
    addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(upd)}},{passive:true});
    addEventListener('resize',upd);upd();
  }

  // sliders: arrows + dots + counter
  document.querySelectorAll('[data-slider]').forEach(function(box){
    var tr=box.querySelector('.track'),n=tr.children.length,dots=box.querySelector('.dots'),cnt=box.querySelector('.cnt'),cur=0;
    for(var i=0;i<n;i++)dots.appendChild(document.createElement('i'));
    function mark(){cur=Math.max(0,Math.min(n-1,Math.round(tr.scrollLeft/tr.clientWidth)));
      [].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===cur)});if(cnt)cnt.textContent=(cur+1)+' / '+n}
    function go(i){tr.scrollTo({left:tr.clientWidth*Math.max(0,Math.min(n-1,i)),behavior:reduce?'auto':'smooth'})}
    box.querySelector('.pv').onclick=function(){go(cur-1)};
    box.querySelector('.nx').onclick=function(){go(cur+1)};
    tr.addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});
    mark();
  });
})();
