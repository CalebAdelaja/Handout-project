# Project Structure

```
Handout Project/
│
├── frontend/                    # Frontend files (HTML, CSS, JavaScript)
│   ├── auth/                   # Authentication pages
│   │   ├── login.html
│   │   └── register.html
│   ├── student/                # Student-side pages
│   │   ├── dashboard.html
│   │   ├── browse.html
│   │   ├── preview.html
│   │   ├── payment.html
│   │   ├── purchases.html
│   │   └── download.html
│   ├── lecturer/               # Lecturer-side pages
│   │   ├── dashboard.html
│   │   ├── upload.html
│   │   ├── handouts.html
│   │   └── sales.html
│   ├── admin/                  # Admin pages
│   │   ├── dashboard.html
│   │   ├── users.html
│   │   └── approvals.html
│   ├── assets/                 # Static assets
│   │   ├── css/
│   │   │   └── style.css
│   │   └── js/
│   │       └── common.js
│   └── index.html              # Homepage
│
├── backend/                    # Backend files
│   ├── php/                    # PHP API endpoints
│   │   └── api/
│   │       ├── config.php
│   │       ├── auth/
│   │       │   ├── login.php
│   │       │   └── register.php
│   │       ├── handouts/
│   │       │   ├── list.php
│   │       │   ├── get.php
│   │       │   └── download.php
│   │       ├── student/
│   │       │   └── purchases.php
│   │       ├── lecturer/
│   │       │   ├── upload.php
│   │       │   ├── handouts.php
│   │       │   ├── sales.php
│   │       │   ├── stats.php
│   │       │   └── recent-sales.php
│   │       ├── admin/
│   │       │   ├── users.php
│   │       │   ├── approve.php
│   │       │   ├── reject.php
│   │       │   ├── delete-user.php
│   │       │   ├── pending-approvals.php
│   │       │   ├── stats.php
│   │       │   └── activity.php
│   │       └── payment/
│   │           └── process.php
│   │
│   ├── nodejs/                 # Node.js API server
│   │   ├── server.js           # Main server file
│   │   ├── package.json
│   │   ├── routes/             # API routes
│   │   │   ├── auth.js
│   │   │   ├── handouts.js
│   │   │   ├── student.js
│   │   │   ├── lecturer.js
│   │   │   ├── admin.js
│   │   │   └── payment.js
│   │   ├── controllers/        # Business logic
│   │   │   ├── authController.js
│   │   │   ├── handoutController.js
│   │   │   ├── studentController.js
│   │   │   ├── lecturerController.js
│   │   │   ├── adminController.js
│   │   │   └── paymentController.js
│   │   ├── middleware/         # Middleware functions
│   │   │   └── auth.js
│   │   └── config/             # Configuration
│   │       └── database.js
│   │
│   └── uploads/                # Uploaded files directory
│       └── .gitkeep
│
├── config/                     # Configuration files
│   ├── firebase-config.example.js
│   ├── supabase-config.example.js
│   └── payment-config.example.js
│
├── database/                   # Database schemas
│   ├── schema.sql              # Supabase PostgreSQL schema
│   └── firebase-rules.json     # Firebase security rules
│
├── README.md                   # Main documentation
├── SETUP.md                    # Setup instructions
├── PROJECT_STRUCTURE.md        # This file
└── .gitignore                  # Git ignore rules
```

## Key Components

### Frontend
- **HTML Pages**: Static pages for each user role
- **CSS**: Global styles in `style.css`
- **JavaScript**: Common utilities in `common.js`

### Backend - PHP
- **API Endpoints**: RESTful API endpoints organized by feature
- **Config**: Database and application configuration
- **File Upload**: Handles file uploads to `uploads/` directory

### Backend - Node.js
- **Express Server**: Main API server
- **Routes**: Route definitions
- **Controllers**: Business logic and database operations
- **Middleware**: Authentication and authorization
- **Config**: Database connections (Supabase, Firebase)

### Database
- **Supabase**: PostgreSQL database for relational data
- **Firebase**: Authentication and real-time features (optional)

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Handouts
- `GET /api/handouts/list` - List all handouts
- `GET /api/handouts/get?id={id}` - Get handout details
- `GET /api/handouts/download?id={id}` - Download handout (requires purchase)

### Student
- `GET /api/student/purchases` - Get student's purchases

### Lecturer
- `POST /api/lecturer/upload` - Upload handout
- `GET /api/lecturer/handouts` - Get lecturer's handouts
- `GET /api/lecturer/sales` - Get sales report
- `GET /api/lecturer/stats` - Get statistics
- `GET /api/lecturer/recent-sales` - Get recent sales

### Admin
- `GET /api/admin/users` - Get all users
- `POST /api/admin/approve` - Approve user
- `POST /api/admin/reject` - Reject user
- `POST /api/admin/delete-user` - Delete user
- `GET /api/admin/pending-approvals` - Get pending approvals
- `GET /api/admin/stats` - Get statistics
- `GET /api/admin/activity` - Get recent activity

### Payment
- `POST /api/payment/process` - Process payment

## File Flow

1. **User Registration/Login**: Frontend → PHP/Node.js API → Supabase/Firebase
2. **Handout Upload**: Lecturer → PHP/Node.js API → File Storage → Supabase
3. **Purchase**: Student → Payment Gateway → PHP/Node.js API → Supabase
4. **Download**: Student → PHP/Node.js API → Verify Purchase → Return File URL

## Security Considerations

- All API endpoints require authentication (except public endpoints)
- File uploads are validated for type and size
- Passwords are hashed using bcrypt
- JWT tokens for session management
- CORS configured for cross-origin requests
- File access restricted to authenticated users with valid purchases

