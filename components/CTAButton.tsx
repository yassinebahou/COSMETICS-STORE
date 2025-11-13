
import React from 'react';

const CTAButton: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById('order-now');
    if (targetElement) {
      const headerOffset = 80; // Estimated height of the sticky header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <a
      href="#order-now"
      onClick={handleScroll}
      className="inline-block bg-brand-green-600 text-white font-bold text-lg px-10 py-4 rounded-full shadow-lg hover:bg-brand-green-700 transition-transform transform hover:scale-105 duration-300 ease-in-out"
    >
      Start Losing Weight Today
    </a>
  );
};

export default CTAButton;
