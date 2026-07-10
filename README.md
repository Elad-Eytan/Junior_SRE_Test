# Full-Stack Authentication System with Opaque Tokens, Kafka & Debezium

This project implements a secure user authentication system using **React** (Frontend), **Node.js Express** (Backend), and **MySQL** (Database). It utilizes stateful **Opaque Tokens** stored in the database for secure session management and server-side revocation. The entire stack includes **Apache Kafka** and **Debezium** for Change Data Capture (CDC) capability.

## Architecture Highlights
- **Opaque Tokens**: Cryptographically secure random strings used as session keys. Token state and expiration (`expires_at`) live strictly in the database.
- **HTTP Headers**: React attaches the token inside the `Authorization: Bearer <token>` header for authenticated requests.
- **Database Initialization**: Automated schema creation and default administrator user injection on startup.
- **Event-Driven Ready**: Bundled with Confluent Kafka and Debezium Connectors for immediate DB streaming integration.

---

## Getting Started & Running the Project

The entire environment is containerized and can be launched using a single command.

### Step 1: Clone the Repository
```bash
git clone https://github.com/Elad-Eytan/Junior_SRE_Test.git
cd "Junior SRE Test"
```

### Step 2: Start the System (Single Command)
Run the following command in your terminal at the root directory of the project:
```bash
docker compose up --build
```

This single command will automatically:
1. Build the React Frontend and Node.js Backend services.
2. Spin up MySQL, Zookeeper, Apache Kafka, and Debezium containers.
3. Automatically run `mysql-init/init.sql` to import the schema structure.
4. **Seed a default user** into the database.

---

## Default Credentials (Seed User)
You can log in immediately using the pre-seeded account:
- **Email**: `admin@example.com`
- **Password**: `admin123`

---

## Port Mappings
Once the stack is running, you can access the components at:
- **React Frontend**: [http://localhost:3000](http://localhost:3000)
- **Node.js API Service**: [http://localhost:5000](http://localhost:5000)
- **Debezium Kafka Connect API**: [http://localhost:8083](http://localhost:8083)
- **MySQL Database**: `localhost:3306` (User: `root`, Password: `password`)

---

## Project Verification

### 1. Form Validation
- The frontend enforces client-side validation (checks for a valid `@` symbol in email and a minimum of 6 characters for the password).

### 2. Opaque Token Lifecycle
1. Open the browser DevTools (`F12`), go to the **Application** tab, and click **Local Storage**.
2. Log in using the default credentials.
3. You will see a `token` generated as a raw 64-character hex string.
4. The backend verifies this token on every request via a quick SQL lookup and expiration evaluation.
