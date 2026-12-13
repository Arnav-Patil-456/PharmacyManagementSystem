# Pharmacy Management System
# Pharmacy Inventory and Billing System

A full-stack Pharmacy Inventory and Billing Management System developed using **Java Spring Boot, React.js, and MySQL**. The application is designed to simplify pharmacy operations by managing medicine inventory, maintaining stock records, and handling billing operations through a centralized system.

## Project Overview

Managing a pharmacy manually can be time-consuming and prone to errors, especially when dealing with medicine stock, billing, and inventory records.

The Pharmacy Inventory and Billing System aims to digitize these operations by providing an organized platform for managing pharmacy-related activities.

The backend is developed using Spring Boot, which provides RESTful APIs for application operations. React.js is used to develop the frontend interface, while MySQL handles database storage and management.

## Key Features

- **Medicine Management:** Add, update, view, and manage medicine records.
- **Inventory Management:** Maintain medicine stock and inventory information.
- **Billing Management:** Generate and manage customer bills.
- **Medicine Search:** Search and retrieve medicine information.
- **Database Management:** Store and manage application data using MySQL.
- **REST API Integration:** Connect the frontend and backend through RESTful APIs.
- **User-Friendly Interface:** Provide an organized interface for pharmacy operations.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Backend | Java Spring Boot |
| Programming Language | Java |
| Database | MySQL |
| API Architecture | REST API |
| Build Management | Maven |
| IDE | Visual Studio Code |

## Project Architecture

The application follows a client-server architecture.

```text
           USER
             |
             v
      REACT FRONTEND
        (Vite)
             |
             | HTTP Requests
             | REST APIs
             v
      SPRING BOOT BACKEND
             |
       ----------------
       |      |       |
     REST   SERVICE  REPOSITORY
   CONTROLLER LAYER    LAYER
       |      |       |
       ----------------
             |
             v
         MYSQL DB
```

### Application Layers

1. **Frontend Layer:** React.js provides the user interface and communicates with the backend.
2. **Controller Layer:** Handles incoming HTTP requests and returns appropriate responses.
3. **Service Layer:** Contains the application's business logic.
4. **Repository Layer:** Handles database operations using Spring Data JPA.
5. **Database Layer:** MySQL stores medicine, inventory, billing, and related application records.

## Project Structure

```text
PharmacyManagementSystem/
│
├── Artifact-pharmacy-management/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── Group/
│   │   │   │       └── com/
│   │   │   │           └── pharmacy/
│   │   │   │               └── Artifact/
│   │   │   │                   └── pharmacy_management/
│   │   │   │                       ├── controller/
│   │   │   │                       ├── service/
│   │   │   │                       ├── repository/
│   │   │   │                       ├── model/
│   │   │   │                       └── PharmacyManagementApplication.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

*Note: The structure above represents the main application components. Individual files and packages may vary as development progresses.*

## Prerequisites

Make sure the following software is installed:

- Java Development Kit (JDK 25 or compatible configured JDK)
- Apache Maven
- Node.js and npm
- MySQL Server 8.0
- Visual Studio Code or any preferred IDE
- Git

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project directory:

```bash
cd PharmacyManagementSystem
```

### 2. Database Configuration

Start your MySQL server and create the database:

```sql
CREATE DATABASE pharmacy_db;
```

Open the backend configuration file:

`Artifact-pharmacy-management/src/main/resources/application.properties`

Configure the database connection:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/pharmacy_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

server.port=8080
```

Replace `YOUR_PASSWORD` with your MySQL password.

**Important:** Do not upload actual database credentials to a public GitHub repository.

### 3. Run the Spring Boot Backend

Open a terminal and navigate to the backend directory:

```bash
cd Artifact-pharmacy-management
```

Run the application using Maven:

```bash
mvn spring-boot:run
```

The backend server will start at:

```text
http://localhost:8080
```

### 4. Run the React Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL, generally:

```text
http://localhost:5173
```

Open the URL in your browser to access the application.

## Running the Application

To run the complete application:

1. Start the MySQL database server.
2. Start the Spring Boot backend.
3. Start the React frontend.
4. Open the frontend URL in your browser.
5. Use the application interface to access the available pharmacy management functionalities.

## Future Enhancements

The following features can be considered for future development:

- User authentication and role-based access control.
- Medicine expiry date tracking and notifications.
- Automatic low-stock alerts.
- Advanced sales and inventory reports.
- Daily, weekly, and monthly sales analytics.
- PDF invoice generation.
- Barcode scanning for medicine identification.
- Supplier and purchase management.
- Cloud database integration.
- Deployment to a cloud hosting platform.

## Learning Outcomes

Through this project, the following concepts are explored:

- Full-stack application development.
- Java and Spring Boot application development.
- RESTful API development and integration.
- React component-based frontend development.
- MySQL database design and management.
- Backend architecture using Controller, Service, and Repository layers.
- Frontend-backend communication.
- Application development using Maven and npm.
- Version control and project management using Git and GitHub.

## Author

**Arnav Patil**

Electronics and Telecommunication Engineering Student

## License

This project is developed for educational purposes and academic project demonstration.
