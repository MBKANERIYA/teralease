import { useParams } from 'react-router-dom';
import PropertyDetailsHeader from '../components/PropertyDetailsHeader';
import PropertyDetailsHero from '../components/PropertyDetailsHero';
import PropertyDetailsSections from '../components/PropertyDetailsSections';
import PropertyDetailsNav from '../components/PropertyDetailsNav';
import ContactSellerForm from '../components/ContactSellerForm';
import Footer from '../components/Footer';
import { getPropertyById } from '../data/properties';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = getPropertyById(id);

  if (!property) {
    return (
      <>
        <PropertyDetailsHeader />
        <main className="pt-[52px] min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Property Not Found</h1>
            <p className="text-gray-500">The property you're looking for doesn't exist.</p>
            <a href="/" className="mt-4 inline-block text-[#6B21A8] font-semibold hover:underline">
              ← Back to Home
            </a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <PropertyDetailsHeader property={property} />
      <main className="pt-[52px]">
        {/* Hero Section - Full Width */}
        <PropertyDetailsHero property={property} />

        {/* Sticky Scrollspy Nav */}
        <PropertyDetailsNav property={property} />

        {/* Two-Column Layout: Details (scrollable) + Contact Form (sticky) */}
        <div className="bg-gray-50">
          <div className="max-w-[1400px] mx-auto px-4 lg:px-6 py-8">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
              
              {/* Left: Scrollable Details */}
              <div className="flex-1 min-w-0">
                <PropertyDetailsSections property={property} />
              </div>

              {/* Right: Sticky Contact Form */}
              <div className="w-full lg:w-[380px] flex-shrink-0 lg:sticky lg:top-[124px]">
                <ContactSellerForm property={property} />
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
