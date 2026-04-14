import React, { useRef, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaStar, FaCheckCircle } from "react-icons/fa";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";

const Testimonials = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetch("/testimonials.json")
      .then((res) => res.json())
      .then((data) => setTestimonials(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="px-2 md:px-4 py-8 sm:py-16 max-w-[1240px] mx-auto relative">
      <div className="flex items-center justify-between mb-5 sm:mb-10">
        <h2 className="font-integral text-2xl sm:text-4xl font-extrabold">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex gap-3">
          <button ref={prevRef}>
            <FaArrowLeftLong className="w-3 h-3 sm:w-5 sm:h-5" />
          </button>
          <button ref={nextRef}>
            <FaArrowRightLong className="w-3 h-3 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1.2}
          loop={true}
          speed={800}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[rgba(0,0,0,0.1)] h-[185px]">
                <div className="flex items-center gap-1 text-yellow-500 mb-2">
                  {Array(item.stars)
                    .fill(0)
                    .map((_, i) => (
                      <FaStar key={i} />
                    ))}
                </div>
                <h4 className="font-semibold flex items-center gap-1">
                  {item.name}
                  {item.verified && (
                    <FaCheckCircle className="text-green-600" />
                  )}
                </h4>
                <p className="text-gray-600 mt-2 text-sm">{item.text}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
