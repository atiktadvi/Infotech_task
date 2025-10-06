// Mobile Menu Logic
const menuToggle = document.querySelector('.menu-toggle');
const closeMenu = document.querySelector('.close-menu');
const mobileNav = document.getElementById('mobile-menu');

// Function to open the mobile menu
menuToggle.addEventListener('click', () => {
    mobileNav.classList.add('open');
});

// Function to close the mobile menu
closeMenu.addEventListener('click', () => {
    mobileNav.classList.remove('open');
});

// Close menu when a link or contact button is clicked
const mobileLinks = document.querySelectorAll('.mobile-nav-links a, .mobile-nav .contact-btn');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
    });
});