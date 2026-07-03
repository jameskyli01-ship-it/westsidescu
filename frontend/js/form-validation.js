/**
 * Simple form validation helpers
 * Works on any form with [data-validate] attribute
 */

// Show error for a field
function showError(input, message) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
  
    formGroup.classList.add('error');
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) errorEl.textContent = message;
  }
  
  // Clear all errors in a form
  function clearErrors(form) {
    form.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('error');
    });
  }
  
  // Validate email format
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  // Simulate loading state on button
  function setLoading(btn, isLoading) {
    if (isLoading) {
      btn.classList.add('btn-loading');
      btn.disabled = true;
      btn.dataset.originalText = btn.textContent;
      btn.textContent = 'Processing...';
    } else {
      btn.classList.remove('btn-loading');
      btn.disabled = false;
      btn.textContent = btn.dataset.originalText || btn.textContent;
    }
  }
  
  // Universal form handler – you call this with your own validation rules
  async function handleFormSubmit(event, validationRules, onSuccess) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!submitBtn) return;
  
    clearErrors(form);
    let isValid = true;
  
    // Run validation rules
    for (const rule of validationRules) {
      const input = form.querySelector(rule.selector);
      if (!input) continue;
  
      if (rule.required && !input.value.trim()) {
        showError(input, rule.message || 'This field is required.');
        isValid = false;
      } else if (rule.type === 'email' && !isValidEmail(input.value.trim())) {
        showError(input, 'Please enter a valid email address.');
        isValid = false;
      } else if (rule.minLength && input.value.trim().length < rule.minLength) {
        showError(input, `Must be at least ${rule.minLength} characters.`);
        isValid = false;
      }
    }
  
    if (!isValid) return;
  
    // Simulate network delay
    setLoading(submitBtn, true);
    await new Promise(resolve => setTimeout(resolve, 1200));
  
    // Call success callback (e.g., redirect or show message)
    onSuccess(form);
  
    setLoading(submitBtn, false);
  }