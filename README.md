# AlertX – Backend Health Monitoring System

A backend service monitoring application built with **NestJS, TypeScript, PostgreSQL, and TypeORM**. AlertX provides APIs for registering services and performing HTTP-based health checks to track service availability and performance.

## Features

- **Service Registration:** Register services for health monitoring.
- **HTTP Health Checks:** Execute HTTP-based checks against registered services.
- **Response Time Tracking:** Record service response times.
- **Status Monitoring:** Track service health status.
- **Error Tracking:** Store error information for troubleshooting.
- **Persistent Storage:** Store service details and monitoring results in PostgreSQL.

## Tech Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend framework |
| TypeScript | Programming language |
| PostgreSQL | Relational database |
| TypeORM | Database ORM |
| REST APIs | Application interfaces |

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Installation

```bash
git clone https://github.com/pratyush0399/alterX.git
cd alterX
npm install
```

### Environment Configuration

Create a `.env` file in the project root and configure your database connection.

Use the environment variables expected by your application.

### Run the Application

Development:

```bash
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

## Testing

```bash
npm run test
npm run test:e2e
npm run test:cov
```

## Future Improvements

- Scheduled health-check execution
- Alert notifications
- Monitoring dashboards
- Historical health metrics

## License

This project is available under the MIT License.