// main.js - Classic Automotive Logic

// 1. Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 1.5 Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}


// 2. Smooth Scroll Reveal Animations (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal');

const borderRevealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, borderRevealOptions);

revealElements.forEach(el => revealObserver.observe(el));

// 3. Simple Parallax Effect on Hero Image
const heroImage = document.querySelector('.parallax');
window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    if(heroImage && scrollPosition < window.innerHeight) {
        // Subtle downward shift on scroll
        heroImage.style.transform = `translateY(calc(-10% + ${scrollPosition * 0.3}px))`;
    }
});

// 4. Auto-resize textarea for inquiry form
const textarea = document.querySelector('textarea');
if (textarea) {
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
}
// 5. Dynamic Collection Population (if on home page)
function populateHomeCollection() {
    const collectionGrid = document.querySelector('.collection-grid');
    if (!collectionGrid || typeof cars === 'undefined') return;

    // Use the first 3 cars as "Masterpieces"
    const masterpieces = cars.slice(0, 3);
    
    collectionGrid.innerHTML = masterpieces.map((car, index) => {
        const isOffset = (index === 1) ? 'offset-down' : '';
        const aspectClass = (index === 1) ? 'aspect-portrait' : 'aspect-landscape';
        
        return `
            <article class="car-item ${isOffset} reveal">
                <div class="car-image-wrapper ${aspectClass}">
                    <img src="${car.image}" alt="${car.make} ${car.model}">
                </div>
                <div class="car-meta">
                    <span class="car-year">${car.year}</span>
                    <h3>${car.make} ${car.model}</h3>
                    <p class="car-price">${formatPrice(car.price)}</p>
                    <a href="car.html?id=${car.id}" class="link-animate">Explore History</a>
                </div>
            </article>
        `;
    }).join('');

    // Re-observe the new elements
    const newRevealElements = collectionGrid.querySelectorAll('.reveal');
    newRevealElements.forEach(el => revealObserver.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    populateHomeCollection();
});
