import Slider from './Slider';
import SectionHeading from './SectionHeading';
import { ArrowRight } from 'lucide-react';

const tools = [
  {
    id: 1,
    title: "EMI\nCalculator",
    desc: "Find your monthly EMI",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=200&q=80" // using abstract placeholders
  },
  {
    id: 2,
    title: "Eligibility\nCalculator",
    desc: "Find your home loan limit",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    title: "Affordability\nCalculator",
    desc: "Find the best budget for your home search",
    image: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 4,
    title: "Area\nCalculator",
    desc: "Calculator for land area conversion",
    image: "https://images.unsplash.com/photo-1582211100318-773df6efb348?auto=format&fit=crop&w=200&q=80"
  }
];

export default function UserPropertyTools() {
  return (
    <section>
      <SectionHeading title="User property research tools" subtitle="Calculate your borrowing power and understand your financial options" />
      <Slider>
        {tools.map((tool) => (
          <div 
            key={tool.id} 
            className="min-w-[240px] md:min-w-[280px] bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 snap-start relative h-[260px] cursor-pointer group"
          >
            {/* Text Overlay */}
            <div className="absolute top-0 inset-x-0 p-5 z-10">
              <h3 className="font-bold text-[#8a5b3a] text-[18px] leading-tight mb-2 whitespace-pre-line">{tool.title}</h3>
              <p className="text-gray-500 text-xs font-medium leading-relaxed pr-8">{tool.desc}</p>
            </div>
            
            {/* Decorative Vector Graphic Area (simulate with pastel circle & image mix-blend) */}
             <div className="absolute inset-x-0 bottom-0 h-[140px] flex items-end justify-start overflow-hidden pointer-events-none p-4">
                 <div className="w-[180px] h-[180px] rounded-full bg-[#fdf5e6] absolute -bottom-10 -left-10 opacity-70"></div>
                 {/* Replace abstract images with your exact vector SVGs when available */}
                 <img src={tool.image} alt="tool icon" className="w-[100px] h-[100px] object-cover mix-blend-multiply rounded-lg opacity-80 shadow-sm relative z-0" />
             </div>

            {/* Action Arrow bottom right */}
            <div className="absolute bottom-5 right-5 z-10 w-8 h-8 rounded-full bg-[#d69634] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
