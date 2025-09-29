// Contact form functionality

document.addEventListener('DOMContentLoaded', function() {
    const inquiryType = document.getElementById('inquiry-type');
    const serviceFields = document.getElementById('service-fields');
    const maintenanceFields = document.getElementById('maintenance-fields');
    const rfqItemsSection = document.getElementById('rfq-items-section');
    const formTitle = document.getElementById('form-title');
    const formDescription = document.getElementById('form-description');

    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const serviceParam = urlParams.get('service');
    const typeParam = urlParams.get('type');

    // Pre-fill form based on URL parameters
    if (serviceParam) {
        inquiryType.value = serviceParam;
        handleInquiryTypeChange();
    }

    if (typeParam === 'rfq') {
        inquiryType.value = 'rfq';
        loadRFQItems();
        handleInquiryTypeChange();
    }

    // Handle inquiry type changes
    inquiryType.addEventListener('change', handleInquiryTypeChange);

    function handleInquiryTypeChange() {
        const selectedType = inquiryType.value;

        // Hide all conditional fields
        serviceFields.style.display = 'none';
        maintenanceFields.style.display = 'none';
        rfqItemsSection.style.display = 'none';

        // Update form title and description based on inquiry type
        switch(selectedType) {
            case 'quote':
            case 'installation':
                formTitle.textContent = 'Request Installation Quote';
                formDescription.textContent = 'Tell us about your fire safety installation needs';
                serviceFields.style.display = 'block';
                break;
            case 'maintenance':
                formTitle.textContent = 'Maintenance Contract Inquiry';
                formDescription.textContent = 'Get information about our maintenance service plans';
                serviceFields.style.display = 'block';
                maintenanceFields.style.display = 'block';
                break;
            case 'rfq':
                formTitle.textContent = 'Request for Quotation';
                formDescription.textContent = 'Submit your RFQ for catalog items and services';
                rfqItemsSection.style.display = 'block';
                loadRFQItems();
                break;
            case 'emergency':
                formTitle.textContent = 'Emergency Repair Request';
                formDescription.textContent = 'Describe your emergency situation for immediate assistance';
                break;
            case 'inspection':
                formTitle.textContent = 'Inspection Booking';
                formDescription.textContent = 'Schedule a fire safety system inspection';
                serviceFields.style.display = 'block';
                break;
            default:
                formTitle.textContent = 'Contact Form';
                formDescription.textContent = 'Fill out the form below and we\'ll get back to you within 24 hours';
        }
    }

    function loadRFQItems() {
        const rfqItems = JSON.parse(localStorage.getItem('rfqCart')) || [];
        const rfqDisplay = document.getElementById('rfq-items-display');

        if (rfqItems.length > 0) {
            rfqDisplay.innerHTML = rfqItems.map(item => `
                <div class="rfq-item-display">
                    <span class="item-name">${item.name}</span>
                    <span class="item-category">(${item.category})</span>
                </div>
            `).join('');
        } else {
            rfqDisplay.innerHTML = '<p>No items selected from catalog. <a href="catalog.html">Browse Catalog</a></p>';
        }
    }

    // Form submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', handleFormSubmit);

    function handleFormSubmit(e) {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // Add RFQ items if applicable
        if (inquiryType.value === 'rfq') {
            const rfqItems = JSON.parse(localStorage.getItem('rfqCart')) || [];
            data.rfqItems = rfqItems;
        }

        // Generate RFQ ID
        const rfqId = 'RFQ-' + Date.now().toString().slice(-6);

        // Simulate form submission
        showSuccessMessage(rfqId);

        // Clear RFQ cart if it was an RFQ submission
        if (inquiryType.value === 'rfq') {
            localStorage.removeItem('rfqCart');
        }

        // Reset form
        contactForm.reset();
        handleInquiryTypeChange();

        console.log('Form submission data:', data);
    }

    function showSuccessMessage(rfqId) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <div class="success-content">
                <i class="fas fa-check-circle"></i>
                <h3>Thank You!</h3>
                <p>Your request has been submitted successfully.</p>
                <p><strong>Reference ID: ${rfqId}</strong></p>
                <p>We'll get back to you within 24 hours. For urgent matters, please call our emergency line.</p>
                <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">Close</button>
            </div>
        `;

        document.body.appendChild(successDiv);

        // Auto remove after 10 seconds
        setTimeout(() => {
            if (successDiv.parentElement) {
                successDiv.remove();
            }
        }, 10000);
    }

    // Form validation
    function validateForm() {
        const requiredFields = contactForm.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                isValid = false;
            } else {
                field.classList.remove('error');
            }
        });

        // Email validation
        const emailField = document.getElementById('email');
        if (emailField.value && !validateEmail(emailField.value)) {
            emailField.classList.add('error');
            isValid = false;
        }

        // Phone validation
        const phoneField = document.getElementById('phone');
        if (phoneField.value && !validatePhone(phoneField.value)) {
            phoneField.classList.add('error');
            isValid = false;
        }

        return isValid;
    }

    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.value.trim()) {
                this.classList.add('error');
            } else {
                this.classList.remove('error');
            }
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error') && this.value.trim()) {
                this.classList.remove('error');
            }
        });
    });
});

// Reset form function
function resetForm() {
    const form = document.getElementById('contact-form');
    form.reset();

    // Remove error classes
    form.querySelectorAll('.error').forEach(field => {
        field.classList.remove('error');
    });

    // Reset form title
    document.getElementById('form-title').textContent = 'Contact Form';
    document.getElementById('form-description').textContent = 'Fill out the form below and we\'ll get back to you within 24 hours';

    // Hide conditional fields
    document.getElementById('service-fields').style.display = 'none';
    document.getElementById('maintenance-fields').style.display = 'none';
    document.getElementById('rfq-items-section').style.display = 'none';
}

// RFQ tracking system
function trackRFQ() {
    const rfqId = prompt('Enter your RFQ ID:');
    if (rfqId) {
        // In a real application, this would query a backend system
        showNotification(`RFQ ${rfqId} is being processed. You will receive an update within 24 hours.`);
    }
}

// Chat integration helpers
function openChat(platform) {
    switch(platform) {
        case 'messenger':
            window.open('https://m.me/fireguard', '_blank');
            break;
        case 'whatsapp':
            window.open('https://wa.me/63123456789', '_blank');
            break;
        case 'viber':
            window.open('viber://chat?number=63123456789', '_blank');
            break;
    }
}