# 🌿 AyurSetu – Doctor Appointment Booking Platform

AyurSetu is a full-stack MERN application that allows patients to discover doctors, book appointments, manage their profiles, make secure online payments, and track appointment history. The platform also includes a dedicated Admin Dashboard for managing doctors and appointments efficiently.

## 🚀 Live Demo

Frontend:
https://dr-rahul-soni-frontend.onrender.com

## 📖 About The Project

AyurSetu bridges the gap between patients and healthcare professionals through a modern appointment booking system.

Patients can browse doctors by specialty, view doctor profiles, book appointments, make online payments, manage personal information, and track appointment history from a single platform.

Administrators can manage doctors, monitor appointments, and maintain platform operations through a dedicated admin panel.

---

## ✨ Features

### 👤 Patient Portal

- User Registration & Login
- JWT Authentication & Authorization
- Browse Doctors by Specialty
- View Doctor Profiles
- Book Appointments
- Secure Online Payments
- Appointment Management
- Cancel Appointments
- Profile Management
- Responsive Design
- Toast Notifications

### 🩺 Doctor Management

- Doctor Listing
- Doctor Specialization Categories
- Doctor Profile Information
- Availability Status

### 🔐 Authentication

- JWT-based Authentication
- Protected Routes
- Role-based Access Control
- Secure User Sessions

### 💳 Payment Integration

- Razorpay Payment Gateway
- Secure Payment Processing
- Payment Verification

### 🛠️ Admin Dashboard

- Admin Authentication
- Add New Doctors
- View All Doctors
- Manage Appointments
- Dashboard Analytics
- Doctor Management System

---

## 🏗️ Tech Stack

### Frontend

- React.js
- React Router DOM
- Context API
- Axios
- Tailwind CSS
- React Toastify

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication

- JWT (JSON Web Token)

### Payments

- Razorpay

### File Uploads

- Multer

### Deployment

- Render

---

## 📂 Project Structure

```text
AyurSetu
│
├── Backend
│   ├── config
│   ├── controllers
│   │   ├── adminController.js
│   │   ├── doctorController.js
│   │   └── userController.js
│   │
│   ├── middlewares
│   │   ├── authAdmin.js
│   │   ├── authDoctor.js
│   │   ├── authUser.js
│   │   └── multer.js
│   │
│   ├── models
│   │   ├── appointmentModel.js
│   │   ├── doctorModel.js
│   │   └── userModel.js
│   │
│   ├── routes
│   └── .env
│
├── Frontend
│   ├── public
│   └── src
│       ├── assets
│       ├── components
│       ├── context
│       └── pages
│
└── Admin
    └── src
        ├── components
        ├── context
        └── pages
```

---

## 📸 Screenshots

### Home Page

- Hero Section
- Doctor Discovery
- Specialty Categories

### Doctors Listing

- Browse Doctors by Specialization
- Availability Status
- Appointment Booking

### My Profile

- User Information Management
- Profile Updates

### My Appointments

- Appointment History
- Appointment Cancellation
- Payment Status

### Admin Dashboard

- Manage Doctors
- View Appointments
- Platform Administration

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/AashutoshSoni-tech/AyurSetu.git
cd AyurSetu
```

### Backend Setup

```bash
cd Backend
npm install
npm run server
```

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

### Admin Setup

```bash
cd Admin
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside Backend directory.

```env
PORT=

MONGODB_URI=

JWT_SECRET=

RAZORPAY_KEY_ID=

RAZORPAY_KEY_SECRET=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=
```

---

## 🎯 Learning Outcomes

This project helped me gain hands-on experience with:

- Full-Stack MERN Development
- REST API Design
- Authentication & Authorization
- MongoDB Database Design
- Payment Gateway Integration
- State Management
- File Upload Handling
- Admin Dashboard Development
- Deployment & Production Hosting

---

## 🔮 Future Improvements

- Doctor Portal
- Video Consultation
- Real-Time Chat
- Appointment Reminders
- Email Notifications
- Prescription Management
- Medical Records System
- Multi-Language Support

---

## 👨‍💻 Author

### Aashutosh Soni

B.Tech CSE Student | MERN Stack Developer

GitHub:
https://github.com/AashutoshSoni-tech

LinkedIn:
(Add your LinkedIn URL)

---

## ⭐ Support

If you like this project, please consider giving it a star on GitHub.

It motivates me to continue building and improving open-source projects.
