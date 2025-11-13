import React from 'react';
import CTAButton from './CTAButton';

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-brand-green-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-20 sm:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-green-900">
              Burn Fat Faster — <span className="text-brand-green-600">Naturally</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
              Clinically tested ingredients that accelerate fat loss safely.
            </p>
            <div className="mt-10">
              <CTAButton />
            </div>
          </div>
          <div className="relative h-96 lg:h-auto">
            <div className="grid grid-cols-2 grid-rows-2 gap-4 h-full">
              <img src="https://images-na.ssl-images-amazon.com/images/I/81+DacEUu+L._AC_UL375_SR375,375_.jpg" alt="BYCosmetics Supplement Bottle" className="rounded-2xl shadow-xl object-cover w-full h-full transform hover:scale-105 transition-transform duration-300" />
              <img src="https://dam.hollandandbarrettimages.co.uk/uk_ie/_raw/f7c376da-9266-4c18-af38-2cab11c4cdf5/fy24_p11_ukie_diet_shakes_wm_showcase.webp" alt="Natural Green Tea Ingredients" className="rounded-2xl shadow-xl object-cover w-full h-full transform hover:scale-105 transition-transform duration-300" />
              <img src="https://i5.walmartimages.com/seo/Pro-Clinical-Weight-Loss-Supplements-with-Apple-Cider-Vinegar-Burn-Calories-Get-Naturally-Sourced-Energy-60-Pills_c9f4cb9b-d357-4a28-b82b-4f5639a6cc3f_1.ab486ae4a9cc986791fe96a964d16c92.png?odnHeight=768&odnWidth=768&odnBg=FFFFFF" alt="BYCosmetics Supplement Capsules" className="rounded-2xl shadow-xl object-cover w-full h-full transform hover:scale-105 transition-transform duration-300" />
              <img src="https://www.familypharmacy.gr/mediastream/w640/files/products/ce20c54ce8defa7a82c174e20e007cfa.jpg.webp" alt="Woman achieving fitness goals" className="rounded-2xl shadow-xl object-cover w-full h-full transform hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;