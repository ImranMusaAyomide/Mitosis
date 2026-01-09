import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Deposit from "./Deposit";
import Migration from "./Migration";
import EOL from "./EOL";
import LiqudityBooster from "./LiqudityBooster";
// import Footer from "./Footer"; // Optional: You can put Footer here too

function App() {
  return (
    <BrowserRouter>
      {/* 1. Header MUST be inside BrowserRouter to use Links */}
      
      {/* 2. The Routes determine which page content to show */}
      <Routes>
        <Route path="/" element={<Deposit />} />
        <Route path="/migration" element={<Migration />} />
        <Route path="/EOL" element={<EOL />} />
        <Route path="/LiqudityBooster" element={<LiqudityBooster />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;