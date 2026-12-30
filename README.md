# Student Registration Management System
A MERN single-page app: students submit one form, the API validates it and MongoDB stores it.

## Features
Client and server validation, unique email and registration number, loading and duplicate-submit protection, responsive layout, Helmet, CORS, rate limiting.

## Stack
React, Vite, Axios, React Icons / Node.js, Express, Mongoose, express-validator / MongoDB.

## Structure
- `frontend/src`: `components/`, `services/`, `utils/`, `App.jsx`
- `backend`: `config/`, `models/`, `controllers/`, `routes/`, `validators/`, `middleware/`, `server.js`

## Prerequisites
Node.js 20 or later, and MongoDB running locally (or a MongoDB Atlas connection string).

## Setup and run
```bash
npm run install:all
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
npm run dev
```
Frontend: http://localhost:5173. Backend: http://localhost:5000.
To run one side only, use `npm run dev` inside `backend` or `frontend`.

## Configuration
Backend: `PORT`, `NODE_ENV`, `MONGODB_URI` (your MongoDB), `CLIENT_URL` (allowed CORS origin). Frontend: `VITE_API_URL`.

## API
| Method | Path | Result |
|---|---|---|
| POST | /api/students/register | 201, 400, 409 |
| GET | /api/students | 200 |
| GET | /api/students/:id | 200, 400, 404 |

Request:
```json
{"fullName":"John Doe","fatherName":"Robert Doe","motherName":"Mary Doe","dateOfBirth":"2004-05-15","gender":"Male","email":"john@example.com","mobileNumber":"9876543210","registrationNumber":"STU2026001","courseName":"B.Tech","department":"Computer Science","semester":"5","academicYear":"2026-2027","collegeName":"ABC Engineering College","address":{"houseNumber":"12","street":"Main Road","city":"Hyderabad","state":"Telangana","postalCode":"500001","country":"India"},"additionalComments":""}
```
Response:
```json
{"success":true,"message":"Student registered successfully","data":{"_id":"...","fullName":"John Doe","registrationNumber":"STU2026001"}}
```

## Before going live
**The GET endpoints have no authentication and return students' personal data.** Add admin login or remove them before deploying. Replace the footer placeholders and legal text.

## Troubleshooting
- `Startup failed`: start MongoDB and check `MONGODB_URI`.
- "Could not reach the server": check the backend is running and `VITE_API_URL`.
- CORS error: `CLIENT_URL` must match the frontend address exactly.
- Port in use: change `PORT` and `VITE_API_URL` together.
