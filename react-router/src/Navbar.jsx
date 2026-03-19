import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Heart, Bell } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[72px]">
          
          {/* Logo and Left Links */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex-shrink-0 flex items-center gap-1.5">
              {/* Vogue Diamond Logo */}
              <svg
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8"
              >
                <rect width="36" height="36" rx="4" fill="#0f62fe" />
                <polygon points="18,6 30,18 18,30 6,18" fill="white" opacity="0.15" />
                <text
                  x="18"
                  y="24"
                  textAnchor="middle"
                  fontFamily="Georgia, serif"
                  fontSize="17"
                  fontWeight="bold"
                  fill="white"
                  letterSpacing="1"
                >V</text>
              </svg>
              <span
                style={{ fontFamily: "'Georgia', serif", letterSpacing: "0.18em" }}
                className="font-bold text-[1.25rem] tracking-widest text-slate-900 uppercase"
              >VOGUE</span>
            </Link>


          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full flex items-center">
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-slate-50/80 text-slate-800 text-[15px] rounded border border-slate-200 pl-4 pr-16 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#0f62fe] focus:border-[#0f62fe] transition-all placeholder:text-slate-400"
              />
              <div className="absolute right-3 flex items-center gap-2 text-slate-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                <div className="h-4 w-px bg-slate-300"></div>
                <Search className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button aria-label="Favorites" className="text-slate-600 hover:text-[#0f62fe] transition-colors">
              <Heart className="w-[22px] h-[22px]" />
            </button>
            <Link to="/cart" className="relative text-slate-600 hover:text-[#0f62fe] transition-colors group" aria-label="Cart">
              <ShoppingCart className="w-[22px] h-[22px]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-[18px] h-[18px] text-[10px] font-bold text-white bg-[#0f62fe] rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button aria-label="Notifications" className="text-slate-600 hover:text-[#0f62fe] transition-colors relative">
              <Bell className="w-[22px] h-[22px]" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 border border-white rounded-full"></span>
            </button>
            <button aria-label="User profile" className="ml-2 w-9 h-9 rounded-full bg-[#0f62fe] flex items-center justify-center hover:bg-blue-700 transition-colors shadow">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                <circle cx="12" cy="8" r="3.5" fill="white" />
                <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
