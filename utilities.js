const toggleButton = document.getElementById("theme");
const htmlElement = document.documentElement;

toggleButton.addEventListener("click", () => {
    const activeTheme = htmlElement.getAttribute("data-theme");
    const newTheme = activeTheme === "dark" ? "light" : "dark";
    htmlElement.setAttribute("data-theme", newTheme);
});

ScrollReveal().reveal('.site', {delay: 1000});

//Prompt: "how to make hovering over an image reveal its alt text"
document.querySelectorAll('img').forEach(img => {
  if (img.alt && !img.title) {
    img.title = img.alt;
  }
});
