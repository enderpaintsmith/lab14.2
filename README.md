# Lab 14.2 — Secure Record Storage

## Overview

This lab focuses on implementing ownership-based authorization in an Express and MongoDB Notes API. Users can register, log in, and manage their own notes without accessing or modifying notes belonging to other users.

## Technologies Used

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt
- dotenv
- Postman

## Features

- User registration and login
- Secure password hashing
- JWT authentication middleware
- Automatic note ownership assignment
- Retrieval of notes belonging to the authenticated user
- Ownership verification before updating or deleting notes
- Error handling for unauthorized requests

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register a user |
| POST | /api/users/login | Authenticate a user |
| POST | /api/notes | Create a note |
| GET | /api/notes | Retrieve owned notes |
| PUT | /api/notes/:id | Update an owned note |
| DELETE | /api/notes/:id | Delete an owned note |

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Create a `.env` file using `.env.example` as a reference.
4. Configure the MongoDB URI and JWT secret.
5. Run `npm start`.

The server runs on port 3002 by default.

## Testing

The API was tested using Postman with two separate user accounts. Unauthorized update and deletion requests returned a 403 Forbidden response. Authorized users were able to create, retrieve, update, and delete their own notes.

## What I Learned

This lab helped me better understand the difference between authentication and authorization. Authentication verifies the user's identity, while authorization determines what resources the user can access. By associating each note with a user ID and checking ownership before modifying records, I was able to prevent unauthorized access to other users' notes.