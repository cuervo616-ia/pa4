// scripts.js - requires jQuery
$(document).ready(function(){
  // Simple fade banner (advanced: cycles images inside .banner-slides)
  var $slides = $('.banner-slides img');
  var current = 0;
  $slides.hide().eq(0).show();
  setInterval(function(){
    $slides.eq(current).fadeOut(800);
    current = (current + 1) % $slides.length;
    $slides.eq(current).fadeIn(800);
  },4000);

  // Form submit (prevent default and show simple message)
  $('#signup').on('submit', function(e){
    e.preventDefault();
    var name = $('#name').val();
    var email = $('#email').val();
    if(!name || !email){
      alert('Por favor completa nombre y email.');
      return;
    }
    alert('Gracias '+name+'! Tu registro con ' + email + ' fue recibido (simulado).');
    $(this).trigger('reset');
  });
});
