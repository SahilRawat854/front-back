# SpinGo Bike Rental Backend

A Spring Boot backend application for the SpinGo bike rental platform with MySQL database integration.

## Features

- **User Management**: Support for multiple user roles (Admin, Customer, Individual Owner, Rental Business, Delivery Partner)
- **Bike Management**: CRUD operations for bikes with filtering capabilities
- **Authentication**: JWT-based authentication and authorization
- **Database**: MySQL integration with JPA/Hibernate
- **Dummy Data**: Pre-populated with sample users and bikes

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Setup Instructions

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE bike_rental_db;
```

2. Update the database credentials in `application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Application Setup

1. Navigate to the backend directory:
```bash
cd "new backend"
```

2. Install dependencies:
```bash
mvn clean install
```

3. Run the application:
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8082`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Bikes
- `GET /api/bikes` - Get all bikes
- `GET /api/bikes/{id}` - Get bike by ID
- `GET /api/bikes/search` - Search bikes with filters
- `POST /api/bikes` - Create new bike
- `PUT /api/bikes/{id}` - Update bike
- `DELETE /api/bikes/{id}` - Delete bike

## Dummy Data

The application comes with pre-populated dummy data:

### Users
- **Admin**: admin@spingo.com / password
- **Customer**: customer@spingo.com / password
- **Individual Owner**: owner@spingo.com / password
- **Rental Business**: business@spingo.com / password
- **Delivery Partner**: delivery@spingo.com / password

### Bikes
- 12 different bikes across various makes (Honda, Yamaha, Kawasaki, Ducati, BMW, KTM, Suzuki, Royal Enfield, Harley-Davidson, Aprilia)
- Different types: Sport, Cruiser, Touring, Standard
- Available in multiple cities: Mumbai, Delhi, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Ahmedabad

## API Usage Examples

### Login
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@spingo.com",
    "password": "password",
    "role": "admin"
  }'
```

### Get All Bikes
```bash
curl -X GET http://localhost:8082/api/bikes
```

### Search Bikes by City
```bash
curl -X GET "http://localhost:8082/api/bikes/search?city=Mumbai"
```

### Search Bikes by Type
```bash
curl -X GET "http://localhost:8082/api/bikes/search?type=SPORT"
```

## Database Schema

### Users Table
- id (Primary Key)
- name
- email (Unique)
- phone
- password (Encrypted)
- role (Enum: ADMIN, CUSTOMER, INDIVIDUAL_OWNER, RENTAL_BUSINESS, DELIVERY_PARTNER)
- address
- is_active
- created_at
- updated_at

### Bikes Table
- id (Primary Key)
- make
- model
- year
- type (Enum: SPORT, CRUISER, TOURING, STANDARD)
- city
- base_price_hourly
- base_price_daily
- base_price_monthly
- description
- status (Enum: AVAILABLE, RENTED, MAINTENANCE, OUT_OF_SERVICE)
- image_url
- is_active
- created_at
- updated_at

### Bookings Table
- id (Primary Key)
- user_id (Foreign Key)
- bike_id (Foreign Key)
- pickup_date
- dropoff_date
- actual_pickup_date
- actual_dropoff_date
- total_amount
- status (Enum: PENDING, CONFIRMED, ACTIVE, COMPLETED, CANCELLED)
- notes
- created_at
- updated_at

## Security

- JWT-based authentication
- Password encryption using BCrypt
- CORS enabled for frontend integration
- Role-based access control

## Development

The application uses:
- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- MySQL Connector
- JWT (jjwt)
- Maven for dependency management

## Frontend Integration

The backend is designed to work with the existing frontend application. Update the frontend's API base URL to `http://localhost:8082/api` to connect to this backend.

## Troubleshooting

1. **Database Connection Issues**: Ensure MySQL is running and credentials are correct
2. **Port Conflicts**: Change the server port in `application.properties` if 8082 is occupied
3. **JWT Issues**: Check if the JWT secret is properly configured
4. **CORS Issues**: Verify CORS configuration matches your frontend URL
