
import React from 'react';
import { StarIcon } from './Icons';

const testimonials = [
  {
    name: 'Jessica M.',
    location: 'Austin, TX',
    quote: "I've tried everything, but BYCosmetics was the first thing that actually worked without making me feel jittery. I've lost 15 lbs in 2 months! My energy is through the roof.",
    stars: 5,
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'David L.',
    location: 'Chicago, IL',
    quote: "This supplement helped me control my late-night snacking, which was my biggest weakness. The weight is finally coming off, and I feel so much more in control.",
    stars: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
  },
  {
    name: 'Sarah P.',
    location: 'Miami, FL',
    quote: "I was skeptical, but the natural ingredients convinced me to try. I'm so glad I did! I feel healthier, lighter, and more confident than I have in years. Highly recommend!",
    stars: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
];

const StarRating = ({ count }: { count: number }) => (
  <div className="flex">
    {Array.from({ length: count }).map((_, i) => (
      <StarIcon key={i} />
    ))}
  </div>
);

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-brand-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-green-900">
            Success Stories from Our Customers
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what real people are saying about their journey with BYCosmetics.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg flex flex-col">
              <div className="flex-grow">
                <StarRating count={testimonial.stars} />
                <p className="text-gray-700 mt-4">"{testimonial.quote}"</p>
              </div>
              <div className="flex items-center mt-6">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="ml-4">
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
