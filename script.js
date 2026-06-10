document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Scroll para todos los enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animación de entrada (Reveal) al hacer scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Para que solo ocurra una vez
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.fade-in, .feature-item');
    elementsToAnimate.forEach(el => observer.observe(el));

    // Efecto de brillo sutil en el botón de WhatsApp flotante
    const floatBtn = document.querySelector('.whatsapp-float');
    if(floatBtn) {
        setInterval(() => {
            floatBtn.style.boxShadow = '0 0 20px rgba(37, 211, 102, 0.6)';
            setTimeout(() => {
                floatBtn.style.boxShadow = '2px 2px 10px rgba(0,0,0,0.3)';
            }, 500);
        }, 2000);
    }
});