/* Beweging mag nooit bepalen óf iets zichtbaar is.
   Daarom zet JS eerst zelf de klasse op <html>; pas dán mag CSS iets
   verbergen. Werkt het script niet, dan staat gewoon alles er. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !('IntersectionObserver' in window)) return;   // alles blijft zichtbaar

  root.classList.add('js-rise');

  function revealAll() {
    var all = document.querySelectorAll('.rise');
    for (var i = 0; i < all.length; i++) all[i].classList.add('in');
  }

  function start() {
    var targets = document.querySelectorAll('.rise');
    if (!targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(targets, function (el, i) {
      el.style.transitionDelay = (i % 4) * 60 + 'ms';
      io.observe(el);
    });

    // Vangnet: wat na 2 seconden nog verborgen is, tonen we alsnog.
    setTimeout(revealAll, 2000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  window.addEventListener('load', function () { setTimeout(revealAll, 500); });
})();


/* Offerteformulier over de pagina.
   Zonder JS of zonder <dialog> houdt de knop gewoon zijn link naar
   contact.html — niemand loopt vast op een knop die niets doet. */
(function () {
  'use strict';

  var sheet = document.getElementById('offerteSheet');
  if (!sheet || typeof sheet.showModal !== 'function') return;

  var opener = null;

  function open(e) {
    e.preventDefault();
    opener = e.currentTarget;
    sheet.showModal();
    document.body.style.overflow = 'hidden';
    // eerste zichtbare veld: de honeypot staat op display:none en
    // slikt anders de focus op zonder dat iemand ziet waar hij is
    var fields = sheet.querySelectorAll('.field input, .field select, .field textarea');
    for (var k = 0; k < fields.length; k++) {
      if (fields[k].offsetParent !== null) { fields[k].focus(); break; }
    }
  }

  function close() {
    if (sheet.open) sheet.close();
  }

  var triggers = document.querySelectorAll('[data-offerte]');
  for (var i = 0; i < triggers.length; i++) triggers[i].addEventListener('click', open);

  var closers = sheet.querySelectorAll('[data-sheet-close]');
  for (var j = 0; j < closers.length; j++) closers[j].addEventListener('click', close);

  // klik op de donkere achtergrond sluit ook
  sheet.addEventListener('click', function (e) {
    if (e.target === sheet) close();
  });

  sheet.addEventListener('close', function () {
    document.body.style.overflow = '';
    if (opener) { opener.focus(); opener = null; }
  });
})();
