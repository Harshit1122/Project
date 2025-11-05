// Main Application Initialization

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initializeApp();
});

function initializeApp() {
    console.log('🎉 Initializing PinkBite...');

    // Initialize UI components
    UI.init();

    // Initialize Menu
    if (window.MenuManager) {
        MenuManager.init();
    }

    // Initialize Cart
    if (window.Cart) {
        Cart.init();
    }

    // Initialize Order Manager
    if (window.OrderManager) {
        OrderManager.init();
    }

    // Setup Navigation
    setupNavigation();

    // Setup Navbar Scroll Effects
    setupNavbarScroll();

    // Setup Forms
    setupForms();

    // Setup Video Modal
    setupVideoModal();

    // Setup Smooth Scrolling
    setupSmoothScrolling();

    console.log('✅ PinkBite initialized successfully!');
}

// Navigation Setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Scroll to section
            const target = link.getAttribute('href');
            if (target) {
                UI.smoothScroll(target);
            }
        });
    });

    // Update active nav on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Navbar Scroll Effects
function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class for shadow effect
        if (currentScroll > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// Setup Forms
function setupForms() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (UI.validateForm('contactForm')) {
                UI.showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                UI.showToast('Please fill all fields correctly', 'error');
            }
        });
    }

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                UI.showToast('Successfully subscribed to newsletter!', 'success');
                newsletterForm.reset();
            } else {
                UI.showToast('Please enter a valid email', 'error');
            }
        });
    }
}

// Setup Video Modal
function setupVideoModal() {
    const videoBtn = document.getElementById('videoBtn');
    if (videoBtn) {
        videoBtn.addEventListener('click', () => {
            // Create video modal
            const modalBody = document.getElementById('modalBody');
            if (modalBody) {
                modalBody.innerHTML = `
                    <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden;">
                        <iframe 
                            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen>
                        </iframe>
                    </div>
                `;
                UI.showModal('itemModal');
            }
        });
    }
}

// Setup Smooth Scrolling for All Anchor Links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href !== '#' && href !== '#!') {
                e.preventDefault();
                UI.smoothScroll(href);
            }
        });
    });

    // Scroll to top on hero buttons
    const heroOrderBtn = document.querySelector('.hero-actions .btn-primary');
    if (heroOrderBtn) {
        heroOrderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            UI.smoothScroll('#menu');
        });
    }
}

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Escape key to close modals and sidebars
    if (e.key === 'Escape') {
        UI.hideModal('itemModal');
        UI.hideModal('checkoutModal');
        UI.toggleCartSidebar(false);
        
        const searchBar = document.getElementById('searchBar');
        if (searchBar?.classList.contains('active')) {
            UI.toggleSearch();
        }
    }

    // Ctrl/Cmd + K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        UI.toggleSearch();
    }
});

// Window Resize Handler
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Re-render menu on resize to adjust layout
        if (window.MenuManager) {
            MenuManager.renderMenuItems();
        }
    }, 250);
});

// Before Unload Warning (if cart has items)
window.addEventListener('beforeunload', (e) => {
    if (window.Cart && Cart.items.length > 0) {
        e.preventDefault();
        e.returnValue = 'You have items in your cart. Are you sure you want to leave?';
        return e.returnValue;
    }
});

// Performance Monitoring
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
        }, 0);
    });
}

// Service Worker Registration (for PWA - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered', reg))
        //     .catch(err => console.log('Service Worker registration failed', err));
    });
}

// Error Handling
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    // Could send to error tracking service
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
    // Could send to error tracking service
});

// Export for debugging
window.PinkBite = {
    version: CONFIG.version,
    UI,
    MenuManager,
    Cart,
    OrderManager,
    CONFIG,
    MENU_DATA,
    // Debug helpers
    debug: {
        clearCart: () => {
            Cart.items = [];
            Cart.saveCart();
            Cart.render();
            Cart.updateBadge();
            console.log('Cart cleared');
        },
        clearOrders: () => {
            OrderManager.orders = [];
            OrderManager.saveOrders();
            console.log('Orders cleared');
        },
        clearFavorites: () => {
            MenuManager.favorites = [];
            MenuManager.saveFavorites();
            MenuManager.updateFavoritesBadge();
            console.log('Favorites cleared');
        },
        clearAll: () => {
            localStorage.clear();
            console.log('All data cleared');
            location.reload();
        },
        showOrderHistory: () => {
            console.table(OrderManager.getOrderHistory());
        }
    }
};

console.log('🍕 Welcome to PinkBite! 🍕');
console.log('Access debug tools via: window.PinkBite.debug');
