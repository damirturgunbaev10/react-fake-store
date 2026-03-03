import React from "react";
import "./Menu.scss";
import { RiMapPinLine } from "@remixicon/react";

const Menu = () => {
  return (
    <section className="menu">
      <div className="menu__container">

        <div className="menu__location">
            <RiMapPinLine className="menu__location-icon" />
        <h3 className='menu__location__text'>Shahar:Toshkent</h3>

        </div>

        <p>Buyurtmalaringizni bepul yetkazib beramiz - atiga 1 kun ichida</p>

        <select id="menu">
          <option value="Ru">Ru</option>
          <option value="Uz">Uz</option>
          <option value="En">En</option>
        </select>
      </div>
    </section>
  );
};

export default Menu;
