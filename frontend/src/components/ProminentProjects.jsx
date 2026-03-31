import { Link } from 'react-router-dom';
import Slider from './Slider';
import SectionHeading from './SectionHeading';
import allProperties from '../data/properties';

const prominentProjects = allProperties.slice(0, 10);

export default function ProminentProjects() {
  return (
    <section className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-gray-500 py-8 overflow-hidden mt-8 md:mt-12 border-t border-b border-gray-800">

      {/* Background dark overlay identical to Hero Section */}
      <div className="absolute inset-0 bg-black/70 z-0 pointer-events-none"></div>

      {/* Main Container restoring standard page width */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
        <SectionHeading title="Prominent projects to explore" subtitle="Best projects to look out for" theme="dark" />
        <Slider>
          {prominentProjects.map((project) => (
            <Link
              to={`/property/${project.id}`}
              key={project.id}
              className="min-w-[85vw] md:min-w-[360px] lg:min-w-[420px] bg-white rounded-lg overflow-hidden border border-gray-200 snap-start flex-col group cursor-pointer hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 no-underline block"
            >
              {/* Top Image Half */}
              <div className="relative h-40 md:h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
                {/* Category Badge */}
                {project.category && (
                  <span className="absolute top-3 left-3 bg-black/60 text-white text-[10px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm uppercase tracking-wider">
                    {project.listingType}
                  </span>
                )}
                {project.isRera && (
                  <span className="absolute top-3 right-3 flex items-center gap-1 bg-green-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                    ✓ RERA
                  </span>
                )}
              </div>

              {/* Bottom Details Half */}
              <div className="p-4 flex flex-col justify-between h-[155px]">
                <div>
                  {/* Top row: Title and Price */}
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 text-[16px] truncate max-w-[65%]">{project.title}</h3>
                    <span className="text-[14px] font-bold text-gray-900 whitespace-nowrap">{project.price}</span>
                  </div>
                  {/* Middle row: Builder and "Price" label */}
                  <div className="flex justify-between items-start mt-0.5">
                    <p className="text-gray-500 text-[11px] font-medium truncate max-w-[65%]">by {project.builder}</p>
                    <span className="text-gray-400 text-[9px] uppercase font-bold tracking-wider">Price</span>
                  </div>
                </div>

                {/* Bottom info section */}
                <div className="mt-auto pt-2 flex flex-col">
                  <span className="text-gray-800 text-[11px] font-bold mb-0.5">{project.type}</span>
                  <span className="text-gray-500 text-[11px]">{project.location}</span>
                  {/* Construction status */}
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${project.constructionStatus === 'Ready to Move' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {project.constructionStatus}
                    </span>
                    <span className="text-gray-400 text-[10px]">{project.carpetArea}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </Slider>
      </div>
    </section>
  );
}
