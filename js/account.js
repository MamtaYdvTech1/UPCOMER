/**
 * Upcomer Account Dashboard Logic (js/account.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure user is authenticated, otherwise redirect to login
  if (!window.UPCOMER_AUTH.requireAuth('account.html')) return;

  const user = window.UPCOMER_AUTH.getCurrentUser();
  if (!user) return;

  // Populate hero details
  const heroAvatar = document.getElementById('heroUserAvatar');
  const heroName = document.getElementById('heroUserName');
  const heroEmail = document.getElementById('heroUserEmail');
  const addrOwner = document.getElementById('addrOwnerName');

  const dashNameInput = document.getElementById('dashNameInput');
  const dashEmailInput = document.getElementById('dashEmailInput');
  const dashPhoneInput = document.getElementById('dashPhoneInput');

  if (heroAvatar) heroAvatar.textContent = user.name.charAt(0).toUpperCase();
  if (heroName) heroName.textContent = `Welcome back, ${user.name}`;
  if (heroEmail) heroEmail.textContent = `${user.email} • Member since 2026`;
  if (addrOwner) addrOwner.textContent = user.name;

  if (dashNameInput) dashNameInput.value = user.name;
  if (dashEmailInput) dashEmailInput.value = user.email;
  if (dashPhoneInput) dashPhoneInput.value = user.phone || '(406) 555-0120';

  // Navigation tab switching
  const tabs = document.querySelectorAll('.nav-tab-item[data-target]');
  const panes = document.querySelectorAll('.account-section-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPane = document.getElementById(tab.dataset.target);
      if (targetPane) targetPane.classList.add('active');
    });
  });

  // Profile Form Submit
  const profileForm = document.getElementById('dashProfileForm');
  profileForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newName = dashNameInput.value.trim();
    const newPhone = dashPhoneInput.value.trim();

    if (!newName) {
      if (typeof window.showToast === 'function') window.showToast('Please enter your full name.', 'warning');
      return;
    }

    const success = window.UPCOMER_AUTH.updateUserProfile({
      name: newName,
      phone: newPhone
    });

    if (success) {
      heroName.textContent = `Welcome back, ${newName}`;
      heroAvatar.textContent = newName.charAt(0).toUpperCase();
      if (addrOwner) addrOwner.textContent = newName;
      if (typeof window.showToast === 'function') window.showToast('✓ Profile information updated successfully!', 'success');
    }
  });

  // Password Update Form Submit
  const passwordForm = document.getElementById('dashPasswordForm');
  passwordForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const newPass = document.getElementById('dashNewPass').value;
    const confirmPass = document.getElementById('dashConfirmPass').value;

    if (!newPass || newPass.length < 8) {
      if (typeof window.showToast === 'function') window.showToast('Password must contain at least 8 characters.', 'warning');
      return;
    }
    if (newPass !== confirmPass) {
      if (typeof window.showToast === 'function') window.showToast('Passwords do not match.', 'error');
      return;
    }

    const success = window.UPCOMER_AUTH.updateUserProfile({ password: newPass });
    if (success) {
      document.getElementById('dashNewPass').value = '';
      document.getElementById('dashConfirmPass').value = '';
      if (typeof window.showToast === 'function') window.showToast('✓ Security password updated successfully!', 'success');
    }
  });

  // Logout button
  const dashLogoutBtn = document.getElementById('dashLogoutBtn');
  dashLogoutBtn?.addEventListener('click', () => {
    window.UPCOMER_AUTH.logoutUser(true);
  });
});
