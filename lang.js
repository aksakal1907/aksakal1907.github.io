// TR / EN dil seçici (tarayıcı diline göre başlar, seçim hatırlanır)
(function(){
  var saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
  var lang=saved||((navigator.language||'en').toLowerCase().indexOf('tr')===0?'tr':'en');
  function set(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}
    document.documentElement.lang=l;
    document.querySelectorAll('[data-lang]').forEach(function(e){e.classList.toggle('show',e.getAttribute('data-lang')===l)});
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-set')===l)});}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){set(b.getAttribute('data-set'))})});
    set(lang);});
})();
