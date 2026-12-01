import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { useSaved } from '../context/SavedContext';

export default function Navbar() {
  const { savedCount } = useSaved();
  const location = useLocation();

  const isTripsActive = location.pathname === '/' || location.pathname.startsWith('/package') || location.pathname.startsWith('/book');
  const isSavedActive = location.pathname.startsWith('/saved');

  const handleGoHomeTop = () => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fbf9f6]/95 backdrop-blur-md border-b border-[#ece5dd] transition-all">
      <div className="w-full px-3 sm:px-5">
        <div className="flex items-center justify-between gap-3 h-14 sm:h-16">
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

          {/* Mobile Wishlist Action */}
          <div className="flex items-center sm:hidden shrink-0">
            <Link
              to="/saved"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                isSavedActive
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100 border border-[#e5ded5] bg-white/80'
              }`}
              aria-label="Wishlist"
            >
              <Bookmark className={`w-3.5 h-3.5 ${savedCount > 0 ? 'fill-current text-terracotta-500' : ''}`} />
              <span>Wishlist</span>
              {savedCount > 0 && (
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    isSavedActive ? 'bg-stone-800 text-white' : 'bg-stone-900 text-white'
                  }`}
                >
                  {savedCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
