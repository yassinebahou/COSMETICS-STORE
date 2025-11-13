import React from 'react';

const BeforeAfterSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-brand-green-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-green-900">
            Real, Achievable Results
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            See the difference BYCosmetics can make. Our customers experience visible, sustainable changes.
          </p>
        </div>
        <div className="flex justify-center">
          <img 
            src="https://www.shutterstock.com/image-photo/collage-photos-woman-before-after-600nw-2478532485.jpg" 
            alt="Collage of a woman's weight loss transformation" 
            className="rounded-2xl shadow-xl w-full max-w-2xl mx-auto"
          />
        </div>
        <p className="text-center mt-8 text-sm text-gray-500">*Results may vary and are not guaranteed. For best results, use in conjunction with a healthy diet and exercise.</p>
      </div>
    </section>
  );
};

export default BeforeAfterSection;