# ApplyTrack – Job Application Tracker

ApplyTrack is a full-stack web application that helps job seekers organize, track, and manage their job applications in one place.

Users can create an account, securely log in, record job applications, update application statuses, monitor their progress through an analytics dashboard, and manage their profiles.

## Features

### Authentication and Security
- User registration and login.
- Secure password hashing using BCrypt.
- JWT-based authentication.
- Protected routes and API endpoints.
- Change password functionality.

### Application Management
- Add new job applications.
- View all saved applications.
- Edit application details.
- Delete applications with confirmation.
- Track application statuses:
  - Applied
  - Online Assessment
  - Interview
  - Offer Received
  - Rejected

### Dashboard and Analytics
- View total job applications.
- Monitor application status statistics.
- Visualize application progress using charts.
- View recent applications.

### Search and Organization
- Search applications by company name or job title.
- Filter applications by status.
- Filter by date range.
- Sort applications by date and company name.
- Paginate application records.
- Export application data as CSV.
- View individual application details.

### Profile Management
- View user profile information.
- Change account password.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | CSS |
| Routing | React Router DOM |
| HTTP Client | Axios |
| Icons | Lucide React |
| Charts | Recharts |
| Backend | Java, Spring Boot |
| Security | Spring Security, JWT, BCrypt |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Screenshots

Screenshots of the application will be added here.

### Dashboard
![ApplyTrack Dashboard](docs/screenshots/dashboard.png)

### Applications
![Applications Management](docs/screenshots/applications.png)

### Add Application
![Add Application](docs/screenshots/add-application.png)

### Profile
![User Profile](docs/screenshots/profile.png)

> Note: Add the corresponding screenshots to `docs/screenshots/` using the filenames shown above.

## Project Structure

```text
ApplyTrack/
│
├── Backend/
│   └── backend/
│       ├── src/
│       │   ├── main/
│       │   │   ├── java/ApplyTrack/
│       │   │   │   ├── config/
│       │   │   │   ├── controller/
│       │   │   │   ├── dto/
│       │   │   │   ├── model/
│       │   │   │   ├── repository/
│       │   │   │   └── service/
│       │   │   └── resources/
│       │   └── test/
│       ├── pom.xml
│       └── mvnw.cmd
│
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── screenshots/
│
└── README.md
```

## Prerequisites

Install the following before running the project:

- Java JDK 17 or later
- Node.js and npm
- MySQL Server
- Git
- VS Code (recommended)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SwayamSiddhaMeher/ApplyTrack.git
cd ApplyTrack
```

### 2. Configure the MySQL Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE applytrack_db;
```

Create a dedicated MySQL user or use an existing database user with appropriate permissions.

### 3. Configure Backend Environment Variables

The backend uses environment variables for database credentials and the JWT secret.

Open PowerShell and configure:

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
$env:JWT_SECRET="YOUR_LONG_RANDOM_SECRET"
```

Replace the placeholders with your own values.

Keep these credentials private. Never commit real passwords or secrets to GitHub.

### 4. Run the Spring Boot Backend

Open a PowerShell terminal:

```powershell
cd Backend\backend
```

Run the application:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend will run at:

```text
http://localhost:8080
```

Access the API documentation, if enabled, at:

```text
http://localhost:8080/swagger-ui/index.html
```

### 5. Run the React Frontend

Open another terminal:

```powershell
cd Frontend
```

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## API Endpoints

Base URL: `http://localhost:8080/api`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |
| GET | `/auth/profile` | Get user profile |
| PUT | `/auth/change-password` | Change password |
| GET | `/applications` | Get user's applications |
| POST | `/applications` | Add an application |
| PUT | `/applications/{id}` | Update an application |
| DELETE | `/applications/{id}` | Delete an application |
| GET | `/dashboard/stats` | Get dashboard statistics |

Protected endpoints require a valid JWT access token in the Authorization header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Application Workflow

1. Register a new account.
2. Log in securely.
3. Access the dashboard.
4. Add job application details.
5. Update application statuses as the hiring process progresses.
6. Search, filter, sort, and organize applications.
7. Monitor application statistics.
8. Manage your profile and password.

## Future Enhancements

- Email reminders for application deadlines.
- Interview scheduling and preparation notes.
- Resume upload and management.
- Advanced analytics and reporting.
- Cloud deployment.
- Automated testing and CI/CD integration.

## Learning Outcomes

This project demonstrates practical implementation of:

- Full-stack web application development.
- REST API development using Spring Boot.
- JWT-based authentication and authorization.
- Database integration using Spring Data JPA and MySQL.
- React component development and state management.
- API integration using Axios.
- Data visualization using Recharts.
- Git and GitHub version control.

## Author

**Swayam Siddha Meher**

B.Tech – Computer Science and Engineering

GitHub: [SwayamSiddhaMeher](https://github.com/SwayamSiddhaMeher)

LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/swayam-siddha-meher-03ab29309/)

---

If you find this project useful, consider giving the repository a star!
