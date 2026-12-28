import React from 'react'
import Title from './Tittle'
import { testimonials } from '../assets/assets'
import StartRating from './StartRating';

const Testiminoal = () => {
  return (
    <div>
      <Title
        title="What Our Guests Say"
        subTitle="Discover why discerning travelers consistently choose QuickiStay for exclusive and luxurious accommodations around the world."
      />
      {/* Testimonial  */}
      <div className="flex flex-wrap justify-center items-center gap-6 mt-20 ">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white p-6 rounded-xl shadow "
          >
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="font-playfair text-xl">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              <StartRating />
            </div>
            <p className="text-gray-500 max-w-90 mt-4">
              "{testimonial.review}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Testiminoal
