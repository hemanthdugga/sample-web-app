# Sample Web App – User Management System

A simple full-stack web application to manage users with persistent storage using SQLite.
Built to demonstrate frontend–backend integration, REST APIs, and database operations on an EC2 server.

This application is containerized using Docker to ensure consistent execution across different environments, from local development to production AWS EC2 instances.

## 🚀 Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Node.js
- Express.js

### Database
- SQLite (file-based persistent storage)

### Server / OS
- Amazon EC2
- Amazon Linux

## ✨ Features

- Add new users (Name, Email, Company)
- View all saved users in a table
- Delete all users with one click
- Persistent data storage using SQLite
- RESTful API design
- Clean and responsive UI

## Installation

### Prerequisites
* **Git**
* **Docker Engine**

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/hemanthdugga/sample-web-app.git
   cd sample-web-app
   ```

2. **Build the image**
    ```bash
    docker build -t sample-web-app:v1 .
    ```

3. **Run the container**
    ```bash
    docker run -d --name sample-web-app-container -p 3000:3000 sample-web-app:v1
    ```

4. **Verify using curl**
    ```bash
    curl -I http://localhost:3000/
    ```

![Demo](./assets/sample_web_app_docker.gif)
