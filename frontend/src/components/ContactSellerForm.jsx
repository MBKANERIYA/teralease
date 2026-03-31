import { useState } from 'react';
import { Heart, Share2, ChevronDown, Zap } from 'lucide-react';

export default function ContactSellerForm({ property }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [agreeContact, setAgreeContact] = useState(true);
  const [interestedLoan, setInterestedLoan] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${name}! We will contact you shortly regarding ${property?.title}.`);
  };

  return (
    <div className="space-y-4">

      {/* Compliment Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-center gap-2.5">
        <Zap size={18} className="text-amber-500 flex-shrink-0" fill="currentColor" />
        <p className="text-[13px] text-gray-800 font-medium">
          You have a fine taste. This property is great!
        </p>
      </div>

      {/* Contact Seller Card */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        
        {/* Header */}
        <div className="p-5 pb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Seller</h3>
          
          {/* Developer Info */}
          <div className="flex items-center gap-3 mb-5">
            <div className="w-14 h-14 bg-gray-100 border border-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
              <span className="text-lg font-black text-gray-700">
                {property?.builder?.charAt(0) || 'D'}
              </span>
            </div>
            <div>
              <p className="font-bold text-gray-900 text-[15px] leading-tight">{property?.builder || 'Developer'}</p>
              <p className="text-gray-500 text-[12px]">Developer</p>
              <p className="text-gray-600 text-[13px] font-medium">+9181435.....</p>
            </div>
          </div>

          <p className="text-gray-800 text-[14px] font-semibold mb-4">Please share your contact</p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-0">
            
            {/* Name */}
            <div className="border-b border-gray-200 py-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full text-[14px] text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div className="border-b border-gray-200 py-3 flex items-center gap-2">
              <button type="button" className="flex items-center gap-1 text-[14px] text-gray-700 font-medium flex-shrink-0">
                {countryCode}
                <ChevronDown size={14} className="text-gray-400" />
              </button>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className="w-full text-[14px] text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
                required
              />
            </div>

            {/* Email */}
            <div className="border-b border-gray-200 py-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full text-[14px] text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
              />
            </div>

            {/* Checkboxes */}
            <div className="pt-4 space-y-3">
              {/* Agree to contact */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeContact}
                  onChange={(e) => setAgreeContact(e.target.checked)}
                  className="mt-0.5 w-5 h-5 rounded border-gray-300 text-[#6B21A8] accent-[#6B21A8] flex-shrink-0"
                />
                <span className="text-[13px] text-gray-700 leading-snug">
                  I agree to be contacted by Housing and agents via
                  <span className="flex items-center gap-1 mt-0.5">
                    <svg viewBox="0 0 24 24" fill="#25D366" className="w-4 h-4 flex-shrink-0">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp, SMS, phone, email etc
                  </span>
                </span>
              </label>

              {/* Home Loans */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={interestedLoan}
                  onChange={(e) => setInterestedLoan(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-[#6B21A8] accent-[#6B21A8] flex-shrink-0"
                />
                <span className="text-[13px] text-gray-700">
                  I am interested in <strong>Home Loans</strong>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full mt-5 bg-[#6B21A8] hover:bg-[#581c87] text-white font-bold text-[15px] py-3.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20 active:scale-[0.98]"
            >
              Get Contact Details
            </button>
          </form>
        </div>

        {/* Still Deciding Section */}
        <div className="border-t border-gray-200 px-5 py-4 flex items-center justify-between">
          <div>
            <p className="text-gray-900 text-[14px] font-bold">Still deciding?</p>
            <p className="text-gray-500 text-[12px] leading-snug mt-0.5">
              Shortlist this property for now & easily come<br />back to it later.
            </p>
          </div>
          <button 
            onClick={() => setIsSaved(!isSaved)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 ${isSaved ? 'bg-red-50' : 'bg-purple-50 hover:bg-purple-100'}`}
          >
            <Heart 
              size={22} 
              className={`transition-colors ${isSaved ? 'text-red-500' : 'text-purple-400'}`}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        {/* Share */}
        <div className="border-t border-gray-200 px-5 py-3 flex items-center justify-center gap-2 cursor-pointer hover:bg-gray-50 transition-colors">
          <Share2 size={16} className="text-gray-500" />
          <span className="text-gray-600 text-[13px] font-medium">Share</span>
        </div>

      </div>
    </div>
  );
}
