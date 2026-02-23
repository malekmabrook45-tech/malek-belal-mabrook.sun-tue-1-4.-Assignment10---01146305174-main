var username = document.getElementById('name');
var signupEmail = document.getElementById('signupemail');
var signupPassword = document.getElementById('signuppassword');
var alertEmail = document.getElementsByName('alertemail')[0];
var signinEmail=document.getElementById('signinemail');
var signinPassword=document.getElementById('signinpassword');
var alertlogin =document.getElementsByName('alertlogin')[0];
var logout =document.getElementById('Logout')
var emaillist = [];

if (localStorage.getItem('emails') !== null) {
    emaillist = JSON.parse(localStorage.getItem('emails'));
}

function loginForm() {
    var found = false;
    for (var x = 0; x < emaillist.length; x++) {
        if (emaillist[x].email === signinEmail.value && emaillist[x].password === signinPassword.value) {
            found = true;
            break;
        }
    }

    if (found) {
        localStorage.setItem('currentUser', emaillist[x].name);
        window.location.href = "home.html";
       alertlogin.classList.add('d-none')       
       
    } else {
       alertlogin.classList.remove('d-none')
    }
}

function addemail() {
    if (validatesignup(signupEmail) &&
        validatesignup(signupPassword)
    ) {
        var email = {
            name: username.value,
            email: signupEmail.value,
            password: signupPassword.value
        }

        var exists = false;
        for (var i = 0; i < emaillist.length; i++) {
            if (emaillist[i].email === signupEmail.value) {
                exists = true;
                break;
            }
        }

        if (exists) {
            alertEmail.classList.remove('d-none');
        } else {
            emaillist.push(email);
            console.log(emaillist);
            localStorage.setItem('emails', JSON.stringify(emaillist));
            clearform();
            alertEmail.classList.add('d-none');

            setTimeout(function() {
                window.location.href = "index.html";
            }, 1000);
        }
    }
}

function validatesignup(element) {
    var regex = {
        signupemail: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
        signuppassword: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    };

    if (regex[element.id].test(element.value)) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        element.nextElementSibling.classList.add('d-none');
        return true;
    }
    else {
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        element.nextElementSibling.classList.remove('d-none');
        return false;
    }
}

function clearform() {
    username.value = '';
    signupEmail.value = '';
    signupPassword.value = '';
}
if (document.getElementById('Welcomename')) {
    var currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        document.getElementById('Welcomename').innerText = currentUser;
    }
}
logout.addEventListener('click',function(){
    window.location.href="index.html"
})
