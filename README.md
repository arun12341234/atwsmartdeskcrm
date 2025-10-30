# SmartDesk CRM: The Intelligent Customer Platform

Welcome to the **SmartDesk CRM** repository! This project implements a modern, single-file frontend architecture using Next.js, React, and Tailwind CSS, fully supported by a dedicated Flask API backend.

## 🚀 Project Overview

SmartDesk is designed as a next-generation Customer Relationship Management system featuring:

- **Unified Inbox:** Real-time conversation management.
- **AI Integration:** Lead scoring, churn risk indicators, and next best action recommendations.
- **Workflow Automation:** Visual editor for creating and managing automated business processes.
- **Role-Based Access Control (RBAC):** Secure access via a custom permissions system.

## ⚙️ Setup and Installation

Follow these steps to get the project running locally.

### 1. Prerequisites

- Node.js (v22.x or later)
- Python (v3.10 or later)
- npm or yarn

### 2. Frontend Setup

The frontend runs on Next.js.

1.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    
2.  **Configure Environment Variables:**
    Create a file named `.env.local` based on the provided `.env.example`:
    ```bash
    cp .env.example .env.local
        Ensure `NEXT_PUBLIC_API_BASE_URL` points to your running backend (default: `http://localhost:8000/api`).

3.  **Start the Frontend:**
    ```bash
    npm run dev
        The application will be accessible at `http://localhost:3000`.

### 3. Backend Setup (Flask)

The backend is located in `app.py`.

1.  **Install Python Dependencies:**
    ```bash
    pip install Flask Flask-Cors
    
2.  **Start the Backend API:**
    ```bash
    python app.py
        The API will run on `http://localhost:8000`.

## 💻 Key Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `dev` | `next dev` | Starts the Next.js development server. |
| `build` | `next build` | Creates the production build. |
| `start` | `next start` | Starts the Next.js built application in production mode. |
| `lint` | `next lint` | Runs ESLint for code quality checks. |

## 📁 File Structure Overview

The project follows a feature-driven design for scalability:

| Directory | Purpose |
| :--- | :--- |
| `src/app/` | Next.js App Router for all routes (pages and layouts). |
| `src/components/ui/` | Reusable, base-level UI primitives (Button, Input, Card, etc.). |
| `src/components/customers/` | Customer-specific components (Forms, Lists, Profile). |
| `src/hooks/` | Custom React hooks for abstracting API calls and complex logic (`useAuth`, `useCustomers`). |
| `src/lib/api/` | Functions defining the communication layer with the backend (`customers.ts`, `auth.ts`). |
| `src/lib/store/` | Zustand stores for global state management (`authStore`, `customerStore`). |
| `src/config/` | Centralized application constants (`routes`, `permissions`, `features`). |

---

We have now successfully implemented the final root documentation file. This marks the completion of the entire file structure implementation for the SmartDesk CRM project!

What would you like to do next? We can focus on testing the flow by debugging the **Login Page integration** or reviewing any specific component.