# D-Software Monorepo

Welcome to the **D-Software** project repository. This project is structured as a Monorepo to separate the Frontend (UI) from the Backend (API/Database).

## 📂 Project Structure

- **`frontend/`**: 
    - **Tech Stack**: Next.js 16, Tailwind CSS v4, Framer Motion.
    - **Role**: Handles all User Interface, Pages, and Interactive Components.
    - **Port**: 3000 (Development)

- **`backend/`**: 
    - **Tech Stack**: Node.js, Sequelize, MariaDB.
    - **Role**: Manages Database interactions, API logic, and Scripts.
    - **Port**: 3306 (Database Connection)

- **`node_modules/`**: Shared dependencies for both workspaces (do not delete).

## 🚀 Quick Start

You can run commands for both projects from this root directory:

### Frontend
Start the Next.js development server:
```bash
npm run dev:frontend
```

### Backend
- **Development Server**: `npm run dev:backend` (Port 3001)
- **Database Sync**: `npm run db:sync` (Updates schema without data loss)
- **Seed Admin**: `npm run db:seed` (Creates default admin user)

## 🔐 Credentials (Development)

**Admin User**:
- **Email**: `admin@dsoftware.com`
- **Password**: `AdminSecure2024!`
- **Login URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## 🛠 Tech Stack

- **Frontend**: Next.js 16, Tailwind CSS, Framer Motion, Axios.
- **Backend**: Node.js, Express, Sequelize (MariaDB), JWT, Bcrypt.
- **Database**: MariaDB.

## 📂 Project Structure

- `frontend/`: UI Code (Pages, Components, Middleware).
- `backend/`: API Code (Models, Controllers, Routes, Config).
- `scripts/`: Database management scripts.

---
© 2024 D-Software. Built with Next.js & Sequelize.
