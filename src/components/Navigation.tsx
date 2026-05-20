'use client';

import Link from 'next/link';
import { useState } from 'react';
import Image from 'next/image';
import logo from "@/../public/logo.svg";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const goSection = (section: 'home' | 'about' | 'prices' | 'contact') => {
    if (window.location.pathname === '/fiyat') {
      window.location.href = section === 'home' ? '/' : `/#${section}`;
      return;
    }
    if (section === 'prices' && window.location.pathname === '/fiyat') return;
    scrollToSection(section);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center cursor-pointer space-x-2">
          <div className="mr-3 flex justify-center items-center w-fit">
            <Image
              className="w-[50px] h-auto object-contain"
              src={logo}
              alt="Müsellimzade Yumurta"
              width={100}
              height={100}
              priority
            />
          </div>
            <span className="text-xl font-bold text-gray-900 transition-colors duration-300">
              Müsellimzade Yumurta
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => goSection('home')}
              className="font-bold text-gray-700 cursor-pointer hover:text-yellow-500 transition-colors duration-300"
            >
              Ana Sayfa
            </button>
            <button
              onClick={() => goSection('about')}
              className="font-bold text-gray-700 cursor-pointer hover:text-yellow-500 transition-colors duration-300"
            >
              Hakkımızda
            </button>
            <button
              onClick={() => goSection('prices')}
              className="font-bold text-gray-700 cursor-pointer hover:text-yellow-500 transition-colors duration-300"
            >
              Fiyat Listesi
            </button>
            <button
              onClick={() => goSection('contact')}
              className="px-6 py-2 cursor-pointer rounded-full font-bold bg-yellow-500 text-white hover:bg-yellow-600 transition-all duration-300"
            >
              İletişim
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-md text-gray-700 hover:text-yellow-500 transition-all duration-300 transform hover:scale-110"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div
            className={`px-2 pt-2 pb-3 space-y-1 bg-white border-t border-gray-200 transform transition-all duration-300 ${
              isMobileMenuOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            <button onClick={() => goSection('home')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50 rounded-md transition-all duration-300">
              Ana Sayfa
            </button>
            <button onClick={() => goSection('about')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50 rounded-md transition-all duration-300">
              Hakkımızda
            </button>
            <button onClick={() => goSection('prices')} className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-yellow-500 hover:bg-gray-50 rounded-md transition-all duration-300">
              Fiyat Listesi
            </button>
            <button onClick={() => goSection('contact')} className="block w-full text-left px-3 py-2 text-base font-medium text-white bg-yellow-500 hover:bg-yellow-600 rounded-md transition-all duration-300">
              İletişim
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
