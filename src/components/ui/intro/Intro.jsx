import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import './Intro.scss';
import bcg from '../../assets/intro_bcg.svg';
import laptop from '../../assets/intro_laptop.svg';


const Intro = () => {
  const slides = [1, 2, 3];

  return (
    <section className="intro-section">
      <Swiper
        modules={[Navigation, Pagination, Scrollbar]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
      >
        {slides.map((item) => (
          <SwiperSlide key={item}>
            <div className="intro-slide">
              <img className="intro-bg" src={bcg} alt="intro__bcg" />
              <img className="intro-laptop" src={laptop} alt="laptop" />
              <div className="intro-content">
                <h1>New Laptop</h1>
                <p>Lorem ipsum dolor sit amet consectetur.</p>
                <button type="button">Shop now</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Intro;