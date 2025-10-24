# 🏥 Clinic Appointment System API

A full-featured REST API for managing clinic appointments, patients, and doctors. Built with Node.js, Express, and MongoDB.

## 🚀 Base URL

**Production:** `https://your-app.vercel.app`  
**Local:** `http://localhost:3000`

## 📋 Features

- ✅ Full CRUD operations for Patients, Doctors, and Appointments
- ✅ MongoDB Atlas cloud database
- ✅ Input validation with Joi
- ✅ Pagination and filtering
- ✅ Relationship management
- ✅ Double-booking prevention
- ✅ Proper HTTP status codes
- ✅ Comprehensive error handling
- ✅ CORS enabled
- ✅ Seed data included

## 🛠️ Tech Stack

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Database:** MongoDB (via Mongoose)
- **Validation:** Joi
- **Hosting:** Vercel + MongoDB Atlas

## 📦 Installation

```bash
# Clone repository
git clone <your-repo-url>
cd clinic-api

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Add your MongoDB Atlas URI to .env

# Seed database
npm run seed

# Start development server
npm run dev

# Start production server
npm start
```
## 📄 API Documentation

### Endpoints

- **Patients**
  - `GET /api/v1/patients` - Get all patients
  - `POST /api/v1/patients` - Create a new patient
  - `GET /api/v1/patients/:id` - Get patient by ID
  - `PUT /api/v1/patients/:id` - Update patient by ID
  - `DELETE /api/v1/patients/:id` - Delete patient by ID

- **Doctors**
  - `GET /api/v1/doctors` - Get all doctors
  - `POST /api/v1/doctors` - Create a new doctor
  - `GET /api/v1/doctors/:id` - Get doctor by ID
  - `PUT /api/v1/doctors/:id` - Update doctor by ID
  - `DELETE /api/v1/doctors/:id` - Delete doctor by ID

- **Appointments**
  - `GET /api/v1/appointments` - Get all appointments
  - `POST /api/v1/appointments` - Create a new appointment
  - `GET /api/v1/appointments/:id` - Get appointment by ID
  - `PUT /api/v1/appointments/:id` - Update appointment by ID
  - `DELETE /api/v1/appointments/:id` - Delete appointment by ID

📝 Sample Requests

```bash
POST /api/v1/patients
Content-Type: application/json

{
  "name": "John Doe",
  "birthDate": "1985-03-15",
  "email": "john.doe@email.com",
  "phone": "+1-555-0101"
}

POST /api/v1/doctors
Content-Type: application/json

{
  "name": "Dr. Jane Smith",
  "specialty": "Cardiology",
  "email": "jane.smith@email.com",
  "phone": "+1-555-0202"
}

POST /api/v1/appointments
Content-Type: application/json

{
  "patientId": "6645a3f2f032324b4f000001",
  "doctorId": "6645a3f2f032324b4f000002",
  "appointmentTime": "2025-06-10T10:00:00Z"
}