# Library Management System - Backend Integration Guide

## ✅ Frontend Integration Complete

The frontend has been successfully updated to work with the backend API. Here's what has been configured:

### 1. **API Service Configuration**
- **File**: `frontend/src/services/api.ts`
- **Base URL**: `http://localhost:8080/api`
- **Features**:
  - Automatic JWT token injection in request headers
  - Proper error handling with fallback to mock data
  - Axios-based HTTP client

### 2. **Authentication Integration**

#### Login Page (`frontend/src/pages/Login.tsx`)
```typescript
// Now uses backend API
POST /api/auth/login
{
  email: string;
  password: string;
}

Response:
{
  token: string;
  id: number;
  email: string;
  name: string;
  role: string;
}
```

#### Register Page (`frontend/src/pages/Register.tsx`)
```typescript
// Now uses backend API
POST /api/auth/register
{
  name: string;
  email: string;
  password: string;
}
```

### 3. **Dashboard Integration (`frontend/src/pages/Dashboard.tsx`)**

- **Fetch All Books**: `GET /api/books`
- **Search Books**: `GET /api/books/search?query=<searchTerm>`
- **Filter by Category**: `GET /api/books/genre/{genre}`

### 4. **Borrow Functionality (`frontend/src/components/BorrowModal.tsx`)**

```typescript
POST /api/loans/borrow
{
  bookId: number;
}
```

### 5. **Profile Page (`frontend/src/pages/Profile.tsx`)**

- **Get User Profile**: `GET /api/users/profile`
- **Get Active Loans**: Included in profile response
- **Return Book**: `POST /api/loans/{loanId}/return`

### 6. **Fallback Mechanism**

All API calls have fallback logic:
- If the backend is unavailable, the app falls back to mock data
- This allows testing the UI without a live backend

---

## 🔧 Backend Setup Requirements

### Prerequisites
1. **Java 17+** - Required to run Spring Boot application
2. **Maven 3.6+** - For building the project (or use included `mvnw`)
3. **MySQL 8.0+** - Database server
4. **Port 8080** - For backend API server

### Installation Steps

#### Step 1: Install Java
```bash
# Download from: https://www.oracle.com/java/technologies/downloads/
# Or use a package manager
# After installation, verify:
java -version
```

#### Step 2: Setup Database

**Option A: Using Docker Compose (Recommended)**
```bash
cd c:\Users\HP\.gemini\antigravity\scratch\library-system
docker-compose up -d
```

**Option B: Manual MySQL Setup**
```sql
-- Create database
CREATE DATABASE library_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (optional)
CREATE USER 'library_user'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON library_db.* TO 'library_user'@'localhost';
FLUSH PRIVILEGES;
```

#### Step 3: Configure Environment Variables

Create `.env` file in the backend directory or set system environment variables:

```properties
DB_URL=jdbc:mysql://localhost:3306/library_db?createDatabaseIfNotExist=true&serverTimezone=UTC
DB_USERNAME=root
DB_PASSWORD=root
JWT_SECRET=thisismysecretkeyformylocaldevdeployment123456789
FRONTEND_URL=http://localhost:5173
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
JWT_EXPIRATION=86400000
```

#### Step 4: Build Backend
```bash
cd c:\Users\HP\.gemini\antigravity\scratch\library-system\backend
mvnw.cmd clean package -DskipTests
# or
./mvnw clean package -DskipTests
```

#### Step 5: Run Backend
```bash
cd c:\Users\HP\.gemini\antigravity\scratch\library-system\backend

# Option A: Using Maven
mvnw.cmd spring-boot:run

# Option B: Using JAR file (after build)
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

---

## 📱 Frontend Setup (Already Running)

The frontend is running on: **http://localhost:5176**

To restart if needed:
```bash
cd c:\Users\HP\.gemini\antigravity\scratch\library-system\frontend
npm run dev
```

---

## 🧪 Testing the Integration

### 1. Register a New Account
- Navigate to: http://localhost:5176/register
- Fill in details and submit
- Check backend logs for registration request

### 2. Login
- Use registered credentials
- Verify JWT token is stored in localStorage
- Should be redirected to dashboard

### 3. Browse Books
- Dashboard should display books from API
- Try search and category filtering
- Should reflect real database data

### 4. Borrow Books
- Click "Borrow" on any book
- Confirm in modal
- Check profile for borrowed books

### 5. View Profile
- Navigate to profile (click "J" in navbar)
- Should show active loans and history
- Try returning a book

---

## 🔗 API Endpoints Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/register` | POST | User registration |
| `/api/auth/login` | POST | User login |
| `/api/books` | GET | Fetch all books |
| `/api/books/search` | GET | Search books |
| `/api/books/category` | GET | Filter books by genre |
| `/api/loans/borrow` | POST | Borrow a book |
| `/api/loans/{id}/return` | POST | Return a book |
| `/api/users/profile` | GET | Get user profile |
| `/api/notifications` | GET | Get notifications |

---

## 📝 Database Schema

The backend will auto-create these tables via JPA/Hibernate:

- **users** - User accounts
- **books** - Book inventory
- **loans** - Borrow history
- **notifications** - User notifications
- **roles** - User roles (USER, ADMIN)

---

## 🐛 Troubleshooting

### Backend Won't Start
1. Verify Java is installed: `java -version`
2. Check database is running: `mysql -u root -p`
3. Verify environment variables are set
4. Check logs for specific errors

### API Calls Failing
1. Ensure backend is running on port 8080
2. Check CORS configuration in backend
3. Verify JWT token in browser localStorage
4. Check network tab in browser DevTools

### Database Connection Error
1. Verify MySQL is running
2. Check DB_URL, DB_USERNAME, DB_PASSWORD
3. Create database if not exists: `CREATE DATABASE library_db;`

---

## 🚀 Production Deployment

See `render.yaml` for deployment configuration on Render.com

Key variables needed:
- Database connection string
- JWT secret (generate new secure key)
- CORS allowed origins
- SMTP credentials for email

---

## 📞 Support

For issues with the integration:
1. Check backend console logs
2. Check browser console for errors
3. Verify all environment variables
4. Ensure ports 8080 (backend) and 5176 (frontend) are available

