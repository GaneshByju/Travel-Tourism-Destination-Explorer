import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Menu, X } from 'lucide-react';
import { useSaved } from '../context/SavedContext';

export default function Navbar() {
  const { savedCount } = useSaved();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isTripsActive = location.pathname === '/' || location.pathname.startsWith('/package') || location.pathname.startsWith('/book');
  const isSavedActive = location.pathname.startsWith('/saved');

  const handleGoHomeTop = () => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fbf9f6]/95 backdrop-blur-md border-b border-[#ece5dd] transition-all">
      <div className="w-full px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-4 h-16">
          {/* Brandmark: ROAM & CO. */}
          <Link to="/" onClick={handleGoHomeTop} className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-stone-900 text-[#fbf9f6] flex items-center justify-center font-black tracking-tighter text-base shadow-sm group-hover:bg-sage-900 transition-colors">
              R
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-black tracking-tight text-stone-900 font-serif">
                  ROAM & CO.
                </span>
                <span className="text-[10px] font-bold tracking-widest text-sage-800 uppercase">
                  Travel
                </span>
              </div>
              <span className="text-[10px] font-semibold tracking-widest text-stone-600 uppercase hidden sm:block font-mono">
                Journeys Across South India
              </span>
            </div>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav className="hidden sm:flex items-center gap-2 shrink-0">
            <Link
              to="/"
              onClick={handleGoHomeTop}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                location.pathname === '/'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : isTripsActive
                    ? 'text-stone-900 bg-stone-100'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Curated Trips
            </Link>

            <Link
              to="/saved"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                isSavedActive
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100 border border-[#e5ded5] bg-white/70'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${savedCount > 0 ? 'fill-current text-terracotta-500' : ''}`} />
              <span>Wishlist</span>
              {savedCount > 0 && (
                <span
                  className={`ml-0.5 text-[11px] font-bold px-1.5 py-0.2 rounded-full ${
                    isSavedActive ? 'bg-stone-800 text-white' : 'bg-stone-900 text-white'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-1.5 sm:hidden">
            <Link
              to="/saved"
              className="relative p-2 text-stone-700 hover:text-stone-900"
              aria-label="Wishlist"
            >
              <Bookmark className={`w-5 h-5 ${savedCount > 0 ? 'fill-terracotta-500 text-terracotta-500' : ''}`} />
              {savedCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-stone-900 text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-[#ece5dd] bg-[#fbf9f6] px-4 pt-3 pb-4 space-y-1.5 shadow-lg animate-fadeIn">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              location.pathname === '/'
                ? 'bg-stone-900 text-white'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            Curated Trips
          </Link>
          <Link
            to="/saved"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider ${
              isSavedActive
                ? 'bg-stone-900 text-white'
                : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2">
              <Bookmark className={`w-4 h-4 ${savedCount > 0 ? 'fill-current' : ''}`} />
              <span>Saved Wishlist</span>
            </div>
            {savedCount > 0 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-stone-200 text-stone-900">
                {savedCount}
              </span>
            )}
          </Link>
        </div>
      )}
    </header>
  );
}
