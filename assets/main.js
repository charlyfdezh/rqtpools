/*
 * RQT Pools - Comportamiento de la home (menú, animaciones, cuestionario y aviso de cookies).
 * Va en un archivo aparte para que la CSP pueda prohibir scripts en línea (script-src 'self').
 * Depende de assets/quiz-logic.js (window.QuizLogic), que se carga antes.
 */
(function () {
  'use strict';

  // localStorage puede lanzar error (Safari privado, almacenamiento bloqueado): nunca romper la página por eso
  function storageGet(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, value) { try { window.localStorage.setItem(key, value); } catch (e) {} }

  // ---- Menú móvil ----
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { setMenu(mobileMenu.classList.contains('hidden')); });
  mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) { setMenu(false); menuBtn.focus(); }
  });

  // ---- Revelado al hacer scroll ----
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // ---- Cuestionario ----
  var answers = { servicio: null, tipo: null, cuando: null };
  var steps = ['1', '2', '3', '4'];
  var current = 0;

  var bar = document.getElementById('quizBar');
  var barTrack = document.getElementById('quizBarTrack');
  var stepLabel = document.getElementById('quizStepLabel');
  var percent = document.getElementById('quizPercent');
  var backBtn = document.getElementById('quizBack');
  var navHint = document.querySelector('#quizNav p');

  // moveFocus: lleva el foco al título del paso (lectores de pantalla y teclado) salvo en la carga inicial
  function showStep(idx, moveFocus) {
    document.querySelectorAll('.quiz-step').forEach(function (s) { s.classList.add('hidden'); });
    var key = (idx === 'done') ? 'done' : steps[idx];
    var stepEl = document.querySelector('.quiz-step[data-step="' + key + '"]');
    stepEl.classList.remove('hidden');

    if (moveFocus) {
      var heading = stepEl.querySelector('h3');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus({ preventScroll: true }); }
    }

    if (idx === 'done') {
      document.getElementById('quizProgressWrap').classList.add('hidden');
      document.getElementById('quizNav').classList.add('hidden');
      return;
    }
    var human = idx + 1;
    var pct = Math.round((human / steps.length) * 100);
    bar.style.width = pct + '%';
    percent.textContent = pct + '%';
    stepLabel.textContent = 'Paso ' + human + ' de ' + steps.length;
    if (barTrack) {
      barTrack.setAttribute('aria-valuenow', String(human));
      barTrack.setAttribute('aria-valuetext', 'Paso ' + human + ' de ' + steps.length);
    }
    backBtn.classList.toggle('invisible', idx === 0);
    navHint.textContent = (idx === 3) ? 'Revisa tus datos y envía' : 'Selecciona una opción para continuar';
  }

  // Selección de opciones
  document.querySelectorAll('.opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.dataset.group;
      document.querySelectorAll('.opt[data-group="' + group + '"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      answers[group] = btn.dataset.value;
      if (current < 3) { current++; setTimeout(function () { showStep(current, true); }, 220); }
    });
  });

  backBtn.addEventListener('click', function () { if (current > 0) { current--; showStep(current, true); } });

  // Lee los datos del formulario desde el DOM
  function readForm() {
    return {
      nombre:    document.getElementById('q-nombre').value,
      localidad: document.getElementById('q-localidad').value,
      telefono:  document.getElementById('q-telefono').value,
      email:     document.getElementById('q-email').value,
      detalles:  document.getElementById('q-detalles').value,
      servicio:  answers.servicio,
      tipo:      answers.tipo,
      cuando:    answers.cuando,
      marketing: document.getElementById('q-marketing').checked,
      privacy:   document.getElementById('q-privacy').checked,
      website:   document.getElementById('q-website').value
    };
  }

  // Muestra/oculta el mensaje de error de un campo y lo marca para lectores de pantalla
  var FIELD_IDS = { nombre: 'q-nombre', localidad: 'q-localidad', telefono: 'q-telefono', email: 'q-email', privacy: 'q-privacy' };
  function toggleError(campo, mostrar) {
    var el = document.querySelector('[data-err="' + campo + '"]');
    if (el) el.classList.toggle('hidden', !mostrar);
    var input = document.getElementById(FIELD_IDS[campo]);
    if (input) input.setAttribute('aria-invalid', String(mostrar));
  }

  // Validación paso 4 (todas las reglas viven en QuizLogic)
  function validate() {
    var result = QuizLogic.validateLead(readForm());
    var campos = Object.keys(FIELD_IDS);
    campos.forEach(function (campo) { toggleError(campo, !!result.errors[campo]); });
    // Lleva el foco al primer campo con error
    var primero = campos.find(function (campo) { return result.errors[campo]; });
    if (primero) document.getElementById(FIELD_IDS[primero]).focus();
    return result.valid;
  }

  document.getElementById('send-wa').addEventListener('click', function () {
    if (!validate()) return;
    // noopener: la pestaña de WhatsApp no puede acceder ni redirigir a esta página
    window.open(QuizLogic.buildWhatsAppUrl(QuizLogic.WHATSAPP_NUMBER, QuizLogic.buildMessage(readForm())), '_blank', 'noopener');
    showStep('done', true);
  });

  document.getElementById('send-email').addEventListener('click', function () {
    if (!validate()) return;
    window.location.href = QuizLogic.buildMailtoUrl(QuizLogic.CONTACT_EMAIL, 'Solicitud de presupuesto - RQT Pools', QuizLogic.buildMessage(readForm()));
    showStep('done', true);
  });

  // Reiniciar el cuestionario para enviar otra solicitud
  function resetQuiz() {
    answers.servicio = null;
    answers.tipo = null;
    answers.cuando = null;
    document.querySelectorAll('.opt').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    ['q-nombre', 'q-localidad', 'q-telefono', 'q-email', 'q-detalles'].forEach(function (id) { document.getElementById(id).value = ''; });
    document.getElementById('q-privacy').checked = false;
    document.getElementById('q-marketing').checked = false;
    Object.keys(FIELD_IDS).forEach(function (campo) { toggleError(campo, false); });
    document.getElementById('quizProgressWrap').classList.remove('hidden');
    document.getElementById('quizNav').classList.remove('hidden');
    current = 0;
    showStep(0, true);
    document.getElementById('cuestionario').scrollIntoView({ behavior: 'smooth' });
  }
  document.getElementById('quiz-restart').addEventListener('click', resetQuiz);

  // Evitar envío del form con Enter
  document.getElementById('quizForm').addEventListener('submit', function (e) { e.preventDefault(); });

  showStep(0, false);

  // ---- Aviso de cookies ----
  (function () {
    var KEY = 'rqt-cookie-consent';
    var banner = document.getElementById('cookie-banner');
    if (!banner) return;
    if (!storageGet(KEY)) {
      setTimeout(function () { banner.classList.remove('hidden'); }, 1200);
    }
    function setChoice(value) {
      storageSet(KEY, value);
      banner.classList.add('hidden');
    }
    document.getElementById('cookie-accept').addEventListener('click', function () { setChoice('accepted'); });
    document.getElementById('cookie-reject').addEventListener('click', function () { setChoice('rejected'); });
  })();
})();
