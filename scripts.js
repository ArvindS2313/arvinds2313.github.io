/* light/dark theme toggle */
const themeToggle = document.querySelector("#theme-toggle");
const themeToggleIcon = document.querySelector("#theme-toggle-icon");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
}

function updateThemeToggle() {
    const currentTheme = document.documentElement.dataset.theme
        || (systemTheme.matches ? "dark" : "light");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
    themeToggleIcon.src = `./imgs/${nextTheme}-mode.png`;
}

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme
        || (systemTheme.matches ? "dark" : "light");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("theme", nextTheme);
    updateThemeToggle();
});

systemTheme.addEventListener("change", () => {
    if (!document.documentElement.dataset.theme) {
        updateThemeToggle();
    }
});

updateThemeToggle();