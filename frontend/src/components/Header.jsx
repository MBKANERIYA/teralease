import { Link } from 'react-router-dom';
import { Menu, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getAllProperties } from '../data/properties';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [showServicesMenu, setShowServicesMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const properties = getAllProperties();
  const uniqueCities = [...new Set(properties.map(p => p.city))].sort();
  const uniqueBuilders = [...new Set(properties.map(p => p.builder))].sort().slice(0, 7);
  const topProjects = properties.filter(p => p.isFeatured).slice(0, 7);

  // Split cities into two columns
  const half = Math.ceil(uniqueCities.length / 2);
  const citiesCol1 = uniqueCities.slice(0, half);
  const citiesCol2 = uniqueCities.slice(half);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-sm' : 'bg-white/95 backdrop-blur-md'} border-b border-gray-100 text-gray-800`}>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6 h-[68px] flex items-center justify-between">

        {/* Nav Start - Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer h-full py-3 pr-4 no-underline">
          <img src="/images/logo.png" alt="Company Logo" className="h-[95%] w-auto object-contain max-w-[200px]" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
          <span className="hidden items-center text-xl font-bold tracking-tight text-gray-900">Mahalaxmi<span className="font-light">CRM</span></span>
        </Link>

        {/* Center - Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold tracking-wide text-gray-600 h-full">

          {/* For Buyers - Mega Menu Item */}
          <div
            className="relative flex items-center h-full"
            onMouseEnter={() => setShowMegaMenu(true)}
            onMouseLeave={() => setShowMegaMenu(false)}
          >
            <div className={`flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors py-5 ${showMegaMenu ? 'text-gray-900' : ''}`}>
              For Buyers <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${showMegaMenu ? 'rotate-180' : ''}`} />
            </div>

            {/* Mega Menu Dropdown */}
            <div className={`absolute top-[100%] left-[80px] -translate-x-[40%] w-[900px] bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-200 transition-all duration-300 z-50 before:absolute before:-top-3 before:left-[40%] before:-translate-x-1/2 before:border-[10px] before:border-transparent before:border-b-white before:drop-shadow-[0_-2px_2px_rgba(0,0,0,0.03)]
              ${showMegaMenu ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible translate-y-2 pointer-events-none'}`}
            >
              <div className="p-8 grid grid-cols-4 gap-10">

                {/* Column 1 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Top Cities</h4>
                  <ul className="space-y-4">
                    {citiesCol1.map(city => (
                      <li key={city}>
                        <Link
                          to={`/city/${city}`}
                          onClick={() => setShowMegaMenu(false)}
                          className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium"
                        >
                          Properties in {city}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Emerging Cities</h4>
                  <ul className="space-y-4">
                    {citiesCol2.map(city => (
                      <li key={city}>
                        <Link
                          to={`/city/${city}`}
                          onClick={() => setShowMegaMenu(false)}
                          className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium"
                        >
                          Properties in {city}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Top Projects</h4>
                  <ul className="space-y-4">
                    {topProjects.map(project => (
                      <li key={project.id}>
                        <Link
                          to={`/property/${project.id}`}
                          onClick={() => setShowMegaMenu(false)}
                          className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium line-clamp-1"
                        >
                          {project.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 4 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Top Developers</h4>
                  <ul className="space-y-4">
                    {uniqueBuilders.map(builder => (
                      <li key={builder}>
                        <a
                          href="#"
                          onClick={() => setShowMegaMenu(false)}
                          className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium line-clamp-1"
                        >
                          {builder}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors h-full py-5 group">
            For Tenants <ChevronDown size={14} className="text-gray-400 group-hover:rotate-180 transition-transform duration-200" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors h-full py-5 group">
            For Sellers <ChevronDown size={14} className="text-gray-400 group-hover:rotate-180 transition-transform duration-200" />
          </div>

          {/* Services - Mega Menu Item */}
          <div
            className="relative flex items-center h-full"
            onMouseEnter={() => setShowServicesMenu(true)}
            onMouseLeave={() => setShowServicesMenu(false)}
          >
            <div className={`flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors py-5 ${showServicesMenu ? 'text-gray-900' : ''}`}>
              Services <ChevronDown size={14} className={`text-gray-400 transition-transform duration-200 ${showServicesMenu ? 'rotate-180' : ''}`} />
            </div>

            {/* Services Mega Menu Dropdown */}
            <div className={`absolute top-[100%] left-1/2 -translate-x-[30%] w-[500px] bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-gray-200 transition-all duration-300 z-50 before:absolute before:-top-3 before:left-[30%] before:-translate-x-1/2 before:border-[10px] before:border-transparent before:border-b-white before:drop-shadow-[0_-2px_2px_rgba(0,0,0,0.03)]
              ${showServicesMenu ? 'opacity-100 visible translate-y-0 pointer-events-auto' : 'opacity-0 invisible translate-y-2 pointer-events-none'}`}
            >
              <div className="p-8 grid grid-cols-2 gap-10">

                {/* Column 1 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Housing Edge</h4>
                  <ul className="space-y-4">
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">Home Loan</a></li>
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">Housing Protect</a></li>
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">Housing Premium</a></li>
                  </ul>
                </div>

                {/* Column 2 */}
                <div>
                  <h4 className="text-[12px] text-gray-400 font-bold mb-5 uppercase tracking-wider">Tools</h4>
                  <ul className="space-y-4">
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">EMI calculator</a></li>
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">Property value calculator</a></li>
                    <li><a href="#" onClick={() => setShowServicesMenu(false)} className="text-gray-700 hover:text-[#6B21A8] hover:translate-x-1 transition-all inline-block font-medium">Rent receipt generator</a></li>
                  </ul>
                </div>

              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 cursor-pointer hover:text-gray-900 transition-colors h-full py-5 group">
            News & Guide <ChevronDown size={14} className="text-gray-400 group-hover:rotate-180 transition-transform duration-200" />
          </div>
        </nav>

        {/* Action Buttons Right */}
        <div className="flex items-center gap-5">

          <button className="hidden sm:flex items-center gap-2 text-[13px] font-semibold text-gray-600 hover:text-gray-900 transition-colors">
            Post Property
            <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-[4px] font-bold tracking-wider leading-none relative -top-[1px]">FREE</span>
          </button>

          {/* User Widget Pill */}
          <div className="bg-white border border-gray-200 rounded-full p-1 pl-3 pr-1.5 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition shadow-sm ml-2">
            <Menu size={18} className="text-gray-600" />
            <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white p-1.5 overflow-hidden">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
