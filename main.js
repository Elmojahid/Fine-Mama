// Initialize Lucide Icons
lucide.createIcons();

// Menu Data
const menuData = {
    tasting: [
        {
            name: "The Imperial Journey",
            description: "A 12-course tasting menu celebrating the royal courts of Morocco. From the delicate b'stilla of Fez to the lamb mechoui of the High Atlas, each course tells a story of kingdoms past.",
            price: "€180",
            tags: ["Signature", "Wine Pairing +€65"],
            image: "http://static.photos/food/640x360/101"
        },
        {
            name: "Coastal Odyssey",
            description: "Seafood-focused journey from Essaouira to Tangier. Fresh oysters with chermoula, grilled octopus with harissa, and the legendary tagine of monkfish and saffron.",
            price: "€160",
            tags: ["Seasonal", "Wine Pairing +€55"],
            image: "http://static.photos/food/640x360/102"
        }
    ],
    starters: [
        {
            name: "Zaalouk Caviar",
            description: "Smoked eggplant caviar with confit tomatoes, preserved lemon pearls, and argan oil. Served with warm khobz from our wood-fired oven.",
            price: "€24",
            tags: ["Vegetarian"],
            image: "http://static.photos/food/640x360/103"
        },
        {
            name: "Heritage B'stilla",
            description: "Crispy warqa pastry filled with spiced pigeon, toasted almonds, and dusted with cinnamon and powdered sugar—a sweet-savory masterpiece from Fez.",
            price: "€32",
            tags: ["Signature"],
            image: "http://static.photos/food/640x360/104"
        },
        {
            name: "Tangier Tuna Tartare",
            description: "Line-caught bluefin tuna with preserved lemon, caper berries, harissa aioli, and micro cilantro. A nod to Morocco's Mediterranean coast.",
            price: "€28",
            tags: ["Raw"],
            image: "http://static.photos/food/640x360/105"
        }
    ],
    mains: [
        {
            name: "Lamb Mechoui",
            description: "48-hour slow-roasted lamb shoulder with ras el hanout, served with caramelized figs, toasted almonds, and fluffy couscous. A celebration of Berber tradition.",
            price: "€58",
            tags: ["Signature", "For Two"],
            image: "http://static.photos/food/640x360/106"
        },
        {
            name: "Royal Seafood Tagine",
            description: "Monkfish, prawns, and calamari in a saffron and ginger broth with fennel and potatoes. Finished with fresh herbs from our rooftop garden.",
            price: "€52",
            tags: ["Gluten Free"],
            image: "http://static.photos/food/640x360/107"
        },
        {
            name: "Vegetable Pastilla",
            description: "Layered warqa with roasted seasonal vegetables, goat cheese, and honey. A modern interpretation that honors our vegetarian heritage.",
            price: "€38",
            tags: ["Vegetarian"],
            image: "http://static.photos/food/640x360/108"
        }
    ],
    desserts: [
        {
            name: "Medina Nights",
            description: "Dark chocolate ganache with orange blossom, pistachio crumble, and rose water ice cream. A love letter to the scents of the souk.",
            price: "€18",
            tags: ["Signature"],
            image: "http://static.photos/food/640x360/109"
        },
        {
            name: "Pastilla aux Amandes",
            description: "Crispy almond pastry with orange flower water custard, honey drizzle, and cinnamon. Served warm with vanilla ice cream.",
            price: "€16",
            tags: ["Vegetarian"],
            image: "http://static.photos/food/640x360/110"
        },
        {
            name: "Date Tasting",
            description: "Three varieties of Moroccan dates—Medjool, Deglet Noor, and Halawi—served with aged cheese, honeycomb, and mint tea granita.",
            price: "€22",
            tags: ["Cheese Course"],
            image: "http://static.photos/food/640x360/111"
        }
    ]
};

// Render Menu
function renderMenu(category) {
    const container = document.getElementById('menu-content');
    const items = menuData[category];

    container.innerHTML = items.map((item, index) => `
        <div class="menu-item-hover group flex gap-6 p-6 rounded-2xl bg-mama-navy/20 border border-mama-gold/10 hover:border-mama-gold/30 transition-all scroll-reveal" style="transition-delay: ${index * 0.1}s;">
            <div class="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-xl">
                <img src="${item.image}" alt="${item.name}" class="menu-item-image w-full h-full object-cover transition-transform duration-500" loading="lazy">
                <div class="menu-item-overlay absolute inset-0 bg-mama-gold/20 opacity-0 transition-opacity"></div>
            </div>
            <div class="flex-1">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-serif text-xl text-mama-cream group-hover:text-mama-gold transition-colors">${item.name}</h3>
                    <span class="font-serif text-xl text-mama-gold">${item.price}</span>
                </div>
                <p class="text-mama-cream/60 text-sm leading-relaxed mb-3">${item.description}</p>
                <div class="flex gap-2">
                    ${item.tags.map(tag => `
                        <span class="text-xs px-3 py-1 bg-mama-gold/10 text-mama-gold rounded-full">${tag}</span>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Re-initialize scroll reveal for new elements
    initScrollReveal();
}

// Menu Tab Switching
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.menu-tab').forEach(t => {
            t.classList.remove('active', 'bg-mama-gold', 'text-mama-deep', 'border-mama-gold');
            t.classList.add('text-mama-cream/60', 'border-mama-gold/30');
            t.setAttribute('aria-expanded', 'false');
        });
        tab.classList.add('active', 'bg-mama-gold', 'text-mama-deep', 'border-mama-gold');
        tab.classList.remove('text-mama-cream/60', 'border-mama-gold/30');
        tab.setAttribute('aria-expanded', 'true');
        renderMenu(tab.dataset.category);
    });
});

// Initialize menu
renderMenu('tasting');

// Custom Cursor
const cursor = document.getElementById('cursor');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    if (cursor) {
        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';
    }
    requestAnimationFrame(animateCursor);
}
if (cursor) animateCursor();

// Cursor hover effect
document.querySelectorAll('a, button, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => cursor?.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor?.classList.remove('hover'));
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('glass-effect');
    } else {
        navbar.classList.remove('glass-effect');
    }

    lastScroll = currentScroll;
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenu = document.getElementById('mobile-menu');

function openMobileMenu() {
    mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
}

if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Scroll Reveal
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                if (entry.target.classList.contains('image-reveal')) {
                    entry.target.classList.add('revealed');
                }
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.scroll-reveal, .image-reveal').forEach(el => observer.observe(el));
}
initScrollReveal();

// Testimonials Slider
const testimonialsTrack = document.getElementById('testimonials-track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;
let testimonialInterval;

function updateTestimonials() {
    if (testimonialsTrack) {
        testimonialsTrack.style.transform = `translateX(-${currentTestimonial * 100}%)`;
    }
    testimonialCards.forEach((card, index) => {
        if (index === currentTestimonial) {
            card.classList.add('active');
            card.classList.remove('inactive');
            card.setAttribute('aria-hidden', 'false');
        } else {
            card.classList.remove('active');
            card.classList.add('inactive');
            card.setAttribute('aria-hidden', 'true');
        }
    });
}

function startTestimonialCarousel() {
    testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        updateTestimonials();
    }, 6000);
}

const nextTestimonialBtn = document.getElementById('next-testimonial');
const prevTestimonialBtn = document.getElementById('prev-testimonial');

if (nextTestimonialBtn) {
    nextTestimonialBtn.addEventListener('click', () => {
        clearInterval(testimonialInterval);
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        updateTestimonials();
        startTestimonialCarousel();
    });
}

if (prevTestimonialBtn) {
    prevTestimonialBtn.addEventListener('click', () => {
        clearInterval(testimonialInterval);
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        updateTestimonials();
        startTestimonialCarousel();
    });
}

// Auto-advance testimonials
if (testimonialCards.length > 0) {
    startTestimonialCarousel();
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img && lightboxImage) {
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            if (lightbox) {
                lightbox.classList.remove('hidden');
                lightbox.classList.add('flex');
            }
            document.body.style.overflow = 'hidden';
            lightbox.setAttribute('aria-hidden', 'false');
        }
    });
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        if (lightbox) {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
            lightbox.setAttribute('aria-hidden', 'true');
        }
        document.body.style.overflow = '';
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    });
}

// Reservation Form
const reservationForm = document.getElementById('reservation-form');
if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const successMsg = document.getElementById('reservation-success');
        if (successMsg) successMsg.classList.remove('hidden');
        e.target.reset();
        setTimeout(() => {
            if (successMsg) successMsg.classList.add('hidden');
        }, 5000);
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Set minimum date for reservation
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}
