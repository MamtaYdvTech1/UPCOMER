/**
 * Upcomer Registration Page Logic (js/register.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('registerForm');
  const nameInput = document.getElementById('regFullName');
  const emailInput = document.getElementById('regEmail');
  const phoneInput = document.getElementById('regPhone');
  const passwordInput = document.getElementById('regPassword');
  const confirmPasswordInput = document.getElementById('regConfirmPassword');
  const agreeTermsCheck = document.getElementById('agreeTermsCheck');

  const toggleRegPassBtn = document.getElementById('toggleRegPassBtn');
  const regEyeIcon = document.getElementById('regEyeIcon');

  const strengthContainer = document.getElementById('strengthContainer');
  const strengthFill = document.getElementById('strengthFill');
  const strengthLabel = document.getElementById('strengthLabel');

  const nameErrorMsg = document.getElementById('nameErrorMsg');
  const emailErrorMsg = document.getElementById('emailErrorMsg');
  const passwordErrorMsg = document.getElementById('passwordErrorMsg');
  const confirmErrorMsg = document.getElementById('confirmErrorMsg');
  const termsErrorMsg = document.getElementById('termsErrorMsg');
  const alertBox = document.getElementById('registerAlertBox');

  const submitBtn = document.getElementById('registerSubmitBtn');
  const btnText = document.getElementById('btnText');

  // Toggle Password Show/Hide
  if (toggleRegPassBtn && passwordInput) {
    toggleRegPassBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      regEyeIcon.textContent = isPassword ? '🙈' : '👁';
      toggleRegPassBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  }

  // Real Password Strength Calculation
  function calculatePasswordStrength(pass) {
    if (!pass || pass.length < 6) return { score: 'too-short', label: 'Too short' };

    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score: 'weak', label: 'Weak' };
    if (score <= 4) return { score: 'medium', label: 'Medium' };
    return { score: 'strong', label: 'Strong' };
  }

  // Live password strength updates while typing
  if (passwordInput && strengthContainer) {
    passwordInput.addEventListener('input', () => {
      const val = passwordInput.value;
      if (val.length > 0) {
        strengthContainer.style.display = 'block';
        const strength = calculatePasswordStrength(val);
        strengthFill.className = `strength-meter-fill ${strength.score}`;
        strengthLabel.textContent = strength.label;
      } else {
        strengthContainer.style.display = 'none';
      }
      passwordInput.classList.remove('error');
      passwordErrorMsg.classList.remove('visible');
    });
  }

  // Input listener resets
  [nameInput, emailInput, confirmPasswordInput].forEach(inp => {
    inp?.addEventListener('input', () => {
      inp.classList.remove('error');
      hideAlert();
    });
  });

  agreeTermsCheck?.addEventListener('change', () => {
    termsErrorMsg.classList.remove('visible');
  });

  function showAlert(msg, isError = true) {
    if (!alertBox) return;
    alertBox.textContent = msg;
    alertBox.className = isError ? 'global-alert-box error' : 'global-alert-box success';
    alertBox.style.display = 'block';
  }

  function hideAlert() {
    if (!alertBox) return;
    alertBox.style.display = 'none';
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Handle Registration Submit
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideAlert();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const password = passwordInput.value;
      const confirmPassword = confirmPasswordInput.value;
      const agreed = agreeTermsCheck.checked;

      let hasError = false;

      // Validate Name
      if (!name || name.length < 2) {
        nameInput.classList.add('error');
        nameErrorMsg.classList.add('visible');
        hasError = true;
      } else {
        nameErrorMsg.classList.remove('visible');
      }

      // Validate Email
      if (!email || !validateEmail(email)) {
        emailInput.classList.add('error');
        emailErrorMsg.classList.add('visible');
        hasError = true;
      } else {
        emailErrorMsg.classList.remove('visible');
      }

      // Validate Password
      if (!password || password.length < 6) {
        passwordInput.classList.add('error');
        passwordErrorMsg.classList.add('visible');
        hasError = true;
      } else {
        passwordErrorMsg.classList.remove('visible');
      }

      // Validate Confirm Password
      if (!confirmPassword || password !== confirmPassword) {
        confirmPasswordInput.classList.add('error');
        confirmErrorMsg.classList.add('visible');
        hasError = true;
      } else {
        confirmErrorMsg.classList.remove('visible');
      }

      // Validate Terms
      if (!agreed) {
        termsErrorMsg.classList.add('visible');
        hasError = true;
      } else {
        termsErrorMsg.classList.remove('visible');
      }

      if (hasError) return;

      // Loading state
      submitBtn.disabled = true;
      btnText.textContent = 'Creating account...';

      setTimeout(() => {
        const result = window.UPCOMER_AUTH.registerUser({
          name,
          email,
          password,
          phone
        });

        if (result.success) {
          showAlert(`✓ ${result.message} Welcome to Upcomer! Redirecting...`, false);
          setTimeout(() => {
            window.UPCOMER_AUTH.redirectAfterLogin('account.html');
          }, 800);
        } else {
          submitBtn.disabled = false;
          btnText.textContent = 'Create Account';
          showAlert(result.message, true);
          emailInput.classList.add('error');
        }
      }, 500);
    });
  }
});
