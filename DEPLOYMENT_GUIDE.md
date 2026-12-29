# AZAM ALI – THE CHANGE MAKER
## Deployment Guide · Netlify + www.mohammadazamali.com

This package has two parts:

| Folder | What it is |
|---|---|
| `site/` | The **production-ready static website** (built React app): all pages, 263 archive items, original PDFs, photographs. Drag-and-drop ready for Netlify. |
| `source/frontend/` | Full React source code (Tailwind CSS, Framer Motion, Lenis). |
| `source/backend/` | FastAPI backend for the **working contact form** (stores messages + emails them to azam1991mohammad@gmail.com). |

---

### Option A — Netlify (static website)

1. Unzip this file on your computer.
2. Open **https://app.netlify.com/drop** (log in or create a free account).
3. Drag the **`site`** folder onto the page. Netlify publishes it and gives you a `*.netlify.app` link.
4. *Site configuration → Change site name* → e.g. `mohammadazamali`.

> **Important — contact form:** Netlify only hosts static files. Every page, the archive, the certificate viewer, the gallery and media work fully on Netlify. The **contact form needs the backend**: either publish on Emergent (Option B), which runs the backend automatically, or rebuild the frontend with `REACT_APP_BACKEND_URL` pointing to a hosted copy of `source/backend`. Without a backend, the form shows a friendly "could not send" message. The email and social links in the Contact section still work everywhere.

The `_redirects` file is already included, so deep links like `/archive?item=A180` work on Netlify.

### Option B — Emergent (full website + working contact form)
Click **Deploy** in Emergent. This publishes the frontend and backend together, and the contact form delivers emails immediately.

---

### Connecting www.mohammadazamali.com

**On Netlify:**
1. Netlify → your site → **Domain management → Add a domain** → enter `www.mohammadazamali.com` → Verify → Add.
2. At your domain registrar (where you bought the domain), open DNS settings:
   - **CNAME** record: Host `www` → Value `<your-site-name>.netlify.app`
   - **A** record: Host `@` (root) → Value `75.2.60.5` (Netlify load balancer), so `mohammadazamali.com` redirects to `www`.
3. Wait for DNS to update (from a few minutes up to 24–48 hours). Netlify then issues a free HTTPS certificate automatically (*Domain management → HTTPS*).

> Your domain currently points to an existing WordPress site. Changing DNS replaces that site, so back it up first if you need it.

**On Emergent:** Deployments → Custom domain → enter `www.mohammadazamali.com` and follow the DNS records shown there.

---

### Rebuilding from source (developers)
```
cd source/frontend
yarn install
REACT_APP_BACKEND_URL=https://<your-backend-host> yarn build      # output: build/
```
Backend: `pip install -r requirements.txt`, set `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS`, `EMERGENT_EMAIL_KEY`, then run `uvicorn server:app --host 0.0.0.0 --port 8001`.
