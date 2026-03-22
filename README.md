# Smart Expense Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) application for tracking personal finances, visualizing income and expenses, and managing budgets. The application features a premium dark-mode glassmorphic UI, JWT-based authentication, and dynamic analytics charts.

---

## 🚀 Prerequisites

Before you begin, ensure you have the following installed on your machine:
- **Node.js**: v18.0.0 or higher ([Download Node.js](https://nodejs.org/))
- **MongoDB**: A local MongoDB server running, or a MongoDB Atlas URI ([MongoDB Download](https://www.mongodb.com/try/download/community))
- **Git** (optional): For version control

---

## 🛠️ Installation

### 1. Clone the repository
Navigate to your desired workspace folder and clone/extract the project here:
```bash
cd SmartExpenseTracker
```

### 2. Setup the Backend Server
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create the environment variables file (`.env`). Ensure it contains the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
   JWT_SECRET=your_super_secret_jwt_key
   ```
   *(Adjust `MONGO_URI` if you are using MongoDB Atlas instead of a local instance).*

### 3. Setup the Frontend Client
1. Open a **new, separate terminal** and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```

---

## 🏃 Running the Application

To run the full stack application, you need to start both the backend server and the frontend client simultaneously in separate terminal windows.

### 1. Start the Backend API (Terminal 1)
```bash
cd server
npm start
# OR (if you have nodemon installed)
npm run dev
```
You should see a message in the console stating:
> `Server running on port 5000`
> `MongoDB Connected`

### 2. Start the React Frontend (Terminal 2)
```bash
cd client
npm run dev
```
You should see a message in the console providing a local URL, typically:
> `➜  Local:   http://localhost:5173/`

### 3. Open the App in your Browser
Navigate to `http://localhost:5173` in your web browser. You can now:
1. **Create an account** via the Register page.
2. **Log in** with your credentials.
3. **Add transactions** to populate your dashboard charts!

---

## 🧰 Tech Stack
- **Frontend**: React 18, Vite, React Router DOM, Recharts, Vanilla CSS, Lucide React (Icons).
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JSON Web Tokens (JWT), bcryptjs for password hashing.
