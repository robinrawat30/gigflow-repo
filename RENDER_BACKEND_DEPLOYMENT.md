# Render Backend (Node.js) Deployment Guide

To deploy your backend to Render correctly from your current project structure, use these exact settings.

## 1. Correct `package.json` Scripts
Your `server/package.json` should look like this (already verified):
```json
"scripts": {
  "start": "node server.js",
  "dev": "node --watch server.js"
}
```
> [!IMPORTANT]
> Render will automatically look for the `start` script. Ensure it is `node server.js` and **not** using `nodemon` or `--watch`.

## 2. Render Web Service Dashboard Settings

When creating a new **Web Service** on Render, configure it with these values:

| Field | Value |
| :--- | :--- |
| **Runtime** | `Node` |
| **Root Directory** | `server` (CRITICAL for Monorepos) |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |

## 3. Environment Variables
You must manually add these in the Render Dashboard (**Environment** tab):

*   `NODE_ENV`: `production`
*   `PORT`: `10000` (Render's default, but optional as Render sets it automatically)
*   `MONGO_URI`: Your MongoDB Atlas connection string (ends with `...mongodb.net/gigflow`)
*   `JWT_SECRET`: A long random string for security
*   `CLIENT_URL`: The URL of your deployed Frontend (e.g. `https://gigflow-client.vercel.app`)

---

## 4. Common Mistakes to Avoid (Why Deployments Fail)

1.  **Missing "Root Directory"**: If you don't set this to `server`, Render will look for `package.json` at the project root and fail with `Missing script: dev` or `package.json not found`.
2.  **Using `npm run dev`**: Never use `dev` in production. It usually relies on experimental features (like `--watch`) or local tools (like `nodemon`) that aren't optimized for production.
3.  **Wrong CORS Config**: If your `CLIENT_URL` is wrong, the frontend won't be able to talk to the backend.
4.  **IP Whitelisting**: If using MongoDB Atlas, make sure you allow "Access from Anywhere" (`0.0.0.0/0`) in your Atlas Network Access settings, otherwise Render won't be able to connect.
5.  **Case Sensitivity**: Windows is case-insensitive, but Render (Linux) is case-sensitive. Ensure your imports (e.g., `require('./models/User')`) exactly match the filename.

## 5. Deployment Checklist
- [x] `server.js` uses `process.env.PORT`.
- [x] `.env` is **NOT** pushed to GitHub (added to `.gitignore`).
- [x] All dependencies are in `package.json`.
- [x] Root Directory is set to `server` in Render settings.
