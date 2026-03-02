document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       Navigation Background on Scroll
       ========================================= */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       Parallax Effect for Hero Section
       ========================================= */
    const parallaxBg = document.querySelector('.parallax-bg');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        // Move background slightly slower than scroll speed
        if (parallaxBg && scrollPosition < window.innerHeight) {
            parallaxBg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
        }
    });

    /* =========================================
       Intersection Observer for Scroll Animations
       (The magic that reveals elements as you scroll)
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'show' class to trigger CSS transition
                entry.target.classList.add('show');
                
                // If the element is a counter, start counting
                if (entry.target.classList.contains('stat-item')) {
                    const counter = entry.target.querySelector('.counter');
                    if (counter && !counter.classList.contains('counted')) {
                        startCounter(counter);
                        counter.classList.add('counted'); // Prevent running again
                    }
                }
                
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements that should animate on scroll
    const hiddenElements = document.querySelectorAll('.hidden-element');
    hiddenElements.forEach(el => observer.observe(el));

    /* =========================================
       Number Counter Animation for Stats
       ========================================= */
    function startCounter(counterElement) {
        const target = +counterElement.getAttribute('data-target');
        const duration = 2000; // Total duration in ms
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counterElement.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counterElement.innerText = target;
            }
        };
        
        updateCounter();
    }
});
