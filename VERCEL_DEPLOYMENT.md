# Deploying GigFlow Frontend to Vercel

Your GitHub repository is ready for deployment! Here's how to deploy your **frontend** to Vercel.

## Prerequisites
- GitHub repository: `https://github.com/robinrawat30/gigflow.git` ✓
- Vercel account (sign up at [vercel.com](https://vercel.com) with your GitHub account)

## Deployment Steps

### 1. Import Your Project
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your GitHub repository: `robinrawat30/gigflow`
4. Click **"Import"**

### 2. Configure Project Settings
When Vercel shows the configuration screen, set these values:

| Setting | Value | Why? |
| :--- | :--- | :--- |
| **Framework Preset** | `Vite` | Auto-detected, or select manually |
| **Root Directory** | `client` | **CRITICAL:** Your frontend code is in the `client` folder |
| **Build Command** | `npm run build` | Builds the production bundle |
| **Output Directory** | `dist` | Vite outputs to `dist` by default |
| **Install Command** | `npm install` | Standard dependency installation |

### 3. Environment Variables
Click **"Environment Variables"** and add:

| Key | Value | Description |
| :--- | :--- | :--- |
| `VITE_API_URL` | `https://your-backend-url.onrender.com` | Replace with your Render backend URL |

> [!IMPORTANT]
> You **must** deploy your backend to Render first to get the backend URL. Once you have it, add it here.

### 4. Deploy
Click **"Deploy"** and wait for the build to complete (usually 1-2 minutes).

## Post-Deployment

### Update Backend Environment Variable
Once your Vercel deployment is complete:
1. Copy your Vercel URL (e.g., `https://gigflow-client.vercel.app`)
2. Go to your **Render** backend service
3. Update the `CLIENT_URL` environment variable to your Vercel URL
4. Restart the Render service

## Testing
1. Visit your Vercel URL
2. Try registering a new account
3. Verify that the frontend can communicate with your backend

## Common Issues

### "localhost" Errors in Production
If you see errors about `localhost:5000`, it means `VITE_API_URL` is not set correctly. I have already updated your code to use this environment variable.

### CORS Errors
Make sure your `CLIENT_URL` on Render matches your Vercel URL exactly (including `https://`).

### Build Failures
If the build fails, check that:
- Root Directory is set to `client`
- Framework Preset is `Vite`
- All dependencies are in `client/package.json`
