# HireHub 🚀

### Your Career. Your Opportunities.

A MERN stack-based job portal connecting students, freshers,
graduates and employers with career opportunities.

## ✨ Key Features

- **User Authentication:** Secure registration and login.
- **Google Login:** Sign in using a Google account.
- **Job Listings:** Browse available job opportunities.
- **Job Details:** View information about individual job openings.
- **MongoDB Database:** Store and manage user and job information.
- **Responsive Interface:** Access HireHub through a user-friendly interface.

## 🎯 Our Vision

HireHub aims to make job searching easier for students and freshers by connecting them with relevant career opportunities.

## 🚀 Upcoming Features

- Real job listings from India and worldwide.
- Personalised user dashboard.
- Save jobs and track applications.
- Job eligibility checker.
- Resume-to-job matching.
- Recruiter dashboard.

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


## 👨‍💻 Developer

**Asmit Singh**

GitHub: [singhasmit98765](https://github.com/singhasmit98765)

Project Repository: [HireHub_app](https://github.com/singhasmit98765/HireHub_app)

---

*HireHub – Connecting talent with opportunities.*