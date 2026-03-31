import { useState } from 'react';
import { Smartphone } from 'lucide-react';

// Custom SVG icons for brands removed from lucide-react
const Instagram = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);
const Youtube = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>
  </svg>
);
const Facebook = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const Twitter = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
const Linkedin = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const tabs = ['FOR BUYERS', 'FOR TENANTS', 'PROJECTS', 'POPULAR SEARCHES'];

const tabLinks = {
  'FOR BUYERS': {
    title: 'Find flats for sale',
    links: [
      'Flats for sale in Greater Noida', 'Flats for sale in Mohali', 'Flats for sale in Dehradun', 'Flats for sale in Zirakpur',
      'Flats for sale in Ghaziabad', 'Flats for sale in Coimbatore', 'Flats for sale in Raipur', 'Flats for sale in Bhopal',
      'Flats for sale in Lucknow', 'Flats for sale in Nagpur', 'Flats for sale in Visakhapatnam', 'Flats for sale in Mira Bhayandar',
      'Flats for sale in Indore', 'Flats for sale in Surat', 'Flats for sale in Secunderabad', 'Flats for sale in Patna',
      'Flats for sale in Faridabad', 'Flats for sale in Vadodara', 'Flats for sale in Bhubaneswar', 'Flats for sale in Nashik'
    ]
  },
  'FOR TENANTS': {
    title: 'Find flats for rent',
    links: [
      'Flats for rent in Mumbai', 'Flats for rent in Bangalore', 'Flats for rent in Delhi', 'Flats for rent in Pune'
    ]
  },
  'PROJECTS': {
    title: 'New residential projects',
    links: [
      'Projects in Noida', 'Projects in Gurgaon', 'Projects in Chennai', 'Projects in Hyderabad'
    ]
  },
  'POPULAR SEARCHES': {
    title: 'Popular property searches',
    links: [
      'Villas for sale', 'Plots for sale', 'Independent houses', 'Commercial properties'
    ]
  }
};

export default function Footer() {
  const [activeTab, setActiveTab] = useState('FOR BUYERS');

  return (
    <footer className="bg-[#222222] text-[#b3b3b3] w-full font-sans text-sm pb-10">
      
      {/* 1. Interactive Tabs Section */}
      <div className="border-b border-[#333333]">
        <div className="max-w-[1400px] mx-auto flex overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-center text-xs tracking-wider transition-colors min-w-[150px]
                ${activeTab === tab 
                  ? 'text-white border-b-[3px] border-white font-medium' 
                  : 'text-[#888888] hover:text-white border-b-[3px] border-transparent font-normal'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* 2. Dynamic Links Layout */}
        <div className="py-10">
          <h2 className="text-white text-[19px] font-bold mb-6 tracking-wide">
            {tabLinks[activeTab].title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-8">
            {tabLinks[activeTab].links.map((link, i) => (
              <a key={i} href="#" className="hover:text-white text-[13px] hover:underline transition-colors block truncate w-fit pr-4">
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Thick Divider */}
        <div className="border-t border-[#333333] my-4"></div>

        {/* 3. Bottom Meta Section (Banner + Links) */}
        <div className="pt-10 flex flex-col xl:flex-row gap-12 lg:gap-16">
          
          {/* Left: Interactive Marketing Banner */}
          <div className="xl:w-[45%] flex-shrink-0">
            {/* Promo banner constructed using CSS/Tailwind mimicking the layout of "Great Place To Work" promo */}
            <div className="bg-gradient-to-r from-[#6b21a8] via-[#7e22ce] to-[#581c87] relative w-full rounded-md overflow-hidden p-6 md:p-8 flex items-center h-[200px] hover:shadow-lg transition-shadow cursor-pointer">
              {/* Abstract Dot pattern overlay */}
               <div className="absolute inset-y-0 left-0 w-1/2 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '12px 12px' }}></div>
               
               <div className="z-10 w-2/3 pr-4">
                  <h3 className="text-white text-3xl font-black leading-tight mb-4 drop-shadow-md tracking-tight">Come home<br/>to Greatness</h3>
               </div>
               
               <div className="z-10 absolute right-6 md:right-8 flex flex-col items-end pl-4 pb-2 pb-6 border-l border-white/20">
                  <div className="flex items-end gap-1 mb-1">
                    <span className="text-white text-xs font-bold leading-none mb-1">RANKED</span>
                    <span className="text-white text-6xl font-normal leading-none -mt-4 tracking-tighter">5</span>
                    <span className="text-white text-sm font-bold leading-none mb-4 -ml-1">th</span>
                  </div>
                  <p className="text-white text-[9px] font-medium leading-tight max-w-[120px] text-right mb-3">Best Companies to Work For 2024 by Great Place to Work®</p>
                  
                  {/* Badges Layout */}
                  <div className="flex flex-col gap-2 items-end">
                    <div className="bg-blue-600 px-3 py-1 rounded text-[8px] text-white font-bold leading-tight text-right w-[90px]">Great<br/><span className="text-yellow-400">Place</span><br/>To<br/>Work®<br/><span className="text-white/80 font-normal">CERTIFIED</span></div>
                  </div>
               </div>
            </div>
          </div>

          {/* Right: Multi-column Information Area */}
          <div className="xl:w-[55%] flex-grow grid grid-cols-2 md:grid-cols-4 gap-8 xl:gap-6">
            
            {/* Col 1: COMPANY */}
            <div>
              <h4 className="text-white text-xs font-bold mb-5 tracking-wide uppercase">Company</h4>
              <ul className="space-y-3 flex flex-col items-start">
                {['Careers', 'About Us', 'For Partners', 'Terms', 'Annual Return', 'Privacy Policy', 'Contact Us', 'Unsubscribe', 'Merger Hearing Advertisement'].map(link => (
                  <a key={link} href="#" className="hover:text-white text-[13px] transition-colors inline-block">{link}</a>
                ))}
              </ul>
            </div>

            {/* Col 2: PARTNER SITES */}
            <div>
              <h4 className="text-white text-xs font-bold mb-5 tracking-wide uppercase">Partner sites</h4>
              <ul className="space-y-3 flex flex-col items-start">
                {['realestate.com.au', 'realtor.com', '99.co', 'collinsdictionary.com'].map(link => (
                  <a key={link} href="#" className="hover:text-white text-[13px] transition-colors inline-block">{link}</a>
                ))}
              </ul>
            </div>

            {/* Col 3: EXPLORE */}
            <div>
              <h4 className="text-white text-xs font-bold mb-5 tracking-wide uppercase">Explore</h4>
              <ul className="space-y-3 flex flex-col items-start">
                {['News', 'Home Loans', 'Sitemap', 'International'].map(link => (
                  <a key={link} href="#" className="hover:text-white text-[13px] transition-colors inline-block">{link}</a>
                ))}
              </ul>
            </div>

            {/* Col 4: APP EXPERIENCE */}
            <div>
              <h4 className="text-white text-xs font-bold mb-5 tracking-wide uppercase">Experience Housing App on Mobile</h4>
              
              <div className="flex flex-col gap-3 mb-5">
                {/* Simulated Download Buttons using generic styling */}
                <button className="bg-white text-black px-3 py-1.5 rounded-md flex items-center justify-center gap-2 max-w-[140px] hover:bg-gray-100 transition-colors">
                  <Smartphone size={18} />
                  <div className="flex flex-col items-start leading-none">
                     <span className="text-[8px] font-medium text-gray-600">Download on the</span>
                     <span className="text-xs font-bold">App Store</span>
                  </div>
                </button>
                <button className="bg-white text-black px-3 py-1.5 rounded-md flex items-center justify-center gap-2 max-w-[140px] hover:bg-gray-100 transition-colors">
                  <Smartphone size={18} fill="#0ea5e9" className="text-transparent" />
                  <div className="flex flex-col items-start leading-none">
                     <span className="text-[8px] font-medium text-gray-600">GET IT ON</span>
                     <span className="text-xs font-bold">Google Play</span>
                  </div>
                </button>
              </div>

              {/* QR Code Block */}
              <div className="flex gap-3 items-center mb-8">
                <div className="p-1.5 bg-white rounded-md flex-shrink-0">
                  {/* Generic QR placeholder image using an API pointing to housing.com */}
                  <img src="https://api.qrserver.com/v1/create-qr-code/?size=60x60&data=https://housing.com" alt="QR Code" className="w-[60px] h-[60px] object-contain" />
                </div>
                <p className="text-[10px] leading-tight text-[#888888] max-w-[100px]">Open camera & scan the QR code to Download the App</p>
              </div>

              {/* Follow Section */}
              <h4 className="text-white text-[11px] font-bold mb-3 tracking-wide uppercase">Follow</h4>
              <div className="flex items-center gap-5">
                <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
                <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
                <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
                <a href="#" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
                <a href="#" className="hover:text-white transition-colors"><Youtube size={18} /></a>
              </div>
            </div>

          </div>
        </div>

        {/* Global Copyright */}
        <div className="mt-12 text-right">
           <span className="text-[11px] text-[#777777]">©2012-26 Locon Solutions Pvt. Ltd</span>
        </div>

      </div>
    </footer>
  );
}
