// Booking Flow Logic
function openBookingFlow() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeBookingFlow() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Enable scrolling

    // Reset flow
    setTimeout(() => {
        document.getElementById('step1').classList.add('active');
        document.getElementById('step2').classList.remove('active');
        document.getElementById('progressFill').style.width = '50%';
        document.querySelectorAll('.cleaner-card').forEach(c => c.classList.remove('selected'));
    }, 400);
}

function selectCleaner(num, element) {
    // UI Update
    document.querySelectorAll('.cleaner-card').forEach(c => c.classList.remove('selected'));
    element.classList.add('selected');

    // Smooth transition to next step
    setTimeout(() => {
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.add('active');
        document.getElementById('progressFill').style.width = '100%';
    }, 400);
}

function finishBooking() {
    const btn = document.querySelector('#step2 .cta-button');
    btn.innerHTML = 'Booking Confirmed! ✓';
    btn.style.background = '#25D366'; // Success Green
    btn.style.boxShadow = '0 0 15px rgba(37, 211, 102, 0.5)';

    setTimeout(() => {
        closeBookingFlow();
        // Reset button
        setTimeout(() => {
            btn.innerHTML = 'Confirm Booking';
            btn.style.background = 'var(--primary)';
            btn.style.boxShadow = 'none';
        }, 400);
    }, 2000);
}

// Scroll Reveal Animation
document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealOnScroll, {
        root: null,
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });
});
