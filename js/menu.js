// Menu Management System

const MenuManager = {
    currentCategory: 'all',
    currentSort: 'default',
    isVegOnly: false,
    searchQuery: '',
    displayedItems: CONFIG.itemsPerPage,
    favorites: [],
    recentlyViewed: [],

    // Initialize Menu
    init() {
        this.loadFavorites();
        this.loadRecentlyViewed();
        this.setupEventListeners();
        this.renderMenuItems();
    },

    // Setup Event Listeners
    setupEventListeners() {
        // Category tabs
        const categoryTabs = document.querySelectorAll('.category-tab');
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                const category = e.currentTarget.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Sort select
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortMenu(e.target.value);
            });
        }

        // Veg filter
        const vegFilter = document.getElementById('vegFilter');
        if (vegFilter) {
            vegFilter.addEventListener('click', () => {
                this.toggleVegFilter();
            });
        }

        // Search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', UI.debounce((e) => {
                this.searchMenu(e.target.value);
            }, CONFIG.searchDebounceTime));
        }

        // Load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', () => {
                this.loadMore();
            });
        }

        // Favorites button
        const favoritesBtn = document.getElementById('favoritesBtn');
        if (favoritesBtn) {
            favoritesBtn.addEventListener('click', () => {
                this.showFavorites();
            });
        }
    },

    // Get Filtered Items
    getFilteredItems() {
        let items = [...MENU_DATA];

        // Filter by category
        if (this.currentCategory !== 'all') {
            items = items.filter(item => item.category === this.currentCategory);
        }

        // Filter by veg only
        if (this.isVegOnly) {
            items = items.filter(item => item.isVeg);
        }

        // Filter by search query
        if (this.searchQuery) {
            const query = this.searchQuery.toLowerCase();
            items = items.filter(item => 
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query) ||
                item.ingredients.some(ing => ing.toLowerCase().includes(query))
            );
        }

        // Sort items
        switch (this.currentSort) {
            case 'price-low':
                items.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                items.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                items.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                items.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        return items;
    },

    // Render Menu Items
    renderMenuItems() {
        const menuGrid = document.getElementById('menuGrid');
        if (!menuGrid) return;

        const items = this.getFilteredItems();
        const itemsToShow = items.slice(0, this.displayedItems);

        if (itemsToShow.length === 0) {
            menuGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <i class="fas fa-search" style="font-size: 3rem; color: var(--gray-400); margin-bottom: 1rem;"></i>
                    <h3>No items found</h3>
                    <p style="color: var(--gray-600);">Try adjusting your filters or search query</p>
                </div>
            `;
            return;
        }

        menuGrid.innerHTML = itemsToShow.map(item => this.createMenuItemCard(item)).join('');

        // Show/hide load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.style.display = itemsToShow.length < items.length ? 'inline-flex' : 'none';
        }

        // Add click listeners to cards
        this.attachCardListeners();
    },

    // Create Menu Item Card
    createMenuItemCard(item) {
        const isFavorite = this.favorites.includes(item.id);
        const badges = item.badges.map(badge => 
            `<span class="food-card-badge">${badge}</span>`
        ).join('');

        return `
            <div class="food-card" data-id="${item.id}">
                ${badges}
                <img src="${item.image}" alt="${item.name}" class="food-card-image">
                <div class="food-card-body">
                    <h3 class="food-card-title">${item.name}</h3>
                    <p class="food-card-description">${item.description}</p>
                    <div class="food-card-rating">
                        <span class="stars">${UI.formatRating(item.rating)}</span>
                        <span>${item.rating}</span>
                    </div>
                    <div class="food-card-footer">
                        <span class="food-card-price">${UI.formatCurrency(item.price)}</span>
                        <div style="display: flex; gap: 0.5rem;">
                            <button class="icon-btn favorite-toggle" data-id="${item.id}" title="${isFavorite ? 'Remove from favorites' : 'Add to favorites'}">
                                <i class="fa${isFavorite ? 's' : 'r'} fa-heart"></i>
                            </button>
                            <button class="btn btn-primary btn-small add-to-cart" data-id="${item.id}">
                                <i class="fas fa-plus"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Attach Card Listeners
    attachCardListeners() {
        // Card click to show details
        document.querySelectorAll('.food-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking buttons
                if (e.target.closest('button')) return;
                
                const itemId = parseInt(card.dataset.id);
                this.showItemModal(itemId);
            });
        });

        // Add to cart buttons
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const itemId = parseInt(btn.dataset.id);
                if (window.Cart) {
                    window.Cart.addItem(itemId);
                }
            });
        });

        // Favorite toggles
        document.querySelectorAll('.favorite-toggle').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const itemId = parseInt(btn.dataset.id);
                this.toggleFavorite(itemId);
            });
        });
    },

    // Filter by Category
    filterByCategory(category) {
        this.currentCategory = category;
        this.displayedItems = CONFIG.itemsPerPage;

        // Update active tab
        document.querySelectorAll('.category-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.category === category);
        });

        this.renderMenuItems();
    },

    // Search Menu
    searchMenu(query) {
        this.searchQuery = query;
        this.displayedItems = CONFIG.itemsPerPage;
        this.renderMenuItems();
    },

    // Sort Menu
    sortMenu(sortType) {
        this.currentSort = sortType;
        this.renderMenuItems();
    },

    // Toggle Veg Filter
    toggleVegFilter() {
        this.isVegOnly = !this.isVegOnly;
        const vegFilter = document.getElementById('vegFilter');
        if (vegFilter) {
            vegFilter.classList.toggle('active', this.isVegOnly);
        }
        this.renderMenuItems();
        UI.showToast(
            this.isVegOnly ? 'Showing vegetarian items only' : 'Showing all items',
            'info'
        );
    },

    // Load More Items
    loadMore() {
        this.displayedItems += CONFIG.loadMoreIncrement;
        this.renderMenuItems();
    },

    // Show Item Modal with Details
    showItemModal(itemId) {
        const item = MENU_DATA.find(i => i.id === itemId);
        if (!item) return;

        // Add to recently viewed
        this.addToRecentlyViewed(itemId);

        const isFavorite = this.favorites.includes(itemId);
        const modalBody = document.getElementById('modalBody');
        
        if (modalBody) {
            modalBody.innerHTML = `
                <div class="item-detail">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 300px; object-fit: cover; border-radius: var(--radius-lg); margin-bottom: var(--space-lg);">
                    <div class="item-detail-header" style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-lg);">
                        <div>
                            <h2>${item.name}</h2>
                            <div class="food-card-rating" style="margin-top: var(--space-sm);">
                                <span class="stars">${UI.formatRating(item.rating)}</span>
                                <span>${item.rating} Rating</span>
                            </div>
                        </div>
                        <button class="icon-btn favorite-toggle-modal" data-id="${itemId}">
                            <i class="fa${isFavorite ? 's' : 'r'} fa-heart"></i>
                        </button>
                    </div>
                    <div class="item-badges" style="display: flex; gap: var(--space-sm); margin-bottom: var(--space-lg);">
                        ${item.badges.map(badge => `<span class="badge">${badge}</span>`).join('')}
                    </div>
                    <p style="color: var(--gray-600); margin-bottom: var(--space-lg);">${item.description}</p>
                    <div class="item-details-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-md); margin-bottom: var(--space-lg);">
                        <div style="text-align: center; padding: var(--space-md); background: var(--gray-50); border-radius: var(--radius-md);">
                            <i class="fas fa-fire" style="color: var(--primary); font-size: var(--fs-xl); margin-bottom: var(--space-sm);"></i>
                            <div style="font-weight: var(--fw-semibold);">${item.calories} cal</div>
                        </div>
                        <div style="text-align: center; padding: var(--space-md); background: var(--gray-50); border-radius: var(--radius-md);">
                            <i class="fas fa-clock" style="color: var(--primary); font-size: var(--fs-xl); margin-bottom: var(--space-sm);"></i>
                            <div style="font-weight: var(--fw-semibold);">${item.prepTime}</div>
                        </div>
                        <div style="text-align: center; padding: var(--space-md); background: var(--gray-50); border-radius: var(--radius-md);">
                            <i class="fas fa-utensils" style="color: var(--primary); font-size: var(--fs-xl); margin-bottom: var(--space-sm);"></i>
                            <div style="font-weight: var(--fw-semibold);">${item.servings} servings</div>
                        </div>
                    </div>
                    <div style="margin-bottom: var(--space-lg);">
                        <h3 style="margin-bottom: var(--space-md);">Ingredients</h3>
                        <div style="display: flex; flex-wrap: wrap; gap: var(--space-sm);">
                            ${item.ingredients.map(ing => `<span class="badge badge-success">${ing}</span>`).join('')}
                        </div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-lg); background: var(--gray-50); border-radius: var(--radius-lg);">
                        <span style="font-size: var(--fs-3xl); font-weight: var(--fw-bold); color: var(--primary);">${UI.formatCurrency(item.price)}</span>
                        <button class="btn btn-primary btn-large add-to-cart-modal" data-id="${itemId}">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            `;

            // Add event listener for add to cart in modal
            const addBtn = modalBody.querySelector('.add-to-cart-modal');
            if (addBtn) {
                addBtn.addEventListener('click', () => {
                    if (window.Cart) {
                        window.Cart.addItem(itemId);
                        UI.hideModal('itemModal');
                    }
                });
            }

            // Add event listener for favorite toggle in modal
            const favBtn = modalBody.querySelector('.favorite-toggle-modal');
            if (favBtn) {
                favBtn.addEventListener('click', () => {
                    this.toggleFavorite(itemId);
                    // Update the icon
                    const icon = favBtn.querySelector('i');
                    const newIsFavorite = this.favorites.includes(itemId);
                    icon.className = `fa${newIsFavorite ? 's' : 'r'} fa-heart`;
                });
            }
        }

        UI.showModal('itemModal');
    },

    // Toggle Favorite
    toggleFavorite(itemId) {
        const index = this.favorites.indexOf(itemId);
        if (index > -1) {
            this.favorites.splice(index, 1);
            UI.showToast('Removed from favorites', 'info');
        } else {
            this.favorites.push(itemId);
            UI.showToast('Added to favorites', 'success');
        }
        
        this.saveFavorites();
        this.updateFavoritesBadge();
        this.renderMenuItems();
    },

    // Show Favorites
    showFavorites() {
        if (this.favorites.length === 0) {
            UI.showToast('No favorite items yet', 'info');
            return;
        }

        UI.showToast(`You have ${this.favorites.length} favorite items`, 'info');
        // Could implement a favorites modal here
    },

    // Add to Recently Viewed
    addToRecentlyViewed(itemId) {
        // Remove if already exists
        this.recentlyViewed = this.recentlyViewed.filter(id => id !== itemId);
        // Add to beginning
        this.recentlyViewed.unshift(itemId);
        // Keep only last 10
        this.recentlyViewed = this.recentlyViewed.slice(0, 10);
        
        this.saveRecentlyViewed();
    },

    // LocalStorage Management
    loadFavorites() {
        const saved = localStorage.getItem(CONFIG.storageKeys.favorites);
        this.favorites = saved ? JSON.parse(saved) : [];
        this.updateFavoritesBadge();
    },

    saveFavorites() {
        localStorage.setItem(CONFIG.storageKeys.favorites, JSON.stringify(this.favorites));
    },

    loadRecentlyViewed() {
        const saved = localStorage.getItem(CONFIG.storageKeys.recentlyViewed);
        this.recentlyViewed = saved ? JSON.parse(saved) : [];
    },

    saveRecentlyViewed() {
        localStorage.setItem(CONFIG.storageKeys.recentlyViewed, JSON.stringify(this.recentlyViewed));
    },

    updateFavoritesBadge() {
        const badge = document.getElementById('favoritesBadge');
        if (badge) {
            badge.textContent = this.favorites.length;
            badge.style.display = this.favorites.length > 0 ? 'block' : 'none';
        }
    }
};

// Make MenuManager available globally
window.MenuManager = MenuManager;
