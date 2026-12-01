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
      <div className="w-full px-3 sm:px-5 py-2.5 sm:py-3.5">
        {/* Top Compact Bar: Brand (left) • Circuits (desktop only) • Explorer Links (right) */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 pb-2 sm:pb-3 border-b border-[#e2d7cc]">
          {/* Brand Logo -> Landing Page Top */}
          <Link to="/" onClick={scrollToTop} className="inline-flex items-center gap-2 group shrink-0">
            <div className="w-7 h-7 rounded-lg bg-stone-900 text-[#fbf9f6] flex items-center justify-center font-black text-xs tracking-tighter shrink-0 group-hover:bg-sage-900 transition-colors">
              R
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-black text-stone-900 tracking-tight font-serif group-hover:text-sage-900 transition-colors">
                ROAM & CO.
              </span>
              <span className="text-[10px] font-bold text-sage-800 uppercase tracking-wider hidden sm:inline">
                Bespoke South India Travel
              </span>
            </div>
          </Link>

          {/* Compact Inline Circuits (Desktop / Tablet only) */}
          <div className="hidden md:flex flex-wrap items-center gap-1.5">
            {FEATURED_CIRCUITS.map((circuit) => (
              <Link
                key={circuit.label}
                to={`/?category=${encodeURIComponent(circuit.category)}`}
                className="bg-white/85 hover:bg-white border border-[#e2d7cc] hover:border-stone-400 text-stone-700 hover:text-stone-900 text-[11px] px-2 py-0.5 rounded-md font-medium transition-colors"
              >
                {circuit.label}
              </Link>
            ))}
          </div>

          {/* Inline Quick Links */}
          <div className="flex items-center gap-3 sm:gap-4 text-xs shrink-0">
            <Link to="/" onClick={scrollToTop} className="text-stone-700 hover:text-stone-900 font-medium transition-colors inline-flex items-center gap-0.5 group">
              <span>Packages</span>
              <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-800 transition-colors" />
            </Link>
            <Link to="/saved" className="text-stone-700 hover:text-stone-900 font-medium transition-colors inline-flex items-center gap-0.5 group">
              <span>Wishlist</span>
              <ArrowUpRight className="w-3 h-3 text-stone-400 group-hover:text-stone-800 transition-colors" />
            </Link>
            <button
              onClick={scrollToTop}
              className="text-stone-500 hover:text-stone-900 font-medium transition-colors cursor-pointer"
            >
              Top ↑
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-2 sm:pt-2.5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 gap-1 text-center sm:text-left">
          <p>© {new Date().getFullYear()} ROAM & CO. Travel. All rights reserved.</p>
          <p className="hidden sm:block">Handcrafted itineraries across South India</p>
        </div>
      </div>
    </footer>
  );
}
