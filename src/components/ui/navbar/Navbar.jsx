import React from 'react';
import './Navbar.scss';
import logo from '../../assets/navbar_logo.svg';

const Navbar = () => {
  return (
    
    <header className='navbar'>
        <nav className='navbar__container'>
             <img src={logo} alt="navbar__logo" />

             <ul className='navbar__ul'>
                <li className="navbar__li"><a href="#" className="navbar__link">Bosh sahifa</a></li>
                <li className="navbar__li"><a href="#" className="navbar__link">Katalog</a></li>
                <li className="navbar__li"><a href="#" className="navbar__link">Haqimizda</a></li>
                <li className="navbar__li"><a href="#" className="navbar__link">Aloqa</a></li>
             </ul>


             <input className='navbar__search' type="text" placeholder='Siz nima qidiryapsiz?'/>

             <button className='navbar__btn'>Aloqaga chiqish</button>
        </nav>
    </header>
  );
};

export default Navbar;