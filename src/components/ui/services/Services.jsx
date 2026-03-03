import React from 'react';
import {
  RiCustomerService2Line,
  RiShieldCheckLine,
  RiTruckLine,
} from '@remixicon/react';
import './Services.scss';

const Service = () => {
  return (
    <section className="service-section">
      <div className="service-item">
        <div className="service-icon-wrap">
          <div className="service-icon">
            <RiTruckLine size={28} />
          </div>
        </div>
        <h3>BEPUL VA TEZ YETKAZIB BERISH</h3>
        <p>Buyurtmalar uchun bepul yetkazib berish</p>
      </div>

      <div className="service-item">
        <div className="service-icon-wrap">
          <div className="service-icon">
            <RiCustomerService2Line size={28} />
          </div>
        </div>
        <h3>24/7 MIJOZLARGA XIZMAT KO'RSATISH</h3>
        <p>Do'stona 24/7 mijozlarni qo'llab-quvvatlash</p>
      </div>

      <div className="service-item">
        <div className="service-icon-wrap">
          <div className="service-icon">
            <RiShieldCheckLine size={28} />
          </div>
        </div>
        <h3>PULNI QAYTARIB BERISH KAFOLATI</h3>
        <p>Biz pulni 30 kun ichida qaytaramiz</p>
      </div>
    </section>
  );
};

export default Service;