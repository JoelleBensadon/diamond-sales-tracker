cat > README.md <<'EOF'
# DiamondLive – Inventory & Sales Tracker

## Project Overview

DiamondLive is a full-stack web application designed to help diamond businesses manage their inventory and track sales. I chose this project because I work in the diamond industry and wanted to create an application that could be useful in a real business environment.

## Features

- Dashboard displaying inventory, sales, and revenue statistics
- Diamond inventory with search and filtering
- Individual diamond details
- Add, edit, and delete diamonds
- Record sales and automatically update inventory status
- Sales history
- JWT authentication
- Admin and employee roles
- Protected routes
- Form validation and error handling
- Persistent light and dark modes
- Responsive desktop and mobile layouts
- Automated testing
- Lazy-loaded pages

## Technologies Used

### Front End
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Context API
- Lucide React

### Back End
- Python
- Flask
- SQLite
- Flask-JWT-Extended
- Flask-CORS
- Gunicorn

### Testing and Deployment
- Vitest
- React Testing Library
- GitHub
- Vercel
- Render

## Live Deployment

- Front End: https://diamond-sales-tracker.vercel.app
- REST API: https://diamond-sales-tracker-api.onrender.com
- GitHub: https://github.com/JoelleBensadon/diamond-sales-tracker

## Demo Accounts

| Role | Username | Password |
|---|---|---|
| Administrator | admin | password |
| Employee | employee | password |

Administrators can manage inventory and record sales. Employees can view inventory, access the dashboard, and record sales, but cannot access administrative features.

These credentials are intended for demonstration purposes only.

## Local Installation

Clone the repository:

    git clone https://github.com/JoelleBensadon/diamond-sales-tracker.git
    cd diamond-sales-tracker

Install front-end dependencies:

    npm install

Create the environment file:

    cp env.example .env

Set the API URL in the environment file:

    VITE_API_URL=http://127.0.0.1:5000

Start the backend in a separate terminal:

    cd backend
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    python app.py

Start the front end from the project directory:

    npm run dev

## Testing

The application includes 14 automated tests across four test files covering:

- Diamond image rendering
- Protected routes
- Theme management
- API requests

Run the tests:

    npm test -- --run

Create a production build:

    npm run build

All 14 automated tests passed, and the production build completed successfully during development.

## Project Structure

- src/components – Reusable UI components
- src/pages – Application pages
- src/context – Authentication and theme management
- src/hooks – Custom API hook
- src/services – REST API communication
- src/types – TypeScript interfaces
- src/test – Testing configuration
- backend – Flask API and SQLite database
- public/diamonds – Diamond images
- screenshots – Application screenshots


## Screenshots

### Home Page
![Home Page](screenshots/Screenshot%202026-12-29%20at%206.16.41%E2%80%AFPM.png)

### Login Page
![Login Page](screenshots/Screenshot%202026-12-29%20at%206.17.09%E2%80%AFPM.png)

### Dashboard
![Dashboard](screenshots/Screenshot%202026-12-29%20at%206.17.40%E2%80%AFPM.png)

### Inventory
![Inventory](screenshots/Screenshot%202026-12-29%20at%206.17.58%E2%80%AFPM.png)

### Add Diamond Form
![Add Diamond](screenshots/Screenshot%202026-12-29%20at%206.18.08%E2%80%AFPM.png)

### Mobile View
![Mobile View](screenshots/Screenshot%202026-12-29%20at%206.22.32%E2%80%AFPM.png)

### Vercel Deployment
![Vercel Deployment](screenshots/Screenshot%202026-12-29%20at%206.22.51%E2%80%AFPM.png)

## Project Limitations

This application uses fictional inventory data and demonstration accounts. Diamond images are representative. The deployed SQLite database may reset when the Render service restarts or redeploys.

## Author

Joelle Bensadon

Touro University

MCON 505 – Front-End Frameworks

Fall 2026
