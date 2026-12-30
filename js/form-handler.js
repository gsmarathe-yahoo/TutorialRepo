// Generic contact-form handler. Attaches to every <form class="lead-form">
// on the page (a page may have more than one — e.g. an inline contact form
// plus a popup version of the same form, both submitting to the same
// backend). Each form needs, scoped within itself:
//   - fields named "name", "email", "message" (required) plus whatever else
//     the site's form needs (posted as-is, no changes needed here to
//     support extra fields)
//   - a hidden honeypot input, name="company" by default
//   - a hidden input name="ts", stamped below
//   - a submit button carrying class="form-submit-btn"
//   - an alert box carrying class="form-alert"
// This file never changes between sites — see README.md.
(function () {
  'use strict';

  var forms = document.querySelectorAll('form.lead-form');
  if (!forms.length) return;

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  forms.forEach(function (form) {
    var alertBox = form.querySelector('.form-alert');
    var submitBtn = form.querySelector('.form-submit-btn');
    var tsField = form.querySelector('[name="ts"]');
    var defaultBtnText = submitBtn ? submitBtn.textContent : '';

    if (tsField) {
      tsField.value = String(Date.now());
    }

    function showAlert(type, message) {
      if (!alertBox) return;
      alertBox.className = 'form-alert alert alert-' + type;
      alertBox.textContent = message;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var data = new FormData(form);

      var honeypotField = form.querySelector('input[name="company"]');
      if (honeypotField && data.get('company')) {
        form.reset();
        showAlert('success', 'Thanks! We will get back to you shortly.');
        return;
      }

      var name = (data.get('name') || '').trim();
      var email = (data.get('email') || '').trim();
      var message = (data.get('message') || '').trim();

      if (!name || !email || !message) {
        showAlert('danger', 'Please fill in your name, email, and message.');
        return;
      }
      if (!isValidEmail(email)) {
        showAlert('danger', 'Please enter a valid email address.');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      // Absolute path, not relative: pages that ship as flat files
      // (about-us.html) but serve at pretty URLs (/about-us/) via .htaccess
      // rewriting would resolve a relative path against the pretty URL, not
      // the file's real location, and 404. Every other asset reference in
      // these builds already uses a leading slash for the same reason.
      fetch('/email_service/send.php', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: data,
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            if (tsField) tsField.value = String(Date.now());
            showAlert('success', 'Thanks! We will get back to you shortly.');
          } else {
            return response.json().then(function (body) {
              var detail = body && body.errors ? body.errors.map(function (e) { return e.message; }).join(', ') : '';
              showAlert('danger', detail || 'Something went wrong sending your message.');
            });
          }
        })
        .catch(function () {
          showAlert('danger', 'Network error — please try again in a moment.');
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnText || 'Send';
          }
        });
    });
  });
})();
