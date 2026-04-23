import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  History, 
  Settings, 
  LogOut,
  Bell,
  CreditCard,
  TrendingUp,
  Search
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate('/signin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  if (!user) return null;

  return (
    <div className="dashboard-page">
      {/* ── Sidebar ───────────────────────────────────── */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-logo">
          <Wallet size={24} className="primary-gradient-text" />
          <span>PayX</span>
        </div>
        
        <nav className="sidebar-nav">
          <a href="#" className="active"><History size={20} /> Overview</a>
          <a href="#"><ArrowUpRight size={20} /> Send Money</a>
          <a href="#"><ArrowDownLeft size={20} /> Receive</a>
          <a href="#"><CreditCard size={20} /> My Cards</a>
          <a href="#"><TrendingUp size={20} /> Investments</a>
        </nav>

        <div className="sidebar-footer">
          <a href="#"><Settings size={20} /> Settings</a>
          <button onClick={handleLogout} className="logout-btn">
            <LogOut size={20} /> Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────── */}
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="search-bar">
            <Search size={18} />
            <input type="text" placeholder="Search transactions..." />
          </div>
          <div className="header-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <div className="user-profile">
              <div className="avatar">{user.firstName[0]}</div>
              <span>{user.firstName} {user.lastName}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="welcome-section">
            <h1>Welcome back, {user.firstName}! 👋</h1>
            <p>Your finances are looking great today.</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card balance glass-panel">
              <div className="card-header">
                <span>Total Balance</span>
                <Wallet size={20} />
              </div>
              <div className="balance-amount">$12,450.80</div>
              <div className="balance-trend positive">+2.5% from last month</div>
            </div>

            <div className="stat-card glass-panel">
              <div className="card-header">
                <span>Monthly Income</span>
                <ArrowDownLeft size={20} className="text-accent" />
              </div>
              <div className="amount">$4,200.00</div>
              <div className="trend positive">+12%</div>
            </div>

            <div className="stat-card glass-panel">
              <div className="card-header">
                <span>Monthly Expense</span>
                <ArrowUpRight size={20} className="text-error" />
              </div>
              <div className="amount">$1,850.25</div>
              <div className="trend negative">-5%</div>
            </div>
          </div>

          <div className="recent-transactions glass-panel">
            <div className="section-header">
              <h3>Recent Transactions</h3>
              <button className="btn-link">View All</button>
            </div>
            <div className="transactions-list">
              <div className="transaction-item">
                <div className="item-icon bg-purple-light"><TrendingUp size={18} /></div>
                <div className="item-info">
                  <span className="item-title">Apple Store</span>
                  <span className="item-date">22 April 2026 • 14:30</span>
                </div>
                <div className="item-amount negative">-$999.00</div>
              </div>
              <div className="transaction-item">
                <div className="item-icon bg-accent-light"><ArrowDownLeft size={18} /></div>
                <div className="item-info">
                  <span className="item-title">Salary Deposit</span>
                  <span className="item-date">21 April 2026 • 09:00</span>
                </div>
                <div className="item-amount positive">+$4,200.00</div>
              </div>
              <div className="transaction-item">
                <div className="item-icon bg-blue-light"><Plus size={18} /></div>
                <div className="item-info">
                  <span className="item-title">Netflix Subscription</span>
                  <span className="item-date">20 April 2026 • 18:20</span>
                </div>
                <div className="item-amount negative">-$15.99</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
