// Rikav Art Gallery - script.js
// Menu toggle, photo slider and contact form messages

// ----- Menu toggle (phones) -----
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

if (menuButton !== null) {
    menuButton.addEventListener("click", function () {
        // Show or hide the menu by adding or removing the class "open"
        navLinks.classList.toggle("open");
    });
}

// ----- Photo slider (home page) -----
const slides = document.querySelectorAll(".slide");
const nextButton = document.getElementById("next-button");
const prevButton = document.getElementById("prev-button");
let slideIndex = 0;

function showSlide(number) {
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }
    slides[number].classList.add("active");
}

if (slides.length > 0) {
    nextButton.addEventListener("click", function () {
        // % brings the index back to 0 after the last slide
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    });

    prevButton.addEventListener("click", function () {
        slideIndex = (slideIndex - 1 + slides.length) % slides.length;
        showSlide(slideIndex);
    });

    // Move to the next slide by itself every 5 seconds
    setInterval(function () {
        slideIndex = (slideIndex + 1) % slides.length;
        showSlide(slideIndex);
    }, 5000);
}

// ----- Contact form (contact page) -----
const contactForm = document.getElementById("contact-form");
const messageBox = document.getElementById("message");
const countNote = document.getElementById("count-note");
const formNote = document.getElementById("form-note");

function updateCount() {
    countNote.textContent = `${messageBox.value.length} / 300`;
}

if (contactForm !== null) {
    // keydown happens before the letter is added, so wait a moment
    messageBox.addEventListener("keydown", function () {
        setTimeout(updateCount, 0);
    });

    // The browser checks required fields first, then this message shows
    contactForm.addEventListener("submit", function () {
        formNote.textContent = "Opening your email app. Press send there to finish.";
    });
}
