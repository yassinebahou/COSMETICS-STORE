
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center">
          <p className="mb-4">&copy; {new Date().getFullYear()} BYCosmetics. All Rights Reserved.</p>
          <p className="text-xs max-w-3xl mx-auto">
            These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. Consult your physician before starting any new dietary supplement, especially if you are pregnant, nursing, have a medical condition, or are taking any medications.
          </p>
          <div className="mt-6 space-x-6">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
