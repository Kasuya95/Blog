# 📝 Blog Platform - Full-Stack Project

โปรเจกต์บล็อกแพลตฟอร์มที่สร้างด้วย Laravel (Backend) และ React (Frontend) ผู้ใช้สามารถลงทะเบียน, เขียนโพสต์, แสดงความคิดเห็น, และกดถูกใจได้

---

## ✨ คุณสมบัติหลัก (Features)

-   🔐 **การยืนยันตัวตน:** ลงทะเบียน, เข้าสู่ระบบ, และออกจากระบบด้วย Laravel Sanctum
-   📝 **การจัดการโพสต์:** สร้าง, อ่าน, อัปเดต, และลบโพสต์ (CRUD)
-   💬 **ระบบความคิดเห็น:** ผู้ใช้สามารถแสดงความคิดเห็นในแต่ละโพสต์ได้
-   ❤️ **ระบบกดถูกใจ:** สามารถกดถูกใจ/เลิกถูกใจได้ทั้งโพสต์และความคิดเห็น
-   👤 **หน้าโปรไฟล์:** ดูโพสต์ทั้งหมดที่เขียนโดยผู้ใช้คนเดียว

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วน              | เทคโนโลยี                                       |
| ---------------- | ----------------------------------------------- |
| **Backend**      | Laravel 11, PHP 8.2, Laravel Sanctum, SQLite    |
| **Frontend**     | React 18, Vite, React Router, Axios             |
| **Deployment**   | Vercel (Frontend), ngrok (Backend Development)  |

---

## 🚀 การติดตั้งและเริ่มใช้งาน (Getting Started)

### ข้อกำหนดเบื้องต้น (Prerequisites)

-   PHP >= 8.2
-   Composer
-   Node.js >= 18.x
-   NPM / Yarn / PNPM
-   Git

### ขั้นตอนการติดตั้ง (Installation)

1.  **Clone a repository:**
    ```bash
    git clone <your-repository-url>
    cd blog
    ```

2.  **ตั้งค่า Backend:**
    ```bash
    # เข้าไปที่โฟลเดอร์ backend
    cd backend

    # ติดตั้ง dependencies ของ PHP
    composer install

    # คัดลอกไฟล์ .env และสร้าง application key
    cp .env.example .env
    php artisan key:generate

    # สร้างไฟล์ database.sqlite
    touch database/database.sqlite

    # Migrate ฐานข้อมูล
    php artisan migrate
    ```
    **หมายเหตุ:** ตรวจสอบให้แน่ใจว่าไฟล์ `.env` ของคุณมีการตั้งค่า `SESSION_DOMAIN` และ `SANCTUM_STATEFUL_DOMAINS` ให้รองรับ Frontend URL ของคุณ (ทั้ง local และ production)

3.  **ตั้งค่า Frontend:**
    ```bash
    # กลับไปที่ root แล้วเข้าไปที่โฟลเดอร์ frontend
    cd ../frontend

    # ติดตั้ง dependencies ของ JavaScript
    npm install
    ```
    สร้างไฟล์ `.env.local` และกำหนด URL ของ Backend API:
    ```env
    VITE_API_BASE_URL=http://localhost:8000
    ```

### การรันโปรเจกต์ (Running the Application)

คุณต้องเปิด Terminal 2 อันเพื่อรันทั้ง Backend และ Frontend พร้อมกัน

-   **Terminal 1: รัน Backend (Laravel)**
    ```bash
    cd backend
    php artisan serve
    # >> Server จะรันที่ http://localhost:8000
    ```

-   **Terminal 2: รัน Frontend (React)**
    ```bash
    cd frontend
    npm run dev
    # >> Server จะรันที่ http://localhost:5173
    ```

เปิดเบราว์เซอร์ไปที่ `http://localhost:5173` เพื่อใช้งานแอปพลิเคชัน

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```
.
├── backend/      # โฟลเดอร์โปรเจกต์ Laravel
│   ├── app/
│   ├── config/
│   ├── database/
│   └── routes/
│       └── api.php
└── frontend/     # โฟลเดอร์โปรเจกต์ React
    └── src/
        ├── api/
        ├── components/
        ├── context/
        ├── pages/
        └── router.jsx
```
