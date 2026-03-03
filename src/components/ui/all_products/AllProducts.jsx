
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "./AllProducts.scss";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://fakestoreapi.com/products")
      .then((data) => {
        setLoading(false);
        setProducts(data?.data);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <section className="products">
        <div className="products__wrapper">
          <div className="products__container">
            <h2 className="products__title">Barcha Mahsulotlarimiz (API)</h2>

            {loading ? (
              <div className="lds-ring">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            ) : (
              <Swiper
                modules={[Navigation, Scrollbar]}
                spaceBetween={50}
                slidesPerView={5}
                navigation
                scrollbar={{ draggable: true }}
                className="products__swiper"
              >
                {products.map((product) => (
                  <SwiperSlide key={product.id} className="products__slide">
                    <div className="products__box">
                      <div className="products__percent">-35%</div>
                      <div className="products__icons">
                        <span className="products__heart">
                          <i className="ri-heart-line"></i>
                        </span>
                        <span className="products__eye">
                          <i className="ri-eye-line"></i>
                        </span>
                      </div>
                      <div className="products__image2">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="products__image"
                        />
                      </div>
                      <div className="products__information">
                        <h3 className="products__title2">{product.title}</h3>
                        <p className="products__price">
                          {product.price}$ <del>400$</del>
                        </p>
                        <button className="products__button">
                          Buyurtma berish
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
            <div className="btn">
              <button className="products__button2">Barcha Ko'rish</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllProducts;
