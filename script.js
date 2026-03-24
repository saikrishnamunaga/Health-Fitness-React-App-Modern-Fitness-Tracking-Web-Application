// Backend API URL
const API_URL = 'http://localhost:5000/api';

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Form submission handler with backend integration
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = form.querySelector('input[placeholder="Your Name"]').value;
            const email = form.querySelector('input[placeholder="Your Email"]').value;
            const message = form.querySelector('textarea').value;

            // Send data to backend
            sendMessage(name, email, message);
        });
    }

    // Check backend health on page load
    checkBackendHealth();
});

// Send message to backend
async function sendMessage(name, email, message) {
    try {
        const response = await fetch(`${API_URL}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();

        if (data.success) {
            alert('Thank you for your message! We will get back to you soon.');
            document.querySelector('.contact-form').reset();
            console.log('Message saved:', data.data);
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Please try again.');
    }
}

// Check if backend is running
async function checkBackendHealth() {
    try {
        const response = await fetch(`${API_URL}/health`);
        const data = await response.json();
        console.log('Backend status:', data.status);
    } catch (error) {
        console.warn('Backend server is not running. Running in offline mode.');
        console.warn(`Make sure to start the backend with: cd backend && npm install && npm start`);
    }
}

// Add active class to navbar links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});
