// reveal on scroll
(function(){
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
// sliders: arrows + dots
document.querySelectorAll('[data-slider]').forEach(function(box){
  var tr=box.querySelector('.track'),sl=tr.children,dots=box.querySelector('.dots'),n=sl.length,cur=0;
  for(var i=0;i<n;i++){dots.appendChild(document.createElement('i'))}
  var cnt=box.querySelector('.cnt');
  function mark(){var i=Math.round(tr.scrollLeft/tr.clientWidth);cur=Math.max(0,Math.min(n-1,i));
    [].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===cur)});if(cnt)cnt.textContent=(cur+1)+' / '+n}
  function go(i){tr.scrollTo({left:tr.clientWidth*Math.max(0,Math.min(n-1,i)),behavior:'smooth'})}
  box.querySelector('.pv').onclick=function(){go(cur-1)};
  box.querySelector('.nx').onclick=function(){go(cur+1)};
  tr.addEventListener('scroll',function(){requestAnimationFrame(mark)},{passive:true});
  mark();
});
