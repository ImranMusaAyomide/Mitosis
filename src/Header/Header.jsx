import React from 'react'
import MITOSIS from '../assets/MITOSIS.svg'
import Light from '../assets/light.svg'
import Wallet from '../assets/wallet.svg'
import Gas from '../assets/gas.svg'
import { Link } from 'react-router-dom'
// import Base from '../assets/base.svg'
import './Header.css'
const Header = () => {
  return (
    <header >
      <div className='logo'>
        <img src={MITOSIS} alt="" />
      </div>
      <div className='links'>
        <Link to="/">Deposit</Link>
        <Link to="/migration">Migration</Link>
        <Link to="/eol">EOL</Link>
        <Link to="/LiqudityBooster">Liquidity Booster</Link>
        <Link href="/">Matrix </Link>
        <Link href="/">Stake</Link>
        <Link href="/">Vote</Link>
        <Link href="/">Profile</Link>
        <Link href="/">Ecosystem</Link>
        <Link href="/">Vital Sign</Link>
      </div>
      <div className='icon-space'>
        <img src={Light} alt="" />
        <img src={Wallet} alt="" />
        <img src={Gas} alt="" />
      </div>
        <div className='btn-con'>
            <button>Connect Wallet</button>
        </div>
<i 
        className="fa-solid fa-bars" 
        id="menu-icon" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      ></i>
    </header >
  )
}

export default Header
