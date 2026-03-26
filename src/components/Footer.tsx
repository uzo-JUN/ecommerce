import { Mail, Phone } from 'lucide-react';

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 mt-12 py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand & Contact */}
        <div className="flex flex-col gap-4 items-center md:items-start text-sm text-gray-400">
          <p className="font-bold text-white text-xl flex items-center gap-2 mb-2">
            <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white text-sm">C</span>
            Cadright Store
          </p>
          <p className="max-w-xs text-center md:text-left text-gray-400">
            Your premium destination for high-quality gadgets, tech, and gear.
          </p>
          <div className="flex items-center gap-2 mt-2">
            <Mail size={16} />
            <a href="mailto:shunebauzoechinna@gmail.com" className="hover:text-primary transition-colors">
              shunebauzoechinna@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Phone size={16} />
            <a href="tel:+2347025825718" className="hover:text-primary transition-colors">
              +2347025825718
            </a>
          </div>
          <div className="flex items-center gap-4 text-gray-400 mt-4">
            <a href="#" className="hover:text-primary transition-colors"><FacebookIcon /></a>
            <a href="#" className="hover:text-primary transition-colors"><TwitterIcon /></a>
            <a href="#" className="hover:text-primary transition-colors"><InstagramIcon /></a>
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4 items-center md:items-start text-sm text-gray-400">
          <h3 className="text-white font-bold text-lg">Subscribe to Our Newsletter</h3>
          <p className="text-center md:text-left">Get the latest updates on new products and upcoming sales directly in your inbox.</p>
          <form className="w-full max-w-sm mt-2 flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-gray-800 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-primary border border-gray-700"
            />
            <button className="bg-primary hover:bg-primary-dark transition-colors px-4 py-2 rounded-lg text-white font-semibold">
              Subscribe
            </button>
          </form>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
        &copy; 2026 Cadright Store. All rights reserved. Built with passion.
      </div>
    </footer>
  );
}
