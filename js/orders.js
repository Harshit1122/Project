// Order Processing & Management

const OrderManager = {
    orders: [],

    // Initialize
    init() {
        this.loadOrders();
        this.setupEventListeners();
    },

    // Setup Event Listeners
    setupEventListeners() {
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) {
            checkoutForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.processOrder(checkoutForm);
            });
        }
    },

    // Show Checkout Modal
    showCheckoutModal() {
        if (!window.Cart || Cart.items.length === 0) {
            UI.showToast('Your cart is empty', 'warning');
            return;
        }

        // Populate checkout summary
        this.populateCheckoutSummary();
        
        // Show modal
        UI.showModal('checkoutModal');
    },

    // Populate Checkout Summary
    populateCheckoutSummary() {
        const summaryDiv = document.getElementById('checkoutSummary');
        if (!summaryDiv) return;

        const cartData = Cart.getCartData();

        summaryDiv.innerHTML = `
            <div class="checkout-items" style="max-height: 200px; overflow-y: auto; margin-bottom: var(--space-lg);">
                ${cartData.items.map(item => `
                    <div style="display: flex; justify-content: space-between; padding: var(--space-sm) 0; border-bottom: 1px solid var(--gray-100);">
                        <div>
                            <strong>${item.name}</strong> × ${item.quantity}
                            ${item.notes ? `<div style="font-size: var(--fs-sm); color: var(--gray-600);">Note: ${item.notes}</div>` : ''}
                        </div>
                        <div>${UI.formatCurrency(item.price * item.quantity)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="summary-row">
                <span>Subtotal</span>
                <span>${UI.formatCurrency(cartData.subtotal)}</span>
            </div>
            ${cartData.discount > 0 ? `
                <div class="summary-row" style="color: var(--success);">
                    <span>Discount ${cartData.appliedCoupon ? `(${cartData.appliedCoupon})` : ''}</span>
                    <span>-${UI.formatCurrency(cartData.discount)}</span>
                </div>
            ` : ''}
            <div class="summary-row">
                <span>Tax (5%)</span>
                <span>${UI.formatCurrency(cartData.tax)}</span>
            </div>
            <div class="summary-row">
                <span>Delivery Fee</span>
                <span style="${cartData.deliveryFee === 0 ? 'color: var(--success);' : ''}">${cartData.deliveryFee === 0 ? 'FREE' : UI.formatCurrency(cartData.deliveryFee)}</span>
            </div>
            <div class="summary-row total" style="margin-top: var(--space-md); padding-top: var(--space-md); border-top: 2px solid var(--gray-200);">
                <span>Total Amount</span>
                <span>${UI.formatCurrency(cartData.total)}</span>
            </div>
        `;
    },

    // Process Order
    processOrder(form) {
        // Validate form
        if (!UI.validateForm('checkoutForm')) {
            UI.showToast('Please fill all required fields correctly', 'error');
            return;
        }

        // Get form data
        const formData = new FormData(form);
        const orderData = {
            id: this.generateOrderId(),
            date: new Date().toISOString(),
            status: 'pending',
            customer: {
                fullName: formData.get('fullName'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                tableNumber: formData.get('tableNumber') || null
            },
            delivery: {
                time: formData.get('deliveryTime'),
                fee: Cart.calculateDeliveryFee()
            },
            payment: {
                method: formData.get('payment'),
                status: 'pending'
            },
            items: Cart.items.map(cartItem => {
                const menuItem = MENU_DATA.find(item => item.id === cartItem.id);
                return {
                    id: cartItem.id,
                    name: menuItem.name,
                    price: menuItem.price,
                    quantity: cartItem.quantity,
                    notes: cartItem.notes
                };
            }),
            pricing: {
                subtotal: Cart.calculateSubtotal(),
                discount: Cart.calculateDiscount(),
                tax: Cart.calculateTax(),
                deliveryFee: Cart.calculateDeliveryFee(),
                total: Cart.calculateTotal()
            },
            coupon: Cart.appliedCoupon,
            instructions: formData.get('instructions') || ''
        };

        // Save order
        this.orders.push(orderData);
        this.saveOrders();

        // Show confirmation
        this.showOrderConfirmation(orderData);

        // Clear cart
        Cart.items = [];
        Cart.appliedCoupon = null;
        Cart.saveCart();
        Cart.render();
        Cart.updateBadge();

        // Close modal
        UI.hideModal('checkoutModal');

        // Reset form
        form.reset();
    },

    // Generate Order ID
    generateOrderId() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 1000);
        return `PB${timestamp}${random}`;
    },

    // Show Order Confirmation
    showOrderConfirmation(order) {
        const estimatedTime = this.getEstimatedDeliveryTime(order.delivery.time);
        
        UI.showToast('Order placed successfully!', 'success');

        // Show detailed confirmation (could be a modal)
        setTimeout(() => {
            alert(`
🎉 Order Confirmed! 🎉

Order ID: ${order.id}
Total: ${UI.formatCurrency(order.pricing.total)}
Payment: ${order.payment.method.toUpperCase()}

${order.delivery.time === 'asap' ? 
    `Estimated Delivery: ${estimatedTime} minutes` : 
    `Delivery Time: ${order.delivery.time}`
}

Thank you for ordering from PinkBite!
We'll notify you when your order is ready.
            `);
        }, 500);
    },

    // Get Estimated Delivery Time
    getEstimatedDeliveryTime(deliveryTime) {
        const slot = CONFIG.deliverySlots.find(s => s.value === deliveryTime);
        return slot ? slot.time : 30;
    },

    // Load Orders from LocalStorage
    loadOrders() {
        const saved = localStorage.getItem(CONFIG.storageKeys.orders);
        this.orders = saved ? JSON.parse(saved) : [];
    },

    // Save Orders to LocalStorage
    saveOrders() {
        localStorage.setItem(CONFIG.storageKeys.orders, JSON.stringify(this.orders));
    },

    // Get Order History
    getOrderHistory() {
        return this.orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    },

    // Get Order by ID
    getOrderById(orderId) {
        return this.orders.find(order => order.id === orderId);
    },

    // Update Order Status
    updateOrderStatus(orderId, status) {
        const order = this.getOrderById(orderId);
        if (order) {
            order.status = status;
            this.saveOrders();
            UI.showToast(`Order status updated to: ${status}`, 'info');
        }
    },

    // Show Order History (could be implemented in a modal)
    showOrderHistory() {
        const orders = this.getOrderHistory();
        
        if (orders.length === 0) {
            UI.showToast('No orders yet', 'info');
            return;
        }

        console.log('Order History:', orders);
        UI.showToast(`You have ${orders.length} orders`, 'info');
        
        // Could create a modal to display order history
    }
};

// Make OrderManager available globally
window.OrderManager = OrderManager;
