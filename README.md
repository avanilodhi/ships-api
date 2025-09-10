# Ship Management API

A simple REST API built with **Node.js + Express** for managing ships.  
Supports CRUD operations, input validation, and JWT authentication.

---

##  Features
- **GET /ships** → Fetch all ships
- **GET /ships/:id** → Fetch a specific ship by ID
- **POST /ships** → Add a new ship (JWT required)
- **PUT /ships/:id** → Update ship details (JWT required)
- **DELETE /ships/:id** → Remove a ship (JWT required)
- **POST /auth/login** → Get JWT token for protected routes

---

## Tech Stack
- **Backend:** Node.js, Express.js
- **Validation:** Joi
- **Auth:** JSON Web Token (JWT)
- **Storage:** In-memory array 

---

## Installation & Setup

1. **Clone the repo**
```bash
    git clone https://github.com/avanilodhi/ships-api.git

    cd ship-api

    npm install

    npm start
```

## Authentication

Use the login endpoint to get a token:

POST /auth/login
```
    {
    "username": "admin",
    "password": "password"
    }

```
Use the returned token in your requests:</br>
Authorization: Bearer <token>


