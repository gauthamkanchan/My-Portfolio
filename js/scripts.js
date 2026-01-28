/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

let text = "Hello there...!!";  // The text to be typed
let i = 0;  // Index to track the position of the character
let speed = 150;  // Speed of typing effect
let element = document.getElementById("typing-effect");

function typeText() {
    if (i < text.length) {
        element.innerHTML += text.charAt(i);  // Add the next character to the div
        i++;
        setTimeout(typeText, speed);  // Call the function again after a delay
    } else {
        setTimeout(() => {
            element.innerHTML = "";  // Clear the text
            i = 0;  // Reset the index
            typeText();  // Restart the typing effect
        }, 2000);  // Wait for a second before restarting
    }
}

typeText();  // Start the typing effect

// ============================
// GLOBAL DARK / LIGHT MODE
// ============================

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const toggleBtn = document.getElementById("themeToggle");
    const icon = toggleBtn?.querySelector("i");

    // Apply saved theme on ALL pages
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        icon?.classList.replace("bi-moon-fill", "bi-sun-fill");
    }

    // Toggle ONLY if button exists (index.html)
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            body.classList.toggle("dark-mode");

            if (body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                icon.classList.replace("bi-moon-fill", "bi-sun-fill");
            } else {
                localStorage.setItem("theme", "light");
                icon.classList.replace("bi-sun-fill", "bi-moon-fill");
            }
        });
    }
});