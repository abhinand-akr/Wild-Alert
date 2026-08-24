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

## 📁 Project Structure

```text
wild-alert-mern/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── api/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd wild-alert-mern
```

### 2. Install dependencies

**Backend:**

```bash
cd backend
npm install
```

**Frontend:**

```bash
cd ../frontend
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret
GEMINI_API_KEY=your-gemini-api-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
FRONTEND_URL=http://localhost:3001
```

### 4. Run the application

**Backend:**

```bash
cd backend
npm run dev
```

**Frontend:**

```bash
cd frontend
npm run dev
```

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
