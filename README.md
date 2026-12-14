# Node.js + MongoDB Docker Application

A simple Node.js web application built using **Express.js and MongoDB**, containerized using **Docker**. This project was developed as a hands-on learning exercise to understand Docker fundamentals and containerization.

## Features

- User registration using email, username and password.
- Backend API developed using Node.js and Express.js.
- MongoDB database integration for storing user information.
- Password hashing using bcrypt.
- Simple frontend using HTML, CSS and JavaScript.

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Frontend:** HTML, CSS, JavaScript
- **Security:** bcrypt
- **Containerization:** Docker
- **Database Management:** Mongo Express

## Docker Concepts Practised

- Docker installation and setup
- Docker images and containers
- Writing a Dockerfile
- Building and running Docker images
- Port mapping and container networking
- Docker volumes and bind mounts
- Docker Compose
- Connecting MongoDB with a Node.js application
- Publishing Docker images to Docker Hub

## Project Structure

```text
Node-App/
│
├── public/
│   └── index.html
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── mongo.yaml
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/node-mongodb-docker-app.git
cd node-mongodb-docker-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start MongoDB

Using Docker Compose:

```bash
docker compose -f mongo.yaml up -d
```

### 4. Run the application

```bash
node server.js
```

Open your browser:

`http://localhost:3030`

## Run with Docker

### Build the Docker image

```bash
docker build -t nodeapp:1.0 .
```

### Run the container

```bash
docker run -it -p 3030:3030 nodeapp:1.0
```

Make sure the MongoDB connection URI is configured to point to a MongoDB instance reachable from the container.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/signup` | Register a new user |
| GET | `/getUsers` | Retrieve registered users |

## Learning Outcome

Through this project, I gained practical experience in containerizing a Node.js application, working with Docker images and containers, managing persistent data using volumes, and connecting application services with MongoDB.

---

**Author:** Shweta Ithape
