# Simple Auth App

## Folder Structure

```text
root/
  frontend/
  backend/
  .github/workflows/
```

## Local Run

```bash
createdb -U postgres authdb
```

```bash
cd backend
uvicorn main:app --reload
```

```bash
cd frontend
npm install
npm run dev
```

## Render

```bash
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 10000
```

## Vercel

```bash
npm run build
```

Output directory:

```bash
dist
```

## Supabase

```bash
Use the Supabase PostgreSQL connection string as DATABASE_URL
```
