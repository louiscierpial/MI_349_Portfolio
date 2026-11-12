const toggleButton = document.getElementById("theme");
const htmlElement = document.documentElement;

toggleButton.addEventListener("click", () => {
    const activeTheme = htmlElement.getAttribute("data-theme");
    const newTheme = activeTheme === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", newTheme);
});

ScrollReveal().reveal('.site', {delay: 1000});
