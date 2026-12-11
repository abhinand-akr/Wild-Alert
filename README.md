# Wild Alert — Dangerous Species Detection & Real-Time Alert System

A full-stack MERN application that detects dangerous wildlife from uploaded videos and provides AI-powered safety assistance and real-time emergency alerts.

## 🚀 Features

* 🐘 **Wildlife Detection** — YOLOv8-based video analysis
* 🚨 **Real-Time Alerts** — Socket.io emergency notifications
* 🤖 **AI Safety Assistant** — Google Gemini-powered wildlife guidance
* 👤 **User Authentication** — Registration, login, and profile management
* 🛡️ **Admin Dashboard** — Manage users, emergency contacts, uploads, and alerts
* 📞 **Emergency Contacts** — Regional wildlife/forest department contacts
* 💬 **Real-Time Chat** — Communication between users and wildlife officers
* 🎥 **Video Upload** — Upload videos for wildlife detection analysis

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript
* Tailwind CSS
* React Router
* Axios
* Vite

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Socket.io
* JWT
* bcryptjs
* Multer

### AI & Services

* YOLOv8
* Google Gemini AI
* Cloudinary

## 📁 Repository Structure

This repository contains the **React frontend** of Wild Alert.

```text
wild-alert/
├── src/
│   ├── api/            # Axios instance with JWT interceptor
│   ├── components/     # Navbar, Sidebar, AlertBanner, ProtectedRoute
│   ├── context/        # AuthContext, SocketContext (Socket.io client)
│   └── pages/
│       ├── auth/       # Login, Register, ForgotPassword, PendingApproval
│       ├── user/       # Dashboard, UploadVideo, AiChat, EmergencyContacts, Chat, Notifications, Feedback, Profile
│       └── admin/      # Dashboard, ManageUsers, UploadHistory, ManageEmergency, SendNotifications, SystemConfig, ViewFeedback, Chat
├── .env.example
├── vercel.json
└── package.json
```

> **Backend:** The Node.js + Express + MongoDB API (YOLOv8 detection, Socket.io, JWT auth, Gemini, Cloudinary) lives in a separate repository: _add link here_.

## ⚙️ Running the Frontend

```bash
git clone https://github.com/abhinand-akr/Wild-Alert.git
cd Wild-Alert
npm install
cp .env.example .env
npm run dev
```

### Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API URL. Leave empty in development to use the Vite proxy (`/api`). |
| `VITE_SOCKET_URL` | Socket.io server URL. Leave empty in development to use the same origin. |

## 🔒 Security

* JWT authentication
* Password hashing with bcryptjs
* Role-based access control
* Input validation
* File upload validation
* Environment-based secrets
* CORS configuration

## 🎯 Main User Flow

1. Register an account
2. Wait for admin approval
3. Log in
4. Upload a wildlife video
5. Receive detection results
6. Get AI-powered safety guidance
7. Access emergency contacts
8. Communicate with wildlife officers

## 👨‍💻 Project

**Wild Alert** — Intelligent wildlife monitoring and community safety system.
