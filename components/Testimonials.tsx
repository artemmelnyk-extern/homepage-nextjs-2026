import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import testimonialsData from "../data/testimonials.json";

const Testimonials = () => {
  return (
    <section className="bg-gray-100 p-8 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Testimonials</h2>
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        className="w-full"
      >
        {testimonialsData.testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className="p-6 bg-white rounded-lg shadow-lg flex items-start space-x-4">
              <Image
                src={testimonial.image || "/avatars/default-avatar.png"}
                alt={testimonial.name}
                width={60}
                height={60}
                className="rounded-full object-cover"
              />
              <div className="flex-1">
                <p className="text-lg font-bold">
                  {testimonial.linkedin ? (
                    <a
                      href={testimonial.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      {testimonial.name}
                    </a>
                  ) : (
                    testimonial.name
                  )}
                </p>
                <p className="text-gray-600">{testimonial.position}</p>
                <p className="text-sm text-gray-500">
                  {testimonial.relationship} - {testimonial.date}
                </p>
                <p className="text-gray-800 italic mt-2">&quot;{testimonial.text}&quot;</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
