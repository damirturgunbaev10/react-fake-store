import React from 'react';
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiCameraLine,
  RiComputerLine,
  RiGamepadLine,
  RiHeadphoneLine,
  RiSmartphoneLine,
  RiTimeLine,
} from '@remixicon/react';
import './Catalog.scss';

const Catalog = () => {
  return (
    <section className="catalog-section">
      <div className="catalog-header">
        <h2>Kataloglar</h2>
        <div className="catalog-arrows">
          <button type="button" aria-label="Oldingi">
            <RiArrowLeftSLine size={18} />
          </button>
          <button type="button" aria-label="Keyingi">
            <RiArrowRightSLine size={18} />
          </button>
        </div>
      </div>

      <div className="catalog-list">
        <div className="catalog-item">
          <RiSmartphoneLine size={26} />
          <span>Telefon</span>
        </div>

        <div className="catalog-item">
          <RiComputerLine size={26} />
          <span>Kompyuter</span>
        </div>

        <div className="catalog-item">
          <RiTimeLine size={26} />
          <span>Aqilli soatlar</span>
        </div>

        <div className="catalog-item">
          <RiCameraLine size={26} />
          <span>Kamera</span>
        </div>

        <div className="catalog-item">
          <RiHeadphoneLine size={26} />
          <span>Quloqchinlar</span>
        </div>

        <div className="catalog-item">
          <RiGamepadLine size={26} />
          <span>Aksessuarlar</span>
        </div>
      </div>
    </section>
  );
};

export default Catalog;