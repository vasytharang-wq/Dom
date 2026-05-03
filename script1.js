function validate(e) {
e.preventDefault();

const email = document.getElementById('email').value;
const pass = document.getElementById('password').value;
const age = document.getElementById('age').value;
const msgBox = document.getElementById('message');

let message = '';
if (email === '') {
    message = 'Please enter an email.';
    msgBox.style.color = 'red';   
}

else if (pass === '') {
    message = 'Please enter an password.';
    msgBox.style.color = 'red';   
}

else if (age === '') {
    message = 'Please enter an age.';
    msgBox.style.color = 'red';   
}

else {
    message = 'Login successfull';
}
msgBox.innerHTML = message;
}

// Run validate when Login clicked

document.getElementById("loginForm").onsumbit = validate;

// Real-time validation (like the screenshots)
document.getElementById("email").oninput = () => validate({preventDefault: () => {} });

document.getElementById("password").oninput = () => validate({preventDefault: () => {} });

document.getElementById("age").oninput = () => validate({preventDefault: () => {} });