import React from "react";
import "./LiqudityBooster.css";
import Header from "./Header/Header";
import Footer from "./Header/Footer";
// Make sure to include the hero image in your assets folder
import HeroImage from "./assets/liquidity-booster-hero.svg";

const LiquidityBooster = () => {
  const opportunities = [
    { id: 1, token: "miETH", apy: "3.24%", tvl: "$5.23M", button: "Supply" },
    { id: 2, token: "miETH", apy: "2.98%", tvl: "$4.12M", button: "Supply" },
    { id: 3, token: "miETH", apy: "3.50%", tvl: "$6.01M", button: "Supply" },
  ];

  return (
    <div className="lb-page-wrapper">
      <Header />
      
      {/* Purple background blur */}
      <div className="purple-blur-lb"></div>

      <main className="lb-content">
        <div className="lb-container">
          
          {/* Top Section with Hero Image */}
          <div className="lb-header-section">
            <div className="lb-header-text">
              <span className="small-label">Liquidity Booster</span>
              <h1 className="lb-title">Mitosis Liquidity Booster</h1>
              <p className="lb-subtitle">
                Deposit through Binance Wallet App to earn exclusive <br />
                boosted MITO rewards. Join us in bootstrapping liquidity <br />
                for the most promising dApps
              </p>
            </div>
            <div className="lb-hero-image-container">
              <img src={HeroImage} alt="Liquidity Booster" className="lb-hero-image" />
            </div>
          </div>

          {/* Features Section */}
          <div className="lb-features-section">
            <div className="features-left">
              <h4>Available Opportunities</h4>
              <p>
                Turn your deposits into programmable liquidity. <br />
                Earn boosted rewards while powering the ecosystem's growth.
              </p>
            </div>
            <div className="features-right">
              <div className="check-item">
                <span className="check-icon">✔</span> Diversified Yield Exposures
              </div>
              <div className="check-item">
                <span className="check-icon">✔</span> Fully Composable
              </div>
              <div className="check-item">
                <span className="check-icon">✔</span> Long-term Value Accrual
              </div>
              <div className="check-item">
                <span className="check-icon">✔</span> Governance Power
              </div>
            </div>
          </div>

          {/* Opportunities Grid */}
          <div className="lb-opportunities-section">
            <h4 className="section-title">Available Opportunities</h4>
            <p className="section-desc">Open chances going on within the team.</p>

            <div className="cards-grid">
              {opportunities.map((opp) => (
                <OpportunityCard key={opp.id} {...opp} />
              ))}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

// Helper Component for the Opportunity Cards
const OpportunityCard = ({ token, apy, tvl, button }) => (
  <div className="opportunity-card">
    <div className="card-header">
      <div className="token-info">
        {/* Placeholder for token icon, can be replaced with a component */}
        <span className="token-icon-placeholder">♦</span>
        <span className="token-name">{token}</span>
      </div>
      <span className="dropdown-arrow">▼</span>
    </div>
    
    <div className="card-divider"></div>

    <div className="card-stats">
      <p className="stat-label">Rewards</p>
      
      <div className="stat-row">
        <span>Est. Epoch APY</span>
        <span className="stat-val">{apy}</span>
      </div>
      <div className="stat-row">
        <span>TVL (Total Value Locked)</span>
        <span className="stat-val">{tvl}</span>
      </div>
      <div className="stat-row">
        <span>Mitosis Token Multiplier</span>
        <span className="stat-val">Coming Soon</span>
      </div>
      <div className="stat-row">
        <span>Integrated Dapps</span>
        <span className="stat-val">-</span>
      </div>
      <div className="stat-row">
        <span>Supported Networks</span>
        {/* Placeholder for network icon */}
        <span className="stat-val icon-row">⚡</span>
      </div>
      <div className="stat-row">
        <span>Days until Close</span>
        <span className="stat-val">29d 12h</span>
      </div>
    </div>

    <button className="supply-btn">{button}</button>
  </div>
);

export default LiquidityBooster;