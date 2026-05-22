# Deployment Instructions for gravitastrading

## Step 1: Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: V2.1 Options Trading Journal with Supabase integration"
git branch -M main
git remote add origin https://github.com/rauljacobs-cyber/gravitastrading.git
git push -u origin main
```

## Step 2: Connect to Netlify

1. Go to **https://app.netlify.com**
2. Click **Add new site** → **Import an existing project**
3. Select **GitHub** as provider
4. Select your `gravitastrading` repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy site**

## Step 3: Add Environment Variables to Netlify

1. Go to your Netlify site dashboard
2. Click **Settings** → **Build & Deploy** → **Environment**
3. Click **Edit variables**
4. Add two variables:
   
   **Variable 1:**
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://cxdbqlfgaklzbowimkp.supabase.co`
   
   **Variable 2:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu`

5. Click **Save**
6. Go to **Deployments** and click **Trigger deploy** on the most recent deployment

## Step 4: Verify Deployment

1. Visit your Netlify URL (e.g., https://gravitastrading.netlify.app)
2. Try logging a trade from your phone
3. Refresh on laptop/tablet
4. Trade should appear on all devices

## Troubleshooting Netlify Deployment

### Build failed?
- Check Netlify **Deploy log** (Deploys tab)
- Look for errors like missing dependencies
- Usually: `npm install` issues

### Environment variables not working?
- Verify variables are set in Netlify dashboard
- Trigger a **Manual Deploy**
- Check browser Network tab for Supabase calls

### Mobile still not syncing?
- Clear browser cache (Settings → Clear Site Data)
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console (F12) for errors

## Local Development

```bash
# Install dependencies
npm install

# Create .env.local file with:
VITE_SUPABASE_URL=https://cxdbqlfgaklzbowimkp.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Post-Deployment

- ✅ Phone can log trades
- ✅ Laptop sees phone trades
- ✅ Tablet syncs with all devices
- ✅ Real-time updates (5-second interval)
- ✅ No more lost data

Done! Your trading journal is now fully operational with Supabase.
