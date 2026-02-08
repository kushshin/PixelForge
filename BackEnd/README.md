
# Secure Project Management System (MERN Stack)

## 📌 Project Overview
This is a secure online Project Management System developed using the MERN stack (MongoDB, Express.js, React.js, Node.js).
The system implements role-based access control (RBAC) for Admin, Lead, and Developer roles.

The primary goal of this project is to demonstrate secure system design, authentication, authorization, and controlled document management.

---

## 🧑‍ Roles & Permissions

### Admin
- Login to admin dashboard
- Create users (Admin, Lead, Developer)
- Create projects
- Assign projects to Leads
- Upload project documents
- View all project details

### Lead
- Login to lead dashboard
- View assigned projects
- Upload documents related to assigned projects
- View project details

### Developer
- Login to developer dashboard
- View assigned projects
- View and download project documents (read-only access)

---

## 🛠️ Technology Stack

### Frontend
- React.js
- React Router
- Axios
- Tailwind CSS / DaisyUI

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt
- Multer (file upload)

---

## 🔐 Security Features
- Password hashing using bcrypt
- JWT-based authentication
- Role-based authorization middleware
- Protected API routes
- Secure file upload handling
- Input validation and ObjectId checks

---

## 📁 Project Structure

```
Secure-Project-Management-System/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── uploads/
├── screenshots/
├── README.md
└── credentials.txt
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```
git clone <repository-url>
```

### 2️⃣ Backend Setup
```
cd backend
npm install
npm run dev
```

Create a `.env` file:
```
MONGO_URI="mongodb+srv://dviraj21:kaushalshinde@cluster1.phzxljd.mongodb.net/PixelForge?retryWrites=true&w=majority&appName=Cluster1"
JWT_SECRET='PIXELFORGENEXUS'
PORT=3001
```

### 3️⃣ Frontend Setup
```
cd frontend
npm install
npm run dev
```

---

## 🔑 Test Login Credentials

```
Admin:
Email: kaushal@abc.com
Password: 1234567

Lead:
Email: kush@abc.com
Password: 1234567

Developer:
Email: vijay@abc.com
Password: 1234567
```

---

## 📄 Document Management
- Documents are uploaded by Admin or Lead
- Files are stored on the server
- Metadata is stored in MongoDB
- Developers have read-only access

---

## 🧪 Testing
- Manual API testing using Postman
- Role-based access testing
- Unauthorized access validation

---

## 🎥 Video Demonstration
A short video demonstrating system functionality and security features is included in the Google Drive submission link.

---

## ✅ Conclusion
This project demonstrates secure full-stack development practices, role-based access control, and ethical handling of user data using modern web technologies.

---

## 👨‍💻 Developed By
kaushal Shinde
