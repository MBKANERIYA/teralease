import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Share2, Heart, Play, ChevronDown, Info, Phone } from 'lucide-react';

export default function PropertyDetailsHero({ property }) {
  const [isSaved, setIsSaved] = useState(false);

  if (!property) return null;

  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">

        {/* Breadcrumb + Last Updated */}
        <div className="flex items-center justify-between pt-4 pb-3">
          <nav className="flex items-center gap-1 text-[13px] text-gray-500">
            {property.breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <span className="text-gray-400">/</span>}
                {i < property.breadcrumbs.length - 1 ? (
                  <Link to={crumb.path} className="hover:text-[#6B21A8] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-gray-700 font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
          <span className="text-[12px] text-gray-400 flex items-center gap-1 flex-shrink-0">
            Last updated: {property.lastUpdated}
            <Info size={13} className="text-gray-400 cursor-pointer" />
          </span>
        </div>

        {/* Property Info Row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-5">
          {/* Left: Name, Developer, Location */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-[26px] font-bold text-gray-900 leading-tight">
                {property.title}
              </h1>
              {property.isRera && (
                <span className="flex items-center gap-1 border border-green-500 text-green-600 text-[10px] font-bold px-2 py-0.5 rounded-full leading-none">
                  <svg viewBox="0 0 16 16" fill="currentColor" className="w-3 h-3">
                    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm3.41 5.59L7 10l-2.41-2.41L5.3 6.88 7 8.59l3.71-3.71.7.71z"/>
                  </svg>
                  RERA
                </span>
              )}
            </div>
            <p className="text-[14px] text-gray-500 mb-0.5">
              By{' '}
              <a href="#" className="text-[#6B21A8] font-semibold hover:underline">
                {property.builder}
              </a>
            </p>
            <p className="text-[13px] text-gray-500">{property.address || property.location}</p>
          </div>

          {/* Right: Price + CTA */}
          <div className="flex-shrink-0 text-right lg:min-w-[320px]">
            <div className="flex items-baseline justify-end gap-2 mb-0.5">
              <span className="text-[22px] font-bold text-gray-900">{property.price}</span>
              <span className="text-[13px] text-gray-500 font-medium">| {property.pricePerSqFt}</span>
            </div>
            <p className="text-[13px] text-[#6B21A8] font-medium mb-1">
              EMI starts at {property.emiStart}
            </p>
            <p className="text-[12px] text-gray-400 flex items-center justify-end gap-1 mb-3">
              {property.listingType} · {property.category}
              <Info size={13} className="text-gray-400" />
            </p>

            <button className="bg-[#6B21A8] hover:bg-[#581c87] text-white font-bold text-[14px] px-6 py-3 rounded-lg flex items-center gap-2 ml-auto transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20 active:scale-[0.98]">
              <Phone size={16} fill="white" />
              Contact Developer
            </button>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.42fr] gap-2 mb-5">
          {/* Main Image */}
          <div className="relative rounded-lg overflow-hidden group cursor-pointer aspect-[16/9] lg:aspect-auto lg:h-[380px]">
            <img
              src={property.images?.main || property.image}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute top-3 left-3 bg-black/60 text-white text-[11px] font-medium px-3 py-1 rounded backdrop-blur-sm">
              Cover Image
            </span>
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <button className="bg-white hover:bg-gray-50 text-gray-700 text-[12px] font-semibold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-md transition-colors">
                <Share2 size={14} />
                SHARE
              </button>
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`bg-white hover:bg-gray-50 text-[12px] font-semibold px-3.5 py-2 rounded-lg flex items-center gap-1.5 shadow-md transition-colors ${isSaved ? 'text-red-500' : 'text-gray-700'}`}
              >
                <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
                SAVE
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
          </div>

          {/* Right Column */}
          <div className="hidden lg:grid grid-rows-2 gap-2 h-[380px]">
            <div className="relative rounded-lg overflow-hidden group cursor-pointer">
              <img
                src={property.images?.video || property.image}
                alt="Property Video"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:bg-black/70 transition-colors group-hover:scale-110 transform duration-200">
                  <Play size={24} fill="white" className="text-white ml-1" />
                </div>
              </div>
            </div>
            <div className="relative rounded-lg overflow-hidden group cursor-pointer">
              <img
                src={property.images?.gallery || property.image}
                alt="More photos"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/45 flex flex-col items-center justify-center group-hover:bg-black/55 transition-colors">
                <span className="text-white text-3xl font-bold leading-none mb-1">
                  +{property.totalImages || 12} more
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Specs Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-gray-200 divide-x divide-gray-200">
          {property.specs.map((spec, i) => (
            <div key={i} className="py-5 px-4 text-center">
              <p className="text-[15px] font-bold text-gray-900 mb-1 leading-snug">
                {spec.value}
              </p>
              <p className="text-[13px] text-gray-500">{spec.label}</p>
              {spec.hasConvert && (
                <a href="#" className="text-[12px] text-[#6B21A8] hover:underline flex items-center justify-center gap-0.5 mt-0.5">
                  convert unit <ChevronDown size={12} />
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
