document.addEventListener('DOMContentLoaded', () => {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = mobileToggle.querySelector('i');

    // Toggle Mobile Menu
    mobileToggle.addEventListener('click', () => {
        const isActive = mobileMenu.classList.toggle('active');
        
        // Update Icon
        if (isActive) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            nav.style.background = 'rgba(2, 6, 23, 0.95)';
            nav.style.boxShadow = 'var(--shadow)';
        } else {
            nav.style.background = 'rgba(2, 6, 23, 0.8)';
            nav.style.boxShadow = 'none';
        }
    });
});
