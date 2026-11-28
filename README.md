# Employee Management System (MERN Stack)

A clean, modern, and responsive full-stack Employee Management System built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), styled with **Tailwind CSS**, and accented with **Lucide React** icons.

---

## 🚀 Features

- **Dashboard Summary Strip**: 3 real-time dynamic stat cards displaying **Total Employees**, **Active Employees**, and **Inactive Employees**.
- **Real-time Search & Filter**:
  - Live search input matching **Name**, **Email**, or **Department**.
  - Status filter pill buttons: **All**, **Active**, and **Inactive**.
  - One-click filter reset.
- **Interactive Directory Table**:
  - Columns: Employee (Avatar + Name + Email), Phone, Department, Designation, Joining Date, Status Badge (`Active` / `Inactive`), and Actions.
  - Action tooltips for **View Details**, **Edit**, and **Delete**.
- **Modals & Workflows**:
  - **Add / Edit Employee Modal**: Clean form with validation across all 7 fields (`Name`, `Email`, `Phone`, `Department`, `Designation`, `Joining Date`, `Status`), inline error messages, and loading spinner on submission.
  - **View Employee Modal**: Sleek profile card modal with full employee details, join date, timestamps, and quick action to edit.
  - **Delete Confirmation Modal**: Alert dialog with confirmation prompt preventing accidental deletions.
- **States & Feedback**:
  - Skeleton shimmer loader while data is loading.
  - Beautiful empty state when no employees match filters or directory is empty.
  - Toast notifications powered by `react-hot-toast` for API success and error feedback.

---

## 📁 Project Structure

```text
emplyee managment system/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection logic
│   ├── controllers/
│   │   └── employeeController.js # REST API handlers (CRUD + Search + Filter)
│   ├── middleware/
│   │   └── errorHandler.js       # Centralized error handler & 404 handler
│   ├── models/
│   │   └── Employee.js           # Mongoose schema with validations
│   ├── routes/
│   │   └── employeeRoutes.js     # Express routes
│   ├── .env.example              # Sample backend environment variables
│   ├── .env                      # Local environment configuration
│   ├── package.json              # Backend dependencies and scripts
│   └── server.js                 # Express server entry point (Port 5000)
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DeleteConfirmModal.jsx # Delete confirmation prompt
│   │   │   ├── EmployeeModal.jsx      # Add/Edit employee form modal
│   │   │   ├── EmployeeTable.jsx      # Responsive employees directory table
│   │   │   ├── EmptyState.jsx         # Empty directory / filter fallback
│   │   │   ├── Header.jsx             # Top navbar & Add Employee CTA
│   │   │   ├── SearchFilterBar.jsx    # Real-time search & status filter
│   │   │   ├── SkeletonLoader.jsx     # Pulse shimmer table loader
│   │   │   ├── SummaryCards.jsx       # 3-stat summary strip
│   │   │   └── ViewEmployeeModal.jsx  # Employee profile details card
│   │   ├── services/
│   │   │   └── api.js                 # Axios API service client
│   │   ├── App.jsx                    # Root state & layout component
│   │   ├── index.css                  # Tailwind CSS imports & custom styles
│   │   └── main.jsx                   # React entry point
│   ├── .env.example                   # Sample frontend environment variables
│   ├── .env                           # Local environment configuration
│   ├── index.html                     # HTML template
│   ├── package.json                   # Frontend dependencies and scripts
│   ├── postcss.config.js              # PostCSS configuration
│   ├── tailwind.config.js             # Tailwind CSS configuration
│   └── vite.config.js                 # Vite configuration (Port 3000)
│
└── README.md                          # Project documentation
```

---

## 🛠️ Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** (v18.x or higher) & **npm** (v9.x or higher)
- **MongoDB** (Local MongoDB Community Server running at `mongodb://127.0.0.1:27017` or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection URI)

---

## ⚙️ Installation & Setup

### 1. Clone or Open the Project
Open a terminal in the root directory:
```bash
cd "emplyee managment system"
```

---

### 2. Backend Setup

1. Navigate to the `/backend` folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   A default `.env` is already created. You can verify or customize values against `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/employee_management
   ```
   *(If using MongoDB Atlas, replace `MONGO_URI` with your connection string).*

4. Start the backend server:
   - For production / standard start:
     ```bash
     npm start
     ```
   - For development with auto-reload (`nodemon`):
     ```bash
     npm run dev
     ```

   The backend will be running at **`http://localhost:5000`**.

---

### 3. Frontend Setup

1. Open a new terminal and navigate to the `/frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   A `.env` file is already provided pointing to the backend API:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. Start the Vite development server:
   ```bash
   npm run dev
   ```

   The frontend will be running at **`http://localhost:3000`** (or the port displayed in your terminal).

---

## 📡 REST API Reference

All employee routes are prefixed with `/api/employees`.

| Method | Endpoint | Query Parameters | Description | Status Codes |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | None | API Health Check | `200` |
| `GET` | `/api/employees` | `?search=<term>`<br>`?status=<Active\|Inactive>` | Retrieve employees sorted by newest first with optional search and status filter | `200`, `500` |
| `GET` | `/api/employees/:id` | None | Retrieve single employee by MongoDB ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/employees` | None | Add a new employee record | `201`, `400`, `500` |
| `PUT` | `/api/employees/:id` | None | Update an existing employee record | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/employees/:id` | None | Delete an employee record | `200`, `400`, `404`, `500` |

### Employee Schema Attributes

```json
{
  "name": "Alex Johnson",
  "email": "alex.johnson@company.com",
  "phone": "+1 555-0192",
  "department": "Engineering",
  "designation": "Senior Full-Stack Engineer",
  "joiningDate": "2024-01-15T00:00:00.000Z",
  "status": "Active"
}
```

---

## 🧪 Build & Production

To build the frontend for production:
```bash
cd frontend
npm run build
```
The optimized static build will be generated in the `frontend/dist/` directory.
