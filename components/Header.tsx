
import React, { useState } from 'react';
import { EnergyIcon } from './Icons';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMenuOpen(false); // Close menu on click

    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        const headerOffset = 80; // Estimated height of the sticky header
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    } else {
        // Fallback for href="#" to scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { href: '#benefits', text: 'Benefits' },
    { href: '#results', text: 'Results' },
    { href: '#science', text: 'Science' },
    { href: '#testimonials', text: 'Testimonials' },
  ];

  const NavLinks: React.FC<{isMobile?: boolean}> = ({ isMobile = false }) => (
    <>
      {navLinks.map(link => (
        <a
          key={link.href}
          href={link.href}
          onClick={(e) => handleScroll(e, link.href.substring(1))}
          className="text-gray-600 hover:text-brand-green-600 font-medium transition-colors"
        >
          {link.text}
        </a>
      ))}
      {isMobile && (
        <a
          href="#order-now"
          onClick={(e) => handleScroll(e, 'order-now')}
          className="bg-brand-green-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-brand-green-700 transition duration-300"
        >
          Order Now
        </a>
      )}
    </>
  );

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-4">
          <a href="#" onClick={(e) => handleScroll(e, '')} className="flex items-center space-x-2">
            <EnergyIcon className="w-8 h-8 text-brand-green-600"/>
            <span className="text-2xl font-bold text-brand-green-800">BYCosmetics</span>
          </a>
          
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </nav>
          
          <div className="flex items-center">
            <a
              href="#order-now"
              onClick={(e) => handleScroll(e, 'order-now')}
              className="hidden md:inline-block bg-brand-green-600 text-white font-semibold px-6 py-2 rounded-full hover:bg-brand-green-700 transition duration-300"
            >
              Order Now
            </a>
            
            <div className="md:hidden ml-4">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 focus:outline-none" aria-label="Toggle menu">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
        <nav className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col items-center py-4 space-y-4">
            <NavLinks isMobile={true} />
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
