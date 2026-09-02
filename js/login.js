/**
 * Upcomer Login Page Logic (js/login.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('loginEmailInput');
  const passwordInput = document.getElementById('loginPasswordInput');
  const rememberMeCheck = document.getElementById('rememberMeCheck');
  const togglePasswordBtn = document.getElementById('togglePasswordBtn');
  const eyeIcon = document.getElementById('eyeIcon');
  const emailErrorMsg = document.getElementById('emailErrorMsg');
  const passwordErrorMsg = document.getElementById('passwordErrorMsg');
  const alertBox = document.getElementById('loginAlertBox');
  const submitBtn = document.getElementById('loginSubmitBtn');
  const btnText = document.getElementById('btnText');

  // Pre-fill remembered email only if user previously checked remember me
  const rememberedEmail = localStorage.getItem('upcomer_remember_user');
  if (rememberedEmail && emailInput) {
    emailInput.value = rememberedEmail;
  }

  // Toggle Password Show/Hide
  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      eyeIcon.textContent = isPassword ? '🙈' : '👁';
      togglePasswordBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
    });
  }

  // Real-time error clearance
  emailInput?.addEventListener('input', () => {
    emailInput.classList.remove('error');
    emailErrorMsg.classList.remove('visible');
    hideAlert();
  });

  passwordInput?.addEventListener('input', () => {
    passwordInput.classList.remove('error');
    passwordErrorMsg.classList.remove('visible');
    hideAlert();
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

  // Handle Form Submit
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideAlert();

      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const remember = rememberMeCheck.checked;
      let hasError = false;

      if (!email || !validateEmail(email)) {
        emailInput.classList.add('error');
        emailErrorMsg.classList.add('visible');
        hasError = true;
      }

      if (!password || password.length < 6) {
        passwordInput.classList.add('error');
        passwordErrorMsg.classList.add('visible');
        hasError = true;
      }

      if (hasError) return;

      // Loading state
      submitBtn.disabled = true;
      btnText.textContent = 'Signing in...';

      setTimeout(() => {
        const result = window.UPCOMER_AUTH.loginUser(email, password, remember);

        if (result.success) {
          showAlert(`✓ ${result.message} Redirecting...`, false);
          setTimeout(() => {
            window.UPCOMER_AUTH.redirectAfterLogin('account.html');
          }, 600);
        } else {
          submitBtn.disabled = false;
          btnText.textContent = 'Sign In';
          showAlert(result.message, true);
          passwordInput.classList.add('error');
        }
      }, 400);
    });
  }
});
