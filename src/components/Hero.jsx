import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero section">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <span className="badge-pulse"></span>
            <span className="badge-text">PayX 2.0 is now live</span>
          </div>
          
          <h1 className="hero-title">
            The Next Generation of <br/>
            <span className="primary-gradient-text">Global Payments</span>
          </h1>
          
          <p className="hero-subtitle delay-100">
            Send, receive, and manage your money worldwide with zero hidden fees. Experience the fastest and most secure way to handle your finances globally.
          </p>
          
          <div className="hero-actions delay-200">
            <button className="btn btn-primary btn-lg">
              Start for free <ArrowRight size={20} />
            </button>
            <button className="btn btn-outline btn-lg">
              Book a demo
            </button>
          </div>
          
          <div className="hero-stats delay-300">
            <div className="stat-item">
              <ShieldCheck className="stat-icon" size={24} />
              <div>
                <div className="stat-value">100%</div>
                <div className="stat-label">Secure</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Zap className="stat-icon" size={24} />
              <div>
                <div className="stat-value">&lt; 1s</div>
                <div className="stat-label">Transactions</div>
              </div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <Globe className="stat-icon" size={24} />
              <div>
                <div className="stat-value">150+</div>
                <div className="stat-label">Countries</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-fade-in delay-200">
          <div className="card-mockup animate-float">
            <div className="card-glass glass-panel">
              <div className="card-header">
                <div className="card-chip"></div>
                <div className="card-contactless">)))</div>
              </div>
              <div className="card-number">
                **** **** **** 4092
              </div>
              <div className="card-footer">
                <div className="card-holder">
                  <span>Card Holder</span>
                  <div>ALEX JOHNSON</div>
                </div>
                <div className="card-expires">
                  <span>Expires</span>
                  <div>12/28</div>
                </div>
              </div>
              <div className="card-logo">PayX</div>
            </div>
            
            {/* Decorative elements */}
            <div className="floating-bubble bubble-1"></div>
            <div className="floating-bubble bubble-2"></div>
            <div className="glow-orb"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
