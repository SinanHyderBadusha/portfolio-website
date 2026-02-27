// Dark Mode Toggle
const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// Contact Form Alert
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    form.reset();
});