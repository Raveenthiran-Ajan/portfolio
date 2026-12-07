const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

function closeMobileMenu() {
    if (!navMenu || !mobileMenu) return;
    navMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-expanded', 'false');
}

if (mobileMenu && navMenu) {
    mobileMenu.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        mobileMenu.classList.toggle('active', isOpen);
        mobileMenu.setAttribute('aria-expanded', String(isOpen));
    });
}

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeMobileMenu();
    }
});

document.addEventListener('click', (event) => {
    if (!navMenu || !mobileMenu) return;
    if (!navMenu.classList.contains('active')) return;
    if (navbar && !navbar.contains(event.target)) {
        closeMobileMenu();
    }
});

// Sticky header shadow on scroll
window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Reveal animations
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// Active section highlight in navbar
const sections = document.querySelectorAll('main section[id]');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === activeId);
        });
    });
}, {
    threshold: 0.4
});

sections.forEach(section => sectionObserver.observe(section));

// Smooth scroll with header offset
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (event) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        event.preventDefault();
        const headerOffset = navbar ? navbar.offsetHeight + 12 : 80;
        const offsetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    });
});
