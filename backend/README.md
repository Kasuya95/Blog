# Blog Project - Backend

This is the backend for the Blog project, built with Laravel.

## Getting Started

### Prerequisites

*   PHP >= 8.1
*   Composer
*   Node.js & npm
*   A database (e.g., MySQL, PostgreSQL, SQLite)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd backend
    ```

2.  **Install PHP dependencies:**
    ```bash
    composer install
    ```

3.  **Install JavaScript dependencies:**
    ```bash
    npm install
    ```

4.  **Set up your environment file:**
    Copy the example environment file and generate your application key.
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

5.  **Configure your `.env` file:**
    Open `.env` and set up your database connection details (`DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

6.  **Run database migrations:**
    ```bash
    php artisan migrate
    ```

### Running the Development Server

To start the Laravel development server, run:
```bash
php artisan serve
```

The application will be available at `http://localhost:8000`.