// =====================================
// QUICKQR MAIN JS
// =====================================

// Theme Toggle
const themeBtn = document.getElementById("theme-toggle");
const body = document.body;

// Default Theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    body.classList.add("light-mode");
    themeBtn.innerHTML = '<i class="ri-moon-line"></i>';
} else {
    body.classList.remove("light-mode");
    themeBtn.innerHTML = '<i class="ri-sun-line"></i>';
}

// Toggle Theme
themeBtn.addEventListener("click", () => {

    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = '<i class="ri-moon-line"></i>';

    } else {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = '<i class="ri-sun-line"></i>';

    }

});

// Header Shadow
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.style.boxShadow = "0 15px 35px rgba(0,0,0,.25)";

    } else {

        header.style.boxShadow = "none";

    }

});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// Logo Hover Effect
const logo = document.querySelector(".logo");

logo.addEventListener("mouseenter", () => {

    logo.style.transform = "scale(1.05)";

});

logo.addEventListener("mouseleave", () => {

    logo.style.transform = "scale(1)";

});
// ===============================
// COUNT UP ANIMATION
// ===============================

function animateCounter(id, target, suffix = "") {

    const element = document.getElementById(id);

    let count = 0;

    const speed = target / 80;

    const timer = setInterval(() => {

        count += speed;

        if (count >= target) {

            count = target;

            clearInterval(timer);

        }

        element.textContent = Math.floor(count) + suffix;

    }, 20);

}

// Run animation after page loads
window.addEventListener("load", () => {

    animateCounter("generated-count", 100, "M+");

    animateCounter("country-count", 180, "+");

    const uptime = document.getElementById("uptime-count");

    let value = 0;

    const timer = setInterval(() => {

        value += 1.2;

        if (value >= 99.9) {

            value = 99.9;

            clearInterval(timer);

        }

        uptime.textContent = value.toFixed(1) + "%";

    }, 20);

});