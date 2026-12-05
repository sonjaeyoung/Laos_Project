# KD Express Multilingual Website

KD Express Korea-to-Laos purchasing and delivery guide website built from the provided Lao PPT. The app provides a responsive public website, Lao/English/Korean language switching, a product-link inquiry form, and a password-protected admin page for editing content.

## Portfolio / 포트폴리오

<a href="https://github.com/sonjaeyoung/portfolio" target="_blank" rel="noopener noreferrer">Portfolio / 포트폴리오</a>

## Stack

- Backend: Java 21, Spring Boot, Spring Security, Spring Data JPA, Flyway
- Frontend: Vue 3, TypeScript, Vite
- Database: PostgreSQL
- Utility: Python script for PPT text extraction/review

## Project layout

```text
backend/          Spring Boot REST API
frontend/         Vue public site and admin UI
scripts/          PPT extraction helper
docker-compose.yml PostgreSQL for local development
```

## Local setup

### 1. Start PostgreSQL

```bash
docker compose up -d postgres
```

The database is exposed on local port `15432` and maps to PostgreSQL port `5432` inside Docker.

### 2. Start the backend

```bash
cd backend
DATABASE_URL=jdbc:postgresql://localhost:15432/kdexpress \
DATABASE_USERNAME=kdexpress \
DATABASE_PASSWORD=kdexpress \
ADMIN_USERNAME=admin \
ADMIN_PASSWORD=admin123 \
./gradlew bootRun
```

Backend API runs on `http://localhost:19090`.

Change `ADMIN_PASSWORD` before using this beyond local testing.

### 3. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:19091` and proxies `/api` to the backend.

## Admin page

Open the site and click **Admin** in the header.

Default local credentials:

- Username: `admin`
- Password: `admin123`

The admin page can edit:

- Lao, English, and Korean section content
- Shopping site links
- Shipping/service rates
- Customer product-link inquiries and statuses

## Content source

The initial Lao content comes from the KD Express PPT with 14 slides. English and Korean text are editable draft translations seeded into the database.

To inspect PPT text manually:

```bash
python3 scripts/extract_ppt.py /path/to/KD_Express_Lao.pptx
```

## Verification commands

```bash
cd backend && ./gradlew test
cd frontend && npm run build
```

## Notes

- The frontend includes a small sample fallback message if the API is unavailable, but full admin and inquiry functionality requires the Spring Boot API and PostgreSQL.
- Flyway creates the schema and seeds the initial content automatically on backend startup.
