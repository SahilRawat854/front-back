// Authentication Manager
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        this.loadUserFromStorage();
        this.updateNavigation();
    }

    loadUserFromStorage() {
        const savedUser = localStorage.getItem('spinGoUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
        }
    }

    saveUserToStorage(user) {
        this.currentUser = user;
        localStorage.setItem('spinGoUser', JSON.stringify(user));
        this.updateNavigation();
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('spinGoUser');
        localStorage.removeItem('spinGoCart'); // Clear cart on logout
        this.updateNavigation();
        window.location.href = 'index.html';
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    getUserRole() {
        return this.currentUser ? this.currentUser.role : null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    updateNavigation() {
        // Update cart visibility
        const cartLink = document.querySelector('a[href="cart.html"]');
        if (cartLink) {
            if (this.isAuthenticated()) {
                cartLink.style.display = 'block';
                // Update cart count if user has items
                this.updateCartCount();
            } else {
                cartLink.style.display = 'none';
            }
        }

        // Update login/signup links
        const loginLink = document.querySelector('a[href="login.html"]');
        const signupLink = document.querySelector('a[href="signup.html"]');
        
        if (this.isAuthenticated()) {
            if (loginLink) loginLink.style.display = 'none';
            if (signupLink) signupLink.style.display = 'none';
            
            // Add user menu
            this.addUserMenu();
        } else {
            if (loginLink) loginLink.style.display = 'block';
            if (signupLink) signupLink.style.display = 'block';
            this.removeUserMenu();
        }
    }

    addUserMenu() {
        // Remove existing user menu if any
        this.removeUserMenu();
        
        const navbar = document.querySelector('.navbar-nav');
        if (navbar && this.currentUser) {
            const userMenu = document.createElement('li');
            userMenu.className = 'nav-item dropdown';
            userMenu.innerHTML = `
                <a class="nav-link dropdown-toggle" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                    <i class="fas fa-user me-1"></i> ${this.currentUser.name}
                </a>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="${this.getDashboardUrl()}">
                        <i class="fas fa-tachometer-alt me-2"></i>Dashboard
                    </a></li>
                    <li><a class="dropdown-item" href="cart.html">
                        <i class="fas fa-shopping-cart me-2"></i>Cart
                    </a></li>
                    <li><a class="dropdown-item" href="documents.html">
                        <i class="fas fa-file-upload me-2"></i>Documents
                    </a></li>
                    <li><hr class="dropdown-divider"></li>
                    <li><a class="dropdown-item" href="#" onclick="authManager.logout()">
                        <i class="fas fa-sign-out-alt me-2"></i>Logout
                    </a></li>
                </ul>
            `;
            navbar.appendChild(userMenu);
        }
    }

    removeUserMenu() {
        const userMenu = document.querySelector('.nav-item.dropdown');
        if (userMenu) {
            userMenu.remove();
        }
    }

    getDashboardUrl() {
        if (!this.currentUser) return 'dashboard.html';
        
        const role = this.currentUser.role;
        switch (role) {
            case 'admin':
                return 'admin-dashboard.html';
            case 'individual-owner':
                return 'individual-owner-dashboard.html';
            case 'rental-business':
                return 'rental-business-dashboard.html';
            case 'delivery-partner':
                return 'delivery-dashboard.html';
            case 'customer':
            default:
                return 'dashboard.html';
        }
    }

    updateCartCount() {
        const cartLink = document.querySelector('a[href="cart.html"]');
        if (cartLink) {
            const savedCart = localStorage.getItem('spinGoCart');
            if (savedCart) {
                const cartItems = JSON.parse(savedCart);
                const count = cartItems.length;
                
                // Remove existing badge
                const existingBadge = cartLink.querySelector('.badge');
                if (existingBadge) {
                    existingBadge.remove();
                }
                
                // Add new badge if there are items
                if (count > 0) {
                    cartLink.innerHTML += ` <span class="badge bg-danger">${count}</span>`;
                }
            }
        }
    }

    // Method to simulate login for different roles
    loginUser(email, password, role) {
        // In a real application, this would make an API call
        const users = {
            'admin@spingo.com': { name: 'Admin User', role: 'admin', email: 'admin@spingo.com' },
            'owner@spingo.com': { name: 'John Owner', role: 'individual-owner', email: 'owner@spingo.com' },
            'business@spingo.com': { name: 'Business Owner', role: 'rental-business', email: 'business@spingo.com' },
            'delivery@spingo.com': { name: 'Delivery Partner', role: 'delivery-partner', email: 'delivery@spingo.com' },
            'customer@spingo.com': { name: 'Customer User', role: 'customer', email: 'customer@spingo.com' }
        };

        const user = users[email];
        if (user && user.role === role) {
            this.saveUserToStorage(user);
            return { success: true, user: user };
        }
        
        return { success: false, message: 'Invalid credentials' };
    }
}

// Initialize auth manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.authManager = new AuthManager();
});
