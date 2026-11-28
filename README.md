# Expense Tracker

A full-stack expense management web application that lets users add, view, update, and delete their expense records. The backend is built with Java and Spring Boot REST APIs and stores data in MySQL. The frontend uses HTML, CSS, JavaScript, and AJAX to update the page dynamically without reloading.

## Features

- Add, view, edit, and delete expense records (full CRUD)
- Persistent storage in a MySQL database
- Dynamic page updates with JavaScript and AJAX
- REST API backend built with Spring Boot
- [Add more here, e.g. categories, monthly totals, charts, search or filters]

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Java, Spring Boot 3.5, Spring Web, Spring Data JPA |
| Database | MySQL |
| Frontend | HTML, CSS, JavaScript, AJAX |
| Build tool | Maven |

## Getting Started

### Prerequisites

- Java 17 or later
- Maven (or use the included Maven wrapper)
- MySQL 8 or later

### 1. Clone the repository

```bash
git clone https://github.com/Nikshita-Vasu/REPO-NAME.git
cd REPO-NAME
```

### 2. Create the database

```sql
CREATE DATABASE expense_tracker;
```

### 3. Configure the connection

Open `src/main/resources/application.properties` and set your own MySQL details:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/expense_tracker
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```

Never commit real passwords to a public repository.

### 4. Run the application

```bash
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd spring-boot:run`.

The app starts at **http://localhost:8080**.

## API Endpoints

> Replace these with the endpoints in your controller.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/expenses` | List all expenses |
| POST | `/api/expenses` | Add a new expense |
| PUT | `/api/expenses/{id}` | Update an expense |
| DELETE | `/api/expenses/{id}` | Delete an expense |

## Project Structure

```
src/main/java/com/expensetracker/expense_tracker/   Java source (controllers, services, repositories, models)
src/main/resources/static/                          HTML, CSS, and JavaScript frontend
src/main/resources/application.properties           Database and app configuration
pom.xml                                             Maven dependencies
```


## Author

**Nikshita Vasu**
Email: nikshitavasu@gmail.com
GitHub: [Nikshita-Vasu](https://github.com/Nikshita-Vasu)
