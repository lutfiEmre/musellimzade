import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import PriceTable from '@/components/PriceTable';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import { companyInfo } from '@/data/company';

export default function Home() {
  return (
    <div className="min-h-screen">
      <StructuredData companyInfo={companyInfo} />
      <Navigation />
      <div id="home">
        <Hero companyInfo={companyInfo} />
      </div>
      <div id="about">
        <About />
      </div>
      <section id="prices" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Güncel Yumurta Fiyat Listesi - Kayseri Melikgazi
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto"></div>
            <p className="text-xl text-gray-600 mt-6">
              Kaytaş sitesinden anlık olarak çekilen güncel fiyatlar - En uygun yumurta fiyatları
            </p>
          </div>
          <PriceTable />
        </div>
      </section>
      <div id="contact">
        <Contact companyInfo={companyInfo} />
      </div>
      <Footer companyInfo={companyInfo} />
    </div>
  );
}
