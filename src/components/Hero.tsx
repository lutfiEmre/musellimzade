"use client";

import { CompanyInfo } from "@/types";
import Link from "next/link";
import Image from "next/image";
import logo from "../../public/logo.svg";

interface HeroProps {
  companyInfo: CompanyInfo;
}

export default function Hero({ companyInfo }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-300 via-orange-400 to-orange-600">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 animate-float"
        style={{ backgroundImage: "url('/eggs.png')" }}
      />
      <div className="absolute inset-0 bg-black/15" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-16 left-8 w-24 h-24 rounded-full bg-white/20 animate-bounce-slow" />
        <div className="absolute top-28 right-10 w-16 h-16 rounded-full bg-yellow-100/30 animate-bounce-slow-delay" />
        <div className="absolute bottom-20 left-1/4 w-14 h-14 rounded-full bg-orange-100/25 animate-bounce-slow-delay-2" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-14">
        <div className="text-center w-full">
          <div className="my-4 flex justify-center items-center w-full">
            <Image
              className="w-[350px] h-auto object-contain"
              src={logo}
              alt="Müsellimzade Yumurta"
              width={100}
              height={100}
              priority
            />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg animate-fade-in-up">
            {companyInfo.name}
          </h1>
          <p className="mt-5 text-lg md:text-2xl text-white/95 max-w-3xl mx-auto leading-relaxed animate-fade-in-up-delay">
            {companyInfo.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up-delay-2">
            <Link
              href="/fiyat"
              className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-1"
            >
              Fiyat Listesi
            </Link>
            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
            >
              İletişim
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-white/80">Adres</p>
              <p className="font-semibold">{companyInfo.address}</p>
            </div>
            <a
              href={`tel:${companyInfo.phone}`}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/15 transition-colors"
            >
              <p className="text-sm text-white/80">Telefon</p>
              <p className="font-semibold">{companyInfo.phone}</p>
            </a>
            <a
              href={`mailto:${companyInfo.email}`}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/15 transition-colors"
            >
              <p className="text-sm text-white/80">E-posta</p>
              <p className="font-semibold">{companyInfo.email}</p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
