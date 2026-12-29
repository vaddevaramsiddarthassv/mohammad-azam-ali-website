# MAA · Mohammad Azam Ali — Personal Website

Official personal website of **Dr. Mohammad Azam Ali** — academician, social activist, NSS Programme Officer and national awardee (Indira Gandhi NSS National Award 2012–13 at Rashtrapati Bhavan; National Youth Award 2017–18).

> **EDUCATE | EMPOWER | INSPIRE**

## What's inside

| Section | Description |
|---|---|
| Home | Portrait hero, journey overview, award highlights |
| About MAA | Biography, vision & mission, social links |
| Academic Life | Education journey, qualifications, teaching experience |
| Social Service | NSS years 2004–2014, community work timeline |
| Evidence Archive | **262 indexed records** — certificates, photographs, press clippings and invitations with a full-screen viewer (zoom, rotate, share, deep links) and original PDF downloads |
| Gallery | Categorised photo galleries with lightbox |
| Media | Newspaper coverage and award-ceremony films |
| Contact | Working contact form (stores messages and emails the owner) |

## Tech stack

- **Frontend:** React 19 (Create React App + CRACO), Tailwind CSS, Framer Motion, Lenis smooth scroll, shadcn/ui components
- **Backend:** FastAPI (Python), MongoDB (Motor async driver), Emergent managed email
- **Assets:** 262 archive records, 22 original PDFs (341 pages), photographs

## Project structure

```
├── frontend/          React app (all pages, components and data)
│   ├── src/           Source code — pages, components, data
│   ├── public/        Static assets: images/, archive/, documents/, sitemap.xml, robots.txt
│   └── package.json
├── backend/           FastAPI app — contact form + email delivery
│   ├── server.py
│   ├── emailer.py     Email sending (managed email service)
│   └── email_guard.py Email safety checks
├── DEPLOYMENT_GUIDE.md  How to publish (Emergent / Netlify) + connect a custom domain
└── docs/VERIFICATION_REPORT.md  Content provenance and verification notes
```

## Run locally

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv && source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                  # edit values if needed
uvicorn server:app --host 0.0.0.0 --port 8001
```

Backend environment variables (`.env`):

| Variable | Purpose |
|---|---|
| `MONGO_URL` | MongoDB connection string (local or Atlas) |
| `DB_NAME` | Database name |
| `CORS_ORIGINS` | Allowed origins, e.g. `*` or your frontend URL |
| `EMERGENT_EMAIL_KEY` | Email service key (on Emergent this is injected automatically; without it the contact form returns "Email is not configured yet" but still stores messages) |

### 2. Frontend (React)

```bash
cd frontend
yarn install
cp .env.example .env    # set REACT_APP_BACKEND_URL to your backend URL
yarn start              # dev server on http://localhost:3000
yarn build              # production build in build/
```

## Publish to GitHub

This repository is GitHub-ready (no `node_modules`, no build output, no secret files — only `.env.example` templates).

**Option A — upload from the browser:** create a new repository at github.com/new, then upload this folder's contents (keep the same structure) and commit.

**Option B — from the command line:**

```bash
cd mohammad-azam-ali-website
git init
git add .
git commit -m "MAA - Mohammad Azam Ali personal website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

> Note: the `frontend/public/` folder is ~100 MB (original certificates and photographs), which is within GitHub's limits — the largest single file is 6 MB, well under the 100 MB per-file cap. Pushing may take a few minutes.

## Deploy

- **Emergent (recommended):** imports this repo and runs frontend + backend together, so the contact form works out of the box. Custom domain setup: see `DEPLOYMENT_GUIDE.md`.
- **Netlify (static only):** run `yarn build` in `frontend/` and drag the `build` folder to app.netlify.com/drop — everything works except the contact form's email delivery (it needs the backend).

## Contact

- Email: azam1991mohammad@gmail.com
- Website: www.mohammadazamali.com
