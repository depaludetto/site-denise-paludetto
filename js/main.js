// Menu mobile
function toggleMenu() {
  document.getElementById('nav').classList.toggle('open');
}

// Fechar menu ao clicar em um link
document.querySelectorAll('#nav a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('nav').classList.remove('open');
  });
});

// Formulário → WhatsApp
function enviarFormulario() {
  var nome = document.getElementById('nome').value.trim();
  var email = document.getElementById('email').value.trim();
  var mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !email) {
    alert('Por favor, preencha ao menos seu nome e e-mail.');
    return;
  }

  var texto = encodeURIComponent(
    'Olá, Denise! Meu nome é ' + nome + '.\n\n' +
    (mensagem || 'Gostaria de agendar uma conversa inicial.')
  );
  window.open('https://wa.me/5500000000000?text=' + texto, '_blank');
}

// Destaque de link ativo no scroll
var sections = document.querySelectorAll('section[id]');
var navLinks = document.querySelectorAll('nav a[href^="#"]');

window.addEventListener('scroll', function() {
  var current = '';
  sections.forEach(function(s) {
    if (window.scrollY >= s.offsetTop - 100) {
      current = s.getAttribute('id');
    }
  });
  navLinks.forEach(function(a) {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'rgba(201,185,154,0.95)'
      : '';
  });
}, { passive: true });
