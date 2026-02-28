# Prabudh Raghuram Portfolio - FREE Deployment Guide
# Complete Step-by-Step: MongoDB Atlas + Render.com

---

## OVERVIEW

You'll deploy your portfolio for **$0/month** using:
- **MongoDB Atlas** (Free 512MB database) → Stores contact form submissions
- **Render.com** (Free tier) → Hosts both your backend API and frontend site

**Total time: ~30 minutes**

---

## STEP 1: Download Your Code from Emergent

1. On the Emergent platform, click the **Download** button (top-right area)
2. You'll get a `.zip` file containing the full `/app` folder
3. Unzip it on your computer
4. You should see:
   ```
   app/
   ├── backend/
   │   ├── server.py
   │   ├── requirements.txt
   │   └── .env
   ├── frontend/
   │   ├── src/
   │   ├── package.json
   │   └── .env
   └── ...
   ```

---

## STEP 2: Create a Free MongoDB Atlas Database

### 2.1 Sign Up
1. Go to **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with Google or email (completely free)

### 2.2 Create a Free Cluster
1. After signing in, click **"Build a Database"**
2. Choose **M0 FREE** tier (this is important — it's the free one)
3. Choose a cloud provider: **AWS** is fine
4. Choose region: **EU (Ireland)** or **EU (London)** for best performance
5. Cluster name: `portfolio-db` (or anything you like)
6. Click **"Create Deployment"**

### 2.3 Create Database User
1. You'll be asked to create a database user
2. Username: `prabudh` (or anything)
3. Password: Click **"Autogenerate Secure Password"** and **COPY IT** somewhere safe
4. Click **"Create Database User"**

### 2.4 Set Network Access
1. Go to **Security → Network Access** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - This is needed for Render to connect
4. Click **"Confirm"**

### 2.5 Get Your Connection String
1. Go to **Database → Clusters** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Select Driver: **Python**, Version: **3.12 or later**
5. You'll see a connection string like:
   ```
   mongodb+srv://prabudh:<password>@portfolio-db.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. **Replace `<password>`** with the password you copied in step 2.3
7. **SAVE THIS FULL URL** — you'll need it in Step 4

---

## STEP 3: Push Code to GitHub

### 3.1 Create a GitHub Repository
1. Go to **https://github.com/new**
2. Repository name: `portfolio-website`
3. Set to **Private** (recommended) or Public
4. Do NOT initialize with README
5. Click **"Create repository"**

### 3.2 Push Your Code
Open a terminal in the unzipped `app/` folder and run:

```bash
cd app

# Remove the .env files from tracking (they contain secrets)
echo "backend/.env" >> .gitignore
echo "frontend/.env" >> .gitignore
echo "node_modules/" >> .gitignore
echo "frontend/node_modules/" >> .gitignore
echo "frontend/build/" >> .gitignore
echo "__pycache__/" >> .gitignore

git init
git add .
git commit -m "Initial portfolio deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## STEP 4: Deploy Backend on Render.com

### 4.1 Sign Up
1. Go to **https://render.com**
2. Sign up with **GitHub** (easiest — it links your repos automatically)

### 4.2 Create Backend Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your **portfolio-website** GitHub repo
3. Configure:

| Setting | Value |
|---|---|
| **Name** | `prabudh-portfolio-api` |
| **Region** | `Frankfurt (EU Central)` or closest to London |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | `Python 3` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `uvicorn server:app --host 0.0.0.0 --port $PORT` |
| **Instance Type** | **Free** |

4. Click **"Advanced"** → **"Add Environment Variable"** and add these:

| Key | Value |
|---|---|
| `MONGO_URL` | Your MongoDB Atlas connection string from Step 2.5 |
| `DB_NAME` | `portfolio_db` |
| `CORS_ORIGINS` | `*` |
| `ADMIN_PASSWORD` | `REMOVED_SECRET` (or change to something more secure) |

5. Click **"Create Web Service"**
6. Wait 2-5 minutes for it to build and deploy
7. Once live, you'll get a URL like: `https://prabudh-portfolio-api.onrender.com`
8. **COPY THIS URL** — you need it for the frontend

### 4.3 Test Backend
Open your browser and go to:
```
https://prabudh-portfolio-api.onrender.com/api/
```
You should see: `{"message":"Prabudh Raghuram Portfolio API"}`

If you see this, your backend is live!

---

## STEP 5: Deploy Frontend on Render.com

### 5.1 Create Static Site
1. In Render dashboard, click **"New +"** → **"Static Site"**
2. Connect the same **portfolio-website** GitHub repo
3. Configure:

| Setting | Value |
|---|---|
| **Name** | `prabudh-portfolio` |
| **Branch** | `main` |
| **Root Directory** | `frontend` |
| **Build Command** | `yarn install && yarn build` |
| **Publish Directory** | `build` |

4. Click **"Advanced"** → **"Add Environment Variable"**:

| Key | Value |
|---|---|
| `REACT_APP_BACKEND_URL` | `https://prabudh-portfolio-api.onrender.com` |

   *(Use the EXACT backend URL from Step 4.7 — no trailing slash)*

5. Click **"Create Static Site"**
6. Wait 3-5 minutes for build
7. Your portfolio will be live at: `https://prabudh-portfolio.onrender.com`

---

## STEP 6: Add Rewrite Rule for API Routing

After the static site is created:
1. Go to your static site settings on Render
2. Click **"Redirects/Rewrites"**
3. Add this rewrite rule:

| Source | Destination | Action |
|---|---|---|
| `/api/*` | `https://prabudh-portfolio-api.onrender.com/api/*` | **Rewrite** |
| `/*` | `/index.html` | **Rewrite** |

This ensures API calls from your frontend go to the backend, and all other routes serve your React app.

---

## STEP 7: Custom Domain (Optional, Free)

### Use a Free Custom Domain
If you want `prabudh.dev` or similar instead of `.onrender.com`:

1. Buy a domain from **Namecheap** (~$8/year for `.dev`) or use a free subdomain from **Freenom**
2. In Render → Your static site → **Settings → Custom Domains**
3. Add your domain
4. Update your domain's DNS settings as Render shows you
5. Render provides **free SSL** automatically

---

## STEP 8: Verify Everything Works

Test each feature:

1. **Visit your site**: `https://prabudh-portfolio.onrender.com`
2. **Check all sections load**: Scroll through Hero, About, Experience, Projects, Education, Awards, Contact
3. **Test contact form**: Fill in name, email, message → Submit → Should show "Thanks!"
4. **Test admin panel**: Scroll to footer → Click lock icon → Login with your password → Should show messages
5. **Test theme toggle**: Click sun/moon icon in navbar
6. **Test project modals**: Click any project card → Should open with screenshots
7. **Check MongoDB Atlas**: Go to Atlas → Browse Collections → You should see your contact submission

---

## IMPORTANT NOTES

### Free Tier Limitations
- **Render free tier**: Your backend will **spin down after 15 minutes of inactivity**. The first request after spin-down takes ~30-60 seconds to wake up. This is normal for free tier.
- **MongoDB Atlas free tier**: 512MB storage, which is plenty for contact form submissions (thousands of messages)
- **No credit card required** for either service

### To Keep Backend Always On (Optional)
Use a free service like **UptimeRobot** (https://uptimerobot.com):
1. Sign up free
2. Add a new monitor: HTTP(s)
3. URL: `https://prabudh-portfolio-api.onrender.com/api/`
4. Monitoring interval: 5 minutes
5. This pings your backend every 5 minutes, preventing it from sleeping

---

## QUICK REFERENCE

| What | URL |
|---|---|
| Your Portfolio | `https://prabudh-portfolio.onrender.com` |
| Backend API | `https://prabudh-portfolio-api.onrender.com` |
| MongoDB Atlas | `https://cloud.mongodb.com` |
| Render Dashboard | `https://dashboard.render.com` |
| Admin Password | `REMOVED_SECRET` (change this!) |

---

## TROUBLESHOOTING

**"502 Bad Gateway" on backend:**
→ Check Render logs (Dashboard → Your service → Logs). Usually a missing dependency or wrong start command.

**Contact form not working:**
→ Check that `REACT_APP_BACKEND_URL` in Render static site env vars matches your backend URL exactly (no trailing slash).

**"Application error" on frontend:**
→ Check build logs. Usually a yarn/node version issue. Add `NODE_VERSION=18` as an env var.

**MongoDB connection error:**
→ Check that your Atlas Network Access allows 0.0.0.0/0 and the connection string password is correct.

---

*Guide created for Prabudh Raghuram's portfolio deployment. Last updated: January 2026.*
