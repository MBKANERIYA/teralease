import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AdminAddProperty() {
  return (
    <div className="min-h-screen bg-[#111111] font-sans text-gray-300 py-12 px-6 lg:px-8">
      <div className="max-w-[800px] mx-auto">
        <div className="mb-8">
          <Link to="/admin/dashboard" className="inline-flex items-center gap-2 text-[#888] hover:text-[#Eab308] transition-colors font-medium text-sm mb-4">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <h1 className="text-white text-3xl font-bold font-serif tracking-tight">Add New Property</h1>
          <p className="text-[#666] mt-2 text-[15px]">Fill out the details below to add a new listing to the directory.</p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-8">
          <p className="text-yellow-500 font-bold text-center py-10 border border-dashed border-[#333] rounded-lg bg-[#222]">
            Property Registration Form Placeholder
          </p>
        </div>
      </div>
    </div>
  );
}
