import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FEATURED_CIRCUITS = [
  { label: 'Munnar Tea Hills', category: 'Hill Station' },
  { label: 'Alleppey Houseboats', category: 'Beach' },
  { label: 'Wayanad Rainforests', category: 'Adventure' },
  { label: 'Hampi Boulder Trails', category: 'Heritage' },
  { label: 'Varkala Cliff Coast', category: 'Beach' },
  { label: 'Nilgiri Toy Train', category: 'Hill Station' },
  { label: 'Dandeli Kali River', category: 'Adventure' },
  { label: 'Great Living Temples', category: 'Heritage' }
];

export default function Footer() {
  const scrollToTop = () => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  return (
    <footer className="w-full bg-[#f5f0eb] text-stone-700 border-t border-[#e8ded4] transition-colors">
      <div className="w-full px-4 sm:px-6 lg:px-10 py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pb-5 border-b border-[#e2d7cc] items-center">
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-4 space-y-2">
            <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-stone-900 text-[#fbf9f6] flex items-center justify-center font-black text-xs tracking-tighter shrink-0 group-hover:bg-sage-900 transition-colors">
                R
              </div>
              <div>
                <span className="text-lg font-black text-stone-900 tracking-tight font-serif group-hover:text-sage-900 transition-colors">
                  ROAM & CO.
                </span>
                <span className="text-[10px] font-bold text-sage-800 uppercase block tracking-widest">
                  Bespoke South India Getaways
                </span>
              </div>
            </Link>
            <p className="text-xs text-stone-600 leading-relaxed">
              Curating slow travel across tea highlands, emerald lagoons, and stone monuments.
            </p>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-900">
              Explorer
            </h4>
            <ul className="flex flex-wrap md:flex-col gap-x-4 gap-y-1.5 text-xs">
              <li>
                <Link to="/" onClick={scrollToTop} className="text-stone-600 hover:text-stone-900 transition-colors inline-flex items-center gap-1 group">
                  <span>Curated Packages</span>
                  <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-800 transition-colors" />
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-stone-600 hover:text-stone-900 transition-colors inline-flex items-center gap-1 group">
                  <span>Saved Wishlist</span>
                  <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-800 transition-colors" />
                </Link>
              </li>
              <li>
                <button
                  onClick={scrollToTop}
                  className="text-stone-500 hover:text-stone-900 transition-colors cursor-pointer text-left"
                >
                  Back to Top ↑
                </button>
              </li>
            </ul>
          </div>

          {/* Featured Circuits (5 cols) */}
          <div className="md:col-span-5 space-y-2">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-stone-900">
              Featured Circuits
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {FEATURED_CIRCUITS.map((circuit) => (
                <Link
                  key={circuit.label}
                  to={`/?category=${encodeURIComponent(circuit.category)}`}
                  className="bg-white/90 hover:bg-white border border-[#e2d7cc] hover:border-stone-400 text-stone-800 text-[11px] px-2.5 py-1 rounded-lg font-medium transition-colors"
                >
                  {circuit.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2 text-center sm:text-left">
          <p>© {new Date().getFullYear()} ROAM & CO. Travel. All rights reserved.</p>
          <p className="text-[11px] text-stone-500">
            Handcrafted luxury itineraries across South India
          </p>
        </div>
      </div>
    </footer>
  );
}
