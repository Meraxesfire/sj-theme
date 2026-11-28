(function () {
  'use strict';

  var forms = Array.prototype.slice.call(document.querySelectorAll('[data-sj-form]'));
  if (forms.length === 0) {
    return;
  }

  function setStatus(form, message, type) {
    var status = form.querySelector('[data-sj-form-status]');
    if (!status) {
      return;
    }
    status.textContent = message;
    status.className = 'sj-form__status' + (type ? ' is-' + type : '');
  }

  function errorNode(field) {
    var scope = field.closest('.sj-form__field, .sj-form__check');
    if (!scope) {
      return null;
    }
    var error = scope.querySelector('.sj-form__error');
    if (!error) {
      error = document.createElement('span');
      error.className = 'sj-form__error';
      scope.appendChild(error);
    }
    if (field.id) {
      error.id = field.id + '-error';
      field.setAttribute('aria-describedby', field.id + '-error');
    }
    return error;
  }

  function showError(field, message) {
    var error = errorNode(field);
    if (error) {
      error.textContent = message;
    }
    field.setAttribute('aria-invalid', 'true');
    field.closest('.sj-form__field, .sj-form__check').classList.add('has-error');
  }

  function clearError(field) {
    var scope = field.closest('.sj-form__field, .sj-form__check');
    if (!scope) {
      return;
    }
    var error = scope.querySelector('.sj-form__error');
    if (error) {
      error.textContent = '';
    }
    field.removeAttribute('aria-invalid');
    scope.classList.remove('has-error');
  }

  function validateField(field) {
    var name = field.name;
    var value = field.type === 'checkbox' ? (field.checked ? '1' : '') : field.value.trim();
    var message = '';

    if (name === 'sj_website' || name === 'sj_form_time' || name === 'sj_form_nonce' || name === 'sj_form_kind') {
      return true;
    }

    if (field.required && value === '') {
      message = field.type === 'checkbox' ? 'Necesitamos tu aceptación para poder responderte.' : 'Este campo es obligatorio.';
    }

    if (message === '' && field.type === 'email' && value !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = 'Escribe un email válido.';
    }

    if (message === '') {
      clearError(field);
      return true;
    }

    showError(field, message);
    return false;
  }

  function validateForm(form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('[data-sj-field]'));
    var valid = true;
    var firstInvalid = null;

    fields.forEach(function (field) {
      if (!validateField(field)) {
        valid = false;
        if (!firstInvalid) {
          firstInvalid = field;
        }
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return valid;
  }

  function initCounter(form) {
    var textarea = form.querySelector('textarea[data-sj-field]');
    var counter = form.querySelector('[data-sj-counter]');
    if (!textarea || !counter) {
      return;
    }

    function update() {
      counter.textContent = String(textarea.value.length);
    }

    textarea.addEventListener('input', update);
    update();
  }

  forms.forEach(function (form) {
    var button = form.querySelector('[data-sj-submit]');
    var originalLabel = button ? button.textContent : '';

    form.noValidate = true;
    initCounter(form);

    form.querySelectorAll('[data-sj-field]').forEach(function (field) {
      errorNode(field);

      field.addEventListener('blur', function () {
        validateField(field);
      });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') {
          clearError(field);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      setStatus(form, '', '');

      if (!validateForm(form)) {
        setStatus(form, 'Revisa los campos marcados y vuelve a intentarlo.', 'error');
        return;
      }

      var endpoint = form.getAttribute('data-ajax-url');
      if (!endpoint) {
        return;
      }

      if (button) {
        button.disabled = true;
        button.textContent = 'Enviando…';
      }

      fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
          'X-Requested-With': 'XMLHttpRequest'
        }
      })
        .then(function (response) {
          return response.json().then(function (payload) {
            if (!response.ok || !payload.success) {
              return Promise.reject(payload);
            }
            return payload;
          });
        })
        .then(function (payload) {
          setStatus(form, payload.data.message, 'success');
          form.reset();
          form.querySelectorAll('[data-sj-field]').forEach(clearError);
          initCounter(form);
        })
        .catch(function (payload) {
          var message = 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.';
          var errors = payload && payload.data ? payload.data.errors : null;

          if (payload && payload.data && payload.data.message) {
            message = payload.data.message;
          }

          setStatus(form, message, 'error');

          if (errors) {
            Object.keys(errors).forEach(function (key) {
              if (key === 'form') {
                return;
              }
              var field = form.elements[key];
              if (field) {
                showError(field, errors[key]);
              }
            });
          }
        })
        .finally(function () {
          if (button) {
            button.disabled = false;
            button.textContent = originalLabel;
          }
        });
    });
  });
})();
