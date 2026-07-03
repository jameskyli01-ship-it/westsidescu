// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function () {
  const settingsForm = document.getElementById('settings-form');

  if (!settingsForm) return;

  settingsForm.addEventListener('submit', function (e) {
    handleFormSubmit(e, [
      {
        selector: '#fullName',
        required: true,
        message: 'Full name is required.'
      }
      // Phone is optional, so no rule needed
      // Email is disabled, so skip validation
    ], function (form) {
      // Success callback – show message
      const msgDiv = document.getElementById('settings-message');
      if (msgDiv) {
        msgDiv.textContent = 'Settings saved successfully (mock).';
        msgDiv.className = 'success-message';
        msgDiv.style.display = 'block';
        setTimeout(function () {
          msgDiv.style.display = 'none';
        }, 3000);
      }
    });
  });
});