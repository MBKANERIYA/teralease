import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import allProperties from '../data/properties';

const topPicks = allProperties.slice(0, 4).map(p => ({
  ...p,
  builderLogo: p.builder.charAt(0)
}));

export default function TopPicksSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const nextSlide = () => {
    setActiveIndex((prev) => (prev < topPicks.length - 1 ? prev + 1 : prev));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  return (
    <section>
      {/* Header and Thumbnails Row */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-6 w-full">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">Leralease's top picks</h2>
          <p className="text-gray-500 font-medium">Explore top living options with us</p>
        </div>
        
        {/* Thumbnails */}
        <div className="flex gap-4 mt-6 md:mt-0 overflow-x-auto pb-2 scrollbar-hide shrink-0 lg:-mr-4">
          {topPicks.map((pick, i) => (
            <div 
              key={pick.id} 
              onClick={() => setActiveIndex(i)}
              className="flex flex-col cursor-pointer min-w-[130px] transition-all"
            >
              <div className={`relative h-[70px] w-full rounded-xl overflow-hidden transition-all ${activeIndex === i ? 'ring-2 ring-gray-900 border-[3px] border-white shadow-md' : 'opacity-70 hover:opacity-100 shadow-sm'}`}>
                <img src={pick.image} alt={pick.title} className="w-full h-full object-cover" />
                {activeIndex !== i && <div className="absolute inset-0 bg-white/20 mix-blend-overlay"></div>}
              </div>
              <span className={`text-[11px] mt-2 truncate w-full px-1 ${activeIndex === i ? 'font-bold text-gray-900' : 'text-gray-600 font-medium'}`}>
                {pick.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Slider Carousel Container */}
      <div className="relative w-full overflow-hidden pb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
        
        {/* Flex container that physically translates */}
        <div 
          className="flex gap-6 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
          style={{ transform: activeIndex === 0 ? 'translateX(0)' : `translateX(calc(-${activeIndex * 85}% - ${activeIndex * 1.5}rem))` }}
        >
          {topPicks.map((pick) => (
            <div 
              key={pick.id}
              onClick={() => navigate(`/property/${pick.id}`)}
              className="w-[90%] md:w-[85%] flex flex-col md:flex-row h-auto md:h-[380px] shrink-0 rounded-2xl overflow-hidden shadow-[0_4px_30px_-5px_rgba(0,0,0,0.1)] border border-gray-200 bg-white group cursor-pointer"
            >
              
              {/* Left Detail Panel */}
              <div className="w-full md:w-[32%] lg:w-[35%] bg-gradient-to-br from-[#fdfdfd] to-[#f4f4f6] p-5 lg:p-6 flex flex-col justify-between border-t-[5px] border-gray-900 relative z-10">
                
                {/* Logo block */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-[45px] h-[45px] bg-gray-900 rounded-[10px] flex items-center justify-center text-white text-xl font-black shadow-md">
                    {pick.builderLogo}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 leading-tight text-sm md:text-md">{pick.builder}</h4>
                    <span className="text-blue-600 text-[11px] font-semibold underline decoration-blue-200 underline-offset-2 mt-0.5 inline-block">
                      View Projects
                    </span>
                  </div>
                </div>

                {/* Title Block */}
                <div className="mb-auto">
                  <h3 className="text-xl lg:text-[22px] font-extrabold text-gray-900 mb-1 leading-tight tracking-tight">{pick.title}</h3>
                  <p className="text-gray-500 text-xs font-medium">{pick.location}</p>
                  {/* Extra detail badges */}
                  <div className="flex items-center gap-2 mt-2">
                    {pick.isRera && (
                      <span className="flex items-center gap-1 border border-green-500 text-green-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                        ✓ RERA
                      </span>
                    )}
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${pick.constructionStatus === 'Ready to Move' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {pick.constructionStatus}
                    </span>
                  </div>
                </div>

                {/* Price Block */}
                <div className="mb-4 mt-4">
                  <h3 className="text-lg lg:text-xl font-extrabold text-gray-900 tracking-tight">{pick.price}</h3>
                  <p className="text-gray-500 text-[11px] font-medium mt-0.5">{pick.type}</p>
                  <p className="text-gray-400 text-[10px] mt-0.5">{pick.carpetArea} · {pick.pricePerSqFt}</p>
                </div>

                {/* CTA */}
                <button className="w-full bg-gray-900 text-white py-2.5 rounded-xl font-bold text-[13px] shadow-lg shadow-gray-900/20 hover:bg-black transition-colors hover:shadow-xl hover:-translate-y-0.5 transform duration-200 active:scale-95">
                  View Details
                </button>
              </div>

              {/* Right Image Full Panel */}
              <div className="flex-1 relative bg-gray-200 overflow-hidden h-64 md:h-auto">
                <img src={pick.image} alt={pick.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
                
                {/* Subtle gradient overlay at the bottom of the image */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
                
                {/* Badge overlay on image */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-black/50 text-white text-[10px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm uppercase tracking-wider">
                    {pick.listingType}
                  </span>
                  <span className="bg-black/50 text-white text-[10px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm">
                    {pick.category}
                  </span>
                </div>

                {/* Video Play Mock Icon */}
                <div className="absolute top-6 right-6 w-10 h-10 md:w-12 md:h-12 bg-black/40 backdrop-blur-md rounded-full flex flex-col items-center justify-center text-white pointer-events-none shadow-lg border border-white/20">
                   <div className="flex gap-1">
                     <div className="w-1 h-3 bg-white rounded-sm drop-shadow-md"></div>
                     <div className="w-1 h-3 bg-white rounded-sm drop-shadow-md"></div>
                   </div>
                </div>
              </div>

            </div>
          ))}
        </div>
        
        {/* Parent-level right side gradient fade & next arrow mask */}
        <div className="absolute right-0 top-0 bottom-8 w-[25%] lg:w-[15%] bg-gradient-to-l from-gray-50 via-gray-50/90 to-transparent pointer-events-none z-30 flex items-center justify-end pr-2 md:pr-4 lg:pr-8">
           {activeIndex < topPicks.length - 1 && (
             <button 
               onClick={nextSlide} 
               className="w-[45px] h-[45px] lg:w-[60px] lg:h-[60px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.15)] border border-gray-100 text-gray-800 hover:scale-110 hover:bg-gray-50 transition-all pointer-events-auto cursor-pointer group"
               aria-label="Next property"
             >
               <ArrowRight size={24} className="group-hover:translate-x-0.5 transition-transform" />
             </button>
           )}
        </div>

        {/* Parent-level left side prev arrow mask */}
        {activeIndex > 0 && (
          <div className="absolute left-0 top-0 bottom-8 pointer-events-none z-30 flex items-center justify-start pl-2 lg:pl-4">
             <button 
               onClick={prevSlide} 
               className="w-[45px] h-[45px] lg:w-[60px] lg:h-[60px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.15)] border border-gray-100 text-gray-800 hover:scale-110 hover:bg-gray-50 transition-all pointer-events-auto cursor-pointer group"
               aria-label="Previous property"
             >
               <ArrowLeft size={24} className="group-hover:-translate-x-0.5 transition-transform" />
             </button>
          </div>
        )}

      </div>
    </section>
  );
}
