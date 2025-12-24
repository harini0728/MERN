// Show/hide forms
function showSignup() {
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('signupBox').style.display = 'block';
  document.getElementById('signupMessage').innerText = '';
}

function showLogin() {
  document.getElementById('signupBox').style.display = 'none';
  document.getElementById('loginBox').style.display = 'block';
  document.getElementById('loginMessage').innerText = '';
}

// Simulate async delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// SIGNUP
async function signup() {
  const user = document.getElementById('signupUser').value.trim();
  const pass = document.getElementById('signupPass').value.trim();
  const email = document.getElementById('signupmail').value.trim();
  const number = document.getElementById('number').value.trim();
  const msgDiv = document.getElementById('signupMessage');

  try {
    await delay(300);

    if (!user || !pass || !email || !number) throw "Please fill all fields";
    if (pass.length < 6) throw "Password must be at least 6 characters";

    // Store in localStorage
    localStorage.setItem('username', user);
    localStorage.setItem('password', pass);
    localStorage.setItem('email', email);
    localStorage.setItem('number', number);

    msgDiv.style.color = 'green';
    msgDiv.innerText = "Signup successful! Redirecting to login...";
    await delay(1000);

    showLogin();
  } catch (err) {
    msgDiv.style.color = 'red';
    msgDiv.innerText = err;
  }
}

// LOGIN
async function login() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  const msgDiv = document.getElementById('loginMessage');

  const storedUser = localStorage.getItem('username');
  const storedPass = localStorage.getItem('password');

  try {
    await delay(300);

    if (!user || !pass) throw "Please enter username and password";
    if (!storedUser || !storedPass) throw "No account found. Please signup first";
    if (user !== storedUser) throw "Invalid username";
    if (pass !== storedPass) throw "Invalid password";

    msgDiv.style.color = 'green';
    msgDiv.innerText = "Login successful! Redirecting...";
    await delay(800);

    window.location.href = 'home.html';
  } catch (err) {
    msgDiv.style.color = 'red';
    msgDiv.innerText = err;
  }
}

// Event listeners
document.getElementById('signupBtn').addEventListener('click', signup);
document.getElementById('loginBtn').addEventListener('click', login);
document.getElementById('showSignupLink').addEventListener('click', showSignup);
document.getElementById('showLoginLink').addEventListener('click', showLogin);

// Show login by default
showLogin();
