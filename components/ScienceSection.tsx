
import React from 'react';
import { DoctorIcon } from './Icons';

const ScienceSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-slate-50 rounded-2xl p-8 sm:p-12 shadow-lg border border-slate-100">
          <div className="text-center">
            <DoctorIcon className="mx-auto h-16 w-16 text-brand-green-600" />
            <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-brand-green-900">
              Clinically Backed & Doctor Approved
            </h2>
            <p className="mt-6 text-lg text-gray-600">
              "BYCosmetics's formulation is based on robust scientific evidence. The synergistic blend of natural ingredients like Green Tea Extract and Garcinia Cambogia has been shown in clinical studies to support metabolic health and aid in weight management. I confidently recommend it to my patients as a safe and effective supplement to a healthy lifestyle."
            </p>
            <div className="mt-8">
              <p className="text-lg font-bold text-gray-900">Dr. Eleanor Vance, MD</p>
              <p className="text-md text-gray-500">Nutrition & Wellness Specialist</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
