document.addEventListener('DOMContentLoaded', () => {
            
    // --- Element Cache ---
    const preloader = document.getElementById('preloader');
    const body = document.body;
    const header = document.getElementById('main-header');
    const hero = document.querySelector('main');
    const heroVideo = document.getElementById('hero-video');
    const productImage = document.getElementById('product-image');
    const scrollIndicator = document.getElementById('scroll-indicator');
    const sections = document.querySelectorAll('.fade-in-section');

    // --- POLISH: Notes Page Modal Elements ---
    const notesPage = document.getElementById('notes-page');
    const openNotesDetailsButton = document.getElementById('open-notes-details');
    const closeNotesButton = document.getElementById('close-notes');
    const closeNotesButtonBottom = document.getElementById('close-notes-bottom');

    // === NEW: Footer Form Elements ===
    const footerForm = document.getElementById('footer-waitlist-form');
    const footerSuccessMessage = document.getElementById('footer-form-success');


    // --- Preloader Logic ---
    const startTime = Date.now();
    const minLoadTime = 1000; // FIX: Define minLoadTime (e.g., 1000ms)
    let pageLoaded = false;

    function hidePreloader() {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = minLoadTime - elapsedTime;

        const fadeOut = () => {
            preloader.classList.add('fade-out');
            body.classList.remove('overflow-hidden');
            
            setTimeout(() => {
                if (preloader.parentNode) {
                    preloader.parentNode.removeChild(preloader);
                }
            }, 750); // Match preloader transition time
        };

        if (remainingTime <= 0) {
            fadeOut();
        } else {
            setTimeout(fadeOut, remainingTime);
        }
    }
    
    window.onload = () => {
        pageLoaded = true;
        if (pageLoaded) { 
            hidePreloader();
        }
    };
    
    // --- Fade-in Scroll Animation Logic ---
    const observerOptions = {
        root: null, // relative to the viewport
        rootMargin: '0px',
        threshold: 0.1 // 10% of the item is visible
    };

    const observerCallback = (entries, observerInstance) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observerInstance.unobserve(entry.target); // Stop observing once it's visible
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => {
        observer.observe(section);
    });

    // --- POLISH: Advanced Scroll Effects Logic ---
    function handleScroll() {
        const scrollY = window.scrollY;
        // Check if hero exists before getting offsetHeight
        const heroHeight = hero ? hero.offsetHeight : 0; 
        const viewportHeight = window.innerHeight;

        // 1. Sticky Header
        if (header && hero) { // Added check for hero
            if (scrollY > heroHeight * 0.9) {
                header.classList.add('sticky-nav');
            } else {
                header.classList.remove('sticky-nav');
            }
        }

        // 2. Scroll Indicator Fade
        if (scrollIndicator) {
            if (scrollY > 50) {
                scrollIndicator.classList.add('hidden');
            } else {
                scrollIndicator.classList.remove('hidden');
            }
        }

        // 3. Hero Video Parallax
        if (heroVideo) {
            heroVideo.style.transform = `translateY(${scrollY * 0.3}px)`;
        }

        // 4. Product Image Parallax
        if (productImage) {
            const rect = productImage.getBoundingClientRect();
            if (rect.top < viewportHeight && rect.bottom >= 0) {
                const progress = 1 - ((rect.top + rect.height / 2) / viewportHeight);
                const transformValue = (progress - 0.5) * 40; // -20px to +20px
                productImage.style.transform = `translateY(${transformValue}px)`;
            }
        }
    }

    // Attach the scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });


    // --- POLISH: Notes Page Modal Logic ---
    function openNotesPage(e) {
        if (e) e.preventDefault();
        if (!notesPage) return;
        
        body.classList.add('overflow-hidden'); // Lock scroll
        notesPage.classList.remove('hidden');
        void notesPage.offsetWidth; 
        notesPage.classList.add('is-visible');
        notesPage.scrollTop = 0; // Scroll to top of modal
    }

    function closeNotesPage() {
        if (!notesPage) return;
        
        notesPage.classList.remove('is-visible');
        setTimeout(() => {
            notesPage.classList.add('hidden');
            body.classList.remove('overflow-hidden'); // Unlock scroll
        }, 500); // Match transition duration
    }

    // Attach listeners
    if (openNotesDetailsButton) {
        openNotesDetailsButton.addEventListener('click', openNotesPage);
    }
    if (closeNotesButton) {
        closeNotesButton.addEventListener('click', closeNotesPage);
    }
    if (closeNotesButtonBottom) {
        closeNotesButtonBottom.addEventListener('click', closeNotesPage);
    }
    
    // Optional: Close modal on escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && notesPage && notesPage.classList.contains('is-visible')) {
            closeNotesPage();
        }
    });

    // --- SECURITY: reCAPTCHA for Footer Form ---
    if (footerForm) {
        footerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitButton = footerForm.querySelector('button');
            submitButton.disabled = true;
            submitButton.textContent = 'Submitting...';

            // Replace 'YOUR_RECAPTCHA_SITE_KEY_HERE' with your actual key
            grecaptcha.ready(function() {
                grecaptcha.execute('YOUR_RECAPTCHA_SITE_KEY_HERE', {action: 'submit_waitlist'}).then(function(token) {
                    
                    document.getElementById('footer-recaptcha-token').value = token;
                    
                    // SIMULATE backend submission
                    console.log("reCAPTCHA token for waitlist:", token);
                    console.log("Simulating waitlist submission...");
                    
                    setTimeout(() => {
                        // On success:
                        footerForm.classList.add('hidden');
                        footerSuccessMessage.classList.remove('hidden');
                    }, 1000);

                }).catch(error => {
                    console.error("reCAPTCHA error:", error);
                    alert("Security check failed. Please try again.");
                    submitButton.disabled = false;
                    submitButton.textContent = 'Notify Me';
                });
            });
        });
    }

});