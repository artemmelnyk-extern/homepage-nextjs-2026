import testimonialsData from "../data/testimonials.json";

const Testimonials = () => {
  return (
    <section className="bg-gray-100 p-8 rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Testimonials</h2>
      <div className="space-y-6">
        {testimonialsData.testimonials.map((testimonial, index) => (
          <div key={index} className="p-6 bg-white rounded-lg shadow-lg">
            <p className="text-gray-800 italic">"{testimonial.text}"</p>
            <p className="text-gray-600 font-semibold mt-2">
              — {testimonial.name}, {testimonial.position}
            </p>
            <p className="text-gray-500 text-sm">
              {testimonial.relationship} - {testimonial.date}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
