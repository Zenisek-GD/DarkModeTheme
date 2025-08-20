document.addEventListener("DOMContentLoaded", () => {
    const darkToggle = document.getElementById("darkToggle");

    // Set initial state instantly without sliding animation
    if (document.documentElement.getAttribute("data-dark") === "true") {
        darkToggle.checked = true;
    }

    // Toggle Dark Mode
    window.toggleDarkMode = function () {
        if (darkToggle.checked) {
            document.documentElement.classList.add("dark-mode");
            localStorage.setItem("dark-mode", "enabled");
        } else {
            document.documentElement.classList.remove("dark-mode");
            localStorage.setItem("dark-mode", "disabled");
        }
    };
});