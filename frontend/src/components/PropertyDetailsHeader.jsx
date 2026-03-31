import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Plus, ChevronDown, Menu, Heart } from 'lucide-react';

export default function PropertyDetailsHeader({ property }) {
  const [tags, setTags] = useState([]);
  const [searchInput, setSearchInput] = useState('');

  // Set initial tag based on property location
  useEffect(() => {
    if (property?.location) {
      const locality = property.location.split(',')[0].trim();
      setTags([locality]);
    } else {
      setTags(['Kollur']);
    }
  }, [property]);

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const addTag = () => {
    if (searchInput.trim() && !tags.includes(searchInput.trim())) {
      setTags([...tags, searchInput.trim()]);
      setSearchInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTag();
  };

  const city = property?.city || 'Hyderabad';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 text-gray-800 shadow-sm transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-4 h-[52px] flex items-center gap-3">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer flex-shrink-0 mr-1">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="h-8 w-auto object-contain"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
          />
          <span className="hidden items-center text-gray-900 text-lg font-bold tracking-tight">
            Mahalaxmi<span className="font-light">CRM</span>
          </span>
        </Link>

        {/* Buy In Dropdown */}
        <button className="hidden md:flex items-center gap-1 text-[13px] font-semibold tracking-wide text-gray-600 hover:text-gray-900 transition-colors flex-shrink-0 px-2">
          Buy in {city}
          <ChevronDown size={14} className="text-gray-400" />
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-[550px] bg-gray-50 border border-gray-200 rounded-md flex items-center h-[34px] px-2 gap-1 focus-within:bg-white focus-within:border-[#6B21A8] transition-colors">
          <Search size={16} className="text-gray-400 flex-shrink-0" />

          {/* Location Tags */}
          {tags.map(tag => (
            <span key={tag} className="bg-purple-100 text-[#6B21A8] text-[11px] font-semibold px-2.5 py-1 rounded flex items-center gap-1 flex-shrink-0 whitespace-nowrap">
              {tag}
              <X size={12} className="cursor-pointer hover:text-purple-900" onClick={() => removeTag(tag)} />
            </span>
          ))}

          {/* + Add Button */}
          <button
            className="border border-gray-300 text-gray-500 text-[11px] font-semibold px-2 py-0.5 rounded flex items-center gap-0.5 flex-shrink-0 hover:bg-gray-100 transition-colors bg-white mt-[1px] mb-[1px]"
            onClick={addTag}
          >
            <Plus size={12} /> Add
          </button>

          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search locality, project, or builder"
            className="flex-1 text-[13px] text-gray-800 placeholder:text-gray-400 outline-none min-w-[60px] bg-transparent pl-1"
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 ml-auto flex-shrink-0">

          {/* List Property */}
          <button className="hidden md:flex items-center gap-1.5 text-[13px] font-semibold text-gray-600 border border-gray-200 rounded-md px-3 py-1.5 hover:text-gray-900 hover:bg-gray-50 transition-colors bg-white">
            List Property
            <span className="text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded font-bold tracking-wider leading-none">FREE</span>
          </button>

          {/* Saved */}
          <button className="hidden sm:flex items-center gap-1.5 text-[13px] font-semibold text-gray-600 hover:text-gray-900 transition-colors px-2">
            <Heart size={14} />
            Saved
          </button>

          {/* User Widget Pill */}
          <div className="bg-white border border-gray-200 rounded-full p-1 pl-3 pr-1.5 flex items-center gap-2 cursor-pointer hover:bg-gray-50 transition shadow-sm ml-1">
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
