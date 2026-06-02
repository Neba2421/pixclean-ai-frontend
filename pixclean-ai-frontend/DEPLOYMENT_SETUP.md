# Frontend Deployment Setup — PixClean AI

**Frontend:** React + Vite  
**Target:** Vercel (CDN + serverless functions)  
**Status:** Ready for deployment

---

## Quick Setup (Local)

### Step 1: Initialize Git & Push to GitHub

```bash
cd pixclean-ai-frontend

# Initialize git (if not already done)
git init

# Configure git
git config user.email "neba2421@github.com"
git config user.name "Neba2421"

# Add all files
git add .

# Create initial commit
git commit -m "Production-ready PixClean AI frontend - React + Vite + TailwindCSS"

# Add remote repository
git remote add origin https://github.com/Neba2421/pixclean-ai-frontend.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

Expected output:
```
To https://github.com/Neba2421/pixclean-ai-frontend.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

---

## Step 2: Configure Environment Variables

### Create `.env` file

```bash
# Copy from example
cp .env.example .env

# Edit .env
# Set your backend API URL (after backend is deployed to Render)
VITE_API_URL=https://your-render-backend.onrender.com
```

### Or use Vercel Dashboard

1. Go to Vercel Dashboard
2. Select your project
3. Settings → Environment Variables
4. Add: `VITE_API_URL` = `https://your-render-backend.onrender.com`

---

## Step 3: Deploy to Vercel

### Option A: Vercel CLI (Easiest)

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod

# Or deploy from Git automatically (see Option B)
```

### Option B: Vercel Dashboard (Recommended)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Select repository: `pixclean-ai-frontend`
5. Configure project:
   - Framework: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Environment Variables:
   - `VITE_API_URL` = (your Render backend URL)
7. Click "Deploy"

### Option C: GitHub Actions (Automatic)

Vercel automatically deploys when you push to `main`:
```bash
git push origin main
# → Vercel detects push
# → Automatically builds and deploys
```

---

## Step 4: Verify Deployment

### Check Vercel Deployment

1. Go to your Vercel project dashboard
2. Look for "Production" deployment
3. Click URL to visit live site

### Test Frontend

```bash
# After deployment, test:
curl https://your-vercel-url.vercel.app

# Should return HTML with React app

# Upload an image and verify it works
# (Backend must be deployed first)
```

---

## Environment Variables

| Variable | Value | Notes |
|----------|-------|-------|
| `VITE_API_URL` | `https://your-render-backend.onrender.com` | Backend API URL |

Get the backend URL from Render after deploying backend:
- Go to Render Dashboard
- Select your service
- Copy the URL from "Settings" tab

---

## Build & Test Locally

### Development

```bash
npm install
npm run dev

# Opens http://localhost:5173
```

### Production Build

```bash
npm run build

# Creates optimized dist/ folder
npm run preview

# Preview production build locally
```

### Tests

```bash
npm test

# Run all tests
```

### Lint

```bash
npm run lint

# Check code quality
```

---

## File Structure

```
pixclean-ai-frontend/
├── src/
│   ├── components/           # React components
│   │   ├── UploadZone.jsx
│   │   ├── BackgroundRemoverPreview.jsx
│   │   ├── DownloadPanel.jsx
│   │   └── ... (12 more)
│   ├── services/             # API calls
│   │   ├── api.js
│   │   ├── upload.js
│   │   ├── health.js
│   │   └── analytics.js
│   ├── hooks/                # Custom React hooks
│   │   └── useBackgroundRemoval.js
│   ├── utils/                # Utilities
│   │   ├── fileValidator.js
│   │   ├── downloadHelper.js
│   │   └── canvasRenderer.js
│   ├── styles/               # CSS
│   │   ├── globals.css
│   │   ├── animations.css
│   │   └── checkerboard.css
│   ├── config/               # Configuration
│   │   └── environment.js
│   ├── constants/            # Constants
│   │   ├── apiRoutes.js
│   │   ├── backgrounds.js
│   │   └── limits.js
│   ├── pages/                # Pages
│   │   └── Home.jsx
│   ├── main.jsx              # Entry point
│   └── App.jsx               # Root component
├── tests/                    # Test files
├── public/                   # Static files
├── .github/workflows/        # CI/CD
├── package.json              # Dependencies
├── vite.config.js            # Vite config
├── tailwind.config.js        # Tailwind config
├── vercel.json               # Vercel config
├── .env.example              # Env template
├── .gitignore                # Git ignore
└── README.md                 # Documentation
```

---

## Features

### Backend Integration
- ✅ Connects to FastAPI backend (Render)
- ✅ Health check monitoring
- ✅ Real-time processing status

### File Upload
- ✅ Drag & drop support
- ✅ JPEG, PNG, WEBP support
- ✅ File validation (size, type, dimensions)
- ✅ Progress bar during upload

### Image Processing
- ✅ Background removal preview
- ✅ Background color selector
- ✅ Canvas rendering

### Download
- ✅ PNG export with transparency
- ✅ Custom filename
- ✅ One-click download

### UI/UX
- ✅ TailwindCSS styling
- ✅ Responsive design (mobile-first)
- ✅ Error handling & user feedback
- ✅ Loading states & animations

---

## Troubleshooting

### "Backend not responding"
1. Verify backend is deployed to Render
2. Check `VITE_API_URL` is correct
3. Verify backend health: `curl https://your-backend.onrender.com/health`

### "Build fails on Vercel"
1. Check build logs: Vercel Dashboard → Deployments → Build logs
2. Verify Node version: `node --version`
3. Verify dependencies: `npm install`

### "File upload fails"
1. Check backend URL is correct
2. Check backend is running
3. Verify CORS is configured (it is)

### "Images not downloading"
1. Verify backend is processing correctly
2. Check browser console for errors
3. Try a smaller image (< 5MB)

---

## Production Checklist

- [ ] Git repository initialized and pushed to GitHub
- [ ] Environment variables configured on Vercel
- [ ] Backend deployed to Render first
- [ ] Frontend deployed to Vercel
- [ ] Health check passes (backend is responding)
- [ ] Test upload with sample image
- [ ] Test download functionality
- [ ] Verify responsive design on mobile
- [ ] Check performance (Lighthouse)
- [ ] Monitor error logs

---

## API Integration

### Backend Endpoints (Configured in `src/constants/apiRoutes.js`)

```javascript
// Health check
GET /health
Response: {"status": "healthy", "model_loaded": true}

// Remove background
POST /api/v1/remove-background
Content-Type: multipart/form-data
Body: file (JPEG/PNG/WEBP, ≤5MB, ≤6000×6000px)
Response: PNG stream (transparent background)

// Root
GET /
Response: {"name": "Background Remover API", "version": "1.0.0"}
```

### API Service (`src/services/api.js`)

```javascript
import axios from 'axios'

const API_BASE = process.env.VITE_API_URL

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
})

export const removeBackground = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await api.post('/api/v1/remove-background', formData, {
    responseType: 'blob'
  })
  
  return response.data
}
```

---

## Performance Optimization

- ✅ Vite for fast builds
- ✅ Code splitting
- ✅ TailwindCSS purging
- ✅ Image compression
- ✅ React Query for caching
- ✅ Lazy loading components

---

## Next Steps

1. **Push to GitHub:**
   ```bash
   git push -u origin main
   ```

2. **Deploy Backend First:**
   - Follow `../saas-bg-backend/DEPLOYMENT_CHECKLIST.md`
   - Get Render backend URL

3. **Configure Frontend:**
   - Set `VITE_API_URL` environment variable
   - Use Render backend URL

4. **Deploy Frontend:**
   - Connect GitHub repo to Vercel
   - Set environment variables
   - Click Deploy

5. **Verify:**
   - Test health check
   - Test upload
   - Test download

---

## Deployment Timeline

| Step | Time | Status |
|------|------|--------|
| 1. Push to GitHub | 1 min | ⏳ TODO |
| 2. Deploy Backend (Render) | 5-10 min | ✅ DONE |
| 3. Deploy Frontend (Vercel) | 3-5 min | ⏳ TODO |
| 4. Verify | 5 min | ⏳ TODO |
| **Total** | **15-25 min** | |

---

**Status:** Ready for deployment  
**Next:** Push to GitHub, then deploy to Vercel
