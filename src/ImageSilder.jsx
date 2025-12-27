import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

export default function ImageSlider({ images, onSelect }) {
  return (
    <Swiper
      effect="coverflow"
      centeredSlides
      slidesPerView={3}
      grabCursor
      loop
      autoplay={{ delay: 2000 }}
      modules={[EffectCoverflow, Autoplay]}
      coverflowEffect={{ rotate: 0, stretch: 80, depth: 200, modifier: 1.5, slideShadows: false }}
      className="w-full max-w-350 overflow-visible"
    >
      {images.map((item, i) => (
        <SwiperSlide key={i} className="flex items-center justify-center overflow-visible">
          <div
            onClick={() => onSelect(item)}
            className="h-120 w-[320px] cursor-pointer flex flex-col items-center justify-center"
          >
            <img
              src={item.src}
              alt={item.title}
              className="max-h-full object-contain transition-all duration-300 drop-shadow-[0_12px_25px_rgba(0,0,0,0.6)]"
            />
            <div className="mt-4 text-center">
              <h2 className="text-lg font-bold text-black scale-z-95">{item.title}</h2>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
