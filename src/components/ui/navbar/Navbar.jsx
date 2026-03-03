import React from 'react';
import './Navbar.scss';
import logo from '../../assets/navbar_logo.svg';

const Navbar = () => {
  return (
    
    <header className='navbar'>
        <nav className='navbar__container'>
             <img src={logo} alt="navbar__logo" />

             <ul className='navbar__ul'>
                <li className="navbar__li">Bosh sahifa</li>
                <li className="navbar__li">Katalog</li>
                <li className="navbar__li">Haqimizda</li>
                <li className="navbar__li">Aloqa</li>
             </ul>


             <input className='navbar__search' type="text" placeholder='Siz nima qidiryapsiz?'/>

             <button className='navbar__btn'>Aloqaga chiqish</button>
        </nav>
    </header>
  );
};

export default Navbar;