// Inicializar AOS (Animate On Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-glass');
            navbar.classList.replace('bg-dark/80', 'bg-dark/95');
        } else {
            navbar.classList.remove('shadow-glass');
            navbar.classList.replace('bg-dark/95', 'bg-dark/80');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = mobileBtn.querySelector('i');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.classList.replace('ph-x', 'ph-list');
        } else {
            menuIcon.classList.replace('ph-list', 'ph-x');
        }
    });

    // Close mobile menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.replace('ph-x', 'ph-list');
        });
    });

    // Form Validation and Submission (Mockup)
    const form = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation check
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            
            if (name && email && phone) {
                // Show success feedback
                formFeedback.textContent = '¡Gracias por cotizar! Nos pondremos en contacto contigo pronto.';
                formFeedback.classList.remove('hidden', 'bg-red-100', 'text-red-700');
                formFeedback.classList.add('block', 'bg-green-100', 'text-green-800');
                
                // Reset form
                form.reset();
                
                // Hide feedback after 5 seconds
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                    formFeedback.classList.remove('block');
                }, 5000);
            } else {
                // Show error feedback (should not happen if HTML5 required is working, but just in case)
                formFeedback.textContent = 'Por favor, completa todos los campos requeridos.';
                formFeedback.classList.remove('hidden', 'bg-green-100', 'text-green-800');
                formFeedback.classList.add('block', 'bg-red-100', 'text-red-700');
            }
        });
    }
});
