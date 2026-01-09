import React from "react";
import "./EOL.css";
import Header from "./Header/Header";
import Footer from "./Header/Footer";
import { CryptoIcon } from "./Header/CryptoIcon"; // Reuse your icon component if needed

const EOL = () => {
  return (
    <div className="eol-page-wrapper">
      <Header />
      
      {/* Background Blur Effect */}
      <div className="purple-blur-eol"></div>

      <main className="eol-content">
        <div className="eol-container">
          
          <div className="eol-header">
            <span className="small-label">Select Network</span>
            <h1 className="eol-title">
              EOL: Ecosystem Owned <br /> Liquidity
            </h1>
            <p className="eol-subtitle">
              Deposit once, effortlessly earn optimized yields forever. <br />
              Through miAssets.
            </p>
          </div>

          {/* Top Feature Cards */}
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon purple">▼</div>
              <h3>Passive Yield Generation</h3>
              <p>Set it and forget it. Let your miAssets do the work for you.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon orange">◆</div>
              <h3>Capital Efficiency</h3>
              <p>Optimized strategies across multiple protocol strategy providers.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon blue">●</div>
              <h3>Maximum Composability</h3>
              <p>Fungible liquid tokens for the Mitosis Ecosystem.</p>
            </div>
          </div>

          {/* About Section */}
          <div className="about-section">
            <div className="about-left">
              <h4>About miAssets</h4>
              <p>Tokenized representations of liquidity positions in Mitosis's Vault Liquidity Framework.</p>
            </div>
            <div className="about-right">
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
          <div className="opportunities-section">
            <h3 className="section-title">Available Opportunities</h3>
            <p className="section-desc">Open chances going on within the team.</p>

            <div className="cards-grid">
              {/* Card 1 */}
              <OpportunityCard token="miETH" apy="3.24%" tvl="$5.23M" />
              {/* Card 2 */}
              <OpportunityCard token="miETH" apy="2.98%" tvl="$4.12M" />
              {/* Card 3 */}
              <OpportunityCard token="miETH" apy="3.50%" tvl="$6.01M" />
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

// Helper Component for the Opportunity Cards
const OpportunityCard = ({ token, apy, tvl }) => (
  <div className="opportunity-card">
    <div className="card-header">
      <div className="token-info">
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
        <span className="stat-val icon-row">⚡</span>
      </div>
      <div className="stat-row">
        <span>Days until Close</span>
        <span className="stat-val">29d 12h</span>
      </div>
    </div>

    <button className="deposit-btn">Details</button>
  </div>
);

export default EOL;