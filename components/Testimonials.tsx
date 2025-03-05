import Image from "next/image";
import testimonialsData from "../data/testimonials.json";

const Testimonials = () => {
  return (
    <section className="bg-gray-100 p-8 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Testimonials</h2>
      <div className="space-y-6">
        {testimonialsData.testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-lg shadow-lg flex items-start space-x-4"
          >
            <Image
              src={testimonial.image}
              alt={testimonial.name}
              width={60}
              height={60}
              className="rounded-full"
            />
            <div className="flex-1">
              <p className="text-lg font-bold">{testimonial.name}</p>
              <p className="text-gray-600">{testimonial.position}</p>
              <p className="text-sm text-gray-500">
                {testimonial.relationship} - {testimonial.date}
              </p>
              <p className="text-gray-800 italic mt-2">"{testimonial.text}"</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
