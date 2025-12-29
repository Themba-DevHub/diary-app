# 📔 Personal Diary App

A modern, secure, and intuitive personal diary application built with a **React** frontend and **PHP** backend. Keep track of your thoughts, moods, and daily experiences in a private digital space.

## 🚀 Technologies Used

- **Frontend:** React, Vite, TailwindCSS
- **Backend:** PHP (Vanilla)
- **Database:** MySQL
- **Styling:** CSS3, Glassmorphism Design
- **Icons:** Lucide React

## 🛠️ Installation & Setup

### Prerequisites
- Node.js & npm
- PHP (XAMPP/WAMP or standalone)
- MySQL Server

### 1. Database Setup
1. Open your MySQL client (e.g., phpMyAdmin or command line).
2. Create a database named `diary_app`.
3. Import the schema from `backend/database.sql` to create the necessary tables.
   ```bash
   mysql -u root < backend/database.sql
   ```
   *(Note: Adjust credentials in `backend/db.php` if your MySQL root user has a password)*

### 2. Backend Setup
Navigate to the project root and start the PHP development server:
```bash
php -S 127.0.0.1:8001 -t backend
```
The API will be available at `http://127.0.0.1:8001`.

### 3. Frontend Setup
Navigate to the `frontend` directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
The application will run at `http://localhost:5173`.

## 🔐 Demo Credentials

To check out the app quickly, you can use the seed data (if generated) or register a new user. 
If enabled in `backend/seed_user.php`:

- **Email:** `user@example.com`
- **Password:** `password123`

## ✨ Features

- **User Authentication:** Secure Login and Registration.
- **Create Entries:** meaningful diary entries with titles and content.
- **Mood Tracking:** Tag your entries with your current mood.
- **Responsive Design:** Works beautifully on desktop and mobile.
- **Modern UI:** Clean interface with glassmorphism effects.

## 📁 Project Structure

```
Diary-App/
├── backend/            # PHP API logic & Database config
│   ├── db.php         # Database connection
│   ├── auth.php       # Authentication endpoints
│   └── ...
├── frontend/           # React Application
│   ├── src/
│   │   ├── components # Reusable UI components
│   │   ├── pages      # Application views
│   │   └── context    # State management
│   └── ...
└── ...
```
