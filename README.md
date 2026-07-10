# Full Stack Authentication System with Opaque Tokens, Kafka & Debezium

This project provides a secure user authentication system using React for the frontend, Node.js Express for the backend, and MySQL for the database. It uses opaque tokens for session management, which allows the server to revoke sessions immediately by removing the token from the database. The stack also includes Apache Kafka and Debezium to support Change Data Capture (CDC) for real-time data streaming.

## Key Features of the Architecture
- Opaque Tokens: The system uses cryptographically secure random strings as session keys. The token state and expiration are managed directly in the database.
- Authentication: React attaches the token to the Authorization: Bearer header for all authenticated API requests.
- Initialization: On startup, the system automatically creates the database schema and seeds an administrator user.
- Event Streaming: The stack is integrated with Confluent Kafka and Debezium, making the database ready for immediate event streaming.

## Prerequisites

The following tools must be installed:

- Docker Desktop (including Docker Compose)
- Git

## Getting Started
### Step 1: Clone the Repository

git clone https://github.com/Elad-Eytan/Junior_SRE_Test.git
cd "Junior SRE Test"


2. Launch the system

Run this command in your terminal from the project root:

- docker compose up --build

This command performs the following actions:

* Builds the React frontend and Node.js backend services.
* Starts the MySQL, Zookeeper, Kafka, and Debezium containers.
* Executes the initial SQL script to set up the database schema.
* Seeds the default administrator user into the database.

## Default Credentials
Use these credentials to log in immediately:

* Email: admin@example.com
* Password: admin123

## Port Mappings

Once the containers are running, you can access the services at these locations:

* React Frontend: http://localhost:3000
* Node.js API: http://localhost:5000
* Debezium API: http://localhost:8083
* MySQL: localhost:3306 (User: root, Password: password)

## Verification

Form Validation

The frontend performs client-side validation to ensure emails contain an @ symbol and passwords are at least 6 characters long.

## Token Lifecycle

* Log in using the default credentials.
* Open the browser DevTools (F12), go to the Application tab, and select Local Storage.
* A 64-character hex string will appear as the token.
* The backend validates this token against the database on every request to check for expiration and active status.