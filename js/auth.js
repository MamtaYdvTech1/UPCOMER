/**
 * Upcomer Central Authentication Engine (js/auth.js)
 * Provides centralized session management, user registration, login, logout,
 * password validation, and dynamic header synchronization across all store pages.
 */

(function (window) {
  'use strict';

  const STORAGE_USERS_KEY = 'upcomer_users';
  const STORAGE_SESSION_KEY = 'upcomer_current_user';
  const STORAGE_REMEMBER_KEY = 'upcomer_remember_user';

  // Seed default registered users list if empty (for testing convenience if users exist, but do not pre-log them in)
  const INITIAL_USERS = [];

  function getUsers() {
    try {
      const stored = localStorage.getItem(STORAGE_USERS_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(INITIAL_USERS));
        return INITIAL_USERS;
      }
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse users from localStorage', e);
      return [];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Failed to save users to localStorage', e);
    }
  }

  function getCurrentUser() {
    try {
      const session = localStorage.getItem(STORAGE_SESSION_KEY) || sessionStorage.getItem(STORAGE_SESSION_KEY);
      if (!session) return null;
      return JSON.parse(session);
    } catch (e) {
      return null;
    }
  }

  function isAuthenticated() {
    return getCurrentUser() !== null;
  }

  function registerUser(userData) {
    const { name, email, password, phone } = userData;
    const users = getUsers();

    const normalizedEmail = (email || '').trim().toLowerCase();

    // Check if user already exists
    const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      return { success: false, message: 'An account with this email address already exists. Please log in.' };
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password: password, // Frontend demo storage
      phone: (phone || '').trim(),
      createdAt: new Date().toISOString(),
      addresses: []
    };

    users.push(newUser);
    saveUsers(users);

    // Automatically establish session upon registration
    const sessionData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      createdAt: newUser.createdAt
    };

    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));

    // Dispatch event
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: sessionData, loggedIn: true } }));
    if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.updateGlobalBadges === 'function') {
      window.UPCOMER_STORE.updateGlobalBadges();
    }

    return { success: true, message: 'Account created successfully!', user: sessionData };
  }

  function loginUser(email, password, remember = false) {
    const users = getUsers();
    const normalizedEmail = (email || '').trim().toLowerCase();

    const foundUser = users.find(u => u.email.toLowerCase() === normalizedEmail && u.password === password);

    if (!foundUser) {
      return { success: false, message: 'Invalid email address or password.' };
    }

    const sessionData = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      phone: foundUser.phone || '',
      createdAt: foundUser.createdAt || new Date().toISOString()
    };

    if (remember) {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
      localStorage.setItem(STORAGE_REMEMBER_KEY, normalizedEmail);
    } else {
      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
      sessionStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
      localStorage.removeItem(STORAGE_REMEMBER_KEY);
    }

    // Dispatch event
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: sessionData, loggedIn: true } }));
    if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.updateGlobalBadges === 'function') {
      window.UPCOMER_STORE.updateGlobalBadges();
    }

    return { success: true, message: `Welcome back, ${foundUser.name}!`, user: sessionData };
  }

  function logoutUser() {
    localStorage.removeItem(STORAGE_SESSION_KEY);
    sessionStorage.removeItem(STORAGE_SESSION_KEY);

    // Dispatch event
    window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: null, loggedIn: false } }));
    if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.updateGlobalBadges === 'function') {
      window.UPCOMER_STORE.updateGlobalBadges();
    }

    if (typeof window.showToast === 'function') {
      window.showToast('You have been logged out successfully.');
    }

    // If on a protected page, redirect to home or login
    const currentPath = window.location.pathname;
    if (currentPath.includes('account.html') || currentPath.includes('orders.html') || currentPath.includes('addresses.html')) {
      window.location.href = 'login.html';
    }
  }

  function updateUserProfile(updatedFields) {
    const currentUser = getCurrentUser();
    if (!currentUser) return { success: false, message: 'No active user session found.' };

    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id || u.email.toLowerCase() === currentUser.email.toLowerCase());

    if (userIndex > -1) {
      if (updatedFields.name) users[userIndex].name = updatedFields.name.trim();
      if (updatedFields.phone) users[userIndex].phone = updatedFields.phone.trim();
      if (updatedFields.email) users[userIndex].email = updatedFields.email.trim().toLowerCase();
      if (updatedFields.password) users[userIndex].password = updatedFields.password;
      if (updatedFields.addresses) users[userIndex].addresses = updatedFields.addresses;

      saveUsers(users);

      const newSession = {
        id: users[userIndex].id,
        name: users[userIndex].name,
        email: users[userIndex].email,
        phone: users[userIndex].phone,
        createdAt: users[userIndex].createdAt
      };

      localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(newSession));
      window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { detail: { user: newSession, loggedIn: true } }));
      if (window.UPCOMER_STORE && typeof window.UPCOMER_STORE.updateGlobalBadges === 'function') {
        window.UPCOMER_STORE.updateGlobalBadges();
      }

      return { success: true, message: 'Profile updated successfully!', user: newSession };
    }

    return { success: false, message: 'User not found in registry.' };
  }

  function redirectAfterLogin(fallbackUrl = 'index.html') {
    const params = new URLSearchParams(window.location.search);
    const redirectUrl = params.get('redirect') || fallbackUrl;
    window.location.href = redirectUrl;
  }

  function requireAuth(redirectUrl = window.location.href) {
    if (!isAuthenticated()) {
      window.location.href = `login.html?redirect=${encodeURIComponent(redirectUrl)}`;
      return false;
    }
    return true;
  }

  // Global Auth Object Export
  window.UPCOMER_AUTH = {
    getUsers,
    saveUsers,
    getCurrentUser,
    isAuthenticated,
    registerUser,
    loginUser,
    logoutUser,
    updateUserProfile,
    redirectAfterLogin,
    requireAuth
  };

  // Listen for storage changes across tabs
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_SESSION_KEY) {
      window.dispatchEvent(new CustomEvent('upcomer:auth-changed', { 
        detail: { 
          user: getCurrentUser(), 
          loggedIn: isAuthenticated() 
        } 
      }));
    }
  });

})(window);
