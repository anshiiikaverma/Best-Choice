document.addEventListener('DOMContentLoaded', () => {
    
    /* ======= 1. Custom Cursor Glow Effect ======= */
    const cursorGlow = document.getElementById('cursor-glow');
    
    document.addEventListener('mousemove', (e) => {
        // Move the cursor glow perfectly attached to mouse position
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    document.addEventListener('mousedown', () => {
        // Scale down glow on click for interactivity
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        // Revert glow scale when releasing click
        cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)';
    });


    /* ======= 2. Intersection Observer (Scroll Animations) ======= */
    // Configures the observer to trigger slightly before element is fully visible
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the animation class
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    // Grab all elements to be animated on scroll and track them
    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach((el) => observer.observe(el));


    /* ======= 3. Smooth Scrolling for Navigation ======= */
    document.querySelectorAll('.nav-links a, .btn-primary[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent standard anchor quick jump
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset to compensate for fixed nav height
                    behavior: 'smooth'
                });
            }
        });
    });


    /* ======= 4. Simple Form Submission Animation ======= */
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // We don't want a real page reload
            
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            // Visual feedback - Sending state
            btn.innerText = 'Sending...';
            btn.style.background = 'var(--text-dark)';
            btn.style.color = '#fff';

            // Mock network request delay
            setTimeout(() => {
                // Visual feedback - Success state
                btn.innerText = 'Sent successfully!';
                btn.style.background = 'var(--mint-green)';
                btn.style.color = 'var(--text-dark)';
                contactForm.reset();
                
                // Reset button back to normal after 3 seconds
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = 'rgba(255, 255, 255, 0.4)';
                    btn.style.color = 'var(--text-dark)';
                }, 3000);
            }, 1500);
        });
    }


    /* ======= 5. Interactive Parallax Effect for Shapes ======= */
    document.addEventListener('mousemove', parallax);
    
    function parallax(e) {
        // Grabbing all pastel shapes
        document.querySelectorAll('.shape').forEach(shape => {
            // Differentiating speed/movement amount based on class
            const speed = shape.classList.contains('shape-1') ? 2 : 
                          shape.classList.contains('shape-2') ? -3 : 4;
            
            // Calculating mouse distance
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;
            
            // Applying subtle transformation based on mouse move
            shape.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    }

});
