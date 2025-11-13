
import React from 'react';
import { MetabolismIcon, AppetiteIcon, EnergyIcon } from './Icons';

const benefits = [
  {
    icon: <MetabolismIcon />,
    title: 'Boost Metabolism',
    description: 'Our formula helps fire up your metabolic rate, turning your body into a more efficient fat-burning machine.',
  },
  {
    icon: <AppetiteIcon />,
    title: 'Reduce Appetite',
    description: 'Natural ingredients help you feel fuller for longer, curbing cravings and reducing calorie intake effortlessly.',
  },
  {
    icon: <EnergyIcon />,
    title: 'Increase Energy',
    description: 'Experience a clean, sustained energy boost without the jitters, helping you power through workouts and your day.',
  },
];

const BenefitsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-green-900">
            A Natural Path to a Healthier You
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            BYCosmetics is designed to support your weight loss journey in three key ways, helping you achieve sustainable results.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center p-8 bg-gray-50 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-green-100 mx-auto mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
