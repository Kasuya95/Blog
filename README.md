# 📝 Blog Platform 

A full-stack blog platform project built with Laravel (Backend) and React (Frontend). Users can register, write posts, comment, and like posts.

---

## ✨ Features

-   🔐 **Authentication:** Register, log in, and log out using Laravel Sanctum.
-   📝 **Post Management:** Create, Read, Update, and Delete posts (CRUD).
-   💬 **Comment System:** Users can comment on each post.
-   ❤️ **Like System:** Users can like/unlike both posts and comments.
-   👤 **User Profile:** View all posts written by a single user.

---

## 🛠️ Tech Stack

| Area         | Technology                                      |
|--------------|-------------------------------------------------|
| **Backend**  | Laravel 11, PHP 8.2, Laravel Sanctum, SQLite    |
| **Frontend** | React 18, Vite, React Router, Axios             |
| **Deployment**| Vercel (Frontend), ngrok (Backend Development)  |

---

## 🚀 Getting Started

### Prerequisites

-   PHP >= 8.2
-   Composer
-   Node.js >= 18.x
-   NPM / Yarn / PNPM
-   Git

### Installation Steps

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd blog
    ```

2.  **Set up the Backend:**
    ```bash
    # Navigate to the backend folder
    cd backend

    # Install PHP dependencies
    composer install

    # Copy the .env file and generate the application key
    cp .env.example .env
    php artisan key:generate

    # Create the database.sqlite file
    touch database/database.sqlite

    # Run database migrations
    php artisan migrate
    ```
    **Note:** Ensure your `.env` file is configured with the correct `SESSION_DOMAIN` and `SANCTUM_STATEFUL_DOMAINS` to support your frontend URLs (both local and production).

3.  **Set up the Frontend:**
    ```bash
    # Go back to the root and navigate to the frontend folder
    cd ../frontend

    # Install JavaScript dependencies
    npm install
    ```
    Create a `.env.local` file and define the Backend API URL:
    ```env
    VITE_API_BASE_URL=http://localhost:8000
    ```

### Running the Application

You need to open two separate terminals to run both the backend and frontend concurrently.

-   **Terminal 1: Run the Backend (Laravel)**
    ```bash
    cd backend
    php artisan serve
    # >> Server will run at http://localhost:8000
    ```

-   **Terminal 2: Run the Frontend (React)**
    ```bash
    cd frontend
    npm run dev
    # >> Server will run at http://localhost:5173
    ```

Now, open your browser and navigate to `http://localhost:5173` to use the application.

---

## 📁 Project Structure

```
.
├── backend/      # Laravel Project Folder
│   ├── app/
│   ├── config/
│   ├── database/
│   └── routes/
│       └── api.php
└── frontend/     # React Project Folder
    └── src/
        ├── api/
        ├── components/
        ├── context/
        ├── pages/
        └── router.jsx
```
