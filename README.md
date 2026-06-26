# HireTrack AI 🚀

An AI-powered resume analyzer and mock interview platform built with Node.js, Express, and Google Gemini API. Upload your resume, get instant AI feedback, and practice with a personalized mock interview module — all with per-user data isolation and JWT-based authentication.

---

## Features

- **AI Resume Analysis** — Upload a PDF resume and get instant structured feedback powered by Google Gemini API
- **Job Application Tracker** — Add, edit, and delete job applications to track your hiring pipeline
- **Password Reset Flow** — Forgot/reset password via email with secure token links
- **JWT Authentication** — Secure register/login with protected routes throughout
- **Per-User Data Isolation** — Every user sees only their own resumes and applications
- **PDF Parsing** — Extracts raw text from uploaded resumes for AI processing
- **File Cleanup** — Uploaded files are deleted from the server after processing
- **Server-Side Rendering** — Full UI rendered with EJS templates; no separate frontend needed

---

## Tech Stack

| Layer        | Technology                          |
|--------------|--------------------------------------|
| Runtime      | Node.js                              |
| Framework    | Express.js                           |
| Templating   | EJS (Embedded JavaScript)            |
| AI           | Google Gemini API (`gemini-1.5-flash`) |
| Auth         | JWT (JSON Web Tokens)                |
| PDF Parsing  | pdf-parse / multer                   |
| Database     | MongoDB (Mongoose)                   |
| Environment  | dotenv                               |

---

## Project Structure

```
HIRE-TRACK/
├── controllers/
│   ├── application.js      # Job application CRUD logic
│   └── auth.js             # Register, login, JWT handling
├── middleware/
│   └── auth.js             # JWT verification middleware
├── models/
│   ├── application.js      # Job application schema
│   ├── resume.js           # Resume analysis schema
│   └── users.js            # User schema
├── routes/
│   ├── authRoute.js        # Auth routes (register/login)
│   └── routes.js           # Main app routes
├── views/                  # EJS templates (server-side rendering)
│   ├── partials/           # Reusable header/footer partials
│   ├── application-edit.ejs
│   ├── applications.ejs
│   ├── forgot.ejs
│   ├── index.ejs
│   ├── login.ejs
│   ├── reset.ejs
│   ├── resume-result.ejs
│   ├── resume.ejs
│   ├── sign-in.ejs
│   └── stream.ejs
├── public/                 # Static assets (CSS, JS, images)
├── uploads/                # Temp PDF storage (auto-cleaned)
├── utils/                  # Helper utilities (Gemini API, etc.)
├── .env
├── .gitignore
├── app.js
├── package-lock.json
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Google Gemini API key → [Get one here](https://aistudio.google.com/app/apikey)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/hire-track-ai.git
cd hire-track-ai

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

> ⚠️ Never commit your `.env` file. It's already listed in `.gitignore`.

### Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs at: `http://localhost:3000`

---

## Routes Overview

### Auth Routes (`authRoute.js`)

| Method | Endpoint          | Description              | Auth Required |
|--------|-------------------|--------------------------|---------------|
| GET    | `/`               | Landing / index page     | ❌            |
| POST   | `/register`       | Register a new user      | ❌            |
| POST   | `/login`          | Login & set JWT cookie   | ❌            |
| GET    | `/forgot`         | Forgot password page     | ❌            |
| POST   | `/forgot`         | Send password reset link | ❌            |
| GET    | `/reset`          | Reset password page      | ❌            |
| POST   | `/reset`          | Update password          | ❌            |

### App Routes (`routes.js`)

| Method | Endpoint              | Description                        | Auth Required |
|--------|-----------------------|------------------------------------|---------------|
| GET    | `/resume`             | Resume upload page                 | ✅            |
| POST   | `/resume`             | Upload PDF → Gemini AI analysis    | ✅            |
| GET    | `/resume-result`      | View AI analysis result            | ✅            |
| GET    | `/applications`       | View all job applications          | ✅            |
| POST   | `/applications`       | Add a new job application          | ✅            |
| GET    | `/applications/:id/edit` | Edit application page           | ✅            |
| POST   | `/applications/:id`   | Update application details         | ✅            |
| DELETE | `/applications/:id`   | Delete an application              | ✅            |

---

## How It Works

```
User uploads PDF resume
        ↓
Multer saves file temporarily to /uploads
        ↓
pdf-parse extracts raw text from PDF
        ↓
Text is sent to Gemini API with a structured prompt
        ↓
Gemini returns analysis (skills, strengths, improvements, ATS score)
        ↓
Result is saved to MongoDB linked to the user's ID
        ↓
Uploaded file is deleted from server
        ↓
Response sent to user
```

---

## Security Highlights

- Passwords hashed with **bcrypt**
- JWT tokens verified on every protected route via middleware
- **Ownership checks** on all resource endpoints (users can't access others' data)
- Uploaded files are **auto-deleted** after processing — no persistent file storage
- API keys stored in `.env`, never hardcoded

---

## Sample `.env.example`

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/hiretrack
JWT_SECRET=replace_with_a_strong_secret
GEMINI_API_KEY=replace_with_your_gemini_key
```

---

## Future Enhancements

- [ ] Job description matching with ATS score
- [ ] Resume improvement suggestions per job role
- [ ] Interview answer evaluation with AI scoring
- [ ] Resume version history
- [ ] Email notifications after analysis

---

## Author

**Ashish**  
B.Tech CSE (AI & ML) — GRIET, Hyderabad  
[GitHub](https://github.com/Ashishnetha)

---
