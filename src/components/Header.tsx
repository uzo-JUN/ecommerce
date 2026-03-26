import { useState } from 'react';
import { ShoppingCart, Search, User, Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export default function Header({ cartCount, onCartOpen, searchQuery, onSearchChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Phone size={12} />
            <span>+2347025825718</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline">Get 50% Off on Selected Items</span>
            <a href="#" className="bg-white text-primary font-semibold px-3 py-0.5 rounded text-xs hover:bg-green-50 transition-colors">
              Shop Now
            </a>
          </div>
          <div className="flex items-center gap-3 text-xs">
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="font-bold text-gray-900 text-lg hidden sm:block">Cadright Store</span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-6 ml-4">
          {['Delivery'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-gray-600 hover:text-primary transition-colors font-medium flex items-center gap-1"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-md mx-auto lg:mx-4">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search Product"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-gray-50"
            />
          </div>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-8 flex-shrink-0 relative ml-auto">
          <button 
            onClick={() => setShowSignUp(!showSignUp)}
            className="hidden sm:flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            <User size={20} />
            <span className="hidden md:block">Account</span>
          </button>
          
          {showSignUp && (
            <div className="absolute top-10 right-10 w-64 bg-white border border-gray-100 rounded-xl shadow-lg p-4 z-50">
              <h3 className="text-sm font-bold text-gray-900 mb-3">Sign Up</h3>
              <input type="text" placeholder="Name" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 mb-2 focus:outline-none focus:border-primary" />
              <input type="email" placeholder="Email" className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:border-primary" />
              <button className="w-full bg-primary text-white text-sm font-semibold py-2 rounded-lg hover:bg-primary-dark transition-colors" onClick={() => setShowSignUp(false)}>
                Register
              </button>
            </div>
          )}
          <button
            onClick={onCartOpen}
            className="relative flex items-center gap-1.5 text-sm text-gray-600 hover:text-primary transition-colors"
          >
            <ShoppingCart size={20} />
            <span className="hidden md:block">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>
          <button
            className="lg:hidden text-gray-600 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3">
          <nav className="flex flex-col gap-3">
            {['Delivery'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-gray-700 hover:text-primary transition-colors font-medium py-1 border-b border-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="#" className="text-sm text-gray-700 hover:text-primary transition-colors font-medium py-1">
              Account
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
