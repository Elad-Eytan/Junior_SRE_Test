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

<<<<<<< HEAD
## Getting Started
=======
### Step 1: Clone the Repository
```bash
git clone https://github.com/Elad-Eytan/Junior_SRE_Test.git
cd "Junior SRE Test"
```
>>>>>>> e002d5d3f3229d72e12e531c7cd1e94422a27aa5

The application environment is fully containerized.

1. Clone the repository:
    git clone <YOUR_REPOSITORY_URL>
    cd "Junior SRE Test"