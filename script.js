const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Set initial theme to light mode
body.classList.add('light-mode');

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
});
