(() => {
  'use strict';

  const form = document.querySelector('.needs-validation');

  if (form) {
    const message = document.querySelector('#mensaje');
    const submitButton = document.querySelector('#simularEnvio');
    const confirmation = document.querySelector('#confirmacion');
    const localConfirmation = document.querySelector('#confirmacionLocal');
    const fields = form.querySelectorAll('input, select, textarea');
    let confirmationModal;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (message.value.trim() === '') {
        message.setCustomValidity('Escribe tu consulta.');
      } else {
        message.setCustomValidity('');
      }

      const isValid = form.checkValidity();
      form.classList.add('was-validated');
      fields.forEach(function (field) {
        field.setAttribute('aria-invalid', String(!field.validity.valid));
      });

      if (!isValid) {
        localConfirmation.hidden = true;
        form.querySelector('input:invalid, select:invalid, textarea:invalid').focus();
        return;
      }

      form.reset();
      if (confirmationModal) {
        confirmationModal.show();
      } else {
        localConfirmation.hidden = false;
        localConfirmation.focus();
      }
    });

    form.addEventListener('input', function (event) {
      const field = event.target;
      localConfirmation.hidden = true;
      if (field === message) {
        message.setCustomValidity('');
      }
      if (field.hasAttribute('aria-invalid')) {
        field.setAttribute('aria-invalid', String(!field.validity.valid));
      }
    });

    form.addEventListener('reset', function () {
      message.setCustomValidity('');
      localConfirmation.hidden = true;
      form.classList.remove('was-validated');
      fields.forEach(function (field) {
        field.removeAttribute('aria-invalid');
      });
    });

    if (window.bootstrap) {
      confirmationModal = new bootstrap.Modal(confirmation);
      confirmation.addEventListener('hidden.bs.modal', function () {
        submitButton.focus();
      });
    }

    submitButton.disabled = false;
    document.querySelector('#consultaNoDisponible').hidden = true;
  }

  if (!window.bootstrap) {
    return;
  }

  const tooltipTriggers = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  Array.from(tooltipTriggers).forEach(function (trigger) {
    new bootstrap.Tooltip(trigger);
  });

  const popoverTriggers = document.querySelectorAll('[data-bs-toggle="popover"]');
  Array.from(popoverTriggers).forEach(function (trigger) {
    const popover = new bootstrap.Popover(trigger);
    trigger.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        popover.hide();
      }
    });
  });
})();
