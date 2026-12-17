import "./tecnologias.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { SiPython } from "react-icons/si";

import "swiper/css";

function Tecnologias() {
  return (
    <section id="tecnologias" className=" w-full mx-auto linea-horizontal">
      <div className="linea-vertical w-full mx-auto max-w-6xl px-5 sd:px-10 md:px-20 py-25">
        <div className=" mb-5 mx-auto text-center border-t-2 border-[var(--border)] rounded-t-xl pb-5 ">
          <span className="font-mono text-primary-text">SKILLS</span>
          <h2 className="mb-5 font-mono font-bold text-title">
            Tecnologías
          </h2>
          <h6>Domino</h6>

          <Swiper
            modules={[Autoplay]}
            slidesPerView="auto"
            spaceBetween={20}
            loop={true}
            speed={10000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: false,
            }}
          >
            <SwiperSlide style={{ width: "200px" }}>
              <div className="flex items-center justify-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-second)] px-4 py-3">
                <SiPython size={28} color="#3776AB" aria-hidden="true" />
                <span className="font-mono text-label text-[var(--text-light)]">Python</span>
              </div>
            </SwiperSlide>

            <SwiperSlide style={{ width: "200px" }}>Elemento 2</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 3</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 4</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 1</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 2</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 3</SwiperSlide>
            <SwiperSlide style={{ width: "200px" }}>Elemento 4</SwiperSlide>
          </Swiper>

          <h6>Me asocio</h6>
        </div>
      </div>
    </section>
  );
}

export default Tecnologias;
