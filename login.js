// Load remembered credentials on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedUsername = localStorage.getItem("savedUsername");
    const savedPassword = localStorage.getItem("savedPassword");
    const rememberMe = localStorage.getItem("rememberMe");

    if (rememberMe === "true" && savedUsername) {
        document.getElementById("username").value = savedUsername;
        document.getElementById("password").value = savedPassword;
        document.getElementById("rememberMe").checked = true;
    }
});

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const rememberMe = document.getElementById("rememberMe").checked;
    const errorMsg = document.getElementById("errorMsg");
    const successMsg = document.getElementById("successMsg");

    // Clear previous messages
    errorMsg.classList.remove("show");
    successMsg.classList.remove("show");

    // Validation
    if (!username || !password) {
        errorMsg.innerText = "Please enter both username and password";
        errorMsg.classList.add("show");
        return;
    }

    // Default credentials
    const defaultUser = "admin";
    const defaultPass = "1234";

    if (username === defaultUser && password === defaultPass) {
        // Save login state
        localStorage.setItem("loggedIn", "true");

        // Handle Remember Me
        if (rememberMe) {
            localStorage.setItem("savedUsername", username);
            localStorage.setItem("savedPassword", password);
            localStorage.setItem("rememberMe", "true");
        } else {
            localStorage.removeItem("savedUsername");
            localStorage.removeItem("savedPassword");
            localStorage.removeItem("rememberMe");
        }

        // Show success message
        successMsg.innerText = "Login successful! Redirecting...";
        successMsg.classList.add("show");

        // Redirect to billing system after brief delay
        setTimeout(function() {
            window.location.href = "mani.html"; // your billing page
        }, 1000);
    } else {
        errorMsg.innerText = "Invalid Username or Password";
        errorMsg.classList.add("show");
        document.getElementById("password").value = "";
    }
}

// Allow Enter key to submit form
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("password").addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            login();
        }
    });
});

function forgotPassword(event) {
    event.preventDefault();
    alert("Password reset feature coming soon!\n\nFor now, contact: admin@billing.com");
}
