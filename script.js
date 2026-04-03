// Mobile Menu Toggle
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileBtn.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                mobileBtn.textContent = '☰';
            }
        }
    });
});

// Form Submission
const form = document.getElementById('lead-form');
const successMsg = document.getElementById('success');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    
    if (!name || !email) {
        alert("Please fill in your name and email.");
        return;
    }
    
    // Hide form and show success
    form.style.display = 'none';
    successMsg.style.display = 'block';
    
    console.log('Lead Captured:', {
        name: name,
        email: email,
        phone: document.getElementById('phone').value,
        business: document.getElementById('business-type').value,
        message: document.getElementById('message').value
    });
    
    // Optional reset for testing
    setTimeout(() => {
        if (confirm("Test again?")) {
            form.reset();
            form.style.display = 'block';
            successMsg.style.display = 'none';
        }
    }, 6000);
});

console.log('%c✅ Elisha Lead Gen website loaded successfully!', 'color:#10b981; font-size:1.1rem;');