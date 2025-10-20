// script.js

// Set copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Bootstrap form validation for both forms
(function () {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');

  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (form.checkValidity()) {
        // Simulate successful submission
        const modal = bootstrap.Modal.getInstance(document.querySelector('#formModal'));
        if (modal) modal.hide();

        // Show a Bootstrap alert (temporary)
        showAlert("Thank you for applying. Please prepare for your admission test. You will receive further information via email.", "success");

        // Reset the form
        form.reset();
        form.classList.remove('was-validated');
      } else {
        form.classList.add('was-validated');
      }
    }, false);
  });
})();

function showAlert(message, type = 'info') {
  const container = document.createElement('div');
  container.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show position-fixed bottom-0 end-0 m-4 shadow" role="alert" style="z-index:1050;">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
  document.body.appendChild(container);
  // auto-dismiss after 8 seconds
  setTimeout(()=> {
    const el = container.querySelector('.alert');
    if (el) {
      const bs = bootstrap.Alert.getInstance(el) || new bootstrap.Alert(el);
      el.classList.remove('show');
      el.classList.add('hide');
      setTimeout(()=> container.remove(), 350);
    }
  }, 8000);
}

// Highlight active nav on scroll (simple)
window.addEventListener('activate', ()=> {});
const sections = document.querySelectorAll('section, header');
const navLinks = document.querySelectorAll('#mainNavbar .nav-link');

function onScroll() {
  const scrollPos = window.scrollY + 90; // offset
  sections.forEach(sec => {
    if (sec.offsetTop <= scrollPos && (sec.offsetTop + sec.offsetHeight) > scrollPos) {
      const id = sec.id;
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}
document.addEventListener('scroll', onScroll);
onScroll();
