# Inventory Management System

A full-stack Inventory Management application with a **FastAPI** backend and **React** frontend.

## 📂 Project Structure

- **`backend/`**: FastAPI application, database models, and migrations.
- **`frontend/`**: React user interface.

---

## 🚀 Getting Started

### 1. Backend Setup (FastAPI)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows:
   .\venv\Scripts\activate
   # macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be available at `http://localhost:8000`.*

### 2. Frontend Setup (React)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   *The app will be available at `http://localhost:3000`.*

---

## 🛠️ Tech Stack

- **Backend**: FastAPI, SQLAlchemy, PostgreSQL, Alembic
- **Frontend**: React, Axios, CSS3
- **Database**: PostgreSQL

---

## 📡 API Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | List all inventory items |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/{id}` | Update product details |
| `DELETE` | `/products/{id}` | Remove a product |
