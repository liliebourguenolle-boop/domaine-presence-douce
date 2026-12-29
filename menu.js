(function(){
  var btn=document.querySelector('.menu-toggle'),nav=document.getElementById('menu-nav');
  function setOpen(open){btn.setAttribute('aria-expanded',open);nav.hidden=!open}
  btn.addEventListener('click',function(e){e.stopPropagation();setOpen(nav.hidden)});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false)});
  document.addEventListener('click',function(e){if(!nav.hidden&&!e.target.closest('.menu'))setOpen(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!nav.hidden){setOpen(false);btn.focus()}});
})();

document.querySelectorAll('.share').forEach(function(btn){
  var label=btn.textContent;
  btn.addEventListener('click',function(){
    var c=document.querySelector('link[rel=canonical]');var data={title:document.title,text:'Association Domaine Présence Douce',url:c?c.href:'https://domainepresencedouce.fr/'};
    if(navigator.share){navigator.share(data).catch(function(){});return}
    if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){btn.textContent='Lien copié';setTimeout(function(){btn.textContent=label},2000)})}
  });
});

(function(){
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  document.documentElement.classList.add('js');
  var els=document.querySelectorAll('main section h2, main .intro, .pole, .steps>div, .pro, .timeline li, .follow, .links a');
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.setProperty('--d',Math.min(i,5)*0.08+'s');
    el.classList.add('reveal');io.observe(el);
  });
})();

(function(){
  var start=new Date('2027-02-14T10:00:00+01:00'),end=new Date('2027-02-15T00:00:00+01:00');
  function tick(){
    var now=new Date(),ms=start-now;
    var card=document.querySelector('[data-event-card]');
    if(card&&now>=end){card.hidden=true}
    document.querySelectorAll('[data-countdown]').forEach(function(el){
      if(ms>0){var d=Math.ceil(ms/864e5);el.textContent=d>1?'J-'+d:'Demain !'}
      else el.textContent=now<end?"C'est aujourd'hui !":'Merci à toutes et à tous !';
    });
    var full=document.querySelector('[data-countdown-full]');
    if(full){
      if(ms>0){
        full.querySelector('[data-cd=d]').textContent=Math.floor(ms/864e5);
        full.querySelector('[data-cd=h]').textContent=Math.floor(ms/36e5)%24;
        full.querySelector('[data-cd=m]').textContent=Math.floor(ms/6e4)%60;
      }else{full.innerHTML='<p class="countdown-msg">'+(now<end?"C'est aujourd'hui, on t'attend !":'Merci à toutes et à tous d\'être venus !')+'</p>'}
    }
  }
  tick();setInterval(tick,30000);
})();
