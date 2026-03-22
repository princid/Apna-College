# DSA Sheet Tracker

A full-stack MERN application for tracking DSA (Data Structures & Algorithms) preparation progress.

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Auth:** JWT + bcrypt

## Setup

### Prerequisites
- Node.js (v16+)
- MongoDB running locally (or a MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in `/server`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dsa-sheet
JWT_SECRET=your_secret_key_here
```

Seed the database with DSA problems:
```bash
npm run seed
```

Start the server:
```bash
npm start
```

### 2. Frontend Setup
```bash
cd client
npm install
npm start
```

The app will open at `http://localhost:3000`.

## Features
- User registration and login (JWT auth)
- 8 DSA topics with 40+ curated problems
- YouTube, LeetCode, and article links for each problem
- Checkbox-based progress tracking (persists per user)
- Progress bars per topic and overall
- Difficulty badges (Easy / Medium / Hard)
