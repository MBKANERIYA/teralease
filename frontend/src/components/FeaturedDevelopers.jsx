import { Link } from 'react-router-dom';
import Slider from './Slider';
import SectionHeading from './SectionHeading';
import { useState } from 'react';

const developers = [
  {
    id: 1,
    name: "DSR Infrastructure Pv...",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_white.svg/768px-Square_white.svg.png",
    // using placeholder for logo box
    year: "1988",
    projectsCount: "40",
    description: "DSR Group is a premier real estate developer in South India with a strong presence across Bengaluru, Hyderaba...",
    tabs: [
      { id: 'tab1', label: "DSR The Add..." },
      { id: 'tab2', label: "DSR Evoq" }
    ],
    projects: [
      {
        id: 1,
        name: "DSR The Address",
        location: "Sarjapur, Bengaluru",
        price: "₹1.23 Cr - 2.82 Cr",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        name: "DSR White...",
        location: "Whitefield, Bengaluru",
        price: "₹1.45 Cr",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 2,
    name: "Sunteck Realty Limited",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_white.svg/768px-Square_white.svg.png",
    year: "2000",
    projectsCount: "63",
    description: "\"At Sunteck Realty Limited, we are redefining the landscape of real estate in India, crafting spaces that elevate...",
    tabs: [
      { id: 't1', label: "A." },
      { id: 't2', label: "Sunte..." },
      { id: 't3', label: "Su..." },
      { id: 't4', label: "Su..." }
    ],
    projects: [
      {
        id: 1,
        name: "Altavia",
        location: "Goregaon West, Mumbai",
        price: "₹3.75 Cr - 5.03 Cr",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        name: "Sunteck...",
        location: "Vasai, Mumbai",
        price: "₹99 L",
        image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 3,
    name: "The Nest Builder",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_white.svg/768px-Square_white.svg.png",
    year: "2008",
    projectsCount: "59",
    description: "The evolution of the real estate business has greatly contributed to an urban society today. Real estate...",
    tabs: [
      { id: 't1', label: "The Nest ..." },
      { id: 't2', label: "Nes..." },
      { id: 't3', label: "Nest ..." }
    ],
    projects: [
      {
        id: 1,
        name: "The Nest Euphoria",
        location: "Sholinganallur, Chennai",
        price: "₹78.92 L - 84.01 L",
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        name: "Nest C...",
        location: "Siruseri, Chennai",
        price: "₹79 L",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: 3,
    name: "The Nest Builder",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_white.svg/768px-Square_white.svg.png",
    year: "2008",
    projectsCount: "59",
    description: "The evolution of the real estate business has greatly contributed to an urban society today. Real estate...",
    tabs: [
      { id: 't1', label: "The Nest ..." },
      { id: 't2', label: "Nes..." },
      { id: 't3', label: "Nest ..." }
    ],
    projects: [
      {
        id: 1,
        name: "The Nest Euphoria",
        location: "Sholinganallur, Chennai",
        price: "₹78.92 L - 84.01 L",
        image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: 2,
        name: "Nest C...",
        location: "Siruseri, Chennai",
        price: "₹79 L",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80"
      }
    ]
  }
];

export default function FeaturedDevelopers() {
  return (
    <section>
      <SectionHeading title="Featured Developers" subtitle="Prominent real-estate builders" />
      <Slider>
        {developers.map((dev) => (
          <div
            key={dev.id}
            className="min-w-[340px] md:min-w-[380px] bg-white border border-gray-200 rounded-xl p-5 snap-start shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Header: Logo & Stats */}
            <div className="flex gap-4 items-center">
              <div className="w-16 h-16 border border-gray-200 rounded flex items-center justify-center bg-white shrink-0 overflow-hidden">
                <img
                  src={dev.logo}
                  alt={dev.name}
                  className="w-full h-full object-contain p-2"
                />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-base leading-tight mb-2 truncate">{dev.name}</h3>
                <div className="flex gap-6">
                  <div>
                    <span className="block font-bold text-gray-900 text-sm">{dev.year}</span>
                    <span className="text-xs text-gray-500">Year estd.</span>
                  </div>
                  <div>
                    <span className="block font-bold text-gray-900 text-sm">{dev.projectsCount}</span>
                    <span className="text-xs text-gray-500">Projects</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-[13px] text-gray-500 line-clamp-3 mt-4 mb-3 leading-snug">
              {dev.description}
            </p>

            {/* Project Tabs (Static Visual UI as per request) */}
            <div className="flex gap-4 border-b border-gray-100 overflow-hidden hide-scrollbar">
              {dev.tabs.map((tab, idx) => (
                <div
                  key={tab.id}
                  className={`text-[13px] whitespace-nowrap pb-2 font-medium cursor-pointer ${idx === 0 ? 'text-purple-700 border-b-2 border-purple-600' : 'text-gray-500'}`}
                >
                  {tab.label}
                </div>
              ))}
            </div>

            {/* Nested Mini Slider For Projects */}
            <div className="mt-4 flex gap-3 overflow-x-auto snap-x hide-scrollbar pb-1">
              {dev.projects.map((project) => (
                <Link
                  to={`/property/${project.id}`}
                  key={project.id}
                  className="relative w-[150px] md:w-[160px] h-[190px] shrink-0 rounded-lg overflow-hidden snap-start cursor-pointer group block"
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"></div>

                  <div className="absolute inset-x-0 bottom-0 p-3 flex flex-col justify-end">
                    <h4 className="text-white text-sm font-bold truncate leading-tight mb-0.5">{project.name}</h4>
                    <span className="text-gray-300 text-[10px] truncate mb-1">{project.location}</span>
                    <span className="text-white text-[13px] font-bold">{project.price}</span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        ))}
      </Slider>
    </section>
  );
}
