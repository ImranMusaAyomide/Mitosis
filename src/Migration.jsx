import React, { useState } from "react";
import "./Migration.css";
import Header from "./Header/Header";
import Footer from "./Header/Footer";
import { CryptoIcon } from "./Header/CryptoIcon"; 

// Helper component for the address inputs
const AddressInput = ({ icon, placeholder }) => (
  <div className="address-input-wrapper">
    <div className="address-icon-left">
      {/* You can replace this with specific img tags later if needed */}
      <span className="temp-icon">{icon}</span>
    </div>
    <input type="text" placeholder={placeholder} className="address-field" />
    <div className="address-icon-right">
      <span className="arrow-icon">→</span> {/* or use an icon from react-icons */}
    </div>
  </div>
);

const Migration = () => {
  const [selectedNetwork, setSelectedNetwork] = useState("Ethereum");
  const [amount, setAmount] = useState("");

  const networks = [
    "Ethereum", "Bitcoin", "Litecoin", "Tether", "BNB", 
    "Solana", "Cardano", "Polkadot", "Polygon", 
    "Avalanche", "Arbitrum", "Optimism"
  ];

  return (
    <div className="migration-page-wrapper">
      <Header />
      
      {/* Background Gradient Blob */}
      <div className="purple-blur"></div>

      <main className="migration-content">
        <div className="migration-card">
          
          <h1 className="migration-title">Asset Migration</h1>
          <p className="migration-subtitle">
            Migrate your mi/maAssets to Mitosis now to start utilizing <br />
            them in the ecosystem today.
          </p>

          {/* Network Selector */}
          <div className="network-section">
            <p className="section-label">Select Network</p>
            <div className="network-row">
              {networks.map((network) => (
                <button
                  key={network}
                  className={`network-pill ${selectedNetwork === network ? "selected" : ""}`}
                  onClick={() => setSelectedNetwork(network)}
                >
                  <div className="network-icon-box">
                    <CryptoIcon name={network} size={selectedNetwork === network ? 18 : 16} />
                  </div>
                  {selectedNetwork === network && (
                    <span className="network-name">{network}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Recipient Address Section */}
          <div className="address-section">
            <p className="section-label">Recipient Address</p>
            <div className="address-inputs">
              <AddressInput icon="B" placeholder="Enter your Base chain address" />
              <AddressInput icon="M" placeholder="Enter your Mitosis chain address" />
            </div>
          </div>

          {/* Card 1: You'll Receive */}
          <div className="input-card">
            <div className="input-card-top">
              <span className="input-label">You'll Receive</span>
            </div>
            <div className="input-row-main">
              <input 
                type="number" 
                placeholder="0" 
                className="big-input"
                readOnly
                value={amount}
              />
              <div className="token-pill">
                <div className="token-icon-circle">M</div> 
                <span className="token-text">WeSol</span>
                <span className="dropdown-arrow">▼</span>
              </div>
            </div>
            <div className="input-card-bottom">
              <span className="sub-value">$Network Fee</span>
            </div>
          </div>

          {/* Card 2: Amount to Deposit */}
          <div className="input-card">
            <div className="input-card-top">
              <span className="input-label">Amount to Deposit</span>
            </div>
            <div className="input-row-main">
              <input 
                type="number" 
                placeholder="0" 
                className="big-input"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <div className="token-pill">
                <div className="token-icon-circle">M</div> 
                <span className="token-text">WeSol</span>
                <span className="dropdown-arrow">▼</span>
              </div>
            </div>
            <div className="input-card-bottom">
              <span className="sub-value">$0</span>
            </div>
          </div>

          {/* Fee Info */}
          <div className="fee-info-row">
            <span>Hyperlane Fee</span>
            <span>≈ 0 SOL($0)</span>
          </div>

          {/* Main Button */}
          <button className="connect-wallet-action">
            Connect Wallet
          </button>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Migration;