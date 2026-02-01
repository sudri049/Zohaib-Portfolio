
/* Toggle Style Switcher */
const styleSwitcherToggle = document.querySelector('.style-switcher-toggler');
styleSwitcherToggle.addEventListener("click", () => {
    document.querySelector('.style-switcher').classList.toggle("open");
})

// hide style - switcher on scroll
window.addEventListener("scroll", () => {
    if (document.querySelector('.style-switcher').classList.contains("open")) {
        document.querySelector('.style-switcher').classList.remove("open");
    }
})

/* Theme Colors*/
const alternateStyles = document.querySelectorAll(".alternate-style");
function setActiveStyle(color) {
    // Remove disabled from the selected style
    alternateStyles.forEach((style) => {
        if (color === style.getAttribute("title")) {
            style.removeAttribute("disabled");
        } else {
            style.setAttribute("disabled", "true");
        }
    })
    
    // Store the selected color in localStorage
    localStorage.setItem("selected-color", color);
}

// Set active color on page load from localStorage
window.addEventListener("load", () => {
    const savedColor = localStorage.getItem("selected-color");
    if (savedColor) {
        setActiveStyle(savedColor);
    }
})

/* Day/Night Mode */
const dayNight = document.querySelector(".day-night");
dayNight.addEventListener("click", () => {
    dayNight.querySelector("i").classList.toggle("fa-sun");
    dayNight.querySelector("i").classList.toggle("fa-moon");
    document.body.classList.toggle("dark");
    
    // Store theme preference
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
})

// Set theme on page load
window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        dayNight.querySelector("i").classList.add("fa-sun");
        dayNight.querySelector("i").classList.remove("fa-moon");
    }
})

