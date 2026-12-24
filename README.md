# Social App (MERN)
## Backend
cd backend && npm install
.env.example ko copy karke .env banayein, phir: npm run dev
## Frontend (naya terminal)
cd frontend && npm install && npm run dev
Browser: http://localhost:5173

## Deploy (Vercel)
Do alag projects, ek hi GitHub repo se.
Backend: Root Directory `backend`, env MONGO_URI, JWT_SECRET, CLIENT_URL (frontend ka URL, aakhir mein / nahi). Storage mein public Blob store banakar connect karein.
Frontend: Root Directory `frontend`, env VITE_API_URL=https://<backend>.vercel.app/api
Env badalne ke baad redeploy karein.
