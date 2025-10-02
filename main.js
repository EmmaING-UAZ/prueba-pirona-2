document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica del Menú Overlay ---
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const menuOverlay = document.getElementById('menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    const toggleMenu = () => {
        menuOverlay.classList.toggle('open');
    };

    if (menuToggle && menuClose && menuOverlay) {
        menuToggle.addEventListener('click', toggleMenu);
        menuClose.addEventListener('click', toggleMenu);
        menuLinks.forEach(link => {
            link.addEventListener('click', toggleMenu);
        });
    }

    // --- Lógica para animar elementos al hacer scroll ---
    const elementsToAnimate = document.querySelectorAll('.fade-in-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Cuando el elemento entra en la vista, se le añade la clase 'is-visible'
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.2 // La animación se activa cuando el 20% del elemento es visible
    });

    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});