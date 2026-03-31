import { Link } from 'react-router-dom';
import Slider from './Slider';
import SectionHeading from './SectionHeading';
import allProperties from '../data/properties';

const properties = allProperties.slice(3, 7);

export default function NewlyAddedProperties() {
  return (
    <section>
      <SectionHeading title="Newly-added properties" subtitle="Fresh listings to check out" />
      <Slider>
        {properties.map((property) => (
          <Link 
            to={`/property/${property.id}`}
            key={property.id} 
            className="min-w-[280px] md:min-w-[320px] bg-white border border-gray-200 rounded-xl overflow-hidden snap-start hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col group no-underline block"
          >
            {/* Project Image */}
            <div className="h-44 overflow-hidden relative">
              <img 
                src={property.image} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-black/60 text-white text-[10px] font-semibold px-2.5 py-1 rounded backdrop-blur-sm uppercase tracking-wider">
                  {property.listingType}
                </span>
                {property.isRera && (
                  <span className="flex items-center gap-1 bg-green-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded backdrop-blur-sm">
                    ✓ RERA
                  </span>
                )}
              </div>
              {property.constructionStatus && (
                <span className={`absolute bottom-3 left-3 text-[9px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm ${property.constructionStatus === 'Ready to Move' ? 'bg-green-500/90 text-white' : 'bg-amber-500/90 text-white'}`}>
                  {property.constructionStatus}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="font-bold text-gray-900 text-[15px] mb-1 truncate">{property.title}</h3>
              <p className="text-gray-500 text-[11px] font-medium mb-0.5 truncate">by {property.builder}</p>
              <p className="text-gray-500 text-[11px] mb-1 truncate">{property.type}</p>
              <p className="text-gray-400 text-[11px] mb-2 truncate">{property.location}</p>

              <div className="flex items-center gap-3 mb-2">
                <span className="text-gray-400 text-[10px]">{property.carpetArea}</span>
                <span className="text-gray-300">·</span>
                <span className="text-gray-400 text-[10px]">{property.facing} facing</span>
              </div>

              <div className="mt-auto flex items-end justify-between">
                <div>
                  <span className="font-bold text-gray-900 text-base">{property.price}</span>
                  <span className="text-gray-400 text-[10px] ml-1.5">{property.pricePerSqFt}</span>
                </div>
              </div>
              
              <div className="mt-4">
                 <span className="px-6 py-1.5 rounded-lg border border-purple-500 text-purple-600 font-semibold text-xs hover:bg-purple-50 transition-colors inline-block">
                   View Details
                 </span>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </section>
  );
}
