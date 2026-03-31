import { ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';

const insights = [
  {
    id: 1,
    title: "Price Trends",
    description: "Find property rates & price trends of top locations",
    image: "https://illustation.io/wp-content/uploads/2021/08/Investing-in-real-estate.svg" // Placeholder SVG URL that resembles real estate metrics (from free illustration platforms, but we'll use a reliable unsplash image mapping to the theme)
  },
  {
    id: 2,
    title: "City Insights",
    description: "Get to know about top cities before you invest",
    image: "https://illustation.io/wp-content/uploads/2021/08/Real-estate-agency.svg"
  },
  {
    id: 3,
    title: "Housing Research",
    description: "Find reports on Indian residential market",
    image: "https://illustation.io/wp-content/uploads/2021/08/Real-estate-search.svg"
  }
];

export default function ResearchAndInsights() {
  // Using custom generic unDraw-like illustrations to match the screenshot vibe
  const placeholderImages = [
    "https://raw.githubusercontent.com/Real-Estate-Illustration-1.svg", 
    "https://raw.githubusercontent.com/Real-Estate-Illustration-2.svg",
    "https://raw.githubusercontent.com/Real-Estate-Illustration-3.svg"
  ];
  
  // Actually, since external SVG links might be broken, let's substitute with unsplash images styled to look like cards or a reliable public SVG if it fails. 
  // Let's use a stylized div representing the illustration area temporarily as a robust fallback.
  return (
    <section>
      <SectionHeading title="Research and Insights" subtitle="Explore useful real estate insights" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <div 
            key={insight.id} 
            className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
          >
            {/* The Image Illustration Placeholder */}
            <div className="w-full h-40 mb-6 flex items-center justify-center bg-purple-50 rounded-lg group-hover:scale-105 transition-transform duration-300">
               {/* We simulate the vector art with some emojis and basic shapes or use standard SVGs if available. A generic house icon works well here. */}
               <img 
                 src={`https://api.dicebear.com/7.x/shapes/svg?seed=${insight.title}&backgroundColor=f3e8ff`} 
                 alt={insight.title}
                 className="w-32 h-32 object-contain mix-blend-multiply"
               />
            </div>

            <h3 className="text-gray-900 font-bold text-lg mb-2 flex items-center justify-center gap-1 group-hover:text-purple-600 transition-colors">
              {insight.title} <ChevronRight className="w-5 h-5" />
            </h3>
            <p className="text-gray-500 text-sm font-medium px-4">
              {insight.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
