// ==========================
// Zambia School Resource Hub
// Teacher Login
// ==========================

// Hardcoded teacher account
const teacherAccount = {
    username: "teacher",
    password: "12345"
};

// Get HTML elements
const loginForm = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const message = document.getElementById("message");
const togglePassword = document.getElementById("togglePassword");

// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈 Hide Password";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁 Show Password";
    }

});

// Login Validation
loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (
        username.value === teacherAccount.username &&
        password.value === teacherAccount.password
    ) {

        message.style.color = "green";
        message.textContent = "Login Successful...";

        setTimeout(function () {
            window.location.href = "admin.html";
        }, 1000);

    } else {

        message.style.color = "red";
        message.textContent = "Incorrect username or password.";

    }

});