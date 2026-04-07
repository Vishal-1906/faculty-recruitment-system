# Deployment Guide

This project is easiest to deploy as:

- `backend` on Render
- `frontend` on Vercel
- database on MongoDB Atlas

## 1. Prepare the database

Create a MongoDB Atlas cluster and copy the connection string.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/faculty-recruitment
```

## 2. Deploy the backend on Render

Create a new **Web Service** from your GitHub repo.

Use these settings:

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`

Add these environment variables in Render:

```env
PORT=10000
MONGO_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-long-random-secret
CLIENT_URL=https://your-frontend-domain.vercel.app
NODE_ENV=production
```

After deploy, your backend URL will look like:

```text
https://your-backend-domain.onrender.com
```

Test it in the browser:

```text
https://your-backend-domain.onrender.com/
```

It should respond with:

```text
Faculty Recruitment System API is running
```

## 3. Deploy the frontend on Vercel

Import the same GitHub repo into Vercel.

Use these settings:

- Root Directory: `frontend`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`

Add these environment variables in Vercel:

```env
VITE_API_URL=https://your-backend-domain.onrender.com/api
VITE_SERVER_URL=https://your-backend-domain.onrender.com
```

The included `frontend/vercel.json` ensures React routes work when you refresh the page.

## 4. Connect frontend and backend

Once Vercel gives you the final frontend URL:

1. Copy that URL.
2. Open Render service settings.
3. Update `CLIENT_URL` to that exact Vercel URL.
4. Redeploy the backend.

## 5. Important note about file uploads

This backend stores uploaded files in `backend/uploads`.

That works locally, but on Render the filesystem is temporary. Uploaded resumes and documents may disappear after a restart or redeploy.

For production, move uploads to a cloud storage service such as:

- Cloudinary
- AWS S3
- Supabase Storage

## 6. Local env files

Create these local files if needed:

- `backend/.env`
- `frontend/.env`

You can copy from:

- `backend/.env.example`
- `frontend/.env.example`

## 7. Quick deploy checklist

- MongoDB Atlas database created
- backend deployed on Render
- frontend deployed on Vercel
- `CLIENT_URL` matches your Vercel domain
- `VITE_API_URL` points to `/api`
- `VITE_SERVER_URL` points to backend root
- login, register, and file upload tested
