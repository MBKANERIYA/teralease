import { useLocation, Link } from 'react-router-dom';
import { getAllProperties } from '../data/properties';
import SectionHeading from '../components/SectionHeading';
import { useMemo } from 'react';

export default function SearchProperties() {
  const { search } = useLocation();
  
  // Extract the ?q= query parameter
  const queryParams = new URLSearchParams(search);
  const rawQuery = queryParams.get('q') || '';
  const query = rawQuery.toLowerCase().trim();

  // Filter properties based on the query against multiple fields
  const filteredProperties = useMemo(() => {
    if (!query) return [];
    
    return getAllProperties().filter(project => {
      return (
        (project.title && project.title.toLowerCase().includes(query)) ||
        (project.location && project.location.toLowerCase().includes(query)) ||
        (project.city && project.city.toLowerCase().includes(query)) ||
        (project.builder && project.builder.toLowerCase().includes(query)) ||
        (project.type && project.type.toLowerCase().includes(query))
      );
    });
  }, [query]);

  return (
    <div className="bg-gray-50 min-h-[80vh] py-12">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-6">
        
        {/* Header Section */}
        <div className="mb-10">
          <SectionHeading 
            title={rawQuery ? `Search Results for "${rawQuery}"` : "Search Properties"} 
            subtitle={`We found ${filteredProperties.length} matching properties across all listings`} 
            theme="light" 
          />
        </div>

        {/* Content Section */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((project) => (
              <Link
                to={`/property/${project.id}`}
                key={project.id}
                className="bg-white rounded-lg overflow-hidden border border-gray-200 flex flex-col group cursor-pointer hover:shadow-xl transition-all duration-300 no-underline"
              >
                {/* Top Image Half */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                  
                  {/* Category Badge */}
                  {project.listingType && (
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
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex-grow">
                    {/* Top row: Title and Price */}
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-900 text-[16px] truncate max-w-[65%] leading-tight group-hover:text-[#6B21A8] transition-colors">{project.title}</h3>
                      <span className="text-[14px] font-bold text-gray-900 whitespace-nowrap">{project.price}</span>
                    </div>
                    {/* Middle row: Builder and "Price" label */}
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-gray-500 text-[12px] font-medium truncate max-w-[65%]">by {project.builder || "Unknown Builder"}</p>
                      <span className="text-gray-400 text-[9px] uppercase font-bold tracking-wider">Price</span>
                    </div>

                    {/* Bottom info section */}
                    <div className="flex flex-col gap-1">
                      <span className="text-gray-800 text-[12px] font-bold">{project.type}</span>
                      <span className="text-gray-500 text-[12px] truncate">{project.location || project.city}</span>
                    </div>
                  </div>

                  {/* Footer Stats */}
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${project.constructionStatus === 'Ready to Move' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {project.constructionStatus || 'Under Construction'}
                      </span>
                    </div>
                    <span className="text-gray-400 text-[11px] font-medium">{project.carpetArea}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">No matching properties</h3>
            <p className="text-gray-500">We couldn't find any properties matching "{rawQuery}". Try adjusting your search criteria.</p>
            <Link to="/" className="inline-block mt-6 px-6 py-2.5 bg-[#6B21A8] text-white font-semibold rounded-lg hover:bg-purple-900 transition-colors">
              Reset Search
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
