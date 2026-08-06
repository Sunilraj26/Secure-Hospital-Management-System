const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const resetForm = document.getElementById('resetForm');
const statusMessage = document.getElementById('statusMessage');
const signupStatus = document.getElementById('signupStatus');
const resetStatus = document.getElementById('resetStatus');
const loginView = document.getElementById('loginView');
const signupView = document.getElementById('signupView');
const resetView = document.getElementById('resetView');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const createAccountLink = document.getElementById('createAccountLink');
const backToLoginButton = document.getElementById('backToLogin');
const backToLoginFromSignupButton = document.getElementById('backToLoginFromSignup');
const togglePasswordButtons = document.querySelectorAll('.toggle-password');

(function buildLogoutUI() {
  if (document.getElementById('logoutModal')) return;

  const modal = document.createElement('div');
  modal.id = 'logoutModal';
  modal.className = 'modal hidden';
  modal.innerHTML = `
    <div class="modal-card">
      <h3>Logout</h3>
      <p>Are you sure you want to log out of MediFlow?</p>
      <div class="modal-actions">
        <button type="button" id="confirmLogoutBtn">Logout</button>
        <button type="button" id="cancelLogoutBtn" class="secondary-btn">Cancel</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const success = document.createElement('div');
  success.id = 'logoutSuccess';
  success.className = 'logout-success hidden';
  success.innerHTML = `
    <div>
      <h3>You have been logged out successfully.</h3>
      <p>Thank you for using the Doctor Management System. See you next time!</p>
    </div>
  `;
  document.body.appendChild(success);
})();

const logoutModal = document.getElementById('logoutModal');
const logoutSuccess = document.getElementById('logoutSuccess');
const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');
const cancelLogoutBtn = document.getElementById('cancelLogoutBtn');

function showLogoutModal() {
  logoutModal.classList.remove('hidden');
}

function hideLogoutModal() {
  logoutModal.classList.add('hidden');
}

function showLogoutSuccess() {
  hideLogoutModal();
  logoutSuccess.classList.remove('hidden');
  setTimeout(() => {
    logoutSuccess.classList.add('hidden');
    window.location.href = 'index.html';
  }, 1800);
}

function showLoginView() {
  loginView.classList.remove('hidden');
  signupView.classList.add('hidden');
  resetView.classList.add('hidden');
  statusMessage.textContent = '';
  signupStatus.textContent = '';
  resetStatus.textContent = '';
}

function showSignupView() {
  loginView.classList.add('hidden');
  signupView.classList.remove('hidden');
  resetView.classList.add('hidden');
  statusMessage.textContent = '';
  signupStatus.textContent = '';
  resetStatus.textContent = '';
}

function showResetView() {
  loginView.classList.add('hidden');
  signupView.classList.add('hidden');
  resetView.classList.remove('hidden');
  statusMessage.textContent = '';
  signupStatus.textContent = '';
  resetStatus.textContent = '';
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
      statusMessage.textContent = 'Please enter both your email and password.';
      statusMessage.classList.remove('success');
      return;
    }

    const validEmail = 'doctor@clinic.com';
    const validPassword = 'MediFlow2026';

    if (email === validEmail && password === validPassword) {
      statusMessage.textContent = 'Login successful. Redirecting to your dashboard...';
      statusMessage.classList.add('success');
      window.location.href = 'doctor-dashboard.html';
    } else {
      statusMessage.textContent = 'Invalid credentials. Please use the correct email and password.';
      statusMessage.classList.remove('success');
    }
  });
}

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener('click', (event) => {
    event.preventDefault();
    showResetView();
  });
}

if (createAccountLink) {
  createAccountLink.addEventListener('click', (event) => {
    event.preventDefault();
    showSignupView();
  });
}

if (backToLoginButton) {
  backToLoginButton.addEventListener('click', () => {
    showLoginView();
  });
}

if (backToLoginFromSignupButton) {
  backToLoginFromSignupButton.addEventListener('click', () => {
    showLoginView();
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!name || !email || !password || !confirmPassword) {
      signupStatus.textContent = 'Please fill in all fields to create your account.';
      signupStatus.classList.remove('success');
      return;
    }

    if (password !== confirmPassword) {
      signupStatus.textContent = 'Passwords do not match. Please re-enter them.';
      signupStatus.classList.remove('success');
      return;
    }

    signupStatus.textContent = `Account created for ${name}. You can now sign in.`;
    signupStatus.classList.add('success');
    signupForm.reset();
  });
}

togglePasswordButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const targetInput = document.getElementById(button.dataset.target);
    if (!targetInput) return;

    const isPassword = targetInput.type === 'password';
    targetInput.type = isPassword ? 'text' : 'password';
    button.textContent = isPassword ? '🙈' : '👁';
    button.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });
});

if (resetForm) {
  resetForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const identifier = document.getElementById('resetIdentifier').value.trim();
    if (!identifier) {
      resetStatus.textContent = 'Please enter your email or mobile number.';
      resetStatus.classList.remove('success');
      return;
    }

    resetStatus.textContent = `Reset link sent to ${identifier}. Please check your inbox or messages.`;
    resetStatus.classList.add('success');
    resetForm.reset();
  });
}

confirmLogoutBtn?.addEventListener('click', showLogoutSuccess);
cancelLogoutBtn?.addEventListener('click', hideLogoutModal);

window.addEventListener('DOMContentLoaded', () => {
  const logoutTrigger = document.querySelector('.sidebar .nav-item[href="index.html"]');
  if (logoutTrigger) {
    logoutTrigger.addEventListener('click', (event) => {
      event.preventDefault();
      showLogoutModal();
    });
  }

  const topLogoutButton = document.querySelector('.secondary-btn[href="index.html"]');
  if (topLogoutButton) {
    topLogoutButton.addEventListener('click', (event) => {
      event.preventDefault();
      showLogoutModal();
    });
  }
});
