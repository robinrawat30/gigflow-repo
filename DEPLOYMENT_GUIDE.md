# GigFlow Deployment Guide

You do **NOT** need to separate your code into two different GitHub repositories. You can keep your current structure (Monorepo) and deploy from a single repository.

Most modern hosting platforms allow you to specify a **Root Directory** for your project.

## Strategy: Monorepo Deployment

You will push your entire `GigFlow` folder to **one** GitHub repository. Then, you will connect that same repository to two different hosting services (or two projects on the same service).

---

### 1. Frontend Deployment (e.g., Vercel, Netlify)

**Recommended for:** `client` folder.

1.  **New Project**: Go to Vercel/Netlify and import your `GigFlow` GitHub repository.
2.  **Root Directory**: specific the **Root Directory** setting (usually under "Edit" or "Build Settings") to `client`.
    *   *The platform will now act as if the `client` folder is the top-level folder.*
3.  **Build Command**: `npm run build` (vite build)
4.  **Output Directory**: `dist`
5.  **Environment Variables**: Add any client-side env vars here.

### 2. Backend Deployment (e.g., Render, Railway, Heroku)

**Recommended for:** `server` folder.

1.  **New Web Service**: Go to Render/Railway and connect your `GigFlow` GitHub repository.
2.  **Root Directory**: Go to settings and set the **Root Directory** to `server`.
3.  **Build Command**: `npm install`
4.  **Start Command**: `npm start` (Make sure your `package.json` has `node server.js` as the start script).
5.  **Environment Variables**:
    *   `MONGO_URI`: Your production database string (MongoDB Atlas).
    *   `JWT_SECRET`: A strong secret key.
    *   `CLIENT_URL`: The URL of your deployed Frontend (from Step 1).

---

### Summary Table

| Feature | Frontend Host (Vercel) | Backend Host (Render) |
| :--- | :--- | :--- |
| **Repository** | `github.com/user/GigFlow` | `github.com/user/GigFlow` |
| **Root Directory** | `client` | `server` |
| **Build Command** | `npm run build` | `npm install` |
| **Start Command** | (Automatic) | `npm start` |

## Option B: Separate Repositories (Not Required)

If you *really* prefer, you can split them into two repos.
*   **Pros**: Cleaner separation, easier CI/CD pipelines if they are complex.
*   **Cons**: Harder to sync changes, more management overhead.

**Verdict**: Stick with the Monorepo (Option A) for now. It's standard practice and easier to manage.
