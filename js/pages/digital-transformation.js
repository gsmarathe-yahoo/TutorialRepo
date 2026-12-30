// Digital Transformation Service Page Form Handler

document.addEventListener('DOMContentLoaded', function() {
  const dtForm = document.getElementById('dtForm');
  if (!dtForm) return;

  dtForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Validate form
    if (!this.reportValidity()) return;

    // Show success message
    const successMessage = document.getElementById('dtSuccess');
    if (successMessage) {
      successMessage.classList.add('show');
    }

    // Optional: Reset form after delay
    // setTimeout(() => {
    //   this.reset();
    //   successMessage.classList.remove('show');
    // }, 3000);
  });
});
