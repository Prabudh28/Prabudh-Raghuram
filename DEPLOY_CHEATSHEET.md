# YOUR PERSONAL DEPLOYMENT CHEAT SHEET
# Just follow these steps and copy-paste the values

---

## STEP 1: Push Code to GitHub (5 min)

### 1a. Use Emergent's Built-in Push
- On the Emergent platform, look for **"Push to GitHub"** button
- Connect your GitHub account
- It will create a repo with all your code

### 1b. OR Manual Push
1. Download the code (download button on Emergent)
2. Go to https://github.com/new → Create repo called `portfolio-website`
3. Open terminal in the downloaded folder:
```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio-website.git
git push -u origin main
```

---

## STEP 2: MongoDB Atlas - Network Access (2 min)

You've already created Cluster0. Just make sure:
1. Go to https://cloud.mongodb.com
2. Left sidebar → **Network Access**
3. Click **"Add IP Address"** → **"Allow Access from Anywhere"** → Confirm
   (This lets Render.com connect to your database)

---

## STEP 3: Deploy Backend on Render.com (5 min)

1. Go to https://render.com → Sign up with GitHub
2. Click **"New +"** → **"Web Service"**
3. Connect your `portfolio-website` repo
4. Fill in EXACTLY these values:

```
Name:           prabudh-portfolio-api
Region:         Frankfurt (EU Central)
Branch:         main
Root Directory: backend
Runtime:        Python 3
Build Command:  pip install -r requirements-deploy.txt
Start Command:  uvicorn server:app --host 0.0.0.0 --port $PORT
Instance Type:  Free
```

5. Click **"Advanced"** → Add these Environment Variables:

```
Key:   MONGO_URL
Value: mongodb+srv://Cluster0:db%40123@cluster0.vctainb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

Key:   DB_NAME
Value: portfolio_db

Key:   CORS_ORIGINS
Value: *

Key:   ADMIN_PASSWORD
Value: <a strong password of your choice>
```

6. Click **"Create Web Service"**
7. Wait 3-5 min → Your backend URL will be shown (e.g. https://prabudh-portfolio-api.onrender.com)
8. Test it: open `https://YOUR-BACKEND-URL/api/` in browser → should show `{"message":"Prabudh Raghuram Portfolio API"}`

---

## STEP 4: Deploy Frontend on Render.com (5 min)

1. Click **"New +"** → **"Static Site"**
2. Connect same `portfolio-website` repo
3. Fill in EXACTLY:

```
Name:              prabudh-portfolio
Branch:            main
Root Directory:    frontend
Build Command:     yarn install && yarn build
Publish Directory: build
```

4. Click **"Advanced"** → Add Environment Variable:

```
Key:   REACT_APP_BACKEND_URL
Value: https://prabudh-portfolio-api.onrender.com
```
⚠️ Replace with YOUR actual backend URL from Step 3.7 — NO trailing slash!

5. Click **"Create Static Site"**
6. Wait 3-5 min

---

## STEP 5: Add Rewrite Rules (1 min)

After frontend deploys:
1. Go to your static site on Render → **Settings** → **Redirects/Rewrites**
2. Add these TWO rules:

```
Rule 1:
  Source:      /api/*
  Destination: https://prabudh-portfolio-api.onrender.com/api/*
  Action:      Rewrite

Rule 2:
  Source:      /*
  Destination: /index.html
  Action:      Rewrite
```

---

## DONE! Your portfolio is live at:
https://prabudh-portfolio.onrender.com

---

## YOUR CREDENTIALS (save these):

| What              | Value                                    |
|-------------------|------------------------------------------|
| Portfolio URL     | https://prabudh-portfolio.onrender.com   |
| Backend API URL   | https://prabudh-portfolio-api.onrender.com |
| Admin Password    | value of ADMIN_PASSWORD env var             |
| MongoDB Atlas     | cloud.mongodb.com                        |
| Render Dashboard  | dashboard.render.com                     |

---

## OPTIONAL: Keep Backend Always Awake

Free Render backends sleep after 15 min. To prevent this:
1. Go to https://uptimerobot.com (free)
2. Create account → Add Monitor → HTTP(s)
3. URL: https://prabudh-portfolio-api.onrender.com/api/
4. Interval: 5 minutes
5. Done — your backend will never sleep!
