# HireHub – MERN Job Portal

A full-stack job portal built using the MERN stack (MongoDB, Express.js, React.js, and Node.js), designed to help job seekers discover career opportunities.

## 🚀 Features

- **User Authentication:** Register and log in using email and password.
- **Google Authentication:** Sign in using your Google account.
- **Job Listings:** Browse available job opportunities.
- **Job Details:** View detailed information about individual job openings.
- **Responsive UI:** Clean and user-friendly interface.
- **MongoDB Integration:** Store user and job information in MongoDB.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database |
| Mongoose | Database management |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Google OAuth | Google sign-in |

## 📁 Project Structure

```text
HireHub/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Job.js
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/singhasmit98765/HireHub_app.git
cd HireHub_app
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
```

Start the backend:

```bash
node server.js
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔐 Environment Variables

Never upload your `.env` files, database credentials, JWT secrets, or private keys to GitHub.

## 🔮 Upcoming Features

- Personalized user dashboard
- Job application system
- Application status tracking
- Advanced job search and filters
- Save and bookmark jobs
- Recruiter and admin dashboard
- Resume upload and profile management

## 👨‍💻 Developer

**Asmit Singh**

GitHub: [singhasmit98765](https://github.com/singhasmit98765)

Project Repository: [HireHub_app](https://github.com/singhasmit98765/HireHub_app)

---

*HireHub – Connecting talent with opportunities.*