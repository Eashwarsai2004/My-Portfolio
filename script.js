document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // Theme Toggle Logic
    // ==========================================================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Check for saved theme in localStorage, otherwise use system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    } else {
        htmlElement.setAttribute('data-theme', 'light');
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMenu = () => {
        navToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        // Toggle body scroll when menu is open on mobile
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    };

    navToggle.addEventListener('click', toggleMenu);
    
    // Close mobile menu when clicking a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // ==========================================================================
    // Active Navigation Link on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const activeNavLinkOnScroll = () => {
        let scrollPosition = window.scrollY + 120; // offset for navbar height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Special check for bottom of page (reaches footer)
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
            navLinks.forEach(link => link.classList.remove('active'));
            const lastLink = navLinks[navLinks.length - 1];
            if (lastLink) lastLink.classList.add('active');
        }
    };
    
    window.addEventListener('scroll', activeNavLinkOnScroll);
    // Trigger once on load
    activeNavLinkOnScroll();

    // ==========================================================================
    // Contact Form Submission (Simulated)
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Simple validation double-check
            if (!name || !email || !message) {
                formFeedback.textContent = "Please fill in all fields.";
                formFeedback.className = "form-feedback error";
                return;
            }
            
            // Simulate API request submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Reset submit button state
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
                
                // Show success feedback
                formFeedback.textContent = `Thank you, ${name}! Your message has been sent successfully. Eashwarsai will get back to you soon.`;
                formFeedback.className = "form-feedback success";
                
                // Clear the form fields
                contactForm.reset();
                
                // Hide feedback after 5 seconds
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 5000);
            }, 1200);
        });
    }

    // ==========================================================================
    // Placeholder Link Modal Dialog Handler
    // ==========================================================================
    const modal = document.getElementById('infoModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeModalSpan = document.querySelector('.close-modal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const placeholderLinks = document.querySelectorAll('.placeholder-link');
    
    const showModal = (title, body) => {
        modalTitle.textContent = title;
        modalBody.textContent = body;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Lock background scrolling
    };
    
    const hideModal = () => {
        modal.style.display = 'none';
        // Only restore body scrolling if mobile nav is also closed
        if (!navMenu.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    };
    
    placeholderLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const linkText = link.textContent.trim();
            let title = "Link Placeholder";
            let body = "This is a placeholder link. Once the portfolio is deployed, you can update this anchor tag in index.html to point to your live site.";
            
            if (linkText.toLowerCase().includes('demo')) {
                title = "Live Project Demo";
                body = "This project's live deployment demo is currently a placeholder. You can insert the hosting URL (e.g., Vercel, Netlify, or AWS link) inside the index.html file under the projects section.";
            } else if (linkText.toLowerCase().includes('linkedin') || link.getAttribute('aria-label') === 'LinkedIn') {
                title = "LinkedIn Profile Link";
                body = "This link points to a placeholder. To link to your professional profile, edit index.html and update the href attribute with your actual LinkedIn profile URL (e.g., https://linkedin.com/in/yourprofile).";
            }
            
            showModal(title, body);
        });
    });
    
    if (closeModalSpan) closeModalSpan.addEventListener('click', hideModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideModal);
    
    // Close modal on click outside modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Close modal on escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            hideModal();
        }
    });
});
