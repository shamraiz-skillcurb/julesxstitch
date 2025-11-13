import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Company</h4>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">About Us</a></li>
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Careers</a></li>
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Support</h4>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Help Center</a></li>
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Contact Us</a></li>
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">FAQs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Legal</h4>
            <ul className="mt-4 space-y-2">
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Terms of Service</a></li>
              <li><a className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary" href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-slate-100">Connect With Us</h4>
            <div className="mt-4 flex space-x-4">
              {/* Social icons would go here */}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>© 2024 HotelFinder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
