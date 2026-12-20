
// THE LUXURY HOTEL
// Final Project - JavaScript

console.log("Welcome to The Luxury Hotel!");


// ====================================
// THE LUXURY HOTEL - ACCOUNT SYSTEM
// ====================================

// SIGN UP FUNCTION
const signupForm = document.querySelector(".signup-card form");

if (signupForm) {

    signupForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("signup-email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("signup-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

        // Check if passwords match
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Get existing accounts
        let users = JSON.parse(localStorage.getItem("hotelUsers")) || [];

        // Check duplicate email
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        // Save demo account
        const newUser = {
            fullname: fullname,
            email: email,
            phone: phone,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("hotelUsers", JSON.stringify(users));

        alert("Account created successfully! Welcome to The Luxury Hotel.");

        window.location.href = "login.html";

    });

}


// LOG IN FUNCTION
const loginForm = document.querySelector(".login-card:not(.signup-card) form");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        // Get registered accounts
        const users = JSON.parse(localStorage.getItem("hotelUsers")) || [];

        // Find matching account
        const user = users.find(function(account) {
            return account.email === email &&
                   account.password === password;
        });

        if (user) {

            localStorage.setItem("loggedInUser", JSON.stringify({
                fullname: user.fullname,
                email: user.email
            }));

            alert("Welcome back, " + user.fullname + "!");

            window.location.href = "index.html";

        } else {

            alert("Invalid email or password. Please try again.");

        }

    });

}

// ====================================
// USER SESSION AND LOGOUT
// ====================================

const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
);

const loginLink = document.querySelector(
    '.nav-button a[href="login.html"]'
);

if (loggedInUser && loginLink) {

    loginLink.textContent = "Hello, " + loggedInUser.fullname;

    const logoutButton = document.createElement("a");

    logoutButton.href = "#";
    logoutButton.textContent = "Log Out";
    logoutButton.classList.add("logout-button");

    logoutButton.addEventListener("click", function(event) {

        event.preventDefault();

        localStorage.removeItem("loggedInUser");

        alert("You have successfully logged out!");

        window.location.href = "index.html";

    });

    loginLink.parentElement.appendChild(logoutButton);
}
