# Environment Setup

This file documents how to configure your Supabase connection for the trading journal app.

## Local Development (.env.local)

Create a `.env.local` file in the project root with:

```
VITE_SUPABASE_URL=https://cxdbqlfgaklzbowimkp.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu
```

**Do NOT commit this file to GitHub** — it's in `.gitignore`

## Netlify Deployment

Set these as **Build Environment Variables** in Netlify:

1. Go to Netlify Dashboard
2. Select your site
3. Go to **Settings** → **Build & Deploy** → **Environment**
4. Click **Edit variables**
5. Add:
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://cxdbqlfgaklzbowimkp.supabase.co`
   
6. Add:
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu`

7. **Save** and redeploy site

## Supabase Connection Details

**Project:** gravitasv21
**URL:** https://cxdbqlfgaklzbowimkp.supabase.co
**Region:** us-east-1
**Anon Key:** sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu

## Database Tables (Already Created)

1. **trades** — V2.1 naked option trades
2. **spread_trades** — Debit spread trades (IVR 50-70%)
3. **no_trade_sessions** — Disciplined no-trade days

All tables have **Row Level Security (RLS)** enabled using the anon key.

## Testing the Connection

After deployment, the app will:
1. Automatically connect to Supabase
2. Fetch trades on page load
3. Sync every 5 seconds
4. Show green checkmark when synced

If you see "Sync failed", check:
- Browser console (F12) for errors
- Network tab for failed requests
- Supabase dashboard for table status

## Security Notes

- The **anon public key** is safe to expose (it's client-side only)
- Row Level Security ensures only authorized access
- Service role key (kept secret) is for server-side operations only
- All trades are stored on Supabase servers, not on your device

## Support

If connection fails, restart the dev server or redeploy to Netlify.
