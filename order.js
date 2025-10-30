document.addEventListener('DOMContentLoaded', () => {

    // --- Element Cache ---
    const orderForm = document.getElementById('order-form');
    const purchaseButton = document.getElementById('purchase-button');
    const buttonText = document.getElementById('button-text');
    const buttonLoader = document.getElementById('button-loader');
    const errorMessage = document.getElementById('error-message');
    
    // Containers to swap
    const checkoutContainer = document.getElementById('checkout-container');
    const successContainer = document.getElementById('success-message-container');

    // --- Form Field Cache ---
    const fullName = document.getElementById('full-name');
    const email = document.getElementById('email');
    const address = document.getElementById('address');
    const city = document.getElementById('city');
    const state = document.getElementById('state');
    const zip = document.getElementById('zip');
    
    // === SECURITY MODIFICATION: Removed Card Fields ===
    // const cardNumber = document.getElementById('card-number');
    // const expiry = document.getElementById('expiry');
    // const cvc = document.getElementById('cvc');

    // All input fields for simple iteration
    const allFields = [fullName, email, address, city, state, zip]; //, cardNumber, expiry, cvc];

    // --- Form Submission Logic ---
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the form from submitting
        
        if (validateForm()) {
            // If valid, simulate submission
            processOrder();
        }
    });

    // --- Validation Function (SECURED) ---
    function validateForm() {
        let isValid = true;
        const errors = [];
        
        // --- Helper Regex ---
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // === SECURITY MODIFICATION: Removed Card Regex ===
        // const cardRegex = /^\d{16}$/;
        // const expiryRegex = /^(0[1-9]|1[0-2])\/?(\d{2})$/;
        // const cvcRegex = /^\d{3,4}$/;

        // --- Reset all fields ---
        allFields.forEach(field => field.classList.remove('is-invalid'));
        errorMessage.classList.add('hidden');
        errorMessage.classList.remove('animate-shake');


        // --- Validation Checks ---

        // 1. Full Name
        if (!fullName.value.trim()) {
            errors.push("Full Name is required.");
            fullName.classList.add('is-invalid');
        }

        // 2. Email
        if (!email.value.trim()) {
            errors.push("Email is required.");
            email.classList.add('is-invalid');
        } else if (!emailRegex.test(email.value.trim())) {
            errors.push("Please enter a valid email address.");
            email.classList.add('is-invalid');
        }

        // 3. Address
        if (!address.value.trim()) {
            errors.push("Address is required.");
            address.classList.add('is-invalid');
        }
        
        // 4. City
        if (!city.value.trim()) {
            errors.push("City is required.");
            city.classList.add('is-invalid');
        }
        
        // 5. State
        if (!state.value.trim()) {
            errors.push("State / Province is required.");
            state.classList.add('is-invalid');
        }

        // 6. ZIP Code
        if (!zip.value.trim()) {
            errors.push("ZIP / Postal Code is required.");
            zip.classList.add('is-invalid');
        } else if (zip.value.trim().length < 3) { // Basic sanity check
            errors.push("Please enter a valid ZIP / Postal Code.");
            zip.classList.add('is-invalid');
        }

        // === SECURITY MODIFICATION: Removed Card Validation ===
        
        // --- Final Result ---
        if (errors.length > 0) {
            errorMessage.textContent = errors[0]; // Show the *first* error
            errorMessage.classList.remove('hidden');
            errorMessage.classList.add('animate-shake'); // Add shake animation
            setTimeout(() => errorMessage.classList.remove('animate-shake'), 400);
            
            isValid = false;
        }

        return isValid;
    }

    // --- Order Processing (SECURED with reCAPTCHA & Stripe Simulation) ---
    function processOrder() {
        // Disable button and show loading state
        purchaseButton.disabled = true;
        buttonText.classList.add('hidden');
        buttonLoader.classList.remove('hidden');

        // === SECURITY: 1. Get reCAPTCHA token ===
        // Replace 'YOUR_RECAPTCHA_SITE_KEY_HERE' with your actual key
        grecaptcha.ready(function() {
            grecaptcha.execute('YOUR_RECAPTCHA_SITE_KEY_HERE', {action: 'submit_order'}).then(function(token) {
                
                // Set the token in your form (useful for a real backend)
                document.getElementById('order-recaptcha-token').value = token;

                // === SECURITY: 2. Send data to your backend, then to Stripe ===
                // Your backend would:
                // 1. Verify this reCAPTCHA token with Google.
                // 2. Create a Stripe Checkout session with the order details.
                // 3. Return the Stripe session URL.
                // 4. The frontend then redirects to Stripe.
                
                // We will SIMULATE this 2-second backend process
                console.log("reCAPTCHA token acquired:", token);
                console.log("Simulating backend call to create Stripe session...");

                setTimeout(() => {
                    // SIMULATION SUCCESS
                    console.log("Stripe session created. Simulating redirect...");

                    // In a REAL app, you would do this:
                    // window.location.href = stripeSessionUrl;
                    
                    // For our simulation, we just show the success page
                    checkoutContainer.classList.add('hidden');
                    successContainer.classList.remove('hidden');
                    window.scrollTo(0, 0);

                }, 2000);

            }).catch(error => {
                // Handle reCAPTCHA error
                console.error("reCAPTCHA error:", error);
                errorMessage.textContent = "Security check failed. Please refresh and try again.";
                errorMessage.classList.remove('hidden');
                purchaseButton.disabled = false;
                buttonText.classList.remove('hidden');
                buttonLoader.classList.add('hidden');
            });
        });
    }

    // --- POLISH: Real-time Formatting & Validation Feedback ---

    // General-purpose listener to clear errors
    allFields.forEach(field => {
        field.addEventListener('input', () => {
            if (field.classList.contains('is-invalid')) {
                field.classList.remove('is-invalid');
            }
            if (!errorMessage.classList.contains('hidden')) {
                errorMessage.classList.add('hidden');
            }
        });
    });

    // === SECURITY MODIFICATION: Removed Card Formatting ===
    
    // Specific formatting for ZIP (allow letters/numbers/hyphens, max 10)
    zip.addEventListener('input', (e) => {
        let val = e.target.value.replace(/[^A-Za-z0-9\s-]/g, ''); // Allow letters, numbers, space, hyphen
        if (val.length > 10) val = val.slice(0, 10); // Max 10 chars
        e.target.value = val;
   });

});