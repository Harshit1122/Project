// App Configuration & Constants

const CONFIG = {
    // App Info
    appName: 'PinkBite',
    version: '1.0.0',
    
    // Pricing & Fees
    deliveryFee: 40,
    taxRate: 0.05, // 5%
    freeDeliveryThreshold: 500, // Free delivery above ₹500
    
    // Coupon Codes
    coupons: {
        'FIRST30': {
            type: 'percentage',
            value: 30,
            minOrder: 500,
            description: 'Flat 30% OFF on orders above ₹500',
            maxDiscount: 300
        },
        'BOGO': {
            type: 'bogo',
            value: 1,
            category: 'beverages',
            description: 'Buy 1 Get 1 Free on Beverages',
            minOrder: 200
        },
        'WELCOME20': {
            type: 'percentage',
            value: 20,
            minOrder: 300,
            description: '20% OFF on orders above ₹300',
            maxDiscount: 200
        },
        'FLAT100': {
            type: 'fixed',
            value: 100,
            minOrder: 600,
            description: 'Flat ₹100 OFF on orders above ₹600'
        },
        'SAVE50': {
            type: 'fixed',
            value: 50,
            minOrder: 400,
            description: 'Flat ₹50 OFF on orders above ₹400'
        }
    },
    
    // LocalStorage Keys
    storageKeys: {
        cart: 'pinkbite_cart',
        favorites: 'pinkbite_favorites',
        orders: 'pinkbite_orders',
        theme: 'pinkbite_theme',
        user: 'pinkbite_user',
        recentlyViewed: 'pinkbite_recently_viewed'
    },
    
    // Pagination
    itemsPerPage: 12,
    loadMoreIncrement: 6,
    
    // Timing
    toastDuration: 3000, // 3 seconds
    loadingScreenDuration: 2000, // 2 seconds
    animationDelay: 100, // For stagger effects
    
    // Delivery Settings
    deliverySlots: [
        { value: 'asap', label: 'ASAP (30 mins)', time: 30 },
        { value: '1hour', label: 'Within 1 hour', time: 60 },
        { value: '2hours', label: 'Within 2 hours', time: 120 },
        { value: 'scheduled', label: 'Schedule for later', time: null }
    ],
    
    // Rating System
    maxRating: 5,
    minRating: 1,
    
    // Search Settings
    searchDebounceTime: 300, // milliseconds
    minSearchLength: 2,
    
    // Validation Rules
    validation: {
        name: {
            minLength: 3,
            maxLength: 50,
            pattern: /^[a-zA-Z\s]+$/
        },
        email: {
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        phone: {
            pattern: /^[6-9]\d{9}$/,
            minLength: 10,
            maxLength: 10
        },
        address: {
            minLength: 10,
            maxLength: 200
        },
        tableNumber: {
            min: 1,
            max: 50
        }
    },
    
    // API Endpoints (for future use)
    api: {
        baseUrl: '/api',
        endpoints: {
            menu: '/menu',
            orders: '/orders',
            user: '/user',
            auth: '/auth'
        }
    },
    
    // Feature Flags
    features: {
        darkMode: true,
        favorites: true,
        recentlyViewed: true,
        orderHistory: true,
        guestCheckout: true,
        notifications: true
    },
    
    // Social Links
    social: {
        facebook: 'https://facebook.com/pinkbite',
        twitter: 'https://twitter.com/pinkbite',
        instagram: 'https://instagram.com/pinkbite',
        youtube: 'https://youtube.com/pinkbite'
    },
    
    // Contact Info
    contact: {
        phone: '+91 98765 43210',
        email: 'hello@pinkbite.com',
        support: 'support@pinkbite.com',
        address: '123 Food Street, Gourmet City, GC 12345'
    },
    
    // Business Hours
    businessHours: {
        open: '10:00',
        close: '23:00',
        timezone: 'Asia/Kolkata'
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
