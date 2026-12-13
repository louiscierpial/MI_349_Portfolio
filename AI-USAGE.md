All prompts and results from AI usage for this projecy:
Prompt: "I am running into an issue with modulating text size based on different dimensions of screens. I'm looking to have a mobile-first approach utilizing @media queries for modulating text size and other proportions for different screen dimensions, using the min-width property within media queries. Can you help me develop some code that modulates <p> text size based on screen dimensions? Please only modify CSS code and do not touch any HTML."
Result: "Updated style.css with mobile-first sizing: paragraph text starts at 1rem, increases to 1.2rem from 600px, and reaches 1.4rem from 1000px. I also made the body and main container responsive and adjusted navigation and contact spacing for smaller screens.

No HTML was changed. git diff --check passed; no CSS-specific test or lint command was configured."
AI-generated code: 
*{
    box-sizing: border-box;
}

p{
    line-height: 1.6;
    margin-bottom: 1rem;
    font-size: 1rem;
}
(changed font size to 1rem)

header{
    text-align: center;
    width: 100%;
}

@media (min-width: 600px){
    p{
        font-size: 1.2rem;
    }

    nav{
        padding: 1rem 1.5rem;
    }

    nav ul{
        gap: 2rem;
    }

    nav a{
        font-size: 1.5rem;
    }

@media (min-width: 1000px){
    body{
        padding: 75px;
    }

    main{
        padding: 50px;
    }

    p{
        font-size: 1.4rem;
    }

    nav{
        padding: 1rem 1.9rem;
    }

    nav ul{
        gap: 3.75rem;
    }

    nav a{
        font-size: 2.2rem;
    }

    #contact address{
    font-style: normal;
    margin-left: 0;
    font-size: 1rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
} (added flex-wrap: wrap; ONLY)

@media (min-width: 600px){
    #contact address{
        font-size: 1.15rem;
        gap: 2rem;
    }
}

@media (min-width: 1000px){
    #contact address{
        margin-left: var(--standardGap);
        font-size: 1.3rem;
        gap: 60px;
    }
}

Prompt: "Help me develop CSS code that makes all images in my #projects ID centered and wrapping properly for any screen width (from 0px to 1024+px). Please only use CSS and do not modify any of my HTML file."
Results:"Updated style.css so project images center and wrap naturally within each project card. Images are constrained to the card width and retain their proportions; headings and paragraphs remain left-aligned.

No HTML was changed. git diff --check passed."
AI-Generated Code:
#projects article{
    margin: 0;
    padding: 20px;
    background: #EFEFF0;
    text-align: center;
}

#projects article h3,
#projects article p{
    text-align: left;
}

    max-width: calc(100% - 0.5rem);
    height: auto;
    margin: 0.5rem 0.25rem; 
(in #projects img{})

Prompt: "how to switch an html button from left-aligned to right-aligned using CSS"
Answer: "To move an HTML button from the left side to the right side of its container, the best method depends on how your surrounding layout is built. Flexbox is the most reliable modern standard, while text alignment or auto margins work well for simpler setups.

1. Using Flexbox (Recommended)

Developers on Quora agree that Flexbox is the cleanest approach for aligning elements inside a container. You apply display: flex to the parent wrapper and push its contents to the end.
html
<div class="button-container">
  <button>Submit</button>
</div>
Use code with caution.
css
.button-container {
  display: flex;
  justify-content: flex-end; /* Moves the button from left to right */
}
Use code with caution.
• Split alignment: If you have two buttons and want one on the left and one on the right, add margin-left: auto directly to the button you want on the right instead of using justify-content.

2. Using text-align on the Parent

Because an HTML <button> behaves like an inline element by default, you can treat it like text. Apply text-align: right (or the modern logical property text-align: end) to the parent container.
css
.button-container {
  text-align: right; /* Or use 'end' to support right-to-left languages automatically */
}
Use code with caution.
• Important note: Adding text-align: right to a button itself only aligns the text inside the button, not the button's position on the page. It will also shift any other text or inline elements inside that same container to the right."

Prompt: "how to make a button's text bold"
Answer: "To make a button's text bold using CSS, apply the property font-weight: bold; to your button selector:
css
button {
  font-weight: bold;
}"

Prompt: "how to add light and dark modes to your website using javascript"
Answer: "Adding light and dark modes to a website uses CSS variables for styling, JavaScript to toggle a class or attribute on the page, and localStorage to remember the user's choice.

1. Set Up Your HTML

Add a button to your page so users can switch between themes.
html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Theme Switcher</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <button id="theme-toggle">Switch to Dark Mode</button>
  <h1>Welcome to My Website</h1>
  <p>This text and background will change colors.</p>

  <script src="script.js"></script>
</body>
</html>
Use code with caution.

2. Define Theme Colors in CSS

Developers on Stack Overflow agree that defining global CSS variables in the :root selector is the cleanest way to manage themes. You can override those variables when a .dark-mode class is added to the body.
css
/* Default Light Mode Colors */
:root {
  --bg-color: #ffffff;
  --text-color: #1a1a1a;
  --btn-bg: #e0e0e0;
}

/* Dark Mode Color Overrides */
body.dark-mode {
  --bg-color: #121212;
  --text-color: #f5f5f5;
  --btn-bg: #333333;
}

/* Apply the variables to your elements */
body {
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: sans-serif;
  transition: background-color 0.3s ease, color 0.3s ease;
}

button {
  background-color: var(--btn-bg);
  color: var(--text-color);
  border: none;
  padding: 10px 16px;
  cursor: pointer;
  border-radius: 5px;
}
Use code with caution.

3. Add JavaScript Logic and Persistence

Use JavaScript to toggle the class when the button is clicked. To ensure the site remembers the choice across page reloads, save the preference in the browser's localStorage, as recommended by developers on Reddit.
javascript
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// 1. Check if the user previously saved a theme or prefers dark mode on their OS
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  body.classList.add('dark-mode');
  toggleBtn.textContent = 'Switch to Light Mode';
}

// 2. Listen for button clicks to toggle the theme
toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  
  // 3. Update button text and save the new preference
  if (body.classList.contains('dark-mode')) {
    toggleBtn.textContent = 'Switch to Light Mode';
    localStorage.setItem('theme', 'dark');
  } else {
    toggleBtn.textContent = 'Switch to Dark Mode';
    localStorage.setItem('theme', 'light');
  }
});
Use code with caution.

Key Enhancements

• Prevent Flash of Unstyled Content (FOUC). Move the theme-checking logic into a small inline <script> inside your <head> tag so the dark class applies before the page renders.
• Respect System Settings. Using window.matchMedia('(prefers-color-scheme: dark)') automatically matches the visitor's device settings on their first visit.
• Smooth Transitions. Adding a transition property to the body in CSS prevents jarring color snaps when switching modes.
For a visual walkthrough of building this feature from scratch, check out this step-by-step tutorial on YouTube.
If you're using a specific CSS framework (like Tailwind or Bootstrap) or want to swap images and icons between themes, let me know and I can adjust the code for your setup!"

Prompt: "how to make hovering over an image reveal its alt text"
Answer: "This is the fastest way to make every image on your site automatically show its alt text in a standard browser pop-up box on hover.
javascript
document.querySelectorAll('img').forEach(img => {
  if (img.alt && !img.title) {
    img.title = img.alt;
  }
});
Use code with caution.
• How it works. It finds all <img> tags on the page and sets their title attribute equal to their alt attribute (as long as a title isn't already set).
• Trade-off. You cannot style the pop-up box, and it won't trigger on mobile touchscreens."

Prompt: "Does my markup include ARIA labels and proper landmark elements? *copied HTML code*"
Answer: "Your markup contains no ARIA labels or ARIA attributes, and it uses mostly proper landmark elements—with one control sitting outside any landmark and four <section> elements that aren't exposed as landmarks yet.1. Landmark Elements AuditElementStatusNotes<header>Proper (banner)Top-level child of <body>, so it automatically maps to the banner landmark.<nav id="menu">Proper (navigation)Correctly uses <nav>, though adding an aria-label is best practice.<main class="site">Proper (main)Correctly wraps the primary page content.<footer>Proper (contentinfo)Top-level child of <body>, so it maps to contentinfo.<button id="theme">OrphanedSits directly inside <body> outside of any landmark. Screen reader users navigating by landmarks can miss it.<section> (×4)Not landmarks yetA <section> only becomes a region landmark when given an accessible name via aria-labelledby or aria-label.2. Recommended ARIA & Landmark FixesYou don't need ARIA everywhere—native HTML elements like <header>, <main>, and <footer> already carry built-in semantics. Focus on these four targeted updates:Move the theme button into <header> and expose its statePlacing the button inside <header> puts it inside a landmark. Adding aria-pressed (which you toggle between "true" and "false" in utilities.js) tells assistive tech whether the alternate theme is active.HTML<header>
    <button id="theme" type="button" aria-pressed="false">Switch Theme</button>
    ...
</header>
Label your <nav> landmarkAdding aria-label distinguishes the navigation landmark in a screen reader's landmark list (and prevents confusion if you add footer navigation later).HTML<nav id="menu" class="wayfinder" aria-label="Primary">
Name your <section> elements with aria-labelledbyLinking each <section> to its heading turns it into a navigable region landmark without duplicating text:HTML<section id="about" aria-labelledby="about-heading">
    <h2 id="about-heading">About</h2>
    ...
</section>
(Apply the same pattern to #hero, #projects, and #contact.)Clarify the headshot link's accessible nameRight now, <a href="..."><img alt="My headshot"></a> announces as "Link, My headshot", which doesn't indicate where the link goes. Either update the alt text to describe the destination or add an aria-label to the <a>:HTML<a href="https://louiscierpial.netlify.app/" aria-label="Louis Cierpial – Home">
    <img src="seniorPhotoCropped.jpeg" class="seniorPhoto" alt="">
</a>
(One small non-accessibility catch: in your #about paragraph, "unior" is missing the "j" in "junior".)"

