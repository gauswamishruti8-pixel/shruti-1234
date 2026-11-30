// Show Login Form

function showLogin() {

    document.getElementById("loginForm").style.display = "block";

    document.getElementById("signupForm").style.display = "none";

    document.getElementById("loginTab").classList.add("active");

    document.getElementById("signupTab").classList.remove("active");
}


// Show Signup Form

function showSignup() {

    document.getElementById("loginForm").style.display = "none";

    document.getElementById("signupForm").style.display = "block";

    document.getElementById("signupTab").classList.add("active");

    document.getElementById("loginTab").classList.remove("active");
}


// Signup Function

document.getElementById("signupForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("signupName").value;

    let email = document.getElementById("signupEmail").value;

    let password = document.getElementById("signupPassword").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("smartRecipeUser", JSON.stringify(user));

    alert("Account Created Successfully!");

    showLogin();

});


// Login Function

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let email = document.getElementById("loginEmail").value;

    let password = document.getElementById("loginPassword").value;

    let savedUser = JSON.parse(localStorage.getItem("smartRecipeUser"));

    if (savedUser && email === savedUser.email && password === savedUser.password) {

        localStorage.setItem("loggedInUser", savedUser.name);

        alert("Login Successful! Welcome " + savedUser.name);

        window.location.href = "home.html";

    } else {

        alert("Invalid Email or Password!");

    }

});
