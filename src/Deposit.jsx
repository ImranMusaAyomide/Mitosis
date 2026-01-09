import { useState } from "react";
import "./Deposit.css";
import Header from "./Header/Header";
import WoSol from './assets/Wosol.svg'
import { CryptoIcon } from "./Header/CryptoIcon"; 
import Footer from "./Header/Footer";

function Deposit() {
  const [selectedNetwork, setSelectedNetwork] = useState("Ethereum");
  const [amount, setAmount] = useState("");
  const [receiveAmount, setReceiveAmount] = useState(0);

  // Simple string list - the icon is handled by the CryptoIcon component
  const networks = [
    "Ethereum",
    "Bitcoin",
    "Litecoin",
    "Tether",
    "BNB",
    "Solana",
    "Cardano",
    "Polkadot",
    "Polygon",
    "Avalanche",
    "Arbitrum",
    "Optimism",
  ];

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setReceiveAmount(value);
  };

  return (
    <>
      <Header />
      <div className="deposit-container">
        <div className="deposit-card">
          <h1 className="deposit-title">
            Deposit — Your First Step into Programmable Liquidity
          </h1>
          <p className="deposit-subtitle">
            Securely transform your assets on various chains into Hub Assets on Mitosis Chain
          </p>

          <div className="balance-section">
            <span className="balance-label">Total Value Locked</span>
            <span className="balance-amount">$9,012,775.98</span>
          </div>

          <div className="button-group">
            <button className="tab-button active">Deposit</button>
            <button className="tab-button">Deposit</button>
          </div>

          <div className="form-section">
            <label className="form-label">Select Network</label>
            <div className="network-grid">
              {networks.map((name) => (
                <button
                  key={name}
                  className={`network-item ${
                    selectedNetwork === name ? "selected" : ""
                  }`}
                  onClick={() => setSelectedNetwork(name)}
                >
                  <span className="network-icon-wrapper">
                    {/* The new custom icon component */}
                    <CryptoIcon name={name} size={28} />
                  </span>
                </button>
              ))}
            </div>

            <div className="input-group">
              <label className="form-label">Amount to Deposit</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  placeholder="0"
                  className="amount-input"
                />
                <div className="token-selector">
                  <img
                    src={WoSol}
                    alt="Wosol"
                    className="token-icon"
                  />
                  <span className="token-name">Wosol</span>
                  <img
                    src={WoSol}
                    alt="dropdown"
                    className="dropdown-icon"
                  />
                </div>
              </div>
              <span className="input-subtext">$0</span>
            </div>

            <div className="input-group">
              <label className="form-label">You'll Receive</label>
              <div className="input-wrapper">
                <input
                  type="number"
                  value={receiveAmount}
                  readOnly
                  placeholder="0"
                  className="amount-input"
                />
                <div className="token-selector">
                  <img
                    src={WoSol}
                    alt="Wosol"
                    className="token-icon"
                  />
                  <span className="token-name">Wosol</span>
                  <img
                    src={WoSol}
                    alt="dropdown"
                    className="dropdown-icon"
                  />
                </div>
              </div>
              <span className="input-subtext">Ethereum Fee</span>
            </div>

            <div className="fee-section">
              <span className="fee-label">Network Fee</span>
              <span className="fee-amount">≈ 0.0501652</span>
            </div>

            <button className="connect-button">Connect Wallet</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Deposit;