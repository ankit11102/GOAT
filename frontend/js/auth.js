const API_BASE = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupFormEl');
  const showSignup = document.getElementById('showSignup');
  const showLogin = document.getElementById('showLogin');

  showSignup.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('auth').querySelector('h2').textContent = 'Sign Up';
    loginForm.style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
  });

  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('auth').querySelector('h2').textContent = 'Login';
    document.getElementById('signupForm').style.display = 'none';
    loginForm.style.display = 'block';
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('token', data.token);
      window.location.href = 'items.html';
    } else {
      alert(data.message);
    }
  });

  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const response = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    const data = await response.json();
    if (response.ok) {
      alert('User created');
      showLogin.click();
    } else {
      alert(data.message);
    }
  });
});
