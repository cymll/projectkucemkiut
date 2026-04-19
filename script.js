document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add any future interactivity here, e.g., form submission, image carousels, etc.
    // For now, the contact form will just be a basic HTML form.
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop default form submission
            alert('Terima kasih! Mesej anda telah dihantar. Kami akan hubungi anda secepat mungkin.');
            // Here you would typically send the form data to a server using fetch()
            // e.g., fetch('/submit_contact', { method: 'POST', body: new FormData(this) });
            this.reset(); // Clear form fields
        });
    }
});
