# Meltora

Meltora is a React frontend with a small Flask backend.

## Live demo

After the GitHub Pages workflow completes, the storefront is available at
<https://cpayal878-dot.github.io/meltora/>. It runs in demo mode: orders are
not saved or sent to a backend.

## Requirements

- Node.js and npm
- Python 3

## Run locally

Start the backend from the project root:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python backend\app.py
```

In a second terminal, start the frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The frontend calls the backend at
`http://127.0.0.1:5000`; keep the backend running while using the app.

## Deployment

Pushing to `main` builds and deploys the storefront to GitHub Pages. If Pages
has not been enabled for the repository yet, set **Settings → Pages → Build
and deployment → Source** to **GitHub Actions**.
