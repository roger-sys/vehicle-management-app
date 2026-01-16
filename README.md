# Vehicle Management App

A simple Vehicle Management System using Spring Boot and Angular.

## Prerequisites
- Java 17+
- Node.js
- MySQL

## Setup

1.  **Database**: Create a MySQL database named `vehicle_db`.
    ```sql
    CREATE DATABASE vehicle_db;
    ```
    Update `backend/src/main/resources/application.properties` if your credentials differ from `root`/`password`.

2.  **Backend**:
    ```bash
    cd backend
    # Run using the wrapper
    java -Dmaven.multiModuleProjectDirectory=. -cp .mvn/wrapper/maven-wrapper.jar org.apache.maven.wrapper.MavenWrapperMain spring-boot:run
    ```

3.  **Frontend**:
    ```bash
    cd frontend
    npm install
    npm start
    ```

4.  **Access**: Open `http://localhost:4200`.
