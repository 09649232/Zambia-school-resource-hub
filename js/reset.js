document.getElementById("resetForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("resetEmail").value;
    const message = document.getElementById("resetMessage");

    if (email.trim() === "") {
        message.style.color = "red";
        message.textContent = "Please enter your email.";
        return;
    }

    message.style.color = "green";
    message.textContent =
        "A password reset link has been sent to " + email + " (Demo).";

    document.getElementById("resetForm").reset();

});