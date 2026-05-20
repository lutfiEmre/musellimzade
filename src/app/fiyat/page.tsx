import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import PriceTable from '@/components/PriceTable';
import { companyInfo } from '@/data/company';

export default function FiyatPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-yellow-400 to-orange-500 flex flex-col">
      <Navigation />
      
      {/* Main Content - Takes remaining space */}
      <div className="flex-1 flex flex-col">
        {/* Hero Section - Compact */}
        <div className="pt-24 pb-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              Fiyat Listesi
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-6 drop-shadow-md">
              Güncel yumurta fiyatlarımızı inceleyin
            </p>
          </div>
        </div>

        {/* Price Table Section - Flexible height */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-7xl mx-auto h-full">
            <PriceTable />
          </div>
        </div>
      </div>

      <Footer companyInfo={companyInfo} />
    </div>
  );
}