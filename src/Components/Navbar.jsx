import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import logo from "../assets/logo.png";
import { Link } from 'react-scroll'; 

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      if (scrollY > heroHeight * 0.6) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={styles.navbar}
      style={{
        backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.9)' : 'transparent',
        transition: 'background-color 0.3s ease',
      }}
    >
      <img src={logo} alt="Logo" className={styles.logo} />
      <ul className={styles.navList}>
        <li><Link to='Hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='Program' smooth={true} offset={-10} duration={500}>Program</Link></li>
        <li><Link to='About' smooth={true} offset={-150} duration={500}>About Us</Link></li>
        <li><Link to='Campus' smooth={true} offset={-26} duration={500}>Campus</Link></li>
        <li>
          <button className={styles.btn}><Link to='Contact' smooth={true} offset={100} duration={500}>Contact us</Link></button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
