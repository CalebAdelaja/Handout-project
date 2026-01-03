# Handout Management System

A web application for students to purchase and download lecturer handouts, with management features for lecturers and administrators.

## Features

### Student Side
- Create Account / Login
- Browse courses and handouts
- Preview handout details (course code, lecturer name, price)
- Purchase & download handouts
- Payment gateway integration

### Lecturer Side
- Create account / Login
- Upload handouts (PDF, DOCS)
- Set price for each file
- Set deadline/countdown for each file
- View total sales and list of students who paid (by matric number)

### Admin
- Manage number of accounts created (Student and lecturer)
- Approve new lecturers and students

## Tech Stack

- **Frontend:** HTML/CSS and JavaScript
- **Backend:** PHP, Node.js
- **Database:** Firebase and Supabase

## Project Structure

```
/
├── frontend/
│   ├── student/
│   ├── lecturer/
│   ├── admin/
│   ├── auth/
│   └── assets/
├── backend/
│   ├── php/
│   ├── nodejs/
│   └── uploads/
├── config/
└── README.md
```

## Setup Instructions

### Prerequisites
- PHP 7.4 or higher
- Node.js 14 or higher
- Firebase account
- Supabase account

### Installation

1. Clone the repository
2. Install Node.js dependencies:
   ```bash
   cd backend/nodejs
   npm install
   ```

3. Configure Firebase:
   - Copy `config/firebase-config.example.js` to `config/firebase-config.js`
   - Add your Firebase credentials

4. Configure Supabase:
   - Copy `config/supabase-config.example.js` to `config/supabase-config.js`
   - Add your Supabase credentials

5. Start the Node.js server:
   ```bash
   cd backend/nodejs
   node server.js
   ```

6. Start PHP server:
   ```bash
   cd backend/php
   php -S localhost:8000
   ```

## Database Setup

The application uses both Firebase (for authentication and real-time data) and Supabase (for relational data).

### Firebase Collections:
- `users` - User authentication and profiles
- `handouts` - Handout metadata
- `purchases` - Purchase records

### Supabase Tables:
- `students` - Student information
- `lecturers` - Lecturer information
- `courses` - Course information
- `handouts` - Handout details
- `purchases` - Purchase transactions
- `payments` - Payment records

## Usage

1. Access the application at `http://localhost:8000`
2. Register as Student, Lecturer, or Admin
3. Students can browse and purchase handouts
4. Lecturers can upload and manage handouts
5. Admins can approve users and manage accounts

## Payment Gateway

The application integrates with payment gateways (configure in `config/payment-config.js`).

## License

MIT License

