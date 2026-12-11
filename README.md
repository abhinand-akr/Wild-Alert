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

* YOLOv8 (external detection API)
* Google Gemini AI

## 📁 Project Structure

```text
Wild-Alert/
├── backend/                 # Node.js + Express + MongoDB API
│   ├── config/              # MongoDB connection
│   ├── controllers/         # auth, users, detection, AI, chat, emergency, feedback, notifications, config
│   ├── middleware/          # JWT auth + role checks, Multer video uploads
│   ├── models/              # User, Detection, ChatMessage, EmergencyContact, Notification, Feedback, Config
│   ├── routes/              # REST API routes under /api
│   ├── seed.js              # Seeds admin user and default config
│   └── index.js             # Express + Socket.io server
│
├── src/                     # React frontend (Vite)
│   ├── api/                 # Axios instance with JWT interceptor
│   ├── components/          # Navbar, Sidebar, AlertBanner, ProtectedRoute
│   ├── context/             # AuthContext, SocketContext
│   └── pages/               # auth/, user/, admin/
│
├── .env.example             # Frontend environment variables
└── package.json             # Frontend
```

> **Detection service:** Video analysis is done by a separate YOLOv8 service that exposes a `POST /detect` endpoint. The backend sends uploaded videos to it. Its URL is stored in the app config (default `http://localhost:8000`) and admins can change it from **System Config**.

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/abhinand-akr/Wild-Alert.git
cd Wild-Alert
```

### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/wild_alert
JWT_SECRET=your-jwt-secret
GEMINI_API_KEY=your-gemini-api-key
FRONTEND_URL=http://localhost:3000
ADMIN_EMAIL=admin@wildalert.com
ADMIN_PASSWORD=choose-a-strong-password
```

Seed the admin user and default config, then start the server:

```bash
node seed.js
npm run dev
```

### 3. Frontend

In a new terminal, from the project root:

```bash
npm install
cp .env.example .env
npm run dev
```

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
