# 📚 Smart Study Planner

A full-stack web application designed to help students organize their study schedules, manage subjects, set daily study goals, and track their learning progress.

## 🌐 Live Demo

**Visit Website:** https://smart-study-planner-frontend-r889.onrender.com

**Backend API:** https://smart-study-planner-backend-j.onrender.com

## ✨ Features

- 🔐 User Registration and Login
- 📅 Study Schedule Management
- 📚 Subject Management
- 📊 Learning Progress Dashboard
- 🎯 Daily Study Goals
- ⏱️ Custom Study Session Duration
- 🔔 Study Reminder Preferences
- 🎨 Personalized Appearance Settings
- 👤 User Profile Management

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt.js

**Deployment**
- Render
- GitHub

## 📂 Project Structure

```text
smart-study-planner/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── services/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/itsjayasree7/smart-study-planner.git
```

### 2. Open the project

```bash
cd smart-study-planner
```

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
```

Configure your backend `.env` file with:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Testing

The backend APIs were tested using Postman.

**Backend URL:**  
https://smart-study-planner-backend-j.onrender.com

**API Endpoints:**

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/preferences` | Get preferences |
| PUT | `/api/preferences` | Update preferences |
| POST | `/api/preferences/subjects` | Add subject |
| PUT | `/api/preferences/subjects/:subjectId` | Update subject |
| DELETE | `/api/preferences/subjects/:subjectId` | Delete subject |

**Authentication:** JWT Bearer Token

## 🎯 Project Objective

The main objective of Smart Study Planner is to help students improve their productivity, maintain consistent study habits, organize academic activities, and monitor their daily learning progress through a simple and user-friendly platform.

## 👩‍💻 Developer

**Jayasree**

B.E. Artificial Intelligence and Machine Learning

## 📌 Project Links

- Live Website: https://smart-study-planner-frontend-r889.onrender.com
- GitHub Repository: https://github.com/itsjayasree7/smart-study-planner

---

⭐ If you find this project useful, consider giving the repository a star!
