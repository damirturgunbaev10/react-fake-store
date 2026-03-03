import React from 'react';
import './NewProducts.scss';
import ps from '../../assets/new_products_ps.svg';
import woman from '../../assets/new_products_woman.svg';
import speaker from '../../assets/new_products_speakers.svg';
import perfume from '../../assets/new_products_parfume.svg';

const News = () => {
  return (
    <section className="news-section">
      <h2>Yangi mahsulotlar</h2>

      <div className="news-grid">
        <div className="news-card news-card-big">
          <img src={ps} alt="PlayStation 5" />
          <div className="news-content">
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5 coming out on sale.</p>
            <button type="button">Shop Now</button>
          </div>
        </div>

        <div className="news-right">
          <div className="news-card news-card-top">
            <img src={woman} alt="Women collection" />
            <div className="news-content">
              <h3>Women’s Collections</h3>
              <p>Featured woman collections that give you another vibe.</p>
              <button type="button">Shop Now</button>
            </div>
          </div>

          <div className="news-small-grid">
            <div className="news-card news-card-small">
              <img src={speaker} alt="Speakers" />
              <div className="news-content">
                <h3>Speakers</h3>
                <p>Amazon wireless speakers</p>
                <button type="button">Shop Now</button>
              </div>
            </div>

            <div className="news-card news-card-small">
              <img src={perfume} alt="Perfume" />
              <div className="news-content">
                <h3>Perfume</h3>
                <p>GUCCI INTENSE OUD EDP</p>
                <button type="button">Shop Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;