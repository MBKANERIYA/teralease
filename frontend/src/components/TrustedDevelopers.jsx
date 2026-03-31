import { Link } from 'react-router-dom';
import Slider from './Slider';
import SectionHeading from './SectionHeading';

const projects = [
  {
    id: 1,
    title: "Eldeco Camelot",
    builder: "by Eldeco Group",
    config: "3.5, 4 BHK Apartments",
    location: "Sector 17 Dwarka, New Delhi",
    price: "₹8.26 Cr",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Muppas Melody",
    builder: "by Muppa Projects India Pvt. Ltd.",
    config: "2, 2.5, 3 BHK Apartments",
    location: "Tellapur, Sangareddy",
    price: "₹80 L - 1.33 Cr",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Signature Natures Edge",
    builder: "by Signature Avenues",
    config: "4 BHK Villa",
    location: "Tukkuguda, Hyderabad",
    price: "₹5.87 Cr",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "My Home Ankura",
    builder: "by My Home Constructions",
    config: "4 BHK Villas",
    location: "Tellapur, Hyderabad",
    price: "₹4.5 Cr - 6.2 Cr",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
  }
];

export default function TrustedDevelopers() {
  return (
    <section>
      <SectionHeading title="Projects by trusted developers" subtitle="Exclusive showcase of top projects" />
      <Slider>
        {projects.map((project) => (
          <Link 
            to={`/property/${project.id}`}
            key={project.id} 
            className="min-w-[280px] md:min-w-[340px] bg-white border border-gray-200 rounded-xl overflow-hidden snap-start hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col no-underline text-inherit"
          >
            {/* Project Image */}
            <div className="h-44 overflow-hidden relative">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
              />
            </div>

            {/* Project Details */}
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="font-bold text-gray-900 text-lg mb-0.5">{project.title}</h3>
              <p className="text-gray-500 text-xs font-medium mb-4">{project.builder}</p>

              <div className="mb-4">
                <p className="text-gray-700 text-sm font-medium">{project.config}</p>
                <p className="text-gray-500 text-xs">{project.location}</p>
              </div>

              <div className="mt-auto pt-2">
                <span className="font-bold text-gray-900 text-lg">{project.price}</span>
              </div>
            </div>
          </Link>
        ))}
      </Slider>
    </section>
  );
}
