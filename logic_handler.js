// SIGNUP FUNCTION
function signupUser() {
    const newUser = document.getElementById("newUser").value.trim();
    const newPass = document.getElementById("newPass").value.trim();
    const signupStatus = document.getElementById("signupStatus");

    if (newUser === "" || newPass === "") {
        signupStatus.style.color = "red";
        signupStatus.textContent = "Please fill all fields";
        return;
    }

    const passCheck = validatePassword(newPass);
    if (passCheck !== true) {
        signupStatus.style.color = "red";
        signupStatus.textContent = passCheck;
        return;
    }

    // Save user in localStorage
    localStorage.setItem("username", newUser);
    localStorage.setItem("password", newPass);

    signupStatus.style.color = "green";
    signupStatus.textContent = "Signup Successful! Redirecting...";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
}

// LOGIN FUNCTION
function validateLogin() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const statusText = document.getElementById("status");

    const storedUser = localStorage.getItem("username");
    const storedPass = localStorage.getItem("password");

    if (user === storedUser && pass === storedPass) {

        const passCheck = validatePassword(pass);
        if (passCheck !== true) {
            statusText.style.color = "red";
            statusText.textContent = passCheck;
            return;
        }

        // Store session
        localStorage.setItem("session_user", storedUser);

        // Redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        statusText.style.color = "red";
        statusText.textContent = "Invalid Username or Password";
    }
}

// PASSWORD VALIDATION
function validatePassword(password) {
    if (password.length < 8) {
        return "Password must be at least 8 characters long";
    }

    const alphaNumPattern = /^[A-Za-z0-9]+$/;
    if (!alphaNumPattern.test(password)) {
        return "Password must contain only letters and numbers";
    }

    return true;
}
