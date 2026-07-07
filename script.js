
const carImages = [
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&h=600&fit=crop'
];

let currentImageIndex = 0;

// Form Validation Functions
function validateContactForm(event) {
    event.preventDefault();
    
    clearErrors();
    let isValid = true;
    
    // Validate name
    const name = document.getElementById('fullName').value.trim();
    if (name.length < 2) {
        showError('nameError', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Validate email
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate phone
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
    if (!phoneRegex.test(phone)) {
        showError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Validate car model
    const carModel = document.getElementById('carModel').value;
    if (!carModel) {
        showError('modelError', 'Please select a car model');
        isValid = false;
    }
    
    if (isValid) {
        showSuccessModal();
        document.getElementById('contactForm').reset();
    }
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(element => element.textContent = '');
}

function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function changeHeroImage() {
    currentImageIndex = (currentImageIndex + 1) % carImages.length;
    const heroImage = document.getElementById('heroImage');
    
    if (heroImage) {
        heroImage.style.opacity = '0.5';
        
        setTimeout(() => {
            heroImage.src = carImages[currentImageIndex];
            heroImage.style.opacity = '1';
        }, 300);
        
        updateDynamicContent();
    }
}

function updateDynamicContent() {
    const carNames = ['Ferrari 488 GTB', 'BMW M5', 'Porsche 911', 'Tesla Model S'];
    const dynamicContent = document.getElementById('dynamicContent');
    
    if (dynamicContent) {
        dynamicContent.innerHTML = 
            `<p style="text-shadow: 2px 2px 4px rgba(0,0,0,0.7);">Now viewing: <strong>${carNames[currentImageIndex]}</strong></p>`;
    }
}

function showWelcomeMessage() {
    const messages = [
        'Welcome to LUXE CARS - Where luxury meets performance!',
        'Discover your dream car today!',
        'Experience the finest automobiles in the world!',
        'Your journey to luxury starts here!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const dynamicContent = document.getElementById('dynamicContent');
    
    if (dynamicContent) {
        dynamicContent.innerHTML = `<p style="background: rgba(243, 156, 18, 0.2); padding: 15px; border-radius: 10px; text-shadow: 2px 2px 4px rgba(0,0,0,0.7);">${randomMessage}</p>`;
        
        setTimeout(() => {
            dynamicContent.innerHTML = '';
        }, 3000);
    }
}

function handleCarSelection(event) {
    const carCards = document.querySelectorAll('.car-card');
    
    
    carCards.forEach(card => card.classList.remove('selected'));
    
    
    event.currentTarget.classList.add('selected');
    
    
    const carName = event.currentTarget.querySelector('.car-title').textContent;
    
    
    alert(`You selected: ${carName}\n\nWould you like to book a test drive? Visit our Contact page!`);
}

function showCarInfo(event) {
    const carTitle = event.currentTarget.querySelector('.car-title').textContent;
    const carDesc = event.currentTarget.querySelector('.car-description').textContent;
    
    let infoDisplay = document.getElementById('carInfo');
    if (!infoDisplay) {
        infoDisplay = document.createElement('div');
        infoDisplay.id = 'carInfo';
        infoDisplay.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(52, 73, 94, 0.9);
            color: #ecf0f1;
            padding: 15px;
            border-radius: 10px;
            max-width: 300px;
            z-index: 1000;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        `;
        document.body.appendChild(infoDisplay);
    }
    
    infoDisplay.innerHTML = `<strong>${carTitle}</strong><br><small>${carDesc}</small>`;
    infoDisplay.style.display = 'block';
}

function hideCarInfo() {
    const infoDisplay = document.getElementById('carInfo');
    if (infoDisplay) {
        infoDisplay.style.display = 'none';
    }
}


function addNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-below a, header a');
    
    navLinks.forEach(link => {
        link.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 5px 15px rgba(243, 156, 18, 0.3)';
        });
        
        link.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(-2px) scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}


function addContactInfoEffects() {
    const infoItems = document.querySelectorAll('.info-item');
    
    infoItems.forEach(item => {
        item.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.style.display = 'none';
    }
}


document.addEventListener('DOMContentLoaded', function() {
    
   
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', validateContactForm);
    }
    
    
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('successModal');
        if (event.target === modal) {
            closeModal();
        }
    });
  
    const carCards = document.querySelectorAll('.car-card');
    carCards.forEach(card => {
        card.addEventListener('click', handleCarSelection);
        card.addEventListener('mouseover', showCarInfo);
        card.addEventListener('mouseout', hideCarInfo);
    });
    
    addNavigationEffects();
    addContactInfoEffects();
    
    if (document.getElementById('heroImage')) {
        setInterval(changeHeroImage, 5000);
        setTimeout(showWelcomeMessage, 1000);
    }
});

window.changeHeroImage = changeHeroImage;
window.showWelcomeMessage = showWelcomeMessage;

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeBtn = document.querySelector('.theme-toggle');
    const isDark = document.body.classList.contains('dark-theme');
    
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    
    // Update all text elements for visibility
    updateThemeElements(isDark);
    
    // Save theme preference
    localStorage.setItem('darkTheme', isDark);
    
    showNotification(isDark ? 'Dark theme enabled' : 'Light theme enabled', 'success');
}

// Update theme elements for text visibility
function updateThemeElements(isDark) {
    // Update all headings
    const headings = document.querySelectorAll('h1, h2, h3, .services-title, .contact-title');
    headings.forEach(heading => {
        heading.style.color = '#ffffff';
        heading.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
    });
    
    // Update descriptions and paragraphs
    const textElements = document.querySelectorAll('.description, p');
    textElements.forEach(element => {
        element.style.color = '#ffffff';
    });
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show/Hide Scroll Button
function toggleScrollButton() {
    const scrollBtn = document.querySelector('.scroll-top');
    if (scrollBtn) {
        scrollBtn.style.display = window.pageYOffset > 300 ? 'block' : 'none';
    }
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load saved theme
    const savedTheme = localStorage.getItem('darkTheme');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-theme');
        const themeBtn = document.querySelector('.theme-toggle');
        if (themeBtn) themeBtn.textContent = '☀️';
        updateThemeElements(true);
    }
    
    // Scroll button visibility
    window.addEventListener('scroll', toggleScrollButton);
});

// Make functions globally available
window.toggleTheme = toggleTheme;
window.scrollToTop = scrollToTop;