# Node.js + MongoDB Application using Docker

A simple user registration web application built using **Node.js, Express.js, and MongoDB**, and containerized using **Docker**.

This project was developed as a hands-on learning exercise to understand Docker fundamentals, containerization, image creation, port mapping, volumes, networking, and Docker Compose.

## Project Overview

The application allows users to register by entering their email, username, and password. The backend processes registration requests and stores user information in MongoDB.

Docker is used to package the Node.js application into a container, making it easier to run in an isolated and consistent environment.

## Features

- User registration with email, username, and password.
- REST API development using Express.js.
- MongoDB integration for storing user information.
- Password hashing using bcrypt.
- Simple frontend using HTML, CSS, and JavaScript.
- Docker-based application containerization.
- MongoDB and Mongo Express setup using Docker Compose.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Password Security | bcrypt |
| Database Management | Mongo Express |
| Containerization | Docker |
| Multi-container Management | Docker Compose |
| Version Control | Git and GitHub |

## Project Structure

```text
Node-App/
│
├── public/
│   └── index.html
│
├── screenshots/
│   ├── application.png
│   ├── mongodb.png
│   ├── docker-containers.png
│   ├── dockerhub.png
│   └── bind-mount.png
│
├── server.js
├── package.json
├── package-lock.json
├── Dockerfile
├── mongo.yaml
├── .gitignore
└── README.md
```

## Application Architecture

```text
             User
              |
              v
       Frontend (HTML/CSS/JS)
              |
              v
       Node.js + Express
          (Port 3030)
              |
              v
           MongoDB
         (Port 27017)
              |
              v
       Database: my-sample-db
          Collection: users
```

## How the Application Works

1. The user opens the registration page through the browser.
2. The user enters an email, username, and password.
3. The frontend sends the registration details to the backend using an HTTP POST request.
4. Express.js receives the request and processes the submitted data.
5. The backend checks the input and verifies whether the email already exists.
6. The password is hashed using bcrypt before storage.
7. The user information is inserted into the MongoDB `users` collection.
8. The backend sends a response to the frontend indicating the registration result.

## Docker Implementation

Docker was used to containerize the Node.js application.

### 1. Creating a Dockerfile

A Dockerfile defines the instructions required to package the application.

```dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3030

CMD ["node", "server.js"]
```

### 2. Building the Docker Image

```powershell
docker build -t nodeapp:1.0 .
```

This command builds a Docker image containing the application code and its required dependencies.

### 3. Running the Container

```powershell
docker run -it -p 3030:3030 nodeapp:1.0
```

- `-it`: Runs the container with an interactive terminal.
- `-p 3030:3030`: Maps the host port to the container port.

The application can then be accessed at:

`http://localhost:3030`

### 4. MongoDB and Mongo Express Using Docker Compose

Docker Compose is used to manage the MongoDB and Mongo Express services.

```powershell
docker compose -f mongo.yaml up -d
```

MongoDB stores the application data, while Mongo Express provides a web-based interface to view and manage database records.

### 5. Docker Volumes and Bind Mounts

I also practised Docker volumes and bind mounts to understand data persistence and file sharing between the host machine and containers.

Example bind mount:

```powershell
docker run -it -v "C:\Users\shwet\OneDrive\Desktop\data:/test/data" ubuntu
```

This mounts the Windows Desktop `data` directory inside the Ubuntu container at `/test/data`.

Files created or modified inside the mounted directory are reflected on the Windows host as well.

## Screenshots

### 1. Application Interface

The registration form used to collect user details.

![Node.js Application](screenshots/application.png)

### 2. MongoDB Database

Mongo Express displaying the `my-sample-db` database and its `users` collection.

![MongoDB Database](screenshots/mongodb.png)

### 3. Docker Containers

Running containers demonstrating the Node.js application and database services.

![Docker Containers](screenshots/docker-containers.png)

### 4. Docker Hub Repository

The published Docker image, demonstrating image creation and distribution through Docker Hub.

![Docker Hub](screenshots/dockerhub.png)

### 5. Docker Bind Mount Practical

Demonstration of file sharing between a Windows host directory and an Ubuntu container.

![Docker Bind Mount](screenshots/bind-mount.png)

## Docker Hub

The application Docker image has also been published to Docker Hub.

**Docker Hub Repository:** [Add Your Docker Hub Repository Link Here]

Example image build and push commands:

```powershell
docker build -t YOUR-DOCKERHUB-USERNAME/node-app:latest .

docker login

docker push YOUR-DOCKERHUB-USERNAME/node-app:latest
```

## What I Learned

Through this hands-on project, I gained practical experience with:

- Understanding Docker architecture and containerization.
- Working with Docker images and containers.
- Writing Dockerfiles and building custom images.
- Running containers in interactive and detached modes.
- Port mapping and container communication.
- Managing persistent data using Docker volumes.
- Sharing files using bind mounts.
- Creating and managing containers using Docker Compose.
- Connecting a Node.js application with MongoDB.
- Publishing Docker images to Docker Hub.

## Future Improvements

- Add user login and authentication.
- Improve application validation and error handling.
- Use environment variables and Docker secrets for configuration.
- Containerize the Node.js and MongoDB services together using Docker Compose.

---

**Developed by Shweta Ithape**

[GitHub](https://github.com/shweta-ithape) | [Docker Hub](https://hub.docker.com/repositories/shweta123456789)
