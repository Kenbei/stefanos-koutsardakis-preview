/* Editorial — minimal JS.
   Contact form: client-side only, shows a thank-you line. */
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  var thanks = document.getElementById('form-thanks');
  var submit = form.querySelector('.submit-link');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = (form.elements.namedItem('name')    || {}).value || '';
    var email   = (form.elements.namedItem('email')   || {}).value || '';
    var message = (form.elements.namedItem('message') || {}).value || '';

    if (!name.trim() || !email.trim() || !message.trim()) {
      if (thanks) {
        thanks.textContent = 'Please complete the fields above before sending.';
        thanks.hidden = false;
      }
      return;
    }

    if (thanks) {
      thanks.textContent = 'Thank you — your note has been received. A reply will follow by email.';
      thanks.hidden = false;
    }
    if (submit) {
      submit.disabled = true;
      submit.style.opacity = '0.5';
      submit.innerHTML = 'Sent →';
    }
    form.reset();
  });
})();
