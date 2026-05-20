import { CompanyInfo } from '@/types';

interface FooterProps {
  companyInfo: CompanyInfo;
}

export default function Footer({ companyInfo }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🥚</span>
              <h3 className="text-2xl font-bold">{companyInfo.name}</h3>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="space-y-2">
              <p className="text-gray-300">📍 {companyInfo.address}</p>
              <p className="text-gray-300">📞 {companyInfo.phone}</p>
              <p className="text-gray-300">✉️ {companyInfo.email}</p>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#prices" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  Fiyat Listesi
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  İletişim
                </a>
              </li>
            </ul>
          </div>
          
         
          <div>
           
            <h4 className="text-lg font-semibold mb-4">Çalışma Saatleri</h4>
            <div className="text-gray-300 space-y-1">
              <p>Pazartesi - Cuma: 08:00 - 20:00</p>
              <p>Cumartesi: 08:00 - 19:00</p>
              <p>Pazar: Kapalı</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 {companyInfo.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
