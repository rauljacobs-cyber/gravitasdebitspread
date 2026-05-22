import React, { useState, useEffect } from 'react';
import { 
  useFetchTrades, 
  useInsertTrade, 
  useUpdateTrade, 
  useDeleteTrade,
  useFetchNoTradeSessions,
  useInsertNoTradeSession
} from './supabaseClient';
import './styles.css';

export default function TradingJournal() {
  const [trades, setTrades] = useState([]);
  const [noTradeSessions, setNoTradeSessions] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState('Synced');
  
  // New trade form state
  const [newTrade, setNewTrade] = useState({
    date: new Date().toISOString().split('T')[0],
    ticker: '',
    direction: 'CALL',
    strikePrice: '',
    expiryDate: '',
    entryPremium: '',
    contracts: 1,
    exitPrice: '',
    exitDate: '',
    status: 'Open',
    entryReason: '',
    ivrAtEntry: '',
    notes: ''
  });

  // Load trades on mount
  useEffect(() => {
    loadAllData();
    // Sync every 5 seconds
    const interval = setInterval(loadAllData, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    setSyncStatus('Syncing...');
    try {
      const tradesData = await useFetchTrades();
      const sessionsData = await useFetchNoTradeSessions();
      setTrades(tradesData);
      setNoTradeSessions(sessionsData);
      setSyncStatus('Synced ✓');
    } catch (err) {
      console.error('Sync error:', err);
      setSyncStatus('Sync failed - will retry');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTrade = async (e) => {
    e.preventDefault();
    setSyncStatus('Saving trade...');
    
    const result = await useInsertTrade(newTrade);
    
    if (result.success) {
      setSyncStatus('Trade saved ✓');
      // Reset form
      setNewTrade({
        date: new Date().toISOString().split('T')[0],
        ticker: '',
        direction: 'CALL',
        strikePrice: '',
        expiryDate: '',
        entryPremium: '',
        contracts: 1,
        exitPrice: '',
        exitDate: '',
        status: 'Open',
        entryReason: '',
        ivrAtEntry: '',
        notes: ''
      });
      // Reload data
      await loadAllData();
    } else {
      setSyncStatus('Failed to save - check console');
    }
  };

  const handleDeleteTrade = async (id) => {
    if (confirm('Delete this trade? This cannot be undone.')) {
      setSyncStatus('Deleting...');
      const result = await useDeleteTrade(id);
      if (result.success) {
        setSyncStatus('Deleted ✓');
        await loadAllData();
      }
    }
  };

  const calculateRisk = () => {
    if (newTrade.entryPremium) {
      return (parseFloat(newTrade.entryPremium) * 100 * newTrade.contracts * 0.5).toFixed(2);
    }
    return '0.00';
  };

  const winCount = trades.filter(t => t.status === 'Win').length;
  const lossCount = trades.filter(t => t.status === 'Loss').length;
  const totalPnL = trades.reduce((sum, t) => {
    if (t.exit_price && t.entry_premium) {
      const pnl = (parseFloat(t.exit_price) - parseFloat(t.entry_premium)) * 100 * (t.contracts || 1);
      return sum + pnl;
    }
    return sum;
  }, 0);

  return (
    <div className="journal-container">
      <header className="header">
        <h1>V2.1 Options Trading Journal</h1>
        <div className="sync-indicator">{syncStatus}</div>
      </header>

      <nav className="tabs">
        <button 
          className={activeTab === 'dashboard' ? 'active' : ''} 
          onClick={() => setActiveTab('dashboard')}
        >
          ▦ Dashboard
        </button>
        <button 
          className={activeTab === 'log' ? 'active' : ''} 
          onClick={() => setActiveTab('log')}
        >
          ≡ Trade Log
        </button>
        <button 
          className={activeTab === 'notrade' ? 'active' : ''} 
          onClick={() => setActiveTab('notrade')}
        >
          ○ No Trade Log
        </button>
      </nav>

      <main className="content">
        {loading && <div className="loading">Loading trades from Supabase...</div>}

        {activeTab === 'dashboard' && !loading && (
          <div className="dashboard">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total P&L</h3>
                <p className={totalPnL >= 0 ? 'positive' : 'negative'}>
                  ${totalPnL.toFixed(2)}
                </p>
              </div>
              <div className="stat-card">
                <h3>Win Rate</h3>
                <p>{winCount}/{trades.length} ({trades.length > 0 ? ((winCount/trades.length)*100).toFixed(1) : 0}%)</p>
              </div>
              <div className="stat-card">
                <h3>Wins</h3>
                <p className="positive">{winCount}</p>
              </div>
              <div className="stat-card">
                <h3>Losses</h3>
                <p className="negative">{lossCount}</p>
              </div>
            </div>

            <div className="recent-trades">
              <h3>Recent Trades</h3>
              {trades.slice(0, 5).map(trade => (
                <div key={trade.id} className="trade-item">
                  <span>{trade.date}</span>
                  <span>{trade.ticker} {trade.direction}</span>
                  <span className={trade.status === 'Win' ? 'positive' : trade.status === 'Loss' ? 'negative' : ''}>
                    {trade.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'log' && !loading && (
          <div className="trade-log">
            <h2>Log New Trade</h2>
            <form onSubmit={handleAddTrade} className="trade-form">
              <div className="form-row">
                <input 
                  type="date"
                  value={newTrade.date}
                  onChange={(e) => setNewTrade({...newTrade, date: e.target.value})}
                  required
                />
                <input 
                  type="text"
                  placeholder="Ticker (SPY, QQQ, etc)"
                  value={newTrade.ticker}
                  onChange={(e) => setNewTrade({...newTrade, ticker: e.target.value.toUpperCase()})}
                  required
                />
                <select 
                  value={newTrade.direction}
                  onChange={(e) => setNewTrade({...newTrade, direction: e.target.value})}
                >
                  <option value="CALL">CALL</option>
                  <option value="PUT">PUT</option>
                </select>
              </div>

              <div className="form-row">
                <input 
                  type="number"
                  placeholder="Strike Price"
                  step="0.01"
                  value={newTrade.strikePrice}
                  onChange={(e) => setNewTrade({...newTrade, strikePrice: e.target.value})}
                  required
                />
                <input 
                  type="date"
                  value={newTrade.expiryDate}
                  onChange={(e) => setNewTrade({...newTrade, expiryDate: e.target.value})}
                  required
                />
                <input 
                  type="number"
                  placeholder="Entry Premium"
                  step="0.01"
                  value={newTrade.entryPremium}
                  onChange={(e) => setNewTrade({...newTrade, entryPremium: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <input 
                  type="number"
                  placeholder="Contracts"
                  value={newTrade.contracts}
                  onChange={(e) => setNewTrade({...newTrade, contracts: parseInt(e.target.value) || 1})}
                  min="1"
                />
                <input 
                  type="number"
                  placeholder="IVR at Entry"
                  step="0.1"
                  value={newTrade.ivrAtEntry}
                  onChange={(e) => setNewTrade({...newTrade, ivrAtEntry: e.target.value})}
                />
                <input 
                  type="number"
                  placeholder="Exit Premium"
                  step="0.01"
                  value={newTrade.exitPrice}
                  onChange={(e) => setNewTrade({...newTrade, exitPrice: e.target.value})}
                />
              </div>

              <div className="form-row">
                <input 
                  type="date"
                  value={newTrade.exitDate}
                  onChange={(e) => setNewTrade({...newTrade, exitDate: e.target.value})}
                />
                <select 
                  value={newTrade.status}
                  onChange={(e) => setNewTrade({...newTrade, status: e.target.value})}
                >
                  <option value="Open">Open</option>
                  <option value="Win">Win</option>
                  <option value="Loss">Loss</option>
                  <option value="Stopped">Stopped</option>
                </select>
                <input 
                  type="text"
                  placeholder="Entry Reason"
                  value={newTrade.entryReason}
                  onChange={(e) => setNewTrade({...newTrade, entryReason: e.target.value})}
                />
              </div>

              <textarea 
                placeholder="Notes / Lessons Learned"
                value={newTrade.notes}
                onChange={(e) => setNewTrade({...newTrade, notes: e.target.value})}
              />

              <div className="risk-summary">
                <p>Max Risk: ${calculateRisk()} (-50% of premium)</p>
                <p>% of Account: {newTrade.entryPremium ? ((calculateRisk() / 5000) * 100).toFixed(2) : '0'}%</p>
              </div>

              <button type="submit" className="btn-submit">Log Trade</button>
            </form>

            <h3>All Trades ({trades.length})</h3>
            <div className="trades-table">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Ticker</th>
                    <th>Direction</th>
                    <th>Strike</th>
                    <th>Entry</th>
                    <th>Exit</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {trades.map(trade => (
                    <tr key={trade.id}>
                      <td>{trade.date}</td>
                      <td>{trade.ticker}</td>
                      <td>{trade.direction}</td>
                      <td>${trade.strike_price}</td>
                      <td>${trade.entry_premium}</td>
                      <td>{trade.exit_price ? `$${trade.exit_price}` : '-'}</td>
                      <td className={trade.status === 'Win' ? 'positive' : trade.status === 'Loss' ? 'negative' : ''}>
                        {trade.status}
                      </td>
                      <td>
                        <button 
                          onClick={() => handleDeleteTrade(trade.id)}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'notrade' && !loading && (
          <div className="no-trade-log">
            <h2>No Trade Sessions</h2>
            <p>Logging days where you chose not to trade is direct evidence of discipline.</p>
            <div className="sessions-list">
              {noTradeSessions.map(session => (
                <div key={session.id} className="session-item">
                  <strong>{session.date}</strong>
                  <p>IVR: {session.ivr_at_session}%</p>
                  <p>Reason: {session.primary_reason}</p>
                  <p>Notes: {session.market_notes}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
