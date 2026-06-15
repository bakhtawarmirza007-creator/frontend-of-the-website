document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Responsive Navbar Controller ---
    const hamburger = document.getElementById('hamburgerMenu');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-item');

    const toggleMenu = () => {
        hamburger.classList.toggle('is-active');
        navMenu.classList.toggle('active');
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close menu when clicking a link (for smooth anchor hopping)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('is-active');
            navMenu.classList.remove('active');
        });
    });


    // --- 2. Carousel Component Logic ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentIdx = 0;

    const changeSlide = (newIndex) => {
        // Remove active flags from current slide
        slides[currentIdx].classList.remove('active');
        const oldContent = slides[currentIdx].querySelector('.slide-content');
        if (oldContent) oldContent.classList.remove('animate-fade-in');

        // Update indicator
        currentIdx = newIndex;

        // Add flags to incoming slide
        slides[currentIdx].classList.add('active');
        const newContent = slides[currentIdx].querySelector('.slide-content');
        if (newContent) newContent.classList.add('animate-fade-in');
    };

    nextBtn.addEventListener('click', () => {
        let idx = currentIdx === slides.length - 1 ? 0 : currentIdx + 1;
        changeSlide(idx);
    });

    prevBtn.addEventListener('click', () => {
        let idx = currentIdx === 0 ? slides.length - 1 : currentIdx - 1;
        changeSlide(idx);
    });


    // --- 3. Secure Client-Side Form Validation ---
    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('successMessage');
    
    const inputs = {
        name: document.getElementById('name'),
        email: document.getElementById('email'),
        message: document.getElementById('message')
    };

    const errors = {
        name: document.getElementById('nameError'),
        email: document.getElementById('emailError'),
        message: document.getElementById('messageError')
    };

    const validateForm = () => {
        let isValid = true;

        // Name Check
        if (!inputs.name.value.trim()) {
            inputs.name.classList.add('invalid');
            errors.name.innerText = "Name field cannot be left blank.";
            isValid = false;
        } else {
            inputs.name.classList.remove('invalid');
            errors.name.innerText = "";
        }

        // Email Pattern Matching
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!inputs.email.value) {
            inputs.email.classList.add('invalid');
            errors.email.innerText = "Email address field is required.";
            isValid = false;
        } else if (!emailPattern.test(inputs.email.value)) {
            inputs.email.classList.add('invalid');
            errors.email.innerText = "Please provide a valid structured email.";
            isValid = false;
        } else {
            inputs.email.classList.remove('invalid');
            errors.email.innerText = "";
        }

        // Message Range Length Constraint
        if (inputs.message.value.trim().length < 10) {
            inputs.message.classList.add('invalid');
            errors.message.innerText = "Message block must be at least 10 characters long.";
            isValid = false;
        } else {
            inputs.message.classList.remove('invalid');
            errors.message.innerText = "";
        }

        return isValid;
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop standard page postback refresh
        
        if (validateForm()) {
            // Success State UI Switch
            form.classList.add('hidden');
            successBox.classList.remove('hidden');

            console.log("Validation complete. Submitting clean payload:", {
                name: inputs.name.value,
                email: inputs.email.value,
                message: inputs.message.value
            });
        }
    });
});