import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


const HeroCarousel = () => {
    return (
        <div className="w-full h-[70vh]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop={true}
        className="h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="h-full flex items-center justify-center bg-cover bg-center text-white text-3xl font-bold"
            style={{ backgroundImage: "url('src/assets/slide1_img.jpg')" }}
          >
           <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-3xl font-bold">
             Air Pollution is the Invisible Killer
           </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="h-full flex items-center justify-center bg-cover bg-center text-white text-3xl font-bold"
            style={{ backgroundImage: "url('src/assets/slide2_img.jpg')" }}
          >
           <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-3xl font-bold">
             Check your city’s AQI in real-time
           </div> 
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="h-full flex items-center justify-center bg-cover bg-center text-white text-3xl font-bold"
            style={{ backgroundImage: "url('src/assets/slide3_img.jpg')" }}
          >
           <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white text-3xl font-bold">
             Breathe Safe, Stay Informed
           </div> 
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    )
}

export default HeroCarousel;