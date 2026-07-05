const form = document.getElementById('signupForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(element, message) {
  element.textContent = message;
}

function clearErrors() {
  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  confirmError.textContent = '';
}

function validateForm() {
  clearErrors();
  let valid = true;

  if (!fullName.value.trim()) {
    showError(nameError, 'Please enter your full name.');
    valid = false;
  }

  if (!email.value.trim()) {
    showError(emailError, 'Please enter your email address.');
    valid = false;
  } else if (!emailPattern.test(email.value.trim())) {
    showError(emailError, 'Please use a valid email address.');
    valid = false;
  }

  if (!password.value) {
    showError(passwordError, 'Please create a password.');
    valid = false;
  } else if (password.value.length < 8) {
    showError(passwordError, 'Password must be at least 8 characters.');
    valid = false;
  }

  if (!confirmPassword.value) {
    showError(confirmError, 'Please confirm your password.');
    valid = false;
  } else if (confirmPassword.value !== password.value) {
    showError(confirmError, 'Passwords do not match.');
    valid = false;
  }

  return valid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const successMessage = document.createElement('div');
  successMessage.className = 'success-toast';
  successMessage.textContent = 'Account created successfully! Redirecting to the dashboard...';
  form.appendChild(successMessage);

  setTimeout(() => {
    successMessage.remove();
    form.reset();
  }, 2400);
});
