# Gestión de Inventario

This project is a full-stack inventory management application, with a Java Spring Boot backend and a plain HTML, CSS, and JavaScript frontend.

## How to Run

1.  **Start the database using Docker Compose:**
    ```bash
    docker-compose up -d
    ```

2.  **Navigate to the `backend` directory:**
    ```bash
    cd backend
    ```

3.  **Run the Spring Boot application using Maven:**
    ```bash
    ./mvnw spring-boot:run
    ```
    The application will start on `http://localhost:8080`.

4.  **Open your web browser and navigate to `http://localhost:8080/admin.html`** to access the application.

## Database

The application uses a PostgreSQL database. The configuration is in `backend/src/main/resources/application.properties`. A `docker-compose.yml` file is provided to easily start a PostgreSQL container with the required configuration.
