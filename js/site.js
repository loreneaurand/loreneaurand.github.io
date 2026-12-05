(function(){
  var S=window.SITE||{};
  document.querySelectorAll('[data-cfg]').forEach(function(el){var v=S[el.getAttribute('data-cfg')];if(v){el.textContent=v;}});
  document.querySelectorAll('[data-mail]').forEach(function(el){if(S.email){el.href='mailto:'+S.email;el.textContent=S.email;}});
  var b=document.querySelector('.burger'),n=document.getElementById('menu');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
})();
