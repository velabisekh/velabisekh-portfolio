# Velabisekh K — Personal Portfolio

A personal developer portfolio built with React, Vite, FastAPI, and PostgreSQL. It showcases my professional experience, technical skills, projects, and provides a working contact form.

## Features

- Responsive portfolio website
- About, Skills, Experience, Projects, and Education sections
- Contact form with backend API integration
- Contact messages stored in Neon PostgreSQL
- Email notifications using Resend
- Input validation using Pydantic
- REST API built with FastAPI

## Tech Stack

**Frontend**
- React
- Vite
- JavaScript
- Bootstrap
- CSS

**Backend**
- Python
- FastAPI
- SQLAlchemy
- Pydantic

**Database and Services**
- PostgreSQL (Neon)
- Resend Email API

## Project Structure

```text
portfolio/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── app.py
│   │   ├── database.py
│   │   └── init_db.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── sections/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/velabisekh/velabisekh-portfolio.git
cd portfolio
```

### 2. Backend Setup

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL=postgresql+psycopg2://USER:PASSWORD@HOST/DATABASE?sslmode=require
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=onboarding@resend.dev
NOTIFICATION_EMAIL=your_email@example.com
```

Initialize the database table:

```bash
python -m app.init_db
```

Start the API:

```bash
uvicorn app.app:app --reload
```

API documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a reference.

For local development:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## Contact Form Workflow

1. Visitor submits the contact form.
2. React sends the form data to the FastAPI endpoint.
3. FastAPI validates the submitted data.
4. SQLAlchemy stores the message in PostgreSQL.
5. Resend sends an email notification.
6. The frontend displays the submission result.

## API Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | API health check |
| POST | `/api/contact` | Submit a contact message |

## Environment Variables

Never commit actual `.env` files, database credentials, or API keys.

Use `.env.example` files as templates and configure your own environment variables.

## Author

**Velabisekh K**

- GitHub: https://github.com/velabisekh
- LinkedIn: https://linkedin.com/in/velabisekh
- Email: velabisekhk@gmail.com
