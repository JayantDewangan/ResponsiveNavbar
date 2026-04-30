import React from 'react';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
        <nav className='navbar'>
            <div className='logo'>Logo</div>

            {/* Desktop menu :*/}
            <div className='right'>
                <ul className='nav-links'>
                    <li>Home</li>
                    <li>How it works</li>
                    <li>Features</li>
                    <li>Pricing</li>
                </ul>

                <button className='create-btn'>Create Account</button>
            </div>

            {/* Hamburger :  */}
            <div className='hamburger' onClick={()=>{setMenuOpen(true)}}>=</div>
        </nav>

        {/* Overlay menu : for mobile and tab :  */}
        <div className={`overlay ${menuOpen ? "active" : ""}`}>
            <div className='close' onClick={()=>setMenuOpen(false)}>
                x
            </div>

            <ul className='overlay-links'>
                <li>Home</li>
                <li>How it works</li>
                <li>Features</li>
                <li>Pricing</li>
            </ul>

            <button className='overlay-btn'>
                Create Account
            </button>
        </div>
    </>
  )
}

export default Navbar
