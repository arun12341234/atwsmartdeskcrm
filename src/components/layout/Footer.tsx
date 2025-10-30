import React from 'react';

// Footer component
export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-3 px-6 text-sm text-gray-500">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        {/* Left Section: Copyright */}
        <p className="text-center md:text-left">
          &copy; {currentYear} SmartDesk CRM. All rights reserved.
        </p>
        
        {/* Right Section: Links */}
        <div className="hidden md:flex space-x-4">
          <a href="/terms" className="hover:text-primary-600 transition-colors">Terms of Service</a>
          <a href="/privacy" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
          <a href="/support" className="hover:text-primary-600 transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
};
