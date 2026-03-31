export default function SellPropertyBanner() {
  return (
    <section className="w-full bg-indigo-50/50 border border-gray-200 rounded-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between shadow-sm my-8">
      {/* Left Abstract Graphic */}
      <div className="hidden md:block w-1/4 h-32 relative mix-blend-multiply opacity-80">
         {/* Placeholder abstract vector shapes; replace with your exact SVG art */}
         <img 
           src="https://api.dicebear.com/7.x/shapes/svg?seed=sellLeft&backgroundColor=transparent" 
           alt="Left abstract graphic"
           className="h-full object-contain -ml-8" 
         />
      </div>

      {/* Center Action Text */}
      <div className="text-center z-10 py-8 px-6 flex flex-col items-center flex-grow">
        <h2 className="text-[19px] md:text-xl font-medium text-gray-800 mb-5">
          List your property & connect with clients faster!
        </h2>
        <button className="border border-purple-500 text-purple-600 px-8 py-2.5 rounded-lg font-semibold text-sm hover:bg-purple-50 hover:shadow-sm transition-all bg-white min-w-[200px]">
          Sell your property
        </button>
      </div>

      {/* Right Abstract Graphic */}
      <div className="hidden md:block w-1/4 h-32 relative mix-blend-multiply opacity-80">
         <img 
           src="https://api.dicebear.com/7.x/shapes/svg?seed=sellRight&backgroundColor=transparent" 
           alt="Right abstract graphic"
           className="h-full object-contain absolute right-0 -mr-8" 
         />
      </div>
    </section>
  );
}
