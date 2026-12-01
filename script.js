
// ==================================
// SOORYANARAYAN PORTFOLIO
// ==================================

console.log("Welcome to Sooryanarayan's Portfolio!");

// Typing animation
const typingElement = document.getElementById("typing");

const words = [
    "Aspiring Data Analyst",
    "Python Enthusiast",
    "Technology Explorer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }
    } else {
        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

// Observe portfolio sections
document.querySelectorAll(".section").forEach(section => {

    section.classList.add("reveal");
    observer.observe(section);

});

// Navigation click message
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        console.log("Navigating to: " + this.textContent);

    });

});