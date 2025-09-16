# SpinGo Bike Rental Application - Setup Instructions

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- Modern web browser

### Backend Setup

1. **Database Setup**
   ```sql
   CREATE DATABASE bike_rental_db;
   CREATE USER 'root'@'localhost' IDENTIFIED BY 'root';
   GRANT ALL PRIVILEGES ON bike_rental_db.* TO 'root'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Run the Backend**
   ```bash
   cd src/main/java/com/spingo/bikerental
   mvn spring-boot:run
   ```
   Backend will start on `http://localhost:8080`

3. **Verify Backend**
   - Health Check: `http://localhost:8080/api/auth/health`
   - API Base: `http://localhost:8080/api`

### Frontend Setup

1. **Open Frontend**
   - Simply open `index.html` in your web browser
   - Or use a local server: `python -m http.server 8000`

2. **Access the Application**
   - Main page: `index.html`
   - Browse bikes: `bikes.html`
   - Login: `login.html`

## 🔐 Test Credentials

### Admin
- Email: `admin@spingo.com`
- Password: `admin123`
- Role: `ADMIN`

### Individual Owner
- Email: `mike@example.com`
- Password: `password123`
- Role: `INDIVIDUAL_OWNER`

### Rental Business
- Email: `sarah@example.com`
- Password: `password123`
- Role: `RENTAL_BUSINESS`

### Customer
- Email: `john@example.com`
- Password: `password123`
- Role: `CUSTOMER`

### Delivery Partner
- Email: `tom@example.com`
- Password: `password123`
- Role: `DELIVERY_PARTNER`

## 🛠️ Key Features Fixed

### ✅ Backend Improvements
- **Port Configuration**: Fixed frontend-backend port mismatch (8080)
- **Bike Ownership**: Added owner tracking to Bike entity
- **Security**: Public bike browsing now works without authentication
- **Dashboard Logic**: Fixed owner filtering in dashboards
- **Data Model**: Added daily/monthly pricing fields
- **Availability Check**: Added bike availability endpoint
- **Health Check**: Added API health monitoring

### ✅ Frontend Improvements
- **Authentication**: Consolidated duplicate auth managers
- **Data Mapping**: Fixed field name inconsistencies (brand vs make, etc.)
- **Role Mapping**: Updated role names to match backend
- **Error Handling**: Improved API error handling
- **Mock Data**: Updated mock data to match backend structure

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/bikes` - Browse all bikes
- `GET /api/bikes/available` - Browse available bikes
- `GET /api/bikes/{id}` - Get bike details
- `GET /api/bikes/filter` - Filter bikes
- `GET /api/auth/health` - Health check

### Authenticated Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/dashboard/{role}` - Role-based dashboards
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get bookings

## 🎯 Testing the Application

1. **Start Backend**: Run the Spring Boot application
2. **Open Frontend**: Open `index.html` in browser
3. **Browse Bikes**: Click "Browse Bikes" to see available bikes
4. **Login**: Use test credentials to login with different roles
5. **Test Features**: Try booking, cart, and dashboard features

## 🐛 Troubleshooting

### Backend Issues
- **Port 8080 in use**: Change port in `application.properties`
- **Database connection**: Verify MySQL is running and credentials are correct
- **JWT errors**: Check JWT secret in `application.properties`

### Frontend Issues
- **API not connecting**: Verify backend is running on port 8080
- **Login not working**: Check browser console for errors
- **Data not loading**: Verify API endpoints are accessible

## 📝 Development Notes

- Backend uses Spring Boot 3.2.0 with Java 17
- Frontend uses vanilla JavaScript with Bootstrap 5
- Database uses MySQL with JPA/Hibernate
- Authentication uses JWT tokens
- CORS is configured for local development

## 🚀 Next Steps

1. **Payment Integration**: Add Stripe/Razorpay
2. **Email Notifications**: Add booking confirmations
3. **File Upload**: Add document upload for verification
4. **Real-time Features**: Add live tracking
5. **Mobile App**: Develop React Native app

## 📞 Support

For issues or questions, check the console logs and verify all prerequisites are installed correctly.
