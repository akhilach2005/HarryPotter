# Harry Potter Character Management System

A full-stack backend application for managing Harry Potter characters with secure authentication, image uploads, and CRUD operations.

## Features

* User Registration and Login
* JWT Authentication
* Create, Read, Update, and Delete Harry Potter Characters
* Upload Character Images using Cloudinary
* MongoDB Database Integration
* RESTful API Architecture
* Secure Password Hashing with bcrypt

## Character Details

Each character contains:

* Character Image
* Character Name
* Description
* House
* Wand
* Patronus

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT Authentication
* bcrypt.js
* Cloudinary
* Multer

## API Endpoints

### Authentication

* POST `/register`
* POST `/login`

### Characters

* POST `/characters`
* GET `/characters`
* GET `/characters/:id`
* PUT `/characters/:id`
* DELETE `/characters/:id`
```

## Project Structure

```text
HarryPotterCharacterManagementSystem
│
├── models
│   └── Character.js
│
├── server.js
├── package.json
├── .env
└── .gitignore
```

## Future Enhancements

* Search and Filter Characters
* Role-Based Authentication
* Pagination
* Character House Statistics
* Frontend Integration

## Backend Deployment
https://harrypotter-tsni.onrender.com
