// Cart Management System

const Cart = {
    items: [],
    appliedCoupon: null,

    // Initialize Cart
    init() {
        this.loadCart();
        this.setupEventListeners();
        this.render();
    },

    // Setup Event Listeners
    setupEventListeners() {
        // Apply coupon button
        const applyCouponBtn = document.getElementById('applyCoupon');
        if (applyCouponBtn) {
            applyCouponBtn.addEventListener('click', () => {
                const couponInput = document.getElementById('couponInput');
                if (couponInput) {
                    this.applyCoupon(couponInput.value.toUpperCase());
                }
            });
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => {
                this.proceedToCheckout();
            });
        }
    },

    // Add Item to Cart
    addItem(itemId, quantity = 1) {
        const menuItem = MENU_DATA.find(item => item.id === itemId);
        if (!menuItem) return;

        const existingItem = this.items.find(item => item.id === itemId);

        if (existingItem) {
            existingItem.quantity += quantity;
            UI.showToast(`Updated ${menuItem.name} quantity`, 'success');
        } else {
            this.items.push({
                id: itemId,
                quantity: quantity,
                notes: ''
            });
            UI.showToast(`Added ${menuItem.name} to cart`, 'success');
        }

        this.saveCart();
        this.render();
        this.updateBadge();
    },

    // Remove Item from Cart
    removeItem(itemId) {
        const menuItem = MENU_DATA.find(item => item.id === itemId);
        this.items = this.items.filter(item => item.id !== itemId);
        
        if (menuItem) {
            UI.showToast(`Removed ${menuItem.name} from cart`, 'info');
        }

        this.saveCart();
        this.render();
        this.updateBadge();
    },

    // Update Item Quantity
    updateQuantity(itemId, newQuantity) {
        if (newQuantity < 1) {
            this.removeItem(itemId);
            return;
        }

        const cartItem = this.items.find(item => item.id === itemId);
        if (cartItem) {
            cartItem.quantity = newQuantity;
            this.saveCart();
            this.render();
            this.updateBadge();
        }
    },

    // Update Item Notes
    updateNotes(itemId, notes) {
        const cartItem = this.items.find(item => item.id === itemId);
        if (cartItem) {
            cartItem.notes = notes;
            this.saveCart();
        }
    },

    // Clear Cart
    clearCart() {
        if (this.items.length === 0) {
            UI.showToast('Cart is already empty', 'info');
            return;
        }

        if (confirm('Are you sure you want to clear the cart?')) {
            this.items = [];
            this.appliedCoupon = null;
            this.saveCart();
            this.render();
            this.updateBadge();
            UI.showToast('Cart cleared', 'info');
        }
    },

    // Calculate Subtotal
    calculateSubtotal() {
        return this.items.reduce((total, cartItem) => {
            const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
            return total + (menuItem ? menuItem.price * cartItem.quantity : 0);
        }, 0);
    },

    // Calculate Discount
    calculateDiscount() {
        if (!this.appliedCoupon) return 0;

        const coupon = CONFIG.coupons[this.appliedCoupon];
        if (!coupon) return 0;

        const subtotal = this.calculateSubtotal();

        if (coupon.type === 'percentage') {
            const discount = (subtotal * coupon.value) / 100;
            return coupon.maxDiscount ? Math.min(discount, coupon.maxDiscount) : discount;
        } else if (coupon.type === 'fixed') {
            return coupon.value;
        } else if (coupon.type === 'bogo') {
            // Buy one get one - find cheapest item in category
            const categoryItems = this.items.filter(cartItem => {
                const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
                return menuItem && menuItem.category === coupon.category;
            });

            if (categoryItems.length >= 2) {
                const prices = categoryItems.map(cartItem => {
                    const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
                    return menuItem ? menuItem.price : 0;
                }).sort((a, b) => a - b);

                return prices[0]; // Discount equals cheapest item price
            }
        }

        return 0;
    },

    // Calculate Tax
    calculateTax() {
        const subtotal = this.calculateSubtotal();
        const discount = this.calculateDiscount();
        return (subtotal - discount) * CONFIG.taxRate;
    },

    // Calculate Delivery Fee
    calculateDeliveryFee() {
        const subtotal = this.calculateSubtotal();
        return subtotal >= CONFIG.freeDeliveryThreshold ? 0 : CONFIG.deliveryFee;
    },

    // Calculate Total
    calculateTotal() {
        const subtotal = this.calculateSubtotal();
        const discount = this.calculateDiscount();
        const tax = this.calculateTax();
        const delivery = this.calculateDeliveryFee();

        return subtotal - discount + tax + delivery;
    },

    // Apply Coupon
    applyCoupon(code) {
        if (!code) {
            UI.showToast('Please enter a coupon code', 'warning');
            return;
        }

        const coupon = CONFIG.coupons[code];
        if (!coupon) {
            UI.showToast('Invalid coupon code', 'error');
            return;
        }

        const subtotal = this.calculateSubtotal();
        if (subtotal < coupon.minOrder) {
            UI.showToast(`Minimum order of ${UI.formatCurrency(coupon.minOrder)} required`, 'warning');
            return;
        }

        this.appliedCoupon = code;
        this.render();
        UI.showToast(`Coupon "${code}" applied successfully!`, 'success');
    },

    // Remove Coupon
    removeCoupon() {
        this.appliedCoupon = null;
        this.render();
        UI.showToast('Coupon removed', 'info');
    },

    // Render Cart
    render() {
        const cartBody = document.getElementById('cartBody');
        if (!cartBody) return;

        if (this.items.length === 0) {
            cartBody.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Add items from the menu to get started</p>
                </div>
            `;
            this.updateSummary();
            return;
        }

        cartBody.innerHTML = this.items.map(cartItem => {
            const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
            if (!menuItem) return '';

            return `
                <div class="cart-item">
                    <img src="${menuItem.image}" alt="${menuItem.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${menuItem.name}</div>
                        <div class="cart-item-price">${UI.formatCurrency(menuItem.price)}</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn quantity-decrease" data-id="${cartItem.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${cartItem.quantity}</span>
                        <button class="quantity-btn quantity-increase" data-id="${cartItem.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="cart-item-remove" data-id="${cartItem.id}" title="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');

        // Attach event listeners
        this.attachCartListeners();
        this.updateSummary();
    },

    // Attach Cart Event Listeners
    attachCartListeners() {
        // Quantity decrease
        document.querySelectorAll('.quantity-decrease').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                const cartItem = this.items.find(item => item.id === itemId);
                if (cartItem) {
                    this.updateQuantity(itemId, cartItem.quantity - 1);
                }
            });
        });

        // Quantity increase
        document.querySelectorAll('.quantity-increase').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                const cartItem = this.items.find(item => item.id === itemId);
                if (cartItem) {
                    this.updateQuantity(itemId, cartItem.quantity + 1);
                }
            });
        });

        // Remove item
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const itemId = parseInt(btn.dataset.id);
                this.removeItem(itemId);
            });
        });
    },

    // Update Cart Summary
    updateSummary() {
        const subtotal = this.calculateSubtotal();
        const discount = this.calculateDiscount();
        const tax = this.calculateTax();
        const delivery = this.calculateDeliveryFee();
        const total = this.calculateTotal();

        // Update summary elements
        const subtotalEl = document.getElementById('cartSubtotal');
        const taxEl = document.getElementById('cartTax');
        const deliveryEl = document.getElementById('cartDelivery');
        const totalEl = document.getElementById('cartTotal');

        if (subtotalEl) subtotalEl.textContent = UI.formatCurrency(subtotal);
        if (taxEl) taxEl.textContent = UI.formatCurrency(tax);
        if (deliveryEl) {
            deliveryEl.textContent = delivery === 0 ? 'FREE' : UI.formatCurrency(delivery);
            if (delivery === 0) {
                deliveryEl.style.color = 'var(--success)';
            }
        }
        if (totalEl) totalEl.textContent = UI.formatCurrency(total);

        // Show applied coupon
        const couponInput = document.getElementById('couponInput');
        if (couponInput && this.appliedCoupon) {
            couponInput.value = this.appliedCoupon;
            couponInput.style.borderColor = 'var(--success)';
        }
    },

    // Update Cart Badge
    updateBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const itemCount = this.items.reduce((total, item) => total + item.quantity, 0);
            badge.textContent = itemCount;
            badge.style.display = itemCount > 0 ? 'block' : 'none';
        }
    },

    // Proceed to Checkout
    proceedToCheckout() {
        if (this.items.length === 0) {
            UI.showToast('Your cart is empty', 'warning');
            return;
        }

        // Close cart sidebar
        UI.toggleCartSidebar(false);
        
        // Show checkout modal
        if (window.OrderManager) {
            window.OrderManager.showCheckoutModal();
        }
    },

    // Get Cart Data
    getCartData() {
        return {
            items: this.items.map(cartItem => {
                const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
                return {
                    ...menuItem,
                    quantity: cartItem.quantity,
                    notes: cartItem.notes
                };
            }),
            subtotal: this.calculateSubtotal(),
            discount: this.calculateDiscount(),
            tax: this.calculateTax(),
            deliveryFee: this.calculateDeliveryFee(),
            total: this.calculateTotal(),
            appliedCoupon: this.appliedCoupon
        };
    },

    // LocalStorage Management
    saveCart() {
        localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify({
            items: this.items,
            appliedCoupon: this.appliedCoupon
        }));
    },

    loadCart() {
        const saved = localStorage.getItem(CONFIG.storageKeys.cart);
        if (saved) {
            const data = JSON.parse(saved);
            this.items = data.items || [];
            this.appliedCoupon = data.appliedCoupon || null;
        }
        this.updateBadge();
    }
};

// Make Cart available globally
window.Cart = Cart;
