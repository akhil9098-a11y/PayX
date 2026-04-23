import React from 'react';
import { Send, PieChart, Lock, Smartphone, RefreshCw, Globe } from 'lucide-react';
import './Features.css';

const featuresList = [
  {
    icon: <Send size={28} />,
    title: 'Instant Transfers',
    description: 'Send money to anyone, anywhere in the world instantly. No more waiting days for international transfers to clear.'
  },
  {
    icon: <Lock size={28} />,
    title: 'Bank-Grade Security',
    description: 'Your money is protected by industry-leading encryption and fraud prevention systems. We take security seriously.'
  },
  {
    icon: <PieChart size={28} />,
    title: 'Smart Analytics',
    description: 'Track your spending with powerful analytics tools. Understand your financial habits with clear, visual reports.'
  },
  {
    icon: <Smartphone size={28} />,
    title: 'Mobile First',
    description: 'Manage your finances on the go with our intuitive mobile app. Everything you need is right in your pocket.'
  },
  {
    icon: <RefreshCw size={28} />,
    title: 'Zero Hidden Fees',
    description: 'What you see is what you pay. We pride ourselves on complete transparency with our pricing structure.'
  },
  {
    icon: <Globe size={28} />,
    title: 'Multi-Currency',
    description: 'Hold, manage, and convert over 50 different currencies within a single account at the real exchange rate.'
  }
];

// Reusing Globe icon

const Features = () => {
  return (
    <section className="section features" id="features">
      <div className="container">
        <div className="features-header text-center animate-fade-in">
          <h2 className="section-title">
            Everything you need for <br/>
            <span className="primary-gradient-text">modern finance</span>
          </h2>
          <p className="section-subtitle">
            We've built a comprehensive suite of tools to help you manage your money smarter, faster, and more securely than ever before.
          </p>
        </div>

        <div className="features-grid">
          {featuresList.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card glass-panel animate-fade-in delay-${(index % 3 + 1) * 100}`}
            >
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
