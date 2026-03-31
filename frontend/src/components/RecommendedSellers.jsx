import { Phone, ChevronRight } from 'lucide-react';
import Slider from './Slider';
import SectionHeading from './SectionHeading';

const sellers = [
  {
    id: 1,
    name: "Prateek Maggon",
    bgClass: "bg-gray-900",
    experience: "47 Yrs",
    listings: "67",
    localities: ["Anand Vihar", "Karkardooma"],
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: 2,
    name: "chiranjeevisunnu",
    bgClass: "bg-teal-700",
    experience: "9 Yrs",
    listings: "47",
    localities: ["Tellapur", "Kondapur"],
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: 3,
    name: "Ganesh Project Ma...",
    bgClass: "bg-[#2d1b0f]",
    experience: "11 Yrs",
    listings: "57",
    localities: ["Pragathi Nagar", "Bowrampet"],
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    id: 4,
    name: "Raghav Mishra",
    bgClass: "bg-slate-400",
    experience: "11 Yrs",
    listings: "76",
    localities: ["Sector 12 Dwarka", "Sector 11"],
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100&h=100"
  }
];

export default function RecommendedSellers() {
  return (
    <section>
      <SectionHeading title="Recommended sellers" subtitle="Sellers with complete knowledge about locality" />
      <Slider>
        {sellers.map((seller) => (
          <div 
            key={seller.id} 
            className="min-w-[280px] md:min-w-[320px] bg-white border border-gray-200 rounded-xl overflow-hidden snap-start hover:shadow-md transition-shadow duration-300"
          >
            {/* Header */}
            <div className={`p-4 ${seller.bgClass} flex items-center justify-between cursor-pointer`}>
              <div className="flex items-center gap-3">
                <img 
                  src={seller.avatar} 
                  alt={seller.name} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                />
                <h3 className="text-white font-semibold text-base truncate max-w-[160px]">
                  {seller.name}
                </h3>
              </div>
              <ChevronRight className="text-white/80 w-5 h-5" />
            </div>

            {/* Body */}
            <div className="p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="text-center">
                  <span className="block font-bold text-gray-900 text-[15px]">{seller.experience}</span>
                  <span className="text-xs text-gray-500 font-medium">Experience</span>
                </div>
                <div className="w-px h-8 bg-gray-200"></div>
                <div className="text-center">
                  <span className="block font-bold text-gray-900 text-[15px]">{seller.listings}</span>
                  <span className="text-xs text-gray-500 font-medium">Total listings</span>
                </div>
              </div>

              {/* Localities Tags */}
              <div className="flex gap-2 mb-5 overflow-hidden">
                {seller.localities.map((loc, idx) => (
                  <span key={idx} className="bg-gray-100 text-gray-600 text-[11px] px-3 py-1 rounded-full whitespace-nowrap font-medium">
                    {loc}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <button className="w-full py-2.5 rounded-lg border border-purple-500 text-purple-600 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-purple-50 transition-colors">
                <Phone className="w-4 h-4" />
                Show Contact
              </button>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
