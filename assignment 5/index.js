function showSignup() {
    document.getElementById('loginBox').style.display = 'none';
    document.getElementById('signupBox').style.display = 'block';
}

function showLogin() {
    document.getElementById('signupBox').style.display = 'none';
    document.getElementById('loginBox').style.display = 'block';
}

function signup() {
    let user = document.getElementById('signupUser').value;
    let pass = document.getElementById('signupPass').value;
    let email = document.getElementById('signupmail').value;
    let number = document.getElementById('signupnumber').value;

    if (user != "" && pass != "" && email != "" && number != "") {
        localStorage.setItem('username', user);
        localStorage.setItem('password', pass);
        localStorage.setItem('email', email);
        localStorage.setItem('number', number);
        alert('Signup successful! Please login.');
        showLogin();
    }
    else {
        alert('Please fill all fields');
    }
}

function login() {
    let user = document.getElementById('loginUser').value;
    let pass = document.getElementById('loginPass').value;

    let storedUser = localStorage.getItem('username');
    let storedPass = localStorage.getItem('password');

    if (user !== storedUser && pass !== storedPass) {
        alert('Invalid username and password');
    }
    else if (user !== storedUser) {
        alert("Invalid username");
    }
    else if(pass!==storedPass){
        alert("Invalid password");
    }
    else {
        alert("Login Successfully");
    }
}

