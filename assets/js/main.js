(function () {
  'use strict';

  // TODO: confirmar o e-mail real de contato
  var CONTACT_EMAIL = 'contato@sjatmos.com.br';
  // TODO: preencher com o número real (somente dígitos, com DDI+DDD, ex.: 5521999999999). Vazio = botão oculto.
  var WHATSAPP_NUMBER = '';

  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });

  document.getElementById('ano').textContent = new Date().getFullYear();

  // Seção atual destacada no menu
  var links = [].slice.call(document.querySelectorAll('.nav a.link'));
  if ('IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // WhatsApp
  var whats = document.getElementById('whatsBtn');
  if (WHATSAPP_NUMBER) {
    whats.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent('Olá! Gostaria de um orçamento de climatização.');
    whats.hidden = false;
  }

  // Formulário (não envia a nenhum servidor: abre o app de e-mail via mailto)
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');
  var msgs = {
    nome: 'Informe seu nome.',
    tel: 'Informe um telefone com DDD.',
    email: 'Informe um e-mail válido.',
    tipo: 'Selecione o tipo de imóvel.',
    msg: 'Escreva uma mensagem.'
  };

  function validate(field) {
    var v = field.value.trim();
    var ok = v !== '';
    if (ok && field.name === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (ok && field.name === 'tel') ok = v.replace(/\D/g, '').length >= 10;
    var wrap = field.closest('.field');
    wrap.classList.toggle('invalid', !ok);
    field.setAttribute('aria-invalid', String(!ok));
    document.getElementById(field.id + '-err').textContent = ok ? '' : msgs[field.name];
    return ok;
  }

  [].forEach.call(form.elements, function (f) {
    if (f.name) f.addEventListener('blur', function () { validate(f); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';
    var first = null;
    [].forEach.call(form.querySelectorAll('[required]'), function (f) {
      if (!validate(f) && !first) first = f;
    });
    if (first) { first.focus(); return; }
    var d = new FormData(form);
    var body = 'Nome: ' + d.get('nome') + '\nTelefone: ' + d.get('tel') + '\nE-mail: ' + d.get('email') +
      '\nTipo de imóvel: ' + d.get('tipo') + '\n\n' + d.get('msg');
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Pedido de orçamento - site SJ Atmos') + '&body=' + encodeURIComponent(body);
    status.textContent = 'Abrindo seu aplicativo de e-mail com a mensagem pronta. Se não abrir, escreva para ' + CONTACT_EMAIL + '.';
  });
})();
