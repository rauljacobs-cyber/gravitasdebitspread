# V2.1 Options Trading Journal

A Supabase-integrated React trading journal for logging V2.1 options swing trades.

## Features

- ✅ **Supabase Backend** — All trades saved to server, syncs across all devices
- ✅ **Real-time Sync** — Phone, tablet, laptop all see the same trades
- ✅ **Dashboard** — View cumulative P&L, win rate, recent trades
- ✅ **Trade Log** — Complete form to log entries with all V2.1 parameters
- ✅ **No-Trade Sessions** — Track disciplined no-trade days
- ✅ **Mobile-Optimized** — Full functionality on phone and tablet
- ✅ **Dark Mode** — Professional trading UI

## Setup

### Prerequisites
- Node.js 16+ installed
- GitHub account (for repo)
- Supabase account (already configured)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rauljacobs-cyber/gravitastrading.git
cd gravitastrading
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file in root:
```
VITE_SUPABASE_URL=https://cxdbqlfgaklzbowimkp.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable__9sPM5In8FVDEPyaMtfGoA_dJLAu
```

4. Start development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Deployment

### Deploy to Netlify

1. Connect your GitHub repo to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Deploy

## Database Schema

### trades table
```sql
- id (UUID, primary key)
- date (TIMESTAMPTZ)
- ticker (VARCHAR)
- direction (VARCHAR)
- strike_price (DECIMAL)
- expiry_date (DATE)
- entry_premium (DECIMAL)
- contracts (INTEGER)
- exit_price (DECIMAL)
- exit_date (DATE)
- status (VARCHAR)
- entry_reason (TEXT)
- ivr_at_entry (DECIMAL)
- notes (TEXT)
- created_at (TIMESTAMPTZ)
```

### spread_trades table
```sql
- id (UUID, primary key)
- date (TIMESTAMPTZ)
- ticker (VARCHAR)
- spread_type (VARCHAR)
- long_strike (DECIMAL)
- short_strike (DECIMAL)
- long_leg_ask (DECIMAL)
- short_leg_bid (DECIMAL)
- long_leg_delta (DECIMAL)
- expiry_date (DATE)
- net_debit (DECIMAL)
- ivr_at_entry (DECIMAL)
- contracts (INTEGER)
- exit_spread_value (DECIMAL)
- exit_date (DATE)
- status (VARCHAR)
- entry_reason (TEXT)
- notes (TEXT)
- created_at (TIMESTAMPTZ)
```

### no_trade_sessions table
```sql
- id (UUID, primary key)
- date (DATE)
- ivr_at_session (DECIMAL)
- primary_reason (VARCHAR)
- market_notes (TEXT)
- created_at (TIMESTAMPTZ)
```

## Usage

### Logging a Trade

1. Navigate to **Trade Log** tab
2. Fill in entry fields (date, ticker, strike, premium, etc.)
3. Fill in exit fields when trade closes
4. Select status (Open/Win/Loss/Stopped)
5. Click **Log Trade**
6. Trade saves to Supabase immediately
7. Phone/tablet/laptop all sync in real-time

### Dashboard

View your cumulative statistics:
- Total P&L (positive/negative)
- Win rate percentage
- Total wins and losses
- 5 most recent trades

### No-Trade Sessions

Track days where you chose NOT to trade — discipline proof.

## Sync Status

Green checkmark = Data synced to Supabase
Red X = Sync failed (check console, will retry in 5 seconds)

Data syncs every 5 seconds automatically. No manual sync needed.

## Troubleshooting

### Trades not saving?
- Check browser console (F12) for errors
- Verify Supabase URL and key in `.env.local`
- Check that Supabase tables exist with RLS enabled

### Mobile not syncing?
- Supabase API calls work across all devices
- Check browser storage (F12 → Application → Local Storage)
- Try clearing browser cache and reload

### Netlify deployment failed?
- Check Netlify logs (Deploys tab)
- Verify environment variables are set
- Ensure build command is `npm run build`
- Publish directory is `dist`

## Support

Contact: rauljacobs@gravitas.trading

## License

MIT
