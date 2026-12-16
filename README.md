# 📚 Smart Study Planner & Learning Progress Tracker

A full-stack MERN application designed to help students organize their study schedules, manage study sessions, and track their learning progress.

## 🚀 Project Overview

Smart Study Planner is a web-based application that helps students plan their daily studies and manage their learning activities in one place.

The project uses the MERN stack (MongoDB, Express.js, React.js, and Node.js) to provide a responsive frontend and a REST API backend.

## ✨ Features

- **User Registration:** Create a personal account.
- **User Login:** Secure authentication using JWT.
- **Password Security:** Password hashing using bcrypt.
- **Study Session Management:** Create, view, update, and delete study sessions through the backend API.
- **Personalized Sessions:** Each user can access their own study sessions.
- **Dashboard:** A clean dashboard interface for study planning and progress overview.
- **Responsive Design:** User-friendly interface.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend |
| Node.js | Runtime environment |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Axios | API requests |
| React Router | Navigation |
| CSS | Styling |

## 📂 Project Structure

```text
smart-study-planner/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studyController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── StudySession.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studyRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/itsjayasree7/smart-study-planner.git
```

### 2. Navigate to the Project

```bash
cd smart-study-planner
```

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Add your own MongoDB connection string and a secure JWT secret.

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 4. Set Up the Frontend

Open another terminal:

```bash
cd smart-study-planner/frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Study Sessions

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/study` | Create a study session |
| GET | `/api/study` | Get user's study sessions |
| PUT | `/api/study/:id` | Update a study session |
| DELETE | `/api/study/:id` | Delete a study session |

**Note:** Study session endpoints require JWT authentication.

## 🎯 Project Objective

The main objective of this project is to develop a student-friendly study management platform that makes it easier to organize learning activities and monitor study progress.

## 👩‍💻 Developer

**Jayasree**

GitHub: [@itsjayasree7](https://github.com/itsjayasree7)

---

⭐ If you find this project useful, consider giving it a star!
