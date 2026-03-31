import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, MessageSquare, Users, Home as HomeIcon, Search, Edit3, Trash2 } from 'lucide-react';
import { getAllProperties } from '../data/properties';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Properties');
  const [searchQuery, setSearchQuery] = useState('');
  const allProperties = getAllProperties();

  // Metrics (mocking unread and admins for now as per UI)
  const totalProperties = allProperties.length;
  const activeListings = allProperties.length;
  const unreadMessages = 0;
  const adminUsers = 1;

  // Filtering for table
  const filteredProperties = useMemo(() => {
    if (!searchQuery) return allProperties;
    const q = searchQuery.toLowerCase().trim();
    return allProperties.filter(p => 
      p.title?.toLowerCase().includes(q) || 
      p.location?.toLowerCase().includes(q) || 
      p.city?.toLowerCase().includes(q)
    );
  }, [searchQuery, allProperties]);

  return (
    <div className="min-h-screen bg-[#111111] font-sans text-gray-300 pb-20">
      
      {/* Top Navbar Header (Optional for Admin, but gives spacing) */}
      <div className="h-4 border-b border-[#222] bg-[#111111] mb-8"></div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          {/* Total Properties */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-lg bg-[#222] border border-[#333] flex items-center justify-center text-yellow-500">
              <Building2 size={22} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-white text-2xl font-bold leading-tight">{totalProperties}</h3>
              <p className="text-[#888] text-[13px] font-medium mt-0.5">Total Properties</p>
            </div>
          </div>

          {/* Active Listings */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-lg bg-[#222] border border-[#333] flex items-center justify-center text-yellow-500">
              <Eye size={22} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-white text-2xl font-bold leading-tight">{activeListings}</h3>
              <p className="text-[#888] text-[13px] font-medium mt-0.5">Active Listings</p>
            </div>
          </div>

          {/* Unread Messages */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-lg bg-[#222] border border-[#333] flex items-center justify-center text-yellow-500 opacity-60">
              <MessageSquare size={22} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-white text-2xl font-bold leading-tight">{unreadMessages}</h3>
              <p className="text-[#888] text-[13px] font-medium mt-0.5">Unread Messages</p>
            </div>
          </div>

          {/* Admin Users */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex items-center gap-5">
            <div className="w-12 h-12 rounded-lg bg-[#222] border border-[#333] flex items-center justify-center text-yellow-500 opacity-80">
              <Users size={22} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-white text-2xl font-bold leading-tight">{adminUsers}</h3>
              <p className="text-[#888] text-[13px] font-medium mt-0.5">Admin Users</p>
            </div>
          </div>

        </div>

        {/* Action Buttons Row */}
        <div className="flex items-center gap-4 mb-10">
          <Link 
            to="/admin/properties/new" 
            className="bg-[#Eab308] hover:bg-[#D9A006] text-black font-bold text-[13px] tracking-wide px-6 py-3 rounded-md transition-colors flex items-center gap-2"
          >
            <span className="text-lg leading-none mt-[1px]">+</span> ADD NEW PROPERTY
          </Link>
          
          <Link 
            to="/" 
            className="bg-transparent border border-[#333] hover:border-[#555] hover:bg-[#222] text-gray-300 font-medium text-[13px] tracking-wide px-6 py-3 rounded-md transition-colors flex items-center gap-2"
          >
            <HomeIcon size={16} /> View Website
          </Link>
        </div>

        {/* Tabs Row */}
        <div className="flex items-center gap-8 border-b border-[#2a2a2a] mb-8">
          <button 
            onClick={() => setActiveTab('Properties')}
            className={`pb-3 text-[14px] font-medium transition-colors border-b-2 -mb-[1px] ${activeTab === 'Properties' ? 'text-[#Eab308] border-[#Eab308]' : 'text-[#888] border-transparent hover:text-gray-300'}`}
          >
            Properties ({totalProperties})
          </button>
          <button 
            onClick={() => setActiveTab('Messages')}
            className={`pb-3 text-[14px] font-medium transition-colors border-b-2 -mb-[1px] ${activeTab === 'Messages' ? 'text-[#Eab308] border-[#Eab308]' : 'text-[#888] border-transparent hover:text-gray-300'}`}
          >
            Messages
          </button>
        </div>

        {/* Inventory Panel */}
        {activeTab === 'Properties' && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            
            {/* Panel Header */}
            <div className="p-6 border-b border-[#2a2a2a] flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-white text-xl font-bold font-serif tracking-tight">Property Inventory</h2>
              
              {/* Search Bar */}
              <div className="relative w-full sm:w-[320px]">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#555]">
                  <Search size={16} />
                </div>
                <input
                  type="text"
                  placeholder="Search by name or location"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border border-[#333] rounded-md py-2.5 pl-9 pr-4 text-sm text-gray-300 placeholder-[#555] focus:outline-none focus:border-[#555] focus:ring-1 focus:ring-[#555] transition-colors"
                />
              </div>
            </div>

            {/* Table wrapper for horizontal scrolling on small screens */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#2a2a2a] text-[#888] text-[13px] font-medium">
                    <th className="py-4 px-6 font-medium w-[40%] min-w-[300px]">Property</th>
                    <th className="py-4 px-6 font-medium w-[10%] min-w-[100px]">Type</th>
                    <th className="py-4 px-6 font-medium w-[20%] min-w-[150px]">Category</th>
                    <th className="py-4 px-6 font-medium w-[10%] min-w-[100px]">Price</th>
                    <th className="py-4 px-6 font-medium w-[10%] min-w-[100px]">Status</th>
                    <th className="py-4 px-6 font-medium w-[10%] min-w-[150px] text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a2a2a]">
                  {filteredProperties.length > 0 ? (
                    filteredProperties.map((property) => {
                      
                      // Derive a safe type label (Rent / Buy)
                      const isRent = property.listingType?.toLowerCase() === 'rent' || property.price?.toLowerCase().includes('month') || property.title?.toLowerCase().includes('rent');
                      const typeLabel = isRent ? 'Rent' : 'Buy';
                      
                      return (
                        <tr key={property.id} className="hover:bg-[#222] transition-colors group">
                          
                          {/* Main Property Info Cell */}
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-4">
                              {/* Small Icon Box */}
                              <div className="w-10 h-10 rounded-md bg-[#222] border border-[#333] flex items-center justify-center shrink-0 text-[#666]">
                                <Building2 size={18} strokeWidth={1.5} />
                              </div>
                              {/* Details */}
                              <div className="flex flex-col overflow-hidden">
                                <span className="text-white text-[14px] font-bold truncate group-hover:text-yellow-500 transition-colors cursor-pointer">{property.title}</span>
                                <span className="text-[#666] text-[12px] truncate mt-0.5">{property.location || property.city}</span>
                              </div>
                            </div>
                          </td>

                          {/* Type Label (Rent / Buy Pill) */}
                          <td className="py-4 px-6">
                            <span className="inline-flex px-2 py-0.5 rounded text-[11px] font-bold bg-[#Eab308]/10 text-yellow-500 border border-[#Eab308]/20 tracking-wide uppercase">
                              {typeLabel}
                            </span>
                          </td>

                          {/* Category Text */}
                          <td className="py-4 px-6">
                            <span className="text-[#888] text-[13px]">{property.type || 'Standard Plot'}</span>
                          </td>

                          {/* Price */}
                          <td className="py-4 px-6">
                            <span className="text-white text-[14px] font-medium">{property.price?.split(' ')[0] || property.price}</span>
                          </td>

                          {/* Status Pill */}
                          <td className="py-4 px-6">
                            <span className="inline-flex px-2.5 py-0.5 rounded text-[11px] font-bold bg-green-500/10 text-green-500 border border-green-500/20 tracking-widest uppercase">
                              Active
                            </span>
                          </td>

                          {/* Action Icons */}
                          <td className="py-4 px-6 text-right">
                            <div className="flex items-center justify-end gap-3 text-[#666]">
                              <Link to={`/property/${property.id}`} className="hover:text-white transition-colors cursor-pointer" title="View Property">
                                <Eye size={16} strokeWidth={2} />
                              </Link>
                              <button className="hover:text-white transition-colors cursor-pointer" title="Edit">
                                <Edit3 size={16} strokeWidth={2} />
                              </button>
                              <button className="hover:text-red-500 transition-colors cursor-pointer" title="Delete">
                                <Trash2 size={16} strokeWidth={2} />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-[#666]">
                        <p>No properties found matching "{searchQuery}"</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Empty Messages Tab Tab Panel */}
        {activeTab === 'Messages' && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-16 text-center">
            <MessageSquare size={48} className="mx-auto text-[#444] mb-4" strokeWidth={1} />
            <h3 className="text-white text-lg font-medium mb-1">No unread messages</h3>
            <p className="text-[#666]">Your message inbox is currently empty.</p>
          </div>
        )}
      </div>
    </div>
  );
}
