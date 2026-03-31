// Centralized property data with all fields from Add Property form
const allProperties = [
  {
    id: 1,
    title: "Riddhis Taranto",
    description: "A premium residential project offering modern 2 & 3 BHK apartments with world-class amenities, lush green landscapes, and excellent connectivity to IT hubs.",
    price: "₹68.57 L - 1.16 Cr",
    pricePerSqFt: "₹5.8 K/sq.ft",
    emiStart: "₹34.02 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P02400003104",
    builder: "Riddhi Group",
    type: "2, 2.5, 3 BHK Apartments",
    location: "Kollur, Hyderabad",
    city: "Hyderabad",
    pincode: "502300",
    address: "Survey No. 45, Kollur Village, Tellapur, West Hyderabad",
    latitude: "17.4325",
    longitude: "78.3012",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 27,
    lastUpdated: "Mar 28, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2028",
    whatsNew: "New tower launch with premium specifications",
    floorNo: "Ground + 14",
    carpetArea: "1050 - 1580 sq.ft",
    builtUpArea: "1195 - 1775 sq.ft",
    totalArea: "5.5 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "3 months",
    noOfFloors: 14,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "Washing Machine"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Mar, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹5.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1195 – 1775 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Hyderabad",
        path: "#"
      },
      {
        label: "Kollur",
        path: "#"
      },
      {
        label: "Riddhis Taranto",
        path: "#"
      }
    ]
  },
  {
    id: 2,
    title: "Riddhis Taranto Phase 2",
    description: "A premium residential project offering modern 2 & 3 BHK apartments with world-class amenities, lush green landscapes, and excellent connectivity to IT hubs.",
    price: "₹68.57 L - 1.16 Cr",
    pricePerSqFt: "₹5.8 K/sq.ft",
    emiStart: "₹34.02 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P02400003104",
    builder: "Riddhi Group",
    type: "2, 2.5, 3 BHK Apartments",
    location: "Kollur, Hyderabad",
    city: "Hyderabad",
    pincode: "502300",
    address: "Survey No. 45, Kollur Village, Tellapur, West Hyderabad",
    latitude: "17.4325",
    longitude: "78.3012",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 27,
    lastUpdated: "Mar 28, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2028",
    whatsNew: "New tower launch with premium specifications",
    floorNo: "Ground + 14",
    carpetArea: "1050 - 1580 sq.ft",
    builtUpArea: "1195 - 1775 sq.ft",
    totalArea: "5.5 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "3 months",
    noOfFloors: 14,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "Washing Machine"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Mar, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹5.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1195 – 1775 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Hyderabad",
        path: "#"
      },
      {
        label: "Kollur",
        path: "#"
      },
      {
        label: "Riddhis Taranto",
        path: "#"
      }
    ]
  },
  {
    id: 3,
    title: "Riddhis Taranto Phase 3",
    description: "A premium residential project offering modern 2 & 3 BHK apartments with world-class amenities, lush green landscapes, and excellent connectivity to IT hubs.",
    price: "₹68.57 L - 1.16 Cr",
    pricePerSqFt: "₹5.8 K/sq.ft",
    emiStart: "₹34.02 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P02400003104",
    builder: "Riddhi Group",
    type: "2, 2.5, 3 BHK Apartments",
    location: "Kollur, Hyderabad",
    city: "Hyderabad",
    pincode: "502300",
    address: "Survey No. 45, Kollur Village, Tellapur, West Hyderabad",
    latitude: "17.4325",
    longitude: "78.3012",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 27,
    lastUpdated: "Mar 28, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2028",
    whatsNew: "New tower launch with premium specifications",
    floorNo: "Ground + 14",
    carpetArea: "1050 - 1580 sq.ft",
    builtUpArea: "1195 - 1775 sq.ft",
    totalArea: "5.5 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "3 months",
    noOfFloors: 14,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "Washing Machine"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Mar, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹5.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1195 – 1775 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Hyderabad",
        path: "#"
      },
      {
        label: "Kollur",
        path: "#"
      },
      {
        label: "Riddhis Taranto",
        path: "#"
      }
    ]
  },
  {
    id: 4,
    title: "Riddhis Taranto Phase 4",
    description: "A premium residential project offering modern 2 & 3 BHK apartments with world-class amenities, lush green landscapes, and excellent connectivity to IT hubs.",
    price: "₹68.57 L - 1.16 Cr",
    pricePerSqFt: "₹5.8 K/sq.ft",
    emiStart: "₹34.02 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P02400003104",
    builder: "Riddhi Group",
    type: "2, 2.5, 3 BHK Apartments",
    location: "Kollur, Hyderabad",
    city: "Hyderabad",
    pincode: "502300",
    address: "Survey No. 45, Kollur Village, Tellapur, West Hyderabad",
    latitude: "17.4325",
    longitude: "78.3012",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 27,
    lastUpdated: "Mar 28, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2028",
    whatsNew: "New tower launch with premium specifications",
    floorNo: "Ground + 14",
    carpetArea: "1050 - 1580 sq.ft",
    builtUpArea: "1195 - 1775 sq.ft",
    totalArea: "5.5 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "3 months",
    noOfFloors: 14,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "Washing Machine"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Mar, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹5.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1195 – 1775 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Hyderabad",
        path: "#"
      },
      {
        label: "Kollur",
        path: "#"
      },
      {
        label: "Riddhis Taranto",
        path: "#"
      }
    ]
  },
  {
    id: 5,
    title: "Riddhis Taranto Phase 5",
    description: "A premium residential project offering modern 2 & 3 BHK apartments with world-class amenities, lush green landscapes, and excellent connectivity to IT hubs.",
    price: "₹68.57 L - 1.16 Cr",
    pricePerSqFt: "₹5.8 K/sq.ft",
    emiStart: "₹34.02 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P02400003104",
    builder: "Riddhi Group",
    type: "2, 2.5, 3 BHK Apartments",
    location: "Kollur, Hyderabad",
    city: "Hyderabad",
    pincode: "502300",
    address: "Survey No. 45, Kollur Village, Tellapur, West Hyderabad",
    latitude: "17.4325",
    longitude: "78.3012",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 27,
    lastUpdated: "Mar 28, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2028",
    whatsNew: "New tower launch with premium specifications",
    floorNo: "Ground + 14",
    carpetArea: "1050 - 1580 sq.ft",
    builtUpArea: "1195 - 1775 sq.ft",
    totalArea: "5.5 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "3 months",
    noOfFloors: 14,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "Washing Machine"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Mar, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹5.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1195 – 1775 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Hyderabad",
        path: "#"
      },
      {
        label: "Kollur",
        path: "#"
      },
      {
        label: "Riddhis Taranto",
        path: "#"
      }
    ]
  },
  {
    id: 6,
    title: "G Square South Crown",
    description: "Premium residential plots in the heart of Chennai with excellent appreciation potential and proximity to major IT corridors.",
    price: "₹83.99 L - 1.42 Cr",
    pricePerSqFt: "₹7.2 K/sq.ft",
    emiStart: "₹41.68 K",
    listingType: "For Sale",
    category: "Residential Plot",
    isFeatured: false,
    isRera: true,
    reraNumber: "TN/01/Layout/0123/2025",
    builder: "G Square Housing",
    type: "Residential Plots",
    location: "Medavakkam, Chennai",
    city: "Chennai",
    pincode: "600100",
    address: "Medavakkam Main Road, Near OMR Junction, Chennai",
    latitude: "12.9165",
    longitude: "80.1924",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 18,
    lastUpdated: "Mar 25, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "DTCP approved plots with clear titles",
    floorNo: "N/A",
    carpetArea: "1200 - 2400 sq.ft",
    builtUpArea: "N/A",
    totalArea: "12.5 Acres",
    totalFloors: 0,
    noOfRooms: "N/A",
    structureType: "Plot",
    listingAge: "1 month",
    noOfFloors: 0,
    facing: "North",
    overlooking: "Park",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "N/A",
    propertyAge: "New",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Security Guard",
      "Club House",
      "Front Garden"
    ],
    specs: [
      {
        value: "Residential Plots",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1200 – 2400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Chennai",
        path: "#"
      },
      {
        label: "Medavakkam",
        path: "#"
      },
      {
        label: "G Square South Crown",
        path: "#"
      }
    ]
  },
  {
    id: 7,
    title: "G Square South Crown Phase 2",
    description: "Premium residential plots in the heart of Chennai with excellent appreciation potential and proximity to major IT corridors.",
    price: "₹83.99 L - 1.42 Cr",
    pricePerSqFt: "₹7.2 K/sq.ft",
    emiStart: "₹41.68 K",
    listingType: "For Sale",
    category: "Residential Plot",
    isFeatured: false,
    isRera: true,
    reraNumber: "TN/01/Layout/0123/2025",
    builder: "G Square Housing",
    type: "Residential Plots",
    location: "Medavakkam, Chennai",
    city: "Chennai",
    pincode: "600100",
    address: "Medavakkam Main Road, Near OMR Junction, Chennai",
    latitude: "12.9165",
    longitude: "80.1924",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 18,
    lastUpdated: "Mar 25, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "DTCP approved plots with clear titles",
    floorNo: "N/A",
    carpetArea: "1200 - 2400 sq.ft",
    builtUpArea: "N/A",
    totalArea: "12.5 Acres",
    totalFloors: 0,
    noOfRooms: "N/A",
    structureType: "Plot",
    listingAge: "1 month",
    noOfFloors: 0,
    facing: "North",
    overlooking: "Park",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "N/A",
    propertyAge: "New",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Security Guard",
      "Club House",
      "Front Garden"
    ],
    specs: [
      {
        value: "Residential Plots",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1200 – 2400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Chennai",
        path: "#"
      },
      {
        label: "Medavakkam",
        path: "#"
      },
      {
        label: "G Square South Crown",
        path: "#"
      }
    ]
  },
  {
    id: 8,
    title: "G Square South Crown Phase 3",
    description: "Premium residential plots in the heart of Chennai with excellent appreciation potential and proximity to major IT corridors.",
    price: "₹83.99 L - 1.42 Cr",
    pricePerSqFt: "₹7.2 K/sq.ft",
    emiStart: "₹41.68 K",
    listingType: "For Sale",
    category: "Residential Plot",
    isFeatured: false,
    isRera: true,
    reraNumber: "TN/01/Layout/0123/2025",
    builder: "G Square Housing",
    type: "Residential Plots",
    location: "Medavakkam, Chennai",
    city: "Chennai",
    pincode: "600100",
    address: "Medavakkam Main Road, Near OMR Junction, Chennai",
    latitude: "12.9165",
    longitude: "80.1924",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 18,
    lastUpdated: "Mar 25, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "DTCP approved plots with clear titles",
    floorNo: "N/A",
    carpetArea: "1200 - 2400 sq.ft",
    builtUpArea: "N/A",
    totalArea: "12.5 Acres",
    totalFloors: 0,
    noOfRooms: "N/A",
    structureType: "Plot",
    listingAge: "1 month",
    noOfFloors: 0,
    facing: "North",
    overlooking: "Park",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "N/A",
    propertyAge: "New",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Security Guard",
      "Club House",
      "Front Garden"
    ],
    specs: [
      {
        value: "Residential Plots",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1200 – 2400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Chennai",
        path: "#"
      },
      {
        label: "Medavakkam",
        path: "#"
      },
      {
        label: "G Square South Crown",
        path: "#"
      }
    ]
  },
  {
    id: 9,
    title: "G Square South Crown Phase 4",
    description: "Premium residential plots in the heart of Chennai with excellent appreciation potential and proximity to major IT corridors.",
    price: "₹83.99 L - 1.42 Cr",
    pricePerSqFt: "₹7.2 K/sq.ft",
    emiStart: "₹41.68 K",
    listingType: "For Sale",
    category: "Residential Plot",
    isFeatured: false,
    isRera: true,
    reraNumber: "TN/01/Layout/0123/2025",
    builder: "G Square Housing",
    type: "Residential Plots",
    location: "Medavakkam, Chennai",
    city: "Chennai",
    pincode: "600100",
    address: "Medavakkam Main Road, Near OMR Junction, Chennai",
    latitude: "12.9165",
    longitude: "80.1924",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 18,
    lastUpdated: "Mar 25, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "DTCP approved plots with clear titles",
    floorNo: "N/A",
    carpetArea: "1200 - 2400 sq.ft",
    builtUpArea: "N/A",
    totalArea: "12.5 Acres",
    totalFloors: 0,
    noOfRooms: "N/A",
    structureType: "Plot",
    listingAge: "1 month",
    noOfFloors: 0,
    facing: "North",
    overlooking: "Park",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "N/A",
    propertyAge: "New",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Security Guard",
      "Club House",
      "Front Garden"
    ],
    specs: [
      {
        value: "Residential Plots",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1200 – 2400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Chennai",
        path: "#"
      },
      {
        label: "Medavakkam",
        path: "#"
      },
      {
        label: "G Square South Crown",
        path: "#"
      }
    ]
  },
  {
    id: 10,
    title: "G Square South Crown Phase 5",
    description: "Premium residential plots in the heart of Chennai with excellent appreciation potential and proximity to major IT corridors.",
    price: "₹83.99 L - 1.42 Cr",
    pricePerSqFt: "₹7.2 K/sq.ft",
    emiStart: "₹41.68 K",
    listingType: "For Sale",
    category: "Residential Plot",
    isFeatured: false,
    isRera: true,
    reraNumber: "TN/01/Layout/0123/2025",
    builder: "G Square Housing",
    type: "Residential Plots",
    location: "Medavakkam, Chennai",
    city: "Chennai",
    pincode: "600100",
    address: "Medavakkam Main Road, Near OMR Junction, Chennai",
    latitude: "12.9165",
    longitude: "80.1924",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 18,
    lastUpdated: "Mar 25, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "DTCP approved plots with clear titles",
    floorNo: "N/A",
    carpetArea: "1200 - 2400 sq.ft",
    builtUpArea: "N/A",
    totalArea: "12.5 Acres",
    totalFloors: 0,
    noOfRooms: "N/A",
    structureType: "Plot",
    listingAge: "1 month",
    noOfFloors: 0,
    facing: "North",
    overlooking: "Park",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "N/A",
    propertyAge: "New",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Security Guard",
      "Club House",
      "Front Garden"
    ],
    specs: [
      {
        value: "Residential Plots",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1200 – 2400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Chennai",
        path: "#"
      },
      {
        label: "Medavakkam",
        path: "#"
      },
      {
        label: "G Square South Crown",
        path: "#"
      }
    ]
  },
  {
    id: 11,
    title: "Godrej Woodscape",
    description: "Nestled amidst nature, Godrej Woodscape offers beautifully crafted 2, 3 & 4 BHK apartments with sustainable living features and top-tier Godrej quality.",
    price: "₹1.3 Cr - 2.8 Cr",
    pricePerSqFt: "₹8.5 K/sq.ft",
    emiStart: "₹64.52 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/PR/200923/003456",
    builder: "Godrej Properties",
    type: "2, 3, 4 BHK Apartments",
    location: "Budigere Cross, Bangalore",
    city: "Bangalore",
    pincode: "560049",
    address: "Budigere Cross, Old Madras Road, Bangalore East",
    latitude: "13.0358",
    longitude: "77.7142",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 34,
    lastUpdated: "Mar 27, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2027",
    whatsNew: "Phase 2 launched with lake-facing units",
    floorNo: "Ground + 18",
    carpetArea: "1180 - 2450 sq.ft",
    builtUpArea: "1350 - 2800 sq.ft",
    totalArea: "18 Acres",
    totalFloors: 18,
    noOfRooms: "2, 3, 4",
    structureType: "Apartment",
    listingAge: "6 months",
    noOfFloors: 18,
    facing: "South-East",
    overlooking: "Lake",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "TV"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3, 4 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹8.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1350 – 2800 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Budigere Cross",
        path: "#"
      },
      {
        label: "Godrej Woodscape",
        path: "#"
      }
    ]
  },
  {
    id: 12,
    title: "Godrej Woodscape Phase 2",
    description: "Nestled amidst nature, Godrej Woodscape offers beautifully crafted 2, 3 & 4 BHK apartments with sustainable living features and top-tier Godrej quality.",
    price: "₹1.3 Cr - 2.8 Cr",
    pricePerSqFt: "₹8.5 K/sq.ft",
    emiStart: "₹64.52 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/PR/200923/003456",
    builder: "Godrej Properties",
    type: "2, 3, 4 BHK Apartments",
    location: "Budigere Cross, Bangalore",
    city: "Bangalore",
    pincode: "560049",
    address: "Budigere Cross, Old Madras Road, Bangalore East",
    latitude: "13.0358",
    longitude: "77.7142",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 34,
    lastUpdated: "Mar 27, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2027",
    whatsNew: "Phase 2 launched with lake-facing units",
    floorNo: "Ground + 18",
    carpetArea: "1180 - 2450 sq.ft",
    builtUpArea: "1350 - 2800 sq.ft",
    totalArea: "18 Acres",
    totalFloors: 18,
    noOfRooms: "2, 3, 4",
    structureType: "Apartment",
    listingAge: "6 months",
    noOfFloors: 18,
    facing: "South-East",
    overlooking: "Lake",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "TV"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3, 4 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹8.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1350 – 2800 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Budigere Cross",
        path: "#"
      },
      {
        label: "Godrej Woodscape",
        path: "#"
      }
    ]
  },
  {
    id: 13,
    title: "Godrej Woodscape Phase 3",
    description: "Nestled amidst nature, Godrej Woodscape offers beautifully crafted 2, 3 & 4 BHK apartments with sustainable living features and top-tier Godrej quality.",
    price: "₹1.3 Cr - 2.8 Cr",
    pricePerSqFt: "₹8.5 K/sq.ft",
    emiStart: "₹64.52 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/PR/200923/003456",
    builder: "Godrej Properties",
    type: "2, 3, 4 BHK Apartments",
    location: "Budigere Cross, Bangalore",
    city: "Bangalore",
    pincode: "560049",
    address: "Budigere Cross, Old Madras Road, Bangalore East",
    latitude: "13.0358",
    longitude: "77.7142",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 34,
    lastUpdated: "Mar 27, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2027",
    whatsNew: "Phase 2 launched with lake-facing units",
    floorNo: "Ground + 18",
    carpetArea: "1180 - 2450 sq.ft",
    builtUpArea: "1350 - 2800 sq.ft",
    totalArea: "18 Acres",
    totalFloors: 18,
    noOfRooms: "2, 3, 4",
    structureType: "Apartment",
    listingAge: "6 months",
    noOfFloors: 18,
    facing: "South-East",
    overlooking: "Lake",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "TV"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3, 4 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹8.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1350 – 2800 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Budigere Cross",
        path: "#"
      },
      {
        label: "Godrej Woodscape",
        path: "#"
      }
    ]
  },
  {
    id: 14,
    title: "Godrej Woodscape Phase 4",
    description: "Nestled amidst nature, Godrej Woodscape offers beautifully crafted 2, 3 & 4 BHK apartments with sustainable living features and top-tier Godrej quality.",
    price: "₹1.3 Cr - 2.8 Cr",
    pricePerSqFt: "₹8.5 K/sq.ft",
    emiStart: "₹64.52 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/PR/200923/003456",
    builder: "Godrej Properties",
    type: "2, 3, 4 BHK Apartments",
    location: "Budigere Cross, Bangalore",
    city: "Bangalore",
    pincode: "560049",
    address: "Budigere Cross, Old Madras Road, Bangalore East",
    latitude: "13.0358",
    longitude: "77.7142",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 34,
    lastUpdated: "Mar 27, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2027",
    whatsNew: "Phase 2 launched with lake-facing units",
    floorNo: "Ground + 18",
    carpetArea: "1180 - 2450 sq.ft",
    builtUpArea: "1350 - 2800 sq.ft",
    totalArea: "18 Acres",
    totalFloors: 18,
    noOfRooms: "2, 3, 4",
    structureType: "Apartment",
    listingAge: "6 months",
    noOfFloors: 18,
    facing: "South-East",
    overlooking: "Lake",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "TV"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3, 4 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹8.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1350 – 2800 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Budigere Cross",
        path: "#"
      },
      {
        label: "Godrej Woodscape",
        path: "#"
      }
    ]
  },
  {
    id: 15,
    title: "Godrej Woodscape Phase 5",
    description: "Nestled amidst nature, Godrej Woodscape offers beautifully crafted 2, 3 & 4 BHK apartments with sustainable living features and top-tier Godrej quality.",
    price: "₹1.3 Cr - 2.8 Cr",
    pricePerSqFt: "₹8.5 K/sq.ft",
    emiStart: "₹64.52 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/PR/200923/003456",
    builder: "Godrej Properties",
    type: "2, 3, 4 BHK Apartments",
    location: "Budigere Cross, Bangalore",
    city: "Bangalore",
    pincode: "560049",
    address: "Budigere Cross, Old Madras Road, Bangalore East",
    latitude: "13.0358",
    longitude: "77.7142",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 34,
    lastUpdated: "Mar 27, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2027",
    whatsNew: "Phase 2 launched with lake-facing units",
    floorNo: "Ground + 18",
    carpetArea: "1180 - 2450 sq.ft",
    builtUpArea: "1350 - 2800 sq.ft",
    totalArea: "18 Acres",
    totalFloors: 18,
    noOfRooms: "2, 3, 4",
    structureType: "Apartment",
    listingAge: "6 months",
    noOfFloors: 18,
    facing: "South-East",
    overlooking: "Lake",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "Chimney",
      "AC",
      "TV"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2, 3, 4 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹8.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1350 – 2800 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Budigere Cross",
        path: "#"
      },
      {
        label: "Godrej Woodscape",
        path: "#"
      }
    ]
  },
  {
    id: 16,
    title: "Prestige Park Grove",
    description: "Experience luxury living at Prestige Park Grove with spacious apartments, world-class amenities and strategic location in Whitefield tech corridor.",
    price: "₹1.1 Cr - 3.5 Cr",
    pricePerSqFt: "₹9.2 K/sq.ft",
    emiStart: "₹54.60 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/446/PR/210524/004789",
    builder: "Prestige Estates",
    type: "1, 2, 3 BHK Apartments",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    pincode: "560066",
    address: "ITPL Main Road, Whitefield, Bangalore East",
    latitude: "12.9698",
    longitude: "77.7500",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 22,
    lastUpdated: "Mar 26, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Jun, 2028",
    whatsNew: "Exclusive penthouse collection launched",
    floorNo: "Ground + 22",
    carpetArea: "650 - 2200 sq.ft",
    builtUpArea: "780 - 2500 sq.ft",
    totalArea: "25 Acres",
    totalFloors: 22,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "2 months",
    noOfFloors: 22,
    facing: "West",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Jun, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹9.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "780 – 2500 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Whitefield",
        path: "#"
      },
      {
        label: "Prestige Park Grove",
        path: "#"
      }
    ]
  },
  {
    id: 17,
    title: "Prestige Park Grove Phase 2",
    description: "Experience luxury living at Prestige Park Grove with spacious apartments, world-class amenities and strategic location in Whitefield tech corridor.",
    price: "₹1.1 Cr - 3.5 Cr",
    pricePerSqFt: "₹9.2 K/sq.ft",
    emiStart: "₹54.60 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/446/PR/210524/004789",
    builder: "Prestige Estates",
    type: "1, 2, 3 BHK Apartments",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    pincode: "560066",
    address: "ITPL Main Road, Whitefield, Bangalore East",
    latitude: "12.9698",
    longitude: "77.7500",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 22,
    lastUpdated: "Mar 26, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Jun, 2028",
    whatsNew: "Exclusive penthouse collection launched",
    floorNo: "Ground + 22",
    carpetArea: "650 - 2200 sq.ft",
    builtUpArea: "780 - 2500 sq.ft",
    totalArea: "25 Acres",
    totalFloors: 22,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "2 months",
    noOfFloors: 22,
    facing: "West",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Jun, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹9.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "780 – 2500 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Whitefield",
        path: "#"
      },
      {
        label: "Prestige Park Grove",
        path: "#"
      }
    ]
  },
  {
    id: 18,
    title: "Prestige Park Grove Phase 3",
    description: "Experience luxury living at Prestige Park Grove with spacious apartments, world-class amenities and strategic location in Whitefield tech corridor.",
    price: "₹1.1 Cr - 3.5 Cr",
    pricePerSqFt: "₹9.2 K/sq.ft",
    emiStart: "₹54.60 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/446/PR/210524/004789",
    builder: "Prestige Estates",
    type: "1, 2, 3 BHK Apartments",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    pincode: "560066",
    address: "ITPL Main Road, Whitefield, Bangalore East",
    latitude: "12.9698",
    longitude: "77.7500",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 22,
    lastUpdated: "Mar 26, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Jun, 2028",
    whatsNew: "Exclusive penthouse collection launched",
    floorNo: "Ground + 22",
    carpetArea: "650 - 2200 sq.ft",
    builtUpArea: "780 - 2500 sq.ft",
    totalArea: "25 Acres",
    totalFloors: 22,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "2 months",
    noOfFloors: 22,
    facing: "West",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Jun, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹9.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "780 – 2500 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Whitefield",
        path: "#"
      },
      {
        label: "Prestige Park Grove",
        path: "#"
      }
    ]
  },
  {
    id: 19,
    title: "Prestige Park Grove Phase 4",
    description: "Experience luxury living at Prestige Park Grove with spacious apartments, world-class amenities and strategic location in Whitefield tech corridor.",
    price: "₹1.1 Cr - 3.5 Cr",
    pricePerSqFt: "₹9.2 K/sq.ft",
    emiStart: "₹54.60 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/446/PR/210524/004789",
    builder: "Prestige Estates",
    type: "1, 2, 3 BHK Apartments",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    pincode: "560066",
    address: "ITPL Main Road, Whitefield, Bangalore East",
    latitude: "12.9698",
    longitude: "77.7500",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 22,
    lastUpdated: "Mar 26, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Jun, 2028",
    whatsNew: "Exclusive penthouse collection launched",
    floorNo: "Ground + 22",
    carpetArea: "650 - 2200 sq.ft",
    builtUpArea: "780 - 2500 sq.ft",
    totalArea: "25 Acres",
    totalFloors: 22,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "2 months",
    noOfFloors: 22,
    facing: "West",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Jun, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹9.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "780 – 2500 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Whitefield",
        path: "#"
      },
      {
        label: "Prestige Park Grove",
        path: "#"
      }
    ]
  },
  {
    id: 20,
    title: "Prestige Park Grove Phase 5",
    description: "Experience luxury living at Prestige Park Grove with spacious apartments, world-class amenities and strategic location in Whitefield tech corridor.",
    price: "₹1.1 Cr - 3.5 Cr",
    pricePerSqFt: "₹9.2 K/sq.ft",
    emiStart: "₹54.60 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/446/PR/210524/004789",
    builder: "Prestige Estates",
    type: "1, 2, 3 BHK Apartments",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    pincode: "560066",
    address: "ITPL Main Road, Whitefield, Bangalore East",
    latitude: "12.9698",
    longitude: "77.7500",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 22,
    lastUpdated: "Mar 26, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Jun, 2028",
    whatsNew: "Exclusive penthouse collection launched",
    floorNo: "Ground + 22",
    carpetArea: "650 - 2200 sq.ft",
    builtUpArea: "780 - 2500 sq.ft",
    totalArea: "25 Acres",
    totalFloors: 22,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "2 months",
    noOfFloors: 22,
    facing: "West",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Jun, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹9.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "780 – 2500 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Whitefield",
        path: "#"
      },
      {
        label: "Prestige Park Grove",
        path: "#"
      }
    ]
  },
  {
    id: 21,
    title: "Lodha Amara",
    description: "Lodha Amara offers premium 1 & 2 BHK homes with excellent connectivity, modern amenities and the trusted Lodha quality in Thane's prime location.",
    price: "₹72.5 L - 1.8 Cr",
    pricePerSqFt: "₹10.5 K/sq.ft",
    emiStart: "₹35.97 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "P51800012345",
    builder: "Lodha Group",
    type: "1, 2 BHK Premium Homes",
    location: "Kolshet Road, Thane",
    city: "Thane",
    pincode: "400607",
    address: "Kolshet Road, Near Viviana Mall, Thane West",
    latitude: "19.2183",
    longitude: "72.9781",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 19,
    lastUpdated: "Mar 24, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Last few units available",
    floorNo: "Ground + 30",
    carpetArea: "450 - 950 sq.ft",
    builtUpArea: "580 - 1150 sq.ft",
    totalArea: "30 Acres",
    totalFloors: 30,
    noOfRooms: "1, 2",
    structureType: "Apartment",
    listingAge: "12 months",
    noOfFloors: 30,
    facing: "North-East",
    overlooking: "City View",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Ready to Move",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2 BHK Homes",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹10.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "580 – 1150 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Thane",
        path: "#"
      },
      {
        label: "Kolshet Road",
        path: "#"
      },
      {
        label: "Lodha Amara",
        path: "#"
      }
    ]
  },
  {
    id: 22,
    title: "Lodha Amara Phase 2",
    description: "Lodha Amara offers premium 1 & 2 BHK homes with excellent connectivity, modern amenities and the trusted Lodha quality in Thane's prime location.",
    price: "₹72.5 L - 1.8 Cr",
    pricePerSqFt: "₹10.5 K/sq.ft",
    emiStart: "₹35.97 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "P51800012345",
    builder: "Lodha Group",
    type: "1, 2 BHK Premium Homes",
    location: "Kolshet Road, Thane",
    city: "Thane",
    pincode: "400607",
    address: "Kolshet Road, Near Viviana Mall, Thane West",
    latitude: "19.2183",
    longitude: "72.9781",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 19,
    lastUpdated: "Mar 24, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Last few units available",
    floorNo: "Ground + 30",
    carpetArea: "450 - 950 sq.ft",
    builtUpArea: "580 - 1150 sq.ft",
    totalArea: "30 Acres",
    totalFloors: 30,
    noOfRooms: "1, 2",
    structureType: "Apartment",
    listingAge: "12 months",
    noOfFloors: 30,
    facing: "North-East",
    overlooking: "City View",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Ready to Move",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2 BHK Homes",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹10.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "580 – 1150 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Thane",
        path: "#"
      },
      {
        label: "Kolshet Road",
        path: "#"
      },
      {
        label: "Lodha Amara",
        path: "#"
      }
    ]
  },
  {
    id: 23,
    title: "Lodha Amara Phase 3",
    description: "Lodha Amara offers premium 1 & 2 BHK homes with excellent connectivity, modern amenities and the trusted Lodha quality in Thane's prime location.",
    price: "₹72.5 L - 1.8 Cr",
    pricePerSqFt: "₹10.5 K/sq.ft",
    emiStart: "₹35.97 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "P51800012345",
    builder: "Lodha Group",
    type: "1, 2 BHK Premium Homes",
    location: "Kolshet Road, Thane",
    city: "Thane",
    pincode: "400607",
    address: "Kolshet Road, Near Viviana Mall, Thane West",
    latitude: "19.2183",
    longitude: "72.9781",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 19,
    lastUpdated: "Mar 24, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Last few units available",
    floorNo: "Ground + 30",
    carpetArea: "450 - 950 sq.ft",
    builtUpArea: "580 - 1150 sq.ft",
    totalArea: "30 Acres",
    totalFloors: 30,
    noOfRooms: "1, 2",
    structureType: "Apartment",
    listingAge: "12 months",
    noOfFloors: 30,
    facing: "North-East",
    overlooking: "City View",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Ready to Move",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2 BHK Homes",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹10.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "580 – 1150 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Thane",
        path: "#"
      },
      {
        label: "Kolshet Road",
        path: "#"
      },
      {
        label: "Lodha Amara",
        path: "#"
      }
    ]
  },
  {
    id: 24,
    title: "Lodha Amara Phase 4",
    description: "Lodha Amara offers premium 1 & 2 BHK homes with excellent connectivity, modern amenities and the trusted Lodha quality in Thane's prime location.",
    price: "₹72.5 L - 1.8 Cr",
    pricePerSqFt: "₹10.5 K/sq.ft",
    emiStart: "₹35.97 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "P51800012345",
    builder: "Lodha Group",
    type: "1, 2 BHK Premium Homes",
    location: "Kolshet Road, Thane",
    city: "Thane",
    pincode: "400607",
    address: "Kolshet Road, Near Viviana Mall, Thane West",
    latitude: "19.2183",
    longitude: "72.9781",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 19,
    lastUpdated: "Mar 24, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Last few units available",
    floorNo: "Ground + 30",
    carpetArea: "450 - 950 sq.ft",
    builtUpArea: "580 - 1150 sq.ft",
    totalArea: "30 Acres",
    totalFloors: 30,
    noOfRooms: "1, 2",
    structureType: "Apartment",
    listingAge: "12 months",
    noOfFloors: 30,
    facing: "North-East",
    overlooking: "City View",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Ready to Move",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2 BHK Homes",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹10.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "580 – 1150 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Thane",
        path: "#"
      },
      {
        label: "Kolshet Road",
        path: "#"
      },
      {
        label: "Lodha Amara",
        path: "#"
      }
    ]
  },
  {
    id: 25,
    title: "Lodha Amara Phase 5",
    description: "Lodha Amara offers premium 1 & 2 BHK homes with excellent connectivity, modern amenities and the trusted Lodha quality in Thane's prime location.",
    price: "₹72.5 L - 1.8 Cr",
    pricePerSqFt: "₹10.5 K/sq.ft",
    emiStart: "₹35.97 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "P51800012345",
    builder: "Lodha Group",
    type: "1, 2 BHK Premium Homes",
    location: "Kolshet Road, Thane",
    city: "Thane",
    pincode: "400607",
    address: "Kolshet Road, Near Viviana Mall, Thane West",
    latitude: "19.2183",
    longitude: "72.9781",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 19,
    lastUpdated: "Mar 24, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Last few units available",
    floorNo: "Ground + 30",
    carpetArea: "450 - 950 sq.ft",
    builtUpArea: "580 - 1150 sq.ft",
    totalArea: "30 Acres",
    totalFloors: 30,
    noOfRooms: "1, 2",
    structureType: "Apartment",
    listingAge: "12 months",
    noOfFloors: 30,
    facing: "North-East",
    overlooking: "City View",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Ready to Move",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2 BHK Homes",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹10.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "580 – 1150 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Thane",
        path: "#"
      },
      {
        label: "Kolshet Road",
        path: "#"
      },
      {
        label: "Lodha Amara",
        path: "#"
      }
    ]
  },
  {
    id: 26,
    title: "TATA Eureka Park",
    description: "Smart homes by TATA with intelligent home automation features, sustainable design and premium finishes in Noida's growth corridor.",
    price: "₹65 L - 1.2 Cr",
    pricePerSqFt: "₹6.8 K/sq.ft",
    emiStart: "₹32.25 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "UPRERAPRJ15402",
    builder: "TATA Value Homes",
    type: "2, 3 BHK Smart Homes",
    location: "Sector 150, Noida",
    city: "Noida",
    pincode: "201310",
    address: "Sector 150, Noida Expressway, Greater Noida",
    latitude: "28.4595",
    longitude: "77.4902",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 15,
    lastUpdated: "Mar 22, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Sep, 2027",
    whatsNew: "Smart home automation included",
    floorNo: "Ground + 16",
    carpetArea: "900 - 1400 sq.ft",
    builtUpArea: "1050 - 1650 sq.ft",
    totalArea: "14 Acres",
    totalFloors: 16,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "4 months",
    noOfFloors: 16,
    facing: "South",
    overlooking: "Green Belt",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "TV",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Smart Homes",
        label: "Configurations"
      },
      {
        value: "Sep, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹6.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1050 – 1650 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Noida",
        path: "#"
      },
      {
        label: "Sector 150",
        path: "#"
      },
      {
        label: "TATA Eureka Park",
        path: "#"
      }
    ]
  },
  {
    id: 27,
    title: "TATA Eureka Park Phase 2",
    description: "Smart homes by TATA with intelligent home automation features, sustainable design and premium finishes in Noida's growth corridor.",
    price: "₹65 L - 1.2 Cr",
    pricePerSqFt: "₹6.8 K/sq.ft",
    emiStart: "₹32.25 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "UPRERAPRJ15402",
    builder: "TATA Value Homes",
    type: "2, 3 BHK Smart Homes",
    location: "Sector 150, Noida",
    city: "Noida",
    pincode: "201310",
    address: "Sector 150, Noida Expressway, Greater Noida",
    latitude: "28.4595",
    longitude: "77.4902",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 15,
    lastUpdated: "Mar 22, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Sep, 2027",
    whatsNew: "Smart home automation included",
    floorNo: "Ground + 16",
    carpetArea: "900 - 1400 sq.ft",
    builtUpArea: "1050 - 1650 sq.ft",
    totalArea: "14 Acres",
    totalFloors: 16,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "4 months",
    noOfFloors: 16,
    facing: "South",
    overlooking: "Green Belt",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "TV",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Smart Homes",
        label: "Configurations"
      },
      {
        value: "Sep, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹6.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1050 – 1650 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Noida",
        path: "#"
      },
      {
        label: "Sector 150",
        path: "#"
      },
      {
        label: "TATA Eureka Park",
        path: "#"
      }
    ]
  },
  {
    id: 28,
    title: "TATA Eureka Park Phase 3",
    description: "Smart homes by TATA with intelligent home automation features, sustainable design and premium finishes in Noida's growth corridor.",
    price: "₹65 L - 1.2 Cr",
    pricePerSqFt: "₹6.8 K/sq.ft",
    emiStart: "₹32.25 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "UPRERAPRJ15402",
    builder: "TATA Value Homes",
    type: "2, 3 BHK Smart Homes",
    location: "Sector 150, Noida",
    city: "Noida",
    pincode: "201310",
    address: "Sector 150, Noida Expressway, Greater Noida",
    latitude: "28.4595",
    longitude: "77.4902",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 15,
    lastUpdated: "Mar 22, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Sep, 2027",
    whatsNew: "Smart home automation included",
    floorNo: "Ground + 16",
    carpetArea: "900 - 1400 sq.ft",
    builtUpArea: "1050 - 1650 sq.ft",
    totalArea: "14 Acres",
    totalFloors: 16,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "4 months",
    noOfFloors: 16,
    facing: "South",
    overlooking: "Green Belt",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "TV",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Smart Homes",
        label: "Configurations"
      },
      {
        value: "Sep, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹6.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1050 – 1650 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Noida",
        path: "#"
      },
      {
        label: "Sector 150",
        path: "#"
      },
      {
        label: "TATA Eureka Park",
        path: "#"
      }
    ]
  },
  {
    id: 29,
    title: "TATA Eureka Park Phase 4",
    description: "Smart homes by TATA with intelligent home automation features, sustainable design and premium finishes in Noida's growth corridor.",
    price: "₹65 L - 1.2 Cr",
    pricePerSqFt: "₹6.8 K/sq.ft",
    emiStart: "₹32.25 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "UPRERAPRJ15402",
    builder: "TATA Value Homes",
    type: "2, 3 BHK Smart Homes",
    location: "Sector 150, Noida",
    city: "Noida",
    pincode: "201310",
    address: "Sector 150, Noida Expressway, Greater Noida",
    latitude: "28.4595",
    longitude: "77.4902",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 15,
    lastUpdated: "Mar 22, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Sep, 2027",
    whatsNew: "Smart home automation included",
    floorNo: "Ground + 16",
    carpetArea: "900 - 1400 sq.ft",
    builtUpArea: "1050 - 1650 sq.ft",
    totalArea: "14 Acres",
    totalFloors: 16,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "4 months",
    noOfFloors: 16,
    facing: "South",
    overlooking: "Green Belt",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "TV",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Smart Homes",
        label: "Configurations"
      },
      {
        value: "Sep, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹6.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1050 – 1650 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Noida",
        path: "#"
      },
      {
        label: "Sector 150",
        path: "#"
      },
      {
        label: "TATA Eureka Park",
        path: "#"
      }
    ]
  },
  {
    id: 30,
    title: "TATA Eureka Park Phase 5",
    description: "Smart homes by TATA with intelligent home automation features, sustainable design and premium finishes in Noida's growth corridor.",
    price: "₹65 L - 1.2 Cr",
    pricePerSqFt: "₹6.8 K/sq.ft",
    emiStart: "₹32.25 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "UPRERAPRJ15402",
    builder: "TATA Value Homes",
    type: "2, 3 BHK Smart Homes",
    location: "Sector 150, Noida",
    city: "Noida",
    pincode: "201310",
    address: "Sector 150, Noida Expressway, Greater Noida",
    latitude: "28.4595",
    longitude: "77.4902",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 15,
    lastUpdated: "Mar 22, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Sep, 2027",
    whatsNew: "Smart home automation included",
    floorNo: "Ground + 16",
    carpetArea: "900 - 1400 sq.ft",
    builtUpArea: "1050 - 1650 sq.ft",
    totalArea: "14 Acres",
    totalFloors: 16,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "4 months",
    noOfFloors: 16,
    facing: "South",
    overlooking: "Green Belt",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "TV",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Smart Homes",
        label: "Configurations"
      },
      {
        value: "Sep, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹6.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1050 – 1650 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Noida",
        path: "#"
      },
      {
        label: "Sector 150",
        path: "#"
      },
      {
        label: "TATA Eureka Park",
        path: "#"
      }
    ]
  },
  {
    id: 31,
    title: "Mahindra Luminare",
    description: "Ultra-luxury residences by Mahindra Lifespaces featuring expansive 3 & 4 BHK apartments with panoramic views and world-class specifications.",
    price: "₹4.5 Cr - 6.8 Cr",
    pricePerSqFt: "₹15.2 K/sq.ft",
    emiStart: "₹2.23 L",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "RC/REP/HARERA/GGM/2018/34",
    builder: "Mahindra Lifespaces",
    type: "3, 4 BHK Luxury Residences",
    location: "Sector 59, Gurgaon",
    city: "Gurgaon",
    pincode: "122011",
    address: "Sector 59, Golf Course Extension Road, Gurgaon",
    latitude: "28.4134",
    longitude: "77.0637",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 42,
    lastUpdated: "Mar 29, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Ready to move with premium interiors",
    floorNo: "Ground + 28",
    carpetArea: "2800 - 4500 sq.ft",
    builtUpArea: "3200 - 5100 sq.ft",
    totalArea: "8 Acres",
    totalFloors: 28,
    noOfRooms: "3, 4",
    structureType: "Apartment",
    listingAge: "8 months",
    noOfFloors: 28,
    facing: "North-West",
    overlooking: "Golf Course",
    ownership: "Freehold",
    transactionType: "Resale",
    flooring: "Italian Marble",
    propertyAge: "2 Years",
    availability: "Immediately",
    furnishingState: "Furnished",
    centralHeat: true,
    furnishing: [
      "Curtains",
      "TV",
      "Freezer",
      "Chimney",
      "AC",
      "Washing Machine",
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "3, 4 BHK Residences",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹15.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "3200 – 5100 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Gurgaon",
        path: "#"
      },
      {
        label: "Sector 59",
        path: "#"
      },
      {
        label: "Mahindra Luminare",
        path: "#"
      }
    ]
  },
  {
    id: 32,
    title: "Mahindra Luminare Phase 2",
    description: "Ultra-luxury residences by Mahindra Lifespaces featuring expansive 3 & 4 BHK apartments with panoramic views and world-class specifications.",
    price: "₹4.5 Cr - 6.8 Cr",
    pricePerSqFt: "₹15.2 K/sq.ft",
    emiStart: "₹2.23 L",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "RC/REP/HARERA/GGM/2018/34",
    builder: "Mahindra Lifespaces",
    type: "3, 4 BHK Luxury Residences",
    location: "Sector 59, Gurgaon",
    city: "Gurgaon",
    pincode: "122011",
    address: "Sector 59, Golf Course Extension Road, Gurgaon",
    latitude: "28.4134",
    longitude: "77.0637",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 42,
    lastUpdated: "Mar 29, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Ready to move with premium interiors",
    floorNo: "Ground + 28",
    carpetArea: "2800 - 4500 sq.ft",
    builtUpArea: "3200 - 5100 sq.ft",
    totalArea: "8 Acres",
    totalFloors: 28,
    noOfRooms: "3, 4",
    structureType: "Apartment",
    listingAge: "8 months",
    noOfFloors: 28,
    facing: "North-West",
    overlooking: "Golf Course",
    ownership: "Freehold",
    transactionType: "Resale",
    flooring: "Italian Marble",
    propertyAge: "2 Years",
    availability: "Immediately",
    furnishingState: "Furnished",
    centralHeat: true,
    furnishing: [
      "Curtains",
      "TV",
      "Freezer",
      "Chimney",
      "AC",
      "Washing Machine",
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "3, 4 BHK Residences",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹15.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "3200 – 5100 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Gurgaon",
        path: "#"
      },
      {
        label: "Sector 59",
        path: "#"
      },
      {
        label: "Mahindra Luminare",
        path: "#"
      }
    ]
  },
  {
    id: 33,
    title: "Mahindra Luminare Phase 3",
    description: "Ultra-luxury residences by Mahindra Lifespaces featuring expansive 3 & 4 BHK apartments with panoramic views and world-class specifications.",
    price: "₹4.5 Cr - 6.8 Cr",
    pricePerSqFt: "₹15.2 K/sq.ft",
    emiStart: "₹2.23 L",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "RC/REP/HARERA/GGM/2018/34",
    builder: "Mahindra Lifespaces",
    type: "3, 4 BHK Luxury Residences",
    location: "Sector 59, Gurgaon",
    city: "Gurgaon",
    pincode: "122011",
    address: "Sector 59, Golf Course Extension Road, Gurgaon",
    latitude: "28.4134",
    longitude: "77.0637",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 42,
    lastUpdated: "Mar 29, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Ready to move with premium interiors",
    floorNo: "Ground + 28",
    carpetArea: "2800 - 4500 sq.ft",
    builtUpArea: "3200 - 5100 sq.ft",
    totalArea: "8 Acres",
    totalFloors: 28,
    noOfRooms: "3, 4",
    structureType: "Apartment",
    listingAge: "8 months",
    noOfFloors: 28,
    facing: "North-West",
    overlooking: "Golf Course",
    ownership: "Freehold",
    transactionType: "Resale",
    flooring: "Italian Marble",
    propertyAge: "2 Years",
    availability: "Immediately",
    furnishingState: "Furnished",
    centralHeat: true,
    furnishing: [
      "Curtains",
      "TV",
      "Freezer",
      "Chimney",
      "AC",
      "Washing Machine",
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "3, 4 BHK Residences",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹15.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "3200 – 5100 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Gurgaon",
        path: "#"
      },
      {
        label: "Sector 59",
        path: "#"
      },
      {
        label: "Mahindra Luminare",
        path: "#"
      }
    ]
  },
  {
    id: 34,
    title: "Mahindra Luminare Phase 4",
    description: "Ultra-luxury residences by Mahindra Lifespaces featuring expansive 3 & 4 BHK apartments with panoramic views and world-class specifications.",
    price: "₹4.5 Cr - 6.8 Cr",
    pricePerSqFt: "₹15.2 K/sq.ft",
    emiStart: "₹2.23 L",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "RC/REP/HARERA/GGM/2018/34",
    builder: "Mahindra Lifespaces",
    type: "3, 4 BHK Luxury Residences",
    location: "Sector 59, Gurgaon",
    city: "Gurgaon",
    pincode: "122011",
    address: "Sector 59, Golf Course Extension Road, Gurgaon",
    latitude: "28.4134",
    longitude: "77.0637",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 42,
    lastUpdated: "Mar 29, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Ready to move with premium interiors",
    floorNo: "Ground + 28",
    carpetArea: "2800 - 4500 sq.ft",
    builtUpArea: "3200 - 5100 sq.ft",
    totalArea: "8 Acres",
    totalFloors: 28,
    noOfRooms: "3, 4",
    structureType: "Apartment",
    listingAge: "8 months",
    noOfFloors: 28,
    facing: "North-West",
    overlooking: "Golf Course",
    ownership: "Freehold",
    transactionType: "Resale",
    flooring: "Italian Marble",
    propertyAge: "2 Years",
    availability: "Immediately",
    furnishingState: "Furnished",
    centralHeat: true,
    furnishing: [
      "Curtains",
      "TV",
      "Freezer",
      "Chimney",
      "AC",
      "Washing Machine",
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "3, 4 BHK Residences",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹15.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "3200 – 5100 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Gurgaon",
        path: "#"
      },
      {
        label: "Sector 59",
        path: "#"
      },
      {
        label: "Mahindra Luminare",
        path: "#"
      }
    ]
  },
  {
    id: 35,
    title: "Mahindra Luminare Phase 5",
    description: "Ultra-luxury residences by Mahindra Lifespaces featuring expansive 3 & 4 BHK apartments with panoramic views and world-class specifications.",
    price: "₹4.5 Cr - 6.8 Cr",
    pricePerSqFt: "₹15.2 K/sq.ft",
    emiStart: "₹2.23 L",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "RC/REP/HARERA/GGM/2018/34",
    builder: "Mahindra Lifespaces",
    type: "3, 4 BHK Luxury Residences",
    location: "Sector 59, Gurgaon",
    city: "Gurgaon",
    pincode: "122011",
    address: "Sector 59, Golf Course Extension Road, Gurgaon",
    latitude: "28.4134",
    longitude: "77.0637",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 42,
    lastUpdated: "Mar 29, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Ready to move with premium interiors",
    floorNo: "Ground + 28",
    carpetArea: "2800 - 4500 sq.ft",
    builtUpArea: "3200 - 5100 sq.ft",
    totalArea: "8 Acres",
    totalFloors: 28,
    noOfRooms: "3, 4",
    structureType: "Apartment",
    listingAge: "8 months",
    noOfFloors: 28,
    facing: "North-West",
    overlooking: "Golf Course",
    ownership: "Freehold",
    transactionType: "Resale",
    flooring: "Italian Marble",
    propertyAge: "2 Years",
    availability: "Immediately",
    furnishingState: "Furnished",
    centralHeat: true,
    furnishing: [
      "Curtains",
      "TV",
      "Freezer",
      "Chimney",
      "AC",
      "Washing Machine",
      "Modular Kitchen"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "3, 4 BHK Residences",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹15.2 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "3200 – 5100 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Gurgaon",
        path: "#"
      },
      {
        label: "Sector 59",
        path: "#"
      },
      {
        label: "Mahindra Luminare",
        path: "#"
      }
    ]
  },
  {
    id: 36,
    title: "Sobha Dream Acres",
    description: "Sobha Dream Acres offers meticulously crafted 2 BHK apartments in a serene township with Sobha's signature quality construction.",
    price: "₹85 L - 1.45 Cr",
    pricePerSqFt: "₹7.8 K/sq.ft",
    emiStart: "₹42.16 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/309/PR/171015/000567",
    builder: "Sobha Limited",
    type: "2 BHK Apartments",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    pincode: "560103",
    address: "Panathur Road, Near Marathahalli, Bangalore East",
    latitude: "12.9352",
    longitude: "77.6992",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 20,
    lastUpdated: "Mar 23, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Final phase nearing completion",
    floorNo: "Ground + 12",
    carpetArea: "1050 - 1200 sq.ft",
    builtUpArea: "1250 - 1400 sq.ft",
    totalArea: "82 Acres",
    totalFloors: 12,
    noOfRooms: "2",
    structureType: "Apartment",
    listingAge: "24 months",
    noOfFloors: 12,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "3 Years",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1250 – 1400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Panathur",
        path: "#"
      },
      {
        label: "Sobha Dream Acres",
        path: "#"
      }
    ]
  },
  {
    id: 37,
    title: "Sobha Dream Acres Phase 2",
    description: "Sobha Dream Acres offers meticulously crafted 2 BHK apartments in a serene township with Sobha's signature quality construction.",
    price: "₹85 L - 1.45 Cr",
    pricePerSqFt: "₹7.8 K/sq.ft",
    emiStart: "₹42.16 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/309/PR/171015/000567",
    builder: "Sobha Limited",
    type: "2 BHK Apartments",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    pincode: "560103",
    address: "Panathur Road, Near Marathahalli, Bangalore East",
    latitude: "12.9352",
    longitude: "77.6992",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 20,
    lastUpdated: "Mar 23, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Final phase nearing completion",
    floorNo: "Ground + 12",
    carpetArea: "1050 - 1200 sq.ft",
    builtUpArea: "1250 - 1400 sq.ft",
    totalArea: "82 Acres",
    totalFloors: 12,
    noOfRooms: "2",
    structureType: "Apartment",
    listingAge: "24 months",
    noOfFloors: 12,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "3 Years",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1250 – 1400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Panathur",
        path: "#"
      },
      {
        label: "Sobha Dream Acres",
        path: "#"
      }
    ]
  },
  {
    id: 38,
    title: "Sobha Dream Acres Phase 3",
    description: "Sobha Dream Acres offers meticulously crafted 2 BHK apartments in a serene township with Sobha's signature quality construction.",
    price: "₹85 L - 1.45 Cr",
    pricePerSqFt: "₹7.8 K/sq.ft",
    emiStart: "₹42.16 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/309/PR/171015/000567",
    builder: "Sobha Limited",
    type: "2 BHK Apartments",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    pincode: "560103",
    address: "Panathur Road, Near Marathahalli, Bangalore East",
    latitude: "12.9352",
    longitude: "77.6992",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 20,
    lastUpdated: "Mar 23, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Final phase nearing completion",
    floorNo: "Ground + 12",
    carpetArea: "1050 - 1200 sq.ft",
    builtUpArea: "1250 - 1400 sq.ft",
    totalArea: "82 Acres",
    totalFloors: 12,
    noOfRooms: "2",
    structureType: "Apartment",
    listingAge: "24 months",
    noOfFloors: 12,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "3 Years",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1250 – 1400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Panathur",
        path: "#"
      },
      {
        label: "Sobha Dream Acres",
        path: "#"
      }
    ]
  },
  {
    id: 39,
    title: "Sobha Dream Acres Phase 4",
    description: "Sobha Dream Acres offers meticulously crafted 2 BHK apartments in a serene township with Sobha's signature quality construction.",
    price: "₹85 L - 1.45 Cr",
    pricePerSqFt: "₹7.8 K/sq.ft",
    emiStart: "₹42.16 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/309/PR/171015/000567",
    builder: "Sobha Limited",
    type: "2 BHK Apartments",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    pincode: "560103",
    address: "Panathur Road, Near Marathahalli, Bangalore East",
    latitude: "12.9352",
    longitude: "77.6992",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 20,
    lastUpdated: "Mar 23, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Final phase nearing completion",
    floorNo: "Ground + 12",
    carpetArea: "1050 - 1200 sq.ft",
    builtUpArea: "1250 - 1400 sq.ft",
    totalArea: "82 Acres",
    totalFloors: 12,
    noOfRooms: "2",
    structureType: "Apartment",
    listingAge: "24 months",
    noOfFloors: 12,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "3 Years",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1250 – 1400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Panathur",
        path: "#"
      },
      {
        label: "Sobha Dream Acres",
        path: "#"
      }
    ]
  },
  {
    id: 40,
    title: "Sobha Dream Acres Phase 5",
    description: "Sobha Dream Acres offers meticulously crafted 2 BHK apartments in a serene township with Sobha's signature quality construction.",
    price: "₹85 L - 1.45 Cr",
    pricePerSqFt: "₹7.8 K/sq.ft",
    emiStart: "₹42.16 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/309/PR/171015/000567",
    builder: "Sobha Limited",
    type: "2 BHK Apartments",
    location: "Panathur, Bangalore",
    city: "Bangalore",
    pincode: "560103",
    address: "Panathur Road, Near Marathahalli, Bangalore East",
    latitude: "12.9352",
    longitude: "77.6992",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600585154526-990dced4e5fd?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 20,
    lastUpdated: "Mar 23, 2026",
    constructionStatus: "Ready to Move",
    possessionDate: "Immediate",
    whatsNew: "Final phase nearing completion",
    floorNo: "Ground + 12",
    carpetArea: "1050 - 1200 sq.ft",
    builtUpArea: "1250 - 1400 sq.ft",
    totalArea: "82 Acres",
    totalFloors: 12,
    noOfRooms: "2",
    structureType: "Apartment",
    listingAge: "24 months",
    noOfFloors: 12,
    facing: "East",
    overlooking: "Garden",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "3 Years",
    availability: "Immediately",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "2 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Immediate",
        label: "Possession Starts"
      },
      {
        value: "₹7.8 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "1250 – 1400 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Panathur",
        path: "#"
      },
      {
        label: "Sobha Dream Acres",
        path: "#"
      }
    ]
  },
  {
    id: 41,
    title: "Brigade El Dorado",
    description: "An integrated township by Brigade Group offering affordable 2 & 3 BHK homes near Aerospace Park with excellent connectivity.",
    price: "₹40 L - 85 L",
    pricePerSqFt: "₹4.5 K/sq.ft",
    emiStart: "₹19.85 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/AG/181214/000789",
    builder: "Brigade Group",
    type: "2, 3 BHK Integrated Township",
    location: "Aerospace Park, Bangalore",
    city: "Bangalore",
    pincode: "562129",
    address: "Bagalur, Near Aerospace Park, North Bangalore",
    latitude: "13.1460",
    longitude: "77.6987",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 16,
    lastUpdated: "Mar 20, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2027",
    whatsNew: "New clubhouse now open",
    floorNo: "Ground + 14",
    carpetArea: "850 - 1350 sq.ft",
    builtUpArea: "980 - 1550 sq.ft",
    totalArea: "100 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "18 months",
    noOfFloors: 14,
    facing: "South",
    overlooking: "Open Land",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Township",
        label: "Configurations"
      },
      {
        value: "Mar, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹4.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "980 – 1550 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Aerospace Park",
        path: "#"
      },
      {
        label: "Brigade El Dorado",
        path: "#"
      }
    ]
  },
  {
    id: 42,
    title: "Brigade El Dorado Phase 2",
    description: "An integrated township by Brigade Group offering affordable 2 & 3 BHK homes near Aerospace Park with excellent connectivity.",
    price: "₹40 L - 85 L",
    pricePerSqFt: "₹4.5 K/sq.ft",
    emiStart: "₹19.85 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/AG/181214/000789",
    builder: "Brigade Group",
    type: "2, 3 BHK Integrated Township",
    location: "Aerospace Park, Bangalore",
    city: "Bangalore",
    pincode: "562129",
    address: "Bagalur, Near Aerospace Park, North Bangalore",
    latitude: "13.1460",
    longitude: "77.6987",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 16,
    lastUpdated: "Mar 20, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2027",
    whatsNew: "New clubhouse now open",
    floorNo: "Ground + 14",
    carpetArea: "850 - 1350 sq.ft",
    builtUpArea: "980 - 1550 sq.ft",
    totalArea: "100 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "18 months",
    noOfFloors: 14,
    facing: "South",
    overlooking: "Open Land",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Township",
        label: "Configurations"
      },
      {
        value: "Mar, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹4.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "980 – 1550 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Aerospace Park",
        path: "#"
      },
      {
        label: "Brigade El Dorado",
        path: "#"
      }
    ]
  },
  {
    id: 43,
    title: "Brigade El Dorado Phase 3",
    description: "An integrated township by Brigade Group offering affordable 2 & 3 BHK homes near Aerospace Park with excellent connectivity.",
    price: "₹40 L - 85 L",
    pricePerSqFt: "₹4.5 K/sq.ft",
    emiStart: "₹19.85 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/AG/181214/000789",
    builder: "Brigade Group",
    type: "2, 3 BHK Integrated Township",
    location: "Aerospace Park, Bangalore",
    city: "Bangalore",
    pincode: "562129",
    address: "Bagalur, Near Aerospace Park, North Bangalore",
    latitude: "13.1460",
    longitude: "77.6987",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 16,
    lastUpdated: "Mar 20, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2027",
    whatsNew: "New clubhouse now open",
    floorNo: "Ground + 14",
    carpetArea: "850 - 1350 sq.ft",
    builtUpArea: "980 - 1550 sq.ft",
    totalArea: "100 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "18 months",
    noOfFloors: 14,
    facing: "South",
    overlooking: "Open Land",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Township",
        label: "Configurations"
      },
      {
        value: "Mar, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹4.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "980 – 1550 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Aerospace Park",
        path: "#"
      },
      {
        label: "Brigade El Dorado",
        path: "#"
      }
    ]
  },
  {
    id: 44,
    title: "Brigade El Dorado Phase 4",
    description: "An integrated township by Brigade Group offering affordable 2 & 3 BHK homes near Aerospace Park with excellent connectivity.",
    price: "₹40 L - 85 L",
    pricePerSqFt: "₹4.5 K/sq.ft",
    emiStart: "₹19.85 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/AG/181214/000789",
    builder: "Brigade Group",
    type: "2, 3 BHK Integrated Township",
    location: "Aerospace Park, Bangalore",
    city: "Bangalore",
    pincode: "562129",
    address: "Bagalur, Near Aerospace Park, North Bangalore",
    latitude: "13.1460",
    longitude: "77.6987",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 16,
    lastUpdated: "Mar 20, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2027",
    whatsNew: "New clubhouse now open",
    floorNo: "Ground + 14",
    carpetArea: "850 - 1350 sq.ft",
    builtUpArea: "980 - 1550 sq.ft",
    totalArea: "100 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "18 months",
    noOfFloors: 14,
    facing: "South",
    overlooking: "Open Land",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Township",
        label: "Configurations"
      },
      {
        value: "Mar, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹4.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "980 – 1550 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Aerospace Park",
        path: "#"
      },
      {
        label: "Brigade El Dorado",
        path: "#"
      }
    ]
  },
  {
    id: 45,
    title: "Brigade El Dorado Phase 5",
    description: "An integrated township by Brigade Group offering affordable 2 & 3 BHK homes near Aerospace Park with excellent connectivity.",
    price: "₹40 L - 85 L",
    pricePerSqFt: "₹4.5 K/sq.ft",
    emiStart: "₹19.85 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: false,
    isRera: true,
    reraNumber: "PRM/KA/RERA/1251/310/AG/181214/000789",
    builder: "Brigade Group",
    type: "2, 3 BHK Integrated Township",
    location: "Aerospace Park, Bangalore",
    city: "Bangalore",
    pincode: "562129",
    address: "Bagalur, Near Aerospace Park, North Bangalore",
    latitude: "13.1460",
    longitude: "77.6987",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 16,
    lastUpdated: "Mar 20, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Mar, 2027",
    whatsNew: "New clubhouse now open",
    floorNo: "Ground + 14",
    carpetArea: "850 - 1350 sq.ft",
    builtUpArea: "980 - 1550 sq.ft",
    totalArea: "100 Acres",
    totalFloors: 14,
    noOfRooms: "2, 3",
    structureType: "Apartment",
    listingAge: "18 months",
    noOfFloors: 14,
    facing: "South",
    overlooking: "Open Land",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Vitrified Tiles",
    propertyAge: "Under Construction",
    availability: "2027",
    furnishingState: "Unfurnished",
    centralHeat: false,
    furnishing: [],
    facilities: [
      "Power Backup",
      "Lift",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym"
    ],
    specs: [
      {
        value: "2, 3 BHK Township",
        label: "Configurations"
      },
      {
        value: "Mar, 2027",
        label: "Possession Starts"
      },
      {
        value: "₹4.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "980 – 1550 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Bangalore",
        path: "#"
      },
      {
        label: "Aerospace Park",
        path: "#"
      },
      {
        label: "Brigade El Dorado",
        path: "#"
      }
    ]
  },
  {
    id: 46,
    title: "Piramal Revanta",
    description: "Piramal Revanta is a luxury residential project in Mulund offering 1, 2 & 3 BHK apartments with panoramic city views and premium amenities.",
    price: "₹1.5 Cr - 4.2 Cr",
    pricePerSqFt: "₹18.5 K/sq.ft",
    emiStart: "₹74.42 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P51800024567",
    builder: "Piramal Realty",
    type: "1, 2, 3 BHK Apartments",
    location: "Mulund West, Mumbai",
    city: "Mumbai",
    pincode: "400080",
    address: "LBS Marg, Mulund West, Mumbai",
    latitude: "19.1723",
    longitude: "72.9568",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 31,
    lastUpdated: "Mar 30, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2028",
    whatsNew: "Tower 3 bookings open",
    floorNo: "Ground + 35",
    carpetArea: "600 - 2100 sq.ft",
    builtUpArea: "750 - 2450 sq.ft",
    totalArea: "12 Acres",
    totalFloors: 35,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "5 months",
    noOfFloors: 35,
    facing: "West",
    overlooking: "City Skyline",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹18.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "750 – 2450 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Mumbai",
        path: "#"
      },
      {
        label: "Mulund West",
        path: "#"
      },
      {
        label: "Piramal Revanta",
        path: "#"
      }
    ]
  },
  {
    id: 47,
    title: "Piramal Revanta Phase 2",
    description: "Piramal Revanta is a luxury residential project in Mulund offering 1, 2 & 3 BHK apartments with panoramic city views and premium amenities.",
    price: "₹1.5 Cr - 4.2 Cr",
    pricePerSqFt: "₹18.5 K/sq.ft",
    emiStart: "₹74.42 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P51800024567",
    builder: "Piramal Realty",
    type: "1, 2, 3 BHK Apartments",
    location: "Mulund West, Mumbai",
    city: "Mumbai",
    pincode: "400080",
    address: "LBS Marg, Mulund West, Mumbai",
    latitude: "19.1723",
    longitude: "72.9568",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 31,
    lastUpdated: "Mar 30, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2028",
    whatsNew: "Tower 3 bookings open",
    floorNo: "Ground + 35",
    carpetArea: "600 - 2100 sq.ft",
    builtUpArea: "750 - 2450 sq.ft",
    totalArea: "12 Acres",
    totalFloors: 35,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "5 months",
    noOfFloors: 35,
    facing: "West",
    overlooking: "City Skyline",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹18.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "750 – 2450 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Mumbai",
        path: "#"
      },
      {
        label: "Mulund West",
        path: "#"
      },
      {
        label: "Piramal Revanta",
        path: "#"
      }
    ]
  },
  {
    id: 48,
    title: "Piramal Revanta Phase 3",
    description: "Piramal Revanta is a luxury residential project in Mulund offering 1, 2 & 3 BHK apartments with panoramic city views and premium amenities.",
    price: "₹1.5 Cr - 4.2 Cr",
    pricePerSqFt: "₹18.5 K/sq.ft",
    emiStart: "₹74.42 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P51800024567",
    builder: "Piramal Realty",
    type: "1, 2, 3 BHK Apartments",
    location: "Mulund West, Mumbai",
    city: "Mumbai",
    pincode: "400080",
    address: "LBS Marg, Mulund West, Mumbai",
    latitude: "19.1723",
    longitude: "72.9568",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 31,
    lastUpdated: "Mar 30, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2028",
    whatsNew: "Tower 3 bookings open",
    floorNo: "Ground + 35",
    carpetArea: "600 - 2100 sq.ft",
    builtUpArea: "750 - 2450 sq.ft",
    totalArea: "12 Acres",
    totalFloors: 35,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "5 months",
    noOfFloors: 35,
    facing: "West",
    overlooking: "City Skyline",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹18.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "750 – 2450 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Mumbai",
        path: "#"
      },
      {
        label: "Mulund West",
        path: "#"
      },
      {
        label: "Piramal Revanta",
        path: "#"
      }
    ]
  },
  {
    id: 49,
    title: "Piramal Revanta Phase 4",
    description: "Piramal Revanta is a luxury residential project in Mulund offering 1, 2 & 3 BHK apartments with panoramic city views and premium amenities.",
    price: "₹1.5 Cr - 4.2 Cr",
    pricePerSqFt: "₹18.5 K/sq.ft",
    emiStart: "₹74.42 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P51800024567",
    builder: "Piramal Realty",
    type: "1, 2, 3 BHK Apartments",
    location: "Mulund West, Mumbai",
    city: "Mumbai",
    pincode: "400080",
    address: "LBS Marg, Mulund West, Mumbai",
    latitude: "19.1723",
    longitude: "72.9568",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 31,
    lastUpdated: "Mar 30, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2028",
    whatsNew: "Tower 3 bookings open",
    floorNo: "Ground + 35",
    carpetArea: "600 - 2100 sq.ft",
    builtUpArea: "750 - 2450 sq.ft",
    totalArea: "12 Acres",
    totalFloors: 35,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "5 months",
    noOfFloors: 35,
    facing: "West",
    overlooking: "City Skyline",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹18.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "750 – 2450 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Mumbai",
        path: "#"
      },
      {
        label: "Mulund West",
        path: "#"
      },
      {
        label: "Piramal Revanta",
        path: "#"
      }
    ]
  },
  {
    id: 50,
    title: "Piramal Revanta Phase 5",
    description: "Piramal Revanta is a luxury residential project in Mulund offering 1, 2 & 3 BHK apartments with panoramic city views and premium amenities.",
    price: "₹1.5 Cr - 4.2 Cr",
    pricePerSqFt: "₹18.5 K/sq.ft",
    emiStart: "₹74.42 K",
    listingType: "For Sale",
    category: "Flat/Apartment",
    isFeatured: true,
    isRera: true,
    reraNumber: "P51800024567",
    builder: "Piramal Realty",
    type: "1, 2, 3 BHK Apartments",
    location: "Mulund West, Mumbai",
    city: "Mumbai",
    pincode: "400080",
    address: "LBS Marg, Mulund West, Mumbai",
    latitude: "19.1723",
    longitude: "72.9568",
    googleMapLink: "",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=800",
    images: {
      main: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1200",
      video: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      gallery: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&q=80&w=800"
    },
    totalImages: 31,
    lastUpdated: "Mar 30, 2026",
    constructionStatus: "Under Construction",
    possessionDate: "Dec, 2028",
    whatsNew: "Tower 3 bookings open",
    floorNo: "Ground + 35",
    carpetArea: "600 - 2100 sq.ft",
    builtUpArea: "750 - 2450 sq.ft",
    totalArea: "12 Acres",
    totalFloors: 35,
    noOfRooms: "1, 2, 3",
    structureType: "Apartment",
    listingAge: "5 months",
    noOfFloors: 35,
    facing: "West",
    overlooking: "City Skyline",
    ownership: "Freehold",
    transactionType: "New Property",
    flooring: "Italian Marble",
    propertyAge: "Under Construction",
    availability: "2028",
    furnishingState: "Semi-Furnished",
    centralHeat: false,
    furnishing: [
      "Modular Kitchen",
      "AC",
      "Chimney"
    ],
    facilities: [
      "Power Backup",
      "Lift",
      "Maintenance Staff",
      "Security Guard",
      "Pool",
      "Club House",
      "Gym",
      "Front Garden"
    ],
    specs: [
      {
        value: "1, 2, 3 BHK Apartments",
        label: "Configurations"
      },
      {
        value: "Dec, 2028",
        label: "Possession Starts"
      },
      {
        value: "₹18.5 K/sq.ft",
        label: "Avg. Price"
      },
      {
        value: "750 – 2450 sq.ft",
        label: "Sizes",
        hasConvert: true
      }
    ],
    breadcrumbs: [
      {
        label: "Home",
        path: "/"
      },
      {
        label: "Mumbai",
        path: "#"
      },
      {
        label: "Mulund West",
        path: "#"
      },
      {
        label: "Piramal Revanta",
        path: "#"
      }
    ]
  }
];

export function getPropertyById(id) {
  return allProperties.find(p => p.id === parseInt(id));
}

export function getAllProperties() {
  return allProperties;
}

export default allProperties;
