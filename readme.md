# Store Rating App

This project was built as part of an **internship task**.  
I am really grateful for the opportunity and for being shortlisted to attempt this task.  
During this project, I learned a lot about **full-stack development, authentication, role-based access, and React-NestJS integration**.  

---

## 🚀 Features
- **Authentication** with JWT (login, signup, logout)
- **Role-based dashboards**  
  - **Admin:** Manage users, manage stores, view analytics  
  - **Owner:** Manage their store, view customer ratings  
  - **User:** Rate stores, update profile & password
- **Password update functionality** for all users
- **Store ratings & reviews** (average rating, messages, total ratings)
- **Responsive frontend** using React + TailwindCSS
- **Backend** built with NestJS

---

## 📂 Project Structure

/backend → NestJS API (auth, users, stores, ratings)  
/frontend → React app (pages, components, routes)

---

## 🛠️ Tech Stack

- **Backend:** NestJS, TypeScript, PostgreSQL
- **Frontend:** React, TailwindCSS

---

# Screenshots
```markdown
![Home Page](./screenshots/Homepage.png)
![Login Page](./screenshots/Login.png)
![Stores](./screenshots/Stores.png)
![Admin Dashboard](./screenshots/AdminDashboard.png)
![Profile](./screenshots/Profile.png)
```

# ⚙️ Setup Instructions
```bash
# Clone the repository
git clone <repo-url>

# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Run migrations
npm run migrate

# Start the backend server
npm run start

# Navigate to the frontend directory
cd ../frontend

# Install dependencies
npm install

# Start the frontend server
npm start
```