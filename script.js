/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------
    // 1. Universal Function: Simple Form Submission Handler
    // -------------------------------------------------------------------
    function handleFormSubmission(formId, successMessage) {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', function(event) {
                event.preventDefault();
                
                // In a real application:
                // 1. Collect form data (using FormData API).
                // 2. Perform more validation.
                // 3. Send data to the backend server using 'fetch' or XMLHttpRequest.
                // 4. Handle server response (success or error).

                // --- Frontend Mockup Action ---
                console.log(`Form submitted: ${formId}`);
                
                // Alert user and reset the form
                alert(successMessage);
                form.reset();

                // Optional: For a real app, you might reload the items list here.
            });
        }
    }

    // Initialize handlers for the main pages
    if (document.body.id === 'lost-page') {
        handleFormSubmission('lost-form', '✅ Lost item reported successfully! We hope you find it soon.');
    } else if (document.body.id === 'found-page') {
        handleFormSubmission('found-form', '🎉 Found item reported successfully! Thank you for your honesty and help.');
    }

    // -------------------------------------------------------------------
    // 2. Login Page Logic (Domain Validation)
    //    (This is also included in index.html for simplicity, but cleaner here)
    // -------------------------------------------------------------------
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const emailInput = document.getElementById('email').value.trim();
            const errorMessage = document.getElementById('error-message');

            // Regex for strict @kh.edu.in domain validation
            const khEmailRegex = /^[a-zA-Z0-9._%+-]+@kh\.edu\.in$/;

            if (khEmailRegex.test(emailInput)) {
                // If validation passes, simulate successful login
                console.log(`Login successful for: ${emailInput}`);
                // In a real app, the server would handle authentication and issue a session token.
                
                // Mockup: Redirect to the lost items page
                window.location.href = 'lost.html'; 
            } else {
                errorMessage.textContent = '⛔ Login Restricted: Only official @klh.edu.in emails are allowed.';
                errorMessage.style.display = 'block';
            }
        });
    }

    // -------------------------------------------------------------------
    // 3. Dynamic Navigation Active State
    // -------------------------------------------------------------------
    // Highlights the current page link in the header navigation
    const navLinks = document.querySelectorAll('.header a');
    const currentPath = window.location.pathname.split('/').pop();

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.setAttribute('aria-current', 'page');
        }
    });

    // -------------------------------------------------------------------
    // 4. Contact Button Functionality (Mockup)
    // -------------------------------------------------------------------
    // Simulates functionality for the "Email Finder" button on found.html
    document.querySelectorAll('.contact-btn').forEach(button => {
        if (button.textContent.includes('Email Finder')) {
            button.addEventListener('click', () => {
                // In a real scenario, this would trigger a modal form
                alert('A secure contact form or email client link would appear here to contact the finder without revealing their direct email.');
            });
        }
    });

});