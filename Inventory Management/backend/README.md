# Inventory Management System

A full-stack Inventory Management application built with **FastAPI** (Backend) and **React** (Frontend).

## 🚀 Features

- **Product Management**: Create, Read, Update, and Delete products.
- **Real-time Updates**: Backend powered by FastAPI with SQLite/SQLAlchemy.
- **Modern UI**: Interactive frontend built with React and Axios.
- **Database Migrations**: Managed via Alembic.

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:
- [Python 3.8+](https://www.python.org/downloads/)
- [Node.js & npm](https://nodejs.org/)

---

## 📂 Project Structure

```text
Inventory Management/
├── frontend/             # React application
├── main.py               # FastAPI entry point
├── database.py           # Database configuration
├── database_models.py    # SQLAlchemy models
├── model.py              # Pydantic schemas
├── requirements.txt      # Python dependencies
└── .gitignore            # Git ignore rules
```

---

## 🔧 Installation & Setup

### 1. Backend Setup (FastAPI)

Navigate to the root directory:

```bash
# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
.\venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the backend server
uvicorn main:app --reload
```
The backend will be available at `http://localhost:8000`.

### 2. Frontend Setup (React)

Navigate to the `frontend` directory:

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```
The frontend will be available at `http://localhost:3000`.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/products` | Get all products |
| `GET` | `/products/{id}` | Get product by ID |
| `POST` | `/products` | Add a new product |
| `PUT` | `/products/{id}` | Update an existing product |
| `DELETE` | `/products/{id}` | Delete a product |

---

## 🤝 Contributing

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
