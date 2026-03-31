import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const tabs = ['BUY', 'RENT', 'COMMERCIAL', 'PG/CO-LIVING', 'PLOTS'];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState('BUY');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative w-full bg-gray-400 overflow-hidden pb-8 pt-24 lg:pt-28 lg:pb-16 flex flex-col items-center -mt-[68px] border-b border-gray-800">

      {/* Dark background image with opacity */}
      <div className="absolute inset-0 bg-black/70 z-0 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col items-center relative z-10 h-full mt-8 md:mt-2">

        {/* Main Center Content */}
        <div className="w-full relative z-30 flex flex-col items-center pt-8">
          <div className="text-center w-full max-w-[850px] lg:pr-[10%] xl:pr-[20%]">
            <h1 className="text-4xl md:text-5xl lg:text-[48px] font-extrabold mb-3 text-white tracking-tight leading-tight">
              Trusted place to find a home
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-10 font-normal">
              <span className="font-bold text-white">8K+</span> listings added daily and <span className="font-bold text-white">73K+</span> total verified
            </p>
          </div>

          {/* Search Box Component */}
          <div className="w-full max-w-[850px] bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-gray-200 flex flex-col relative overflow-hidden lg:mr-[10%] xl:mr-[20%]">
            {/* Tabs Row */}
            <div className="flex w-full overflow-x-auto scrollbar-hide px-2 pt-1 bg-gray-50 border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  className={`px-6 py-4 text-[11px] md:text-[13px] font-bold tracking-wide transition-all border-b-[3px] -mb-[1px]
                    ${activeTab === tab ? 'text-gray-900 border-gray-900 bg-white shadow-[0_-2px_6px_rgba(0,0,0,0.02)] rounded-t-lg' : 'text-gray-500 border-transparent hover:text-gray-800 hover:bg-gray-100/50'}
                  `}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Input Row */}
            <div className="bg-white p-2.5 flex items-center focus-within:ring-2 ring-gray-900/10 relative">
              <div className="text-gray-400 pl-4 pr-3 flex items-center justify-center">
                <Search size={22} className="opacity-70 text-gray-500" />
              </div>
              <input
                type="text"
                placeholder="Search for locality, landmark, project, or builder"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
                className="w-full flex-1 py-3 px-2 outline-none text-gray-900 placeholder-gray-400 bg-transparent text-sm md:text-base font-normal placeholder-truncate min-w-[200px]"
              />
              <button 
                onClick={handleSearch}
                className="bg-gray-900 text-white px-6 md:px-10 py-3 rounded-xl font-bold flex items-center justify-center hover:shadow-lg hover:bg-black transition-all whitespace-nowrap ml-2"
              >
                Search
              </button>
            </div>
          </div>

          {/* Banner Pill at the bottom */}
          <div className="mt-8 mb-4 lg:mb-0 flex w-full max-w-[850px] justify-center lg:pr-[10%] xl:pr-[20%]">
            <button className="bg-white border border-gray-200 text-[13px] text-gray-700 px-6 py-2.5 rounded-full font-medium hover:bg-gray-50 hover:shadow-md transition-all flex items-center gap-2 shadow-sm group cursor-pointer inline-flex">
              <span className="text-yellow-500 text-lg leading-none pt-0.5">✦</span>
              <span>Are you a Property Owner?</span>
              <span className="font-bold underline decoration-gray-300 group-hover:decoration-gray-600 underline-offset-4 ml-1 text-gray-900">Sell / Rent for FREE</span>
              <span className="text-gray-400 ml-1 text-[10px] w-5 h-5 flex items-center justify-center group-hover:text-gray-600 transition-colors">❯</span>
            </button>
          </div>
        </div>

        {/* Right Side Huge Image Shape */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[55%] lg:w-[45%] h-[110%] z-20 pointer-events-none" style={{ perspective: '1200px' }}>
          <div className="relative w-full h-full origin-right" style={{ transform: 'rotateY(-12deg) rotateZ(2deg) scale(0.85) translateX(12%)' }}>

            {/* Clean white border wrapper, stays bright for contrast */}
            <div className="absolute inset-0 rounded-[3rem] border-[6px] border-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] bg-white p-1">
              {/* The image itself */}
              <div className="w-full h-full rounded-[2.6rem] overflow-hidden bg-gray-100 relative">
                <img
                  src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=2070&auto=format&fit=crop"
                  alt="Couple looking at view"
                  className="w-full h-full object-cover object-[center_30%]"
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
