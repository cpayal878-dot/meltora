# Meltora

Meltora is a React frontend with a small Flask backend.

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
