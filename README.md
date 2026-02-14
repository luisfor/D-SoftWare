# D-Software Monorepo

Welcome to the **D-Software** project repository. This project is structured as a Monorepo to separate the Frontend (UI) from the Backend (API/Database).

## 📂 Project Structure

- **`frontend/`**: 
    - **Tech Stack**: Next.js 16, Tailwind CSS v4, Framer Motion.
    - **Features**: Authentication (Context + Persistence), Auto-Logout, Dashboard UI.
    - **Port**: 3000 (Development)

- **`backend/`**: 
    - **Tech Stack**: Node.js, Express, Sequelize, MariaDB.
    - **Features**: Clean Architecture (Repository/Service/Controller), JWT Auth, Bcrypt Hashing, Zod Validation.
    - **Port**: 3001 (API) / 3306 (Database)

- **`node_modules/`**: Shared dependencies for both workspaces.

## 🚀 Quick Start

### 1. Backend Setup
1. Navigate to backend: `cd backend`
2. Install dependencies: `npm install`
3. Configure Environment:
   - Copy `.env` to `.env.local`
   - Update database credentials.
4. Run Database Scripts:
   - Sync Schema: `npm run db:sync`
   - Seed Admin: `npx tsx scripts/seedUser.ts` (Resets admin password to `password123`)
5. Start Server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Configure Environment:
   - Ensure `.env` or `.env.local` contains `NEXT_PUBLIC_API_URL=http://localhost:3001/api`
4. Start Server:
   ```bash
   npm run dev
   ```

## 🔐 Authentication System

The system implements a secure login flow with the following features:

- **Backend**:
  - **Password Hashing**: Uses `bcrypt` for secure storage.
  - **JWT**: Issues JSON Web Tokens for session management (8h expiry).
  - **Validation**: Zod schemas ensure data integrity.
  - **Security**: Generic error messages to prevent enumeration attacks.

- **Frontend**:
  - **AuthContext**: Global state management (`user`, `token`, `isAuthenticated`).
  - **Persistence**: Session survives page refreshes via `localStorage`.
  - **Auto-Logout**: Automatically logs out users after 20 minutes of inactivity.
  - **Protected Routes**: Middleware (currently disabled/optional) or Context-based string checks redirect unauthenticated users.

## 🔑 Default Credentials (Development)

**Admin User**:
- **Email**: `admin@dsoftware.com`
- **Password**: `password123`
- **Login URL**: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

## 🛠 Tech Stack

- **Frontend**: Next.js 16, Tailwind CSS, Framer Motion, Axios, React Hook Form, Zod.
- **Backend**: Node.js, Express, Sequelize (MariaDB), JWT, Bcrypt, TypeScript.
- **Database**: MariaDB / MySQL.

---
© 2024 D-Software. Built with Next.js & Sequelize.
