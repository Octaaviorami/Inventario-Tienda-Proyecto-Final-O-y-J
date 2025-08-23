# Gestión de Inventario

This project is a full-stack inventory management application, with a Java Spring Boot backend and a plain HTML, CSS, and JavaScript frontend.

## How to Run

### Backend

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Run the Spring Boot application using Maven:**
    ```bash
    ./mvnw spring-boot:run
    ```
    The backend will start on `http://localhost:8080`.

### Frontend

1.  **Open the `frontend/admin.html` file in your web browser.**

    You can do this by right-clicking the file and selecting "Open with" your favorite browser, or by using a simple HTTP server. For example, if you have Python installed, you can run the following command from the `frontend` directory:

    ```bash
    # For Python 3
    python -m http.server
    ```
    Then, navigate to `http://localhost:8000/admin.html` in your browser.

## Database

The application uses a PostgreSQL database. The configuration is in `backend/src/main/resources/application.properties`. A `docker-compose.yml` file is provided to easily start a PostgreSQL container with the required configuration.

To start the database:
```bash
docker-compose up -d
```
