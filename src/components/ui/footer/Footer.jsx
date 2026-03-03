import {
  RiFacebookLine,
  RiInstagramLine,
  RiLinkedinLine,
  RiTwitterLine,
} from '@remixicon/react';
import './Footer.scss';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-col brand-col">
          <h3>BrandLogo</h3>
          <p>Biz ijtimoiy tarmoqlarda</p>
          <div className="socials">
            <a href="https://twitter.com" aria-label="Twitter">
              <RiTwitterLine size={24} />
            </a>
            <a href="https://instagram.com" aria-label="Instagram">
              <RiInstagramLine size={24} />
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn">
              <RiLinkedinLine size={24} />
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              <RiFacebookLine size={24} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Aloqa</h4>
          <ul>
            <li>Manzil: Toshkent sh</li>
            <li>qwertyu@gmail.com</li>
            <li>+998917777777</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Haqimizda</h4>
          <ul>
            <li>
              Maxfiylik Siyosati va
              <br />
              Shaxsiy Ma'lumotlarni
              <br />
              Himoya Qilish
            </li>
            <li>
              Mahsulotlarni va
              <br />
              to'lovlarni qaytarish
              <br />
              siyosati
            </li>
          </ul>
        </div>

        <div className="footer-col form-col">
          <h4>Savol berish</h4>
          <form>
            <input type="text" placeholder="Ismingiz" />
            <input type="text" placeholder="Telefon raqam" />
            <textarea placeholder="Savol berish..." rows="3" />
            <button type="button">Yuborish</button>
          </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;