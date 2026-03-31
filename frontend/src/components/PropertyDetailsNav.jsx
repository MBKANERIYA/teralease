import { useState, useEffect } from 'react';

export default function PropertyDetailsNav({ property }) {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: `About ${property?.title || 'Project'}` },
    { id: 'location', label: 'Location Details' },
    { id: 'general', label: 'General Details' },
    { id: 'structure', label: 'Structure Related' },
  ];

  if (property?.furnishing?.length > 0) {
    tabs.push({ id: 'furnishing', label: 'Furnishing' });
  }
  if (property?.facilities?.length > 0) {
    tabs.push({ id: 'facilities', label: 'Facilities' });
  }

  // Scrollspy logic
  useEffect(() => {
    const handleScroll = () => {
      // The offset helps trigger the active state slightly before the section hits the exact top
      const scrollPosition = window.scrollY + 140; 
      
      let currentActive = 'about';
      
      for (const tab of tabs) {
        const element = document.getElementById(tab.id);
        if (element) {
          const { top } = element.getBoundingClientRect();
          // Adding window.scrollY because getBoundingClientRect is relative to viewport
          if (top + window.scrollY <= scrollPosition) {
            currentActive = tab.id;
          }
        }
      }
      setActiveTab(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [tabs]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 120; // Exact offset to account for header + sticky nav heights
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update active state immediately for snappy feel
      setActiveTab(id);
    }
  };

  return (
    <div className="sticky top-[52px] z-40 bg-white border-b border-gray-200 shadow-sm overflow-x-auto hide-scrollbar">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
        <nav className="flex items-center min-w-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={(e) => scrollToSection(e, tab.id)}
              className={`py-4 px-4 text-[14px] font-semibold transition-all relative whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'text-[#6B21A8]' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#6B21A8] rounded-t-md"></span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
