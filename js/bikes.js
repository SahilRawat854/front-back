// Bikes page functionality
class BikesManager {
    constructor() {
        this.allBikes = [];
        this.filteredBikes = [];
        this.init();
    }

    init() {
        this.loadBikes();
        this.setupEventListeners();
    }

    async loadBikes() {
        const bikesGrid = document.getElementById('bikesGrid');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const noResults = document.getElementById('noResults');

        try {
            loadingSpinner.style.display = 'block';
            bikesGrid.innerHTML = '';
            noResults.style.display = 'none';

            if (window.app && window.app.isConnected) {
                // Try to load from API
                const response = await fetch(`${window.app.apiBaseUrl}/bikes`);
                if (response.ok) {
                    this.allBikes = await response.json();
                } else {
                    this.allBikes = this.getMockBikes();
                }
            } else {
                this.allBikes = this.getMockBikes();
            }

            this.filteredBikes = [...this.allBikes];
            this.renderBikes();

        } catch (error) {
            console.log('Failed to load bikes from API, using mock data:', error.message);
            this.allBikes = this.getMockBikes();
            this.filteredBikes = [...this.allBikes];
            this.renderBikes();
        } finally {
            loadingSpinner.style.display = 'none';
        }
    }

    getMockBikes() {
        return [
            {
                id: 1,
                make: 'Honda',
                model: 'CBR600RR',
                year: 2023,
                type: 'SPORT',
                basePriceHourly: 2075,
                basePriceDaily: 12450,
                basePriceMonthly: 249000,
                description: 'High-performance sports bike perfect for city rides',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop&crop=center'
            },
            {
                id: 2,
                make: 'Yamaha',
                model: 'MT-07',
                year: 2023,
                type: 'STANDARD',
                basePriceHourly: 1660,
                basePriceDaily: 9960,
                basePriceMonthly: 207500,
                description: 'Naked bike with excellent handling and comfort',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&h=300&fit=crop&crop=center'
            },
            {
                id: 3,
                make: 'Kawasaki',
                model: 'Ninja 650',
                year: 2023,
                type: 'SPORT',
                basePriceHourly: 1826,
                basePriceDaily: 10790,
                basePriceMonthly: 224100,
                description: 'Sport touring bike ideal for longer rides',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop&crop=center'
            },
            {
                id: 4,
                make: 'Honda',
                model: 'Shadow',
                year: 2023,
                type: 'CRUISER',
                basePriceHourly: 1494,
                basePriceDaily: 8300,
                basePriceMonthly: 166000,
                description: 'Classic cruiser for comfortable long rides',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500&h=300&fit=crop&crop=center'
            },
            {
                id: 5,
                make: 'Suzuki',
                model: 'GSX-R750',
                year: 2023,
                type: 'SPORT',
                basePriceHourly: 30,
                basePriceDaily: 180,
                basePriceMonthly: 3500,
                description: 'Track-ready sport bike with advanced technology',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500&h=300&fit=crop&crop=center'
            },
            {
                id: 6,
                make: 'Yamaha',
                model: 'FJR1300',
                year: 2023,
                type: 'TOURING',
                basePriceHourly: 28,
                basePriceDaily: 160,
                basePriceMonthly: 3200,
                description: 'Premium touring bike for long-distance comfort',
                status: { displayName: 'Available' },
                imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop&crop=center'
            }
        ];
    }

    renderBikes() {
        const bikesGrid = document.getElementById('bikesGrid');
        const noResults = document.getElementById('noResults');

        if (this.filteredBikes.length === 0) {
            bikesGrid.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';
        bikesGrid.innerHTML = '';

        this.filteredBikes.forEach(bike => {
            const bikeCard = this.createBikeCard(bike);
            bikesGrid.appendChild(bikeCard);
        });
    }

    createBikeCard(bike) {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 mb-4';

        const statusClass = bike.status.displayName === 'Available' ? 'bg-success' : 'bg-warning';
        const typeDisplay = this.getTypeDisplayName(bike.type);

        col.innerHTML = `
            <div class="card bike-card h-100" data-bike-id="${bike.id}">
                <img src="https://via.placeholder.com/400x250/007bff/ffffff?text=${bike.make}+${bike.model}" 
                     class="card-img-top" alt="${bike.make} ${bike.model}" style="height: 250px; object-fit: cover;">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title">${bike.year} ${bike.make} ${bike.model}</h5>
                        <span class="badge ${statusClass} status-badge">${bike.status.displayName}</span>
                    </div>
                    <p class="text-muted small mb-2">
                        <i class="fas fa-tag"></i> ${typeDisplay}
                    </p>
                    <p class="card-text text-muted">${bike.description}</p>
                    <div class="row text-center mb-3">
                        <div class="col-4">
                            <small class="text-muted">Hourly</small>
                            <div class="fw-bold text-primary">₹${bike.basePriceHourly.toLocaleString()}</div>
                        </div>
                        <div class="col-4">
                            <small class="text-muted">Daily</small>
                            <div class="fw-bold text-primary">₹${bike.basePriceDaily.toLocaleString()}</div>
                        </div>
                        <div class="col-4">
                            <small class="text-muted">Monthly</small>
                            <div class="fw-bold text-primary">₹${bike.basePriceMonthly.toLocaleString()}</div>
                        </div>
                    </div>
                    <div class="text-center mt-3" id="totalPrice-${bike.id}" style="display: none;">
                        <small class="text-muted">Total for selected duration</small>
                        <div class="fw-bold text-success total-price">₹0</div>
                    </div>
                </div>
                <div class="card-footer bg-white border-0">
                    <div class="d-grid gap-2">
                        <button class="btn btn-primary" onclick="bikesManager.viewBikeDetails(${bike.id})">
                            <i class="fas fa-eye"></i> View Details
                        </button>
                        <div class="row g-2">
                            <div class="col-6">
                                <button class="btn btn-outline-primary w-100" onclick="bikesManager.rentBike(${bike.id})">
                                    <i class="fas fa-calendar-plus"></i> Rent Now
                                </button>
                            </div>
                            <div class="col-6">
                                <button class="btn btn-outline-success w-100" onclick="bikesManager.addToCart(${bike.id})">
                                    <i class="fas fa-cart-plus"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return col;
    }

    getTypeDisplayName(type) {
        const typeMap = {
            'SPORT': 'Sport',
            'CRUISER': 'Cruiser',
            'TOURING': 'Touring',
            'STANDARD': 'Standard'
        };
        return typeMap[type] || type;
    }

    filterBikes() {
        const makeFilter = document.getElementById('makeFilter').value;
        const typeFilter = document.getElementById('typeFilter').value;
        const priceFilter = document.getElementById('priceFilter').value;

        this.filteredBikes = this.allBikes.filter(bike => {
            const matchesMake = !makeFilter || bike.make === makeFilter;
            const matchesType = !typeFilter || bike.type === typeFilter;
            const matchesPrice = !priceFilter || bike.basePriceHourly <= parseInt(priceFilter);

            return matchesMake && matchesType && matchesPrice;
        });

        this.renderBikes();
    }

    viewBikeDetails(bikeId) {
        if (window.app && window.app.isConnected) {
            window.location.href = `bike-details.html?id=${bikeId}`;
        } else {
            window.app?.showAlert('Backend is not connected. Please check the API connection.', 'warning');
        }
    }

    rentBike(bikeId) {
        if (window.authManager && window.authManager.isAuthenticated()) {
            // Get booking details from the form
            const bookingDate = document.getElementById('bookingDate').value;
            const pickupTime = document.getElementById('pickupTime').value;
            const dropTime = document.getElementById('dropTime').value;
            
            if (!bookingDate || !pickupTime || !dropTime) {
                this.showAlert('Please select booking date, pickup time, and drop time', 'warning');
                return;
            }
            
            // Calculate duration
            const pickupDateTime = new Date(`${bookingDate}T${pickupTime}`);
            const dropDateTime = new Date(`${bookingDate}T${dropTime}`);
            if (dropDateTime <= pickupDateTime) {
                dropDateTime.setDate(dropDateTime.getDate() + 1);
            }
            const hours = Math.ceil((dropDateTime - pickupDateTime) / (1000 * 60 * 60));
            
            // Store booking details in session storage
            const bookingDetails = {
                bikeId: bikeId,
                date: bookingDate,
                pickupTime: pickupTime,
                dropTime: dropTime,
                duration: hours
            };
            sessionStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
            
            window.location.href = `booking.html?id=${bikeId}`;
        } else {
            this.showAlert('Please login to rent a bike.', 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        }
    }

    addToCart(bikeId) {
        // Check if user is authenticated
        if (!window.authManager || !window.authManager.isAuthenticated()) {
            this.showAlert('Please login to add items to cart', 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            return;
        }

        // Find the bike in the current list
        const bike = this.allBikes.find(b => b.id === bikeId);
        if (!bike) {
            this.showAlert('Bike not found', 'danger');
            return;
        }

        // Create cart item
        const cartItem = {
            id: bike.id,
            name: `${bike.year} ${bike.make} ${bike.model}`,
            image: bike.imageUrl || 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop&crop=center',
            price: bike.basePriceHourly,
            duration: 4, // Default 4 hours
            quantity: 1,
            totalPrice: bike.basePriceHourly * 4,
            features: [bike.type, 'Premium', 'Well Maintained']
        };

        // Get existing cart items
        let cartItems = [];
        const savedCart = localStorage.getItem('spinGoCart');
        if (savedCart) {
            cartItems = JSON.parse(savedCart);
        }

        // Check if bike already exists in cart
        const existingItem = cartItems.find(item => item.id === bikeId);
        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.totalPrice = existingItem.price * existingItem.duration * existingItem.quantity;
        } else {
            cartItems.push(cartItem);
        }

        // Save to localStorage
        localStorage.setItem('spinGoCart', JSON.stringify(cartItems));

        // Show success message
        this.showAlert(`${bike.make} ${bike.model} added to cart!`, 'success');

        // Update cart count in navigation (if exists)
        this.updateCartCount(cartItems.length);
    }

    updateCartCount(count) {
        // Update cart count in navigation
        const cartLink = document.querySelector('a[href="cart.html"]');
        if (cartLink) {
            const existingBadge = cartLink.querySelector('.badge');
            if (existingBadge) {
                existingBadge.textContent = count;
            } else if (count > 0) {
                cartLink.innerHTML += ` <span class="badge bg-danger">${count}</span>`;
            }
        }
    }

    showAlert(message, type) {
        // Create alert element
        const alertContainer = document.createElement('div');
        alertContainer.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show position-fixed" 
                 style="top: 80px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        
        document.body.appendChild(alertContainer);
        
        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            const alert = bootstrap.Alert.getInstance(alertContainer.firstElementChild);
            if (alert) alert.close();
        }, 3000);
    }

    setupEventListeners() {
        // Auto-filter when dropdowns change
        document.getElementById('makeFilter')?.addEventListener('change', () => this.filterBikes());
        document.getElementById('typeFilter')?.addEventListener('change', () => this.filterBikes());
        
        // Date and time change listeners
        document.getElementById('bookingDate')?.addEventListener('change', () => this.calculateTimeAndUpdatePricing());
        document.getElementById('pickupTime')?.addEventListener('change', () => this.calculateTimeAndUpdatePricing());
        document.getElementById('dropTime')?.addEventListener('change', () => this.calculateTimeAndUpdatePricing());
        
        // Set minimum date to today
        this.setMinDate();
    }

    setMinDate() {
        const dateInput = document.getElementById('bookingDate');
        if (dateInput) {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            dateInput.min = tomorrow.toISOString().split('T')[0];
        }
    }

    calculateTimeAndUpdatePricing() {
        const pickupTime = document.getElementById('pickupTime').value;
        const dropTime = document.getElementById('dropTime').value;
        const bookingDate = document.getElementById('bookingDate').value;
        
        if (!pickupTime || !dropTime || !bookingDate) {
            this.hideTimeCalculation();
            return;
        }

        // Calculate time difference
        const pickupDateTime = new Date(`${bookingDate}T${pickupTime}`);
        const dropDateTime = new Date(`${bookingDate}T${dropTime}`);
        
        // Handle overnight rentals
        if (dropDateTime <= pickupDateTime) {
            dropDateTime.setDate(dropDateTime.getDate() + 1);
        }
        
        const timeDiffMs = dropDateTime - pickupDateTime;
        const hours = Math.ceil(timeDiffMs / (1000 * 60 * 60));
        
        this.displayTimeCalculation(hours, pickupTime, dropTime);
        this.updateBikePricing(hours);
    }

    displayTimeCalculation(hours, pickupTime, dropTime) {
        const timeCalculation = document.getElementById('timeCalculation');
        const calculatedTime = document.getElementById('calculatedTime');
        const durationBadge = document.getElementById('durationBadge');
        
        if (timeCalculation && calculatedTime && durationBadge) {
            calculatedTime.textContent = `From ${pickupTime} to ${dropTime} - Total rental duration`;
            durationBadge.textContent = `${hours} hour${hours > 1 ? 's' : ''}`;
            timeCalculation.style.display = 'block';
        }
    }

    hideTimeCalculation() {
        const timeCalculation = document.getElementById('timeCalculation');
        if (timeCalculation) {
            timeCalculation.style.display = 'none';
        }
    }

    updateBikePricing(hours) {
        // Update pricing for all displayed bikes based on calculated hours
        const bikeCards = document.querySelectorAll('.bike-card');
        bikeCards.forEach(card => {
            const bikeId = parseInt(card.dataset.bikeId);
            const bike = this.allBikes.find(b => b.id === bikeId);
            
            if (bike) {
                const totalPrice = bike.basePriceHourly * hours;
                const priceElement = card.querySelector('.total-price');
                const totalPriceSection = document.getElementById(`totalPrice-${bikeId}`);
                
                if (priceElement && totalPriceSection) {
                    priceElement.textContent = `₹${totalPrice.toLocaleString()}`;
                    totalPriceSection.style.display = 'block';
                }
            }
        });
    }
}

// Initialize bikes manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.bikesManager = new BikesManager();
});
