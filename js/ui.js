// UI Utilities & Interactions

const UI = {
    // Toast Notifications
    showToast(message, type = 'success', duration = CONFIG.toastDuration) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type} animate-slideInRight`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-message">${message}</div>
            </div>
        `;

        container.appendChild(toast);

        // Auto remove after duration
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    },

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        const overlay = document.getElementById('overlay');
        
        if (modal && overlay) {
            modal.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        const overlay = document.getElementById('overlay');
        
        if (modal && overlay) {
            modal.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    },

    // Overlay Toggle
    toggleOverlay(show) {
        const overlay = document.getElementById('overlay');
        if (overlay) {
            overlay.classList.toggle('active', show);
        }
    },

    // Loading Screen
    showLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    },

    hideLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.transition = 'opacity 0.5s ease-out';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                loadingScreen.classList.add('hidden');
            }, 500);
        }
    },

    // Theme Toggle (Dark Mode)
    initTheme() {
        const savedTheme = localStorage.getItem(CONFIG.storageKeys.theme) || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    },

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem(CONFIG.storageKeys.theme, newTheme);
        this.updateThemeIcon(newTheme);
        
        this.showToast(`Switched to ${newTheme} mode`, 'info');
    },

    updateThemeIcon(theme) {
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            const icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
            }
        }
    },

    // Search Toggle
    toggleSearch() {
        const searchBar = document.getElementById('searchBar');
        const searchInput = document.getElementById('searchInput');
        
        if (searchBar) {
            searchBar.classList.toggle('active');
            if (searchBar.classList.contains('active')) {
                setTimeout(() => searchInput?.focus(), 300);
            } else {
                searchInput.value = '';
                // Trigger search reset
                if (window.MenuManager) {
                    window.MenuManager.searchMenu('');
                }
            }
        }
    },

    // Smooth Scroll
    smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
            const elementPosition = element.offsetTop - navHeight;
            
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
    },

    // Animated Counter
    animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const isDecimal = target % 1 !== 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
                clearInterval(timer);
            } else {
                element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            }
        }, 16);
    },

    // Initialize All Counters
    initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.counted) {
                    const target = parseFloat(entry.target.dataset.target);
                    this.animateCounter(entry.target, target);
                    entry.target.dataset.counted = 'true';
                }
            });
        }, observerOptions);

        counters.forEach(counter => observer.observe(counter));
    },

    // Form Validation
    validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;

        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

        inputs.forEach(input => {
            const errorElement = input.parentElement.querySelector('.form-error');
            const value = input.value.trim();

            // Clear previous errors
            if (errorElement) errorElement.textContent = '';
            input.classList.remove('error');

            // Validate based on input type and name
            let error = '';

            if (!value) {
                error = 'This field is required';
            } else if (input.type === 'email') {
                if (!CONFIG.validation.email.pattern.test(value)) {
                    error = 'Please enter a valid email address';
                }
            } else if (input.name === 'phone') {
                if (!CONFIG.validation.phone.pattern.test(value)) {
                    error = 'Please enter a valid 10-digit phone number';
                }
            } else if (input.name === 'name' || input.id === 'contactName') {
                if (value.length < CONFIG.validation.name.minLength) {
                    error = `Name must be at least ${CONFIG.validation.name.minLength} characters`;
                }
                if (!CONFIG.validation.name.pattern.test(value)) {
                    error = 'Name can only contain letters and spaces';
                }
            } else if (input.name === 'address') {
                if (value.length < CONFIG.validation.address.minLength) {
                    error = `Address must be at least ${CONFIG.validation.address.minLength} characters`;
                }
            } else if (input.name === 'tableNumber' && value) {
                const num = parseInt(value);
                if (num < CONFIG.validation.tableNumber.min || num > CONFIG.validation.tableNumber.max) {
                    error = `Table number must be between ${CONFIG.validation.tableNumber.min} and ${CONFIG.validation.tableNumber.max}`;
                }
            }

            if (error) {
                isValid = false;
                input.classList.add('error');
                if (errorElement) {
                    errorElement.textContent = error;
                    errorElement.style.display = 'block';
                }
            }
        });

        return isValid;
    },

    // Scroll Reveal Animation
    initScrollReveal() {
        const reveals = document.querySelectorAll('.scroll-reveal');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(reveal => revealObserver.observe(reveal));
    },

    // Debounce Function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format Currency
    formatCurrency(amount) {
        return `₹${amount.toFixed(0)}`;
    },

    // Format Rating
    formatRating(rating) {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;

        for (let i = 0; i < fullStars; i++) {
            stars.push('<i class="fas fa-star"></i>');
        }
        if (hasHalfStar) {
            stars.push('<i class="fas fa-star-half-alt"></i>');
        }
        const emptyStars = 5 - Math.ceil(rating);
        for (let i = 0; i < emptyStars; i++) {
            stars.push('<i class="far fa-star"></i>');
        }

        return stars.join('');
    },

    // Show/Hide Cart Sidebar
    toggleCartSidebar(show) {
        const cartSidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');
        
        if (cartSidebar && overlay) {
            cartSidebar.classList.toggle('active', show);
            overlay.classList.toggle('active', show);
            document.body.style.overflow = show ? 'hidden' : '';
        }
    },

    // Initialize UI
    init() {
        this.initTheme();
        this.initCounters();
        this.initScrollReveal();

        // Hide loading screen after delay
        setTimeout(() => {
            this.hideLoading();
        }, CONFIG.loadingScreenDuration);

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Search toggle
        const searchToggle = document.getElementById('searchToggle');
        const searchClose = document.getElementById('searchClose');
        if (searchToggle) {
            searchToggle.addEventListener('click', () => this.toggleSearch());
        }
        if (searchClose) {
            searchClose.addEventListener('click', () => this.toggleSearch());
        }

        // Overlay click to close
        const overlay = document.getElementById('overlay');
        if (overlay) {
            overlay.addEventListener('click', () => {
                this.toggleCartSidebar(false);
                this.hideModal('itemModal');
                this.hideModal('checkoutModal');
            });
        }

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) {
                    this.hideModal(modal.id);
                }
            });
        });

        // Cart toggle
        const cartToggle = document.getElementById('cartToggle');
        const cartClose = document.getElementById('cartClose');
        if (cartToggle) {
            cartToggle.addEventListener('click', () => this.toggleCartSidebar(true));
        }
        if (cartClose) {
            cartClose.addEventListener('click', () => this.toggleCartSidebar(false));
        }
    }
};

// Make UI available globally
window.UI = UI;
