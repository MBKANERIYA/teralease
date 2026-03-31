import { 
  Building2, MapPin, Compass, Eye, Shield, ArrowRightLeft, 
  Layers, Calendar, Clock, Sofa, Flame,
  Zap, ArrowUp, Wrench, ShieldCheck, Waves, Home, Flower2, Dumbbell,
  Tv, Wind, Refrigerator, CookingPot, Monitor, Shirt, PackageCheck, Blinds
} from 'lucide-react';

const furnishingIcons = {
  Curtains: Blinds,
  TV: Tv,
  Freezer: Refrigerator,
  Chimney: CookingPot,
  AC: Wind,
  'Online Delivery': PackageCheck,
  'Washing Machine': Shirt,
  PC: Monitor,
  'Modular Kitchen': CookingPot
};

const facilityIcons = {
  'Power Backup': Zap,
  Lift: ArrowUp,
  'Maintenance Staff': Wrench,
  'Security Guard': ShieldCheck,
  Pool: Waves,
  'Club House': Home,
  'Front Garden': Flower2,
  Gym: Dumbbell
};

export default function PropertyDetailsSections({ property }) {
  if (!property) return null;

  return (
    <div className="space-y-6">

        {/* About / Description */}
        <section id="about" className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
            About {property.title}
          </h2>
          <p className="text-gray-600 text-[15px] leading-relaxed">{property.description}</p>
          
          {/* Key Highlights */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <span className="text-[#6B21A8] text-xl font-bold">{property.totalFloors}</span>
              <p className="text-gray-500 text-[12px] mt-1">Total Floors</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <span className="text-[#6B21A8] text-xl font-bold">{property.totalArea}</span>
              <p className="text-gray-500 text-[12px] mt-1">Total Area</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <span className="text-[#6B21A8] text-xl font-bold">{property.noOfRooms}</span>
              <p className="text-gray-500 text-[12px] mt-1">BHK Options</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 text-center">
              <span className="text-[#6B21A8] text-xl font-bold">{property.possessionDate}</span>
              <p className="text-gray-500 text-[12px] mt-1">Possession</p>
            </div>
          </div>
        </section>

        {/* Location Details */}
        <section id="location" className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
            <MapPin size={20} className="text-[#6B21A8]" />
            Location Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
            <DetailRow label="Address" value={property.address} />
            <DetailRow label="City" value={property.city} />
            <DetailRow label="Pincode" value={property.pincode} />
            <DetailRow label="Location" value={property.location} />
            {property.latitude && <DetailRow label="Latitude" value={property.latitude} />}
            {property.longitude && <DetailRow label="Longitude" value={property.longitude} />}
          </div>
        </section>

        {/* General Details */}
        <section id="general" className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
            <Building2 size={20} className="text-[#6B21A8]" />
            General Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
            <DetailRow label="Construction Status" value={property.constructionStatus} />
            {property.reraNumber && <DetailRow label="RERA Number" value={property.reraNumber} />}
            <DetailRow label="What's New" value={property.whatsNew} />
            <DetailRow label="Floor No." value={property.floorNo} />
            <DetailRow label="Carpet Area" value={property.carpetArea} />
            <DetailRow label="Built-up Area" value={property.builtUpArea} />
            <DetailRow label="Total Area" value={property.totalArea} />
            <DetailRow label="Total Floors" value={property.totalFloors} />
            <DetailRow label="No. of Rooms" value={property.noOfRooms} />
          </div>
        </section>

        {/* Structure Related */}
        <section id="structure" className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
            <Layers size={20} className="text-[#6B21A8]" />
            Structure Related
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
            <StructureItem icon={Building2} label="Type" value={property.structureType} />
            <StructureItem icon={Calendar} label="Listing Age" value={property.listingAge} />
            <StructureItem icon={Layers} label="No. of Floors" value={property.noOfFloors} />
            <StructureItem icon={Compass} label="Facing" value={property.facing} />
            <StructureItem icon={Eye} label="Overlooking" value={property.overlooking} />
            <StructureItem icon={Shield} label="Ownership" value={property.ownership} />
            <StructureItem icon={ArrowRightLeft} label="Transaction" value={property.transactionType} />
            <StructureItem icon={Layers} label="Flooring" value={property.flooring} />
            <StructureItem icon={Clock} label="Property Age" value={property.propertyAge} />
            <StructureItem icon={Calendar} label="Availability" value={property.availability} />
            <StructureItem icon={Sofa} label="Furnishing" value={property.furnishingState} />
            <StructureItem icon={Flame} label="Central Heat" value={property.centralHeat ? 'Yes' : 'No'} />
          </div>
        </section>

        {/* Furnishing */}
        {property.furnishing && property.furnishing.length > 0 && (
          <section id="furnishing" className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
              <Sofa size={20} className="text-[#6B21A8]" />
              Furnishing
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.furnishing.map((item, i) => {
                const Icon = furnishingIcons[item] || Sofa;
                return (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                    <div className="w-9 h-9 bg-[#6B21A8]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#6B21A8]" />
                    </div>
                    <span className="text-gray-700 text-[13px] font-medium">{item}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Facility */}
        {property.facilities && property.facilities.length > 0 && (
          <section id="facilities" className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-[#6B21A8] rounded-full"></span>
              <ShieldCheck size={20} className="text-[#6B21A8]" />
              Facilities
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {property.facilities.map((item, i) => {
                const Icon = facilityIcons[item] || ShieldCheck;
                return (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                    <div className="w-9 h-9 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-green-600" />
                    </div>
                    <span className="text-gray-700 text-[13px] font-medium">{item}</span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100">
      <span className="text-gray-500 text-[14px]">{label}</span>
      <span className="text-gray-900 text-[14px] font-semibold text-right">{String(value)}</span>
    </div>
  );
}

function StructureItem({ icon: Icon, label, value }) {
  if (!value && value !== 0) return null;
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100">
      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon size={16} className="text-gray-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-400 text-[11px] uppercase tracking-wider font-medium">{label}</p>
        <p className="text-gray-900 text-[14px] font-semibold truncate">{String(value)}</p>
      </div>
    </div>
  );
}
