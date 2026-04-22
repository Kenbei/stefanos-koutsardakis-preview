/* NOIR — minimal client-side behaviour.
   - Contact form: fake submit, show ack, lock button. No network. */
(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  if (!form) return;

  var ack = document.getElementById('formAck');
  var btn = form.querySelector('.btn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // cheap client-side validity check
    var name = form.querySelector('#f-name');
    var email = form.querySelector('#f-email');
    var msg = form.querySelector('#f-msg');
    if (!name.value.trim() || !email.value.trim() || !msg.value.trim()) {
      [name, email, msg].forEach(function (el) {
        if (!el.value.trim()) {
          el.style.borderBottomColor = '#ff0080';
          el.style.boxShadow = '0 1px 0 0 #ff0080';
        }
      });
      return;
    }

    if (ack) {
      ack.hidden = false;
      ack.textContent = 'Message received — he\'ll be in touch.';
    }
    if (btn) {
      btn.classList.add('sent');
      var label = btn.querySelector('span');
      if (label) label.textContent = 'Transmission sent';
    }
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.setAttribute('readonly', 'readonly');
    });
  });
})();
