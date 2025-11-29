/* ==========================
   MOBILE MENU TOGGLE
========================== */

const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('nav-links'); // UL element

function toggleMenu() {
    // Toggle visibility class
    navLinks.classList.toggle('open');

    // Update accessibility state
    const isExpanded = navLinks.classList.contains('open');
    menuButton.setAttribute('aria-expanded', isExpanded);

    // Change icon (X vs Hamburger)
    menuButton.innerHTML = isExpanded ? '✕' : '☰';
}

// Click event for opening/closing menu
menuButton.addEventListener('click', toggleMenu);

// Close menu automatically when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            toggleMenu();
        }
    });
});


/* ==========================
   CONTACT FORM VALIDATION
========================== */

const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('status-message');

if (contactForm && messageDiv) {
    contactForm.addEventListener('submit', function(event) {

        // Prevent page refresh
        event.preventDefault();

        // Get form field values
        const nameInput = document.getElementById('name').value.trim();
        const emailInput = document.getElementById('email').value.trim();
        const messageInput = document.getElementById('message').value.trim();

        // Validation: Check if empty
        if (nameInput === '' || emailInput === '' || messageInput === '') {
            messageDiv.textContent = 'Please fill out all required fields.';
            messageDiv.style.color = 'red';
        } 
        else {
            // Mock successful submission
            messageDiv.textContent = 'Thank you for your message! I will be in touch shortly.';
            messageDiv.style.color = 'green';

            // Clear form fields
            contactForm.reset();
        }
    });
}
