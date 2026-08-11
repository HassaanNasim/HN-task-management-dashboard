# Task Management Dashboard

A full stack task management application built with the MERN stack, developed as part of the AI Engineering Internship at DEVGATE.

## Features

- User authentication with JWT (login, register, protected routes)
- Create, view, edit, and delete tasks
- Filter tasks by status (Pending, In Progress, Completed)
- File uploads with Multer
- Input validation to prevent empty or invalid submissions
- Responsive UI built with Tailwind CSS

## Tech Stack

**Frontend:** React, Tailwind CSS, Axios
**Backend:** Node.js, Express.js
**Database:** MongoDB Atlas (Mongoose)
**Authentication:** JWT

## Project Structure

project/
├── client/ # React frontend
└── server/ # Express backend, REST API


## Setup

### Server

cd server
npm install
npm start


### Client

cd client
npm install
npm start


Create a `.env` file in the `server` folder with your MongoDB URI and JWT secret before running the server.