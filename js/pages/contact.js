// Contact Page Form Handler

document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('sourceioContactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validate form
    if (!this.reportValidity()) return;

    // Show success message
    const formStatus = document.getElementById('formStatus');
    if (formStatus) {
      formStatus.classList.add('show');
    }

    // Optional: Reset form after delay
    // setTimeout(() => {
    //   this.reset();
    //   formStatus.classList.remove('show');
    // }, 3000);
  });
});
