

# 📘 Quiz 1 – ACEIT (Advance Web Development)

**ACEIT** is an online MCQ-based test preparation platform built using the **MERN stack**.  
This version of the project (Quiz 2 – AWD) extends the frontend-only assignment by integrating a **fully functional backend** with **user registration, login, JWT authentication, and protected route handling**.

---

## 🚀 Features



### 🛠️ Backend (Node.js + Express + MongoDB)
- **User registration and login** APIs with validation  
- **JWT-based authentication**  
- **Password hashing** using bcryptjs  
- **Input validation** using express-validator  
- **Logout endpoint** (token cleared on client side)  
- **MongoDB database integration** with Mongoose  




### 🧩 Frontend (React)
- **React-based SPA** using React Router DOM  
- **Protected routes** — only accessible when the user is authenticated  
- **JWT stored in localStorage** for persistent sessions  
- **Dynamic user greetings** and logout handling  
- **Modern, responsive UI** built with Tailwind CSS  
- **Reusable components** (Navbar, Home, About, Contact, etc.)  
- **Clean routing structure** for easy navigation  



---

## 🧭 Pages Overview

| Page | Description |
|------|--------------|
| **Home** | Displays a personalized welcome message for authenticated users |
| **About** | Explains the mission, target audience, and technology stack |
| **Contact** | Provides a contact form and support info |
| **Services** | Describes core features such as analytics, leaderboard, and quiz management |
| **Login / Register** | Allows users to sign up or log in with JWT authentication |

---

## 🔑 Authentication Flow

1. **Registration**  
   - Users register via `/api/register`  
   - Data is validated using `express-validator`  
   - Passwords are securely hashed with `bcryptjs` before saving  
   - On success, a confirmation message is returned  

2. **Login**  
   - Users log in via `/api/login`  
   - Credentials are verified  
   - A **JWT token** is issued, containing `id`, `name`, and `email`  
   - Token is stored in **localStorage** on the frontend  

3. **Logout**  
   - Frontend calls `/api/logout`  
   - Token is removed on the client side  
   - User is redirected to the login page  

4. **Protected Routes**  
   - Each protected page (Home, About, Contact, Services) checks for the token using `useEffect`  
   - If no token is found, the user is redirected to `/login`

---

## ⚙️ Technologies Used

### Frontend
- React 18  
- React Router DOM  
- Tailwind CSS  
- JWT Decode  

### Backend
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- bcryptjs  
- express-validator  
- jsonwebtoken  

---



---

## 🧰 How to Run the Project

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/aceit.git
````

### 2. Install dependencies

```bash
cd backend
npm install
cd ../frontend
npm install
```

### 3. Setup environment variables

Create a `.env` file in the `backend/` folder:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/quiz_awd
JWT_SECRET=some_super_secret_key
```

### 4. Start the servers

In two terminals:

```bash
# Backend
cd backend
npm run dev

# Frontend
cd frontend
npm start
```

---

## 📬 API Endpoints

| Method | Endpoint        | Description                                |
| ------ | --------------- | ------------------------------------------ |
| `POST` | `/api/register` | Registers a new user                       |
| `POST` | `/api/login`    | Logs in a user and returns a JWT token     |
| `POST` | `/api/logout`   | Logs out the user (handled on client side) |

### Example Request – Register

```json
POST /api/register
{
  "name": "Fawad Ahmad",
  "email": "fawad@gmail.com",
  "password": "123456"
}
```

### Example Response

```json
{
  "msg": "User registered successfully. Please log in.",
  "user": {
    "id": "672cf3a61bcd34f456e3f1a9",
    "name": "Fawad Ahmad",
    "email": "fawad@gmail.com"
  }
}
```

---

## 🧑‍💻 Developer

**Fawad Ahmad**
BS Computer Science
Advance Web Development – Quiz 2

```

