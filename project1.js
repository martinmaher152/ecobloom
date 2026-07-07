document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Toggle mobile menu visibility
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});