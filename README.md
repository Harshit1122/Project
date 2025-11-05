# 🍕 PinkBite - Premium Food Delivery Website

A fully-featured, modern food delivery website with advanced functionality and beautiful UI.

## ✨ Features Implemented

### 🎨 **Design & UI**
- **Professional Color Scheme**: Pink (#E91E63), Purple (#9C27B0), and Gold (#FFD54F)
- **Glassmorphism Effects**: Modern glass-like UI components
- **Smooth Animations**: Fade, slide, float, pulse, and more
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on all screen sizes
- **Custom Scrollbar**: Themed scrollbar matching brand colors

### 🍽️ **Menu System**
- **23 Menu Items** across 4 categories (Starters, Main Course, Desserts, Beverages)
- **Live Search**: Real-time filtering with debounced input
- **Category Filters**: Quick filtering by food type
- **Sort Options**: By price (low/high), rating, or name
- **Veg Filter**: Show only vegetarian items
- **Detailed Modal**: Click any item for full details, ingredients, calories
- **Badges**: Bestseller, New, Spicy, Veg indicators
- **Favorites System**: Save favorite items with localStorage persistence
- **Recently Viewed**: Track items you've looked at
- **Load More**: Pagination for better performance

### 🛒 **Shopping Cart**
- **Add/Remove Items**: Full cart management
- **Quantity Controls**: Increase/decrease with +/- buttons
- **Real-time Calculations**: Subtotal, tax (5%), delivery fee (₹40)
- **LocalStorage Persistence**: Cart survives page reload
- **Coupon System**: 5 working coupon codes
  - `FIRST30`: 30% off on orders above ₹500
  - `BOGO`: Buy 1 Get 1 on beverages
  - `WELCOME20`: 20% off on orders above ₹300
  - `FLAT100`: ₹100 off on orders above ₹600
  - `SAVE50`: ₹50 off on orders above ₹400
- **Free Delivery**: On orders above ₹500
- **Cart Sidebar**: Smooth slide-in animation

### 📦 **Checkout & Orders**
- **Comprehensive Form**: Delivery details, payment method, special instructions
- **Form Validation**: Inline error messages for all fields
- **Payment Options**: Card, UPI, Wallet, Cash on Delivery
- **Delivery Slots**: ASAP, 1 hour, 2 hours, scheduled
- **Order Summary**: Complete breakdown before placing order
- **Order History**: Saved in localStorage
- **Order Confirmation**: Unique order ID and estimated delivery time

### 🎯 **Interactive Features**
- **Toast Notifications**: Success, error, warning, info messages
- **Animated Counters**: Stats animate on scroll
- **Smooth Scrolling**: Navigate sections smoothly
- **Scroll Reveal**: Elements fade in as you scroll
- **Theme Toggle**: Switch between light/dark mode
- **Search Bar**: Expandable search with close button
- **Modal System**: Item details and checkout modals
- **Overlay**: Dark overlay for modals and sidebars
- **Loading Screen**: Animated loading on page load

### 💻 **Technical Features**
- **Modular Architecture**: Separate files for config, data, UI, menu, cart, orders
- **LocalStorage**: Persistent cart, favorites, orders, theme
- **Event Delegation**: Efficient event handling
- **Debounced Search**: Optimized search performance
- **Form Validation**: Email, phone, name, address validation
- **Error Handling**: Global error catching
- **Keyboard Shortcuts**: ESC to close, Ctrl+K for search
- **Debug Tools**: Built-in debugging helpers

## 📁 Project Structure

```
Project/
├── index.html                 # Main HTML file
├── css/
│   ├── variables.css         # Design tokens & CSS variables
│   ├── base.css              # Reset & typography
│   ├── components.css        # Reusable components
│   ├── layout.css            # Page sections
│   └── animations.css        # Keyframe animations
├── js/
│   ├── config.js             # App configuration
│   ├── data.js               # Menu items data
│   ├── ui.js                 # UI utilities
│   ├── menu.js               # Menu management
│   ├── cart.js               # Cart operations
│   ├── orders.js             # Order processing
│   └── app.js                # Main initialization
└── assets/                   # Images (placeholder URLs used)
```

## 🚀 How to Use

1. **Open** `index.html` in a modern browser
2. **Browse** the menu by category
3. **Search** for items using the search bar
4. **Add** items to cart
5. **Apply** coupon codes for discounts
6. **Checkout** and place your order

## 🎮 Debug Console

Open browser console and use:
```javascript
window.PinkBite.debug.clearCart()       // Clear cart
window.PinkBite.debug.clearOrders()     // Clear order history
window.PinkBite.debug.clearFavorites()  // Clear favorites
window.PinkBite.debug.clearAll()        // Clear all data & reload
window.PinkBite.debug.showOrderHistory() // View orders
```

## 💳 Test Coupon Codes

- `FIRST30` - 30% OFF (min order ₹500)
- `BOGO` - Buy 1 Get 1 on beverages
- `WELCOME20` - 20% OFF (min order ₹300)
- `FLAT100` - ₹100 OFF (min order ₹600)
- `SAVE50` - ₹50 OFF (min order ₹400)

## 🎨 Color Palette

- **Primary**: #E91E63 (Pink)
- **Secondary**: #9C27B0 (Purple)
- **Accent**: #FFD54F (Gold)
- **Success**: #4CAF50 (Green)
- **Error**: #F44336 (Red)

## ✅ All Features Working

✓ Menu filtering and sorting  
✓ Live search functionality  
✓ Cart add/remove/update  
✓ Coupon code system  
✓ Checkout process  
✓ Form validation  
✓ LocalStorage persistence  
✓ Toast notifications  
✓ Modal system  
✓ Theme toggle  
✓ Smooth animations  
✓ Responsive design  
✓ Favorites system  
✓ Order history  

---

**Made with ❤️ for PinkBite**  
*Premium Food Delivery Experience*
