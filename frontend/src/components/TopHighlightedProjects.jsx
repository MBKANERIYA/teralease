import { Link } from 'react-router-dom';
import Slider from './Slider';
import SectionHeading from './SectionHeading';
import allProperties from '../data/properties';

const highlightedProjects = allProperties.slice(0, 8);

export default function TopHighlightedProjects() {
  return (
    <section>
      <SectionHeading title="Top highlighted projects" subtitle="Noteworthy projects to watch" />
      <Slider>
        {highlightedProjects.map((project) => (
          <Link 
            to={`/property/${project.id}`}
            key={project.id} 
            className="min-w-[90vw] md:min-w-[480px] lg:min-w-[540px] relative h-[260px] md:h-[300px] bg-gray-200 rounded-xl overflow-hidden snap-start group cursor-pointer shadow-sm hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] transition-all duration-300 block no-underline"
          >
             
             {/* Full Bleed Image */}
             <img 
               src={project.image} 
               alt={project.title} 
               className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]" 
             />
             
             {/* Top Badges */}
             <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
               <span className="bg-black/60 text-white text-[10px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm uppercase tracking-wider">
                 {project.listingType}
               </span>
               {project.isRera && (
                 <span className="flex items-center gap-1 bg-green-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                   ✓ RERA
                 </span>
               )}
             </div>

             {/* Dark Bottom Gradient for Legibility */}
             <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"></div>
             
             {/* Split Text Layout Overlay */}
             <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex justify-between items-end">
               
               {/* Left Side Details */}
               <div className="flex flex-col">
                 <h3 className="text-white text-[19px] md:text-[22px] font-bold leading-tight truncate max-w-[280px] md:max-w-[340px] drop-shadow-md mb-0.5">
                   {project.title}
                 </h3>
                 <p className="text-gray-300 text-[12px] font-medium mb-3 drop-shadow-sm">
                   by {project.builder}
                 </p>
                 
                 <span className="text-white text-[13px] font-bold leading-tight drop-shadow-sm mb-0.5 mt-1">
                   {project.type}
                 </span>
                 <span className="text-gray-300 text-[12px] font-medium drop-shadow-sm">
                   {project.location}
                 </span>
                 {/* Extra details */}
                 <div className="flex items-center gap-2 mt-2">
                   <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${project.constructionStatus === 'Ready to Move' ? 'bg-green-500/80 text-white' : 'bg-amber-500/80 text-white'}`}>
                     {project.constructionStatus}
                   </span>
                   <span className="text-gray-400 text-[10px]">{project.carpetArea}</span>
                 </div>
               </div>

               {/* Right Side Price Limit */}
               <div className="flex flex-col justify-end text-right">
                 <span className="text-white text-[18px] md:text-[22px] font-bold tracking-tight whitespace-nowrap drop-shadow-md pb-0.5">
                   {project.price}
                 </span>
                 <span className="text-gray-400 text-[11px]">{project.pricePerSqFt}</span>
               </div>
               
             </div>
          </Link>
        ))}
      </Slider>
    </section>
  );
}
