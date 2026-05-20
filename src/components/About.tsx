export default function About() {
  return (
    <section className="relative py-20 overflow-hidden bg-[radial-gradient(circle_at_top_left,#fef3c7_0%,#fff7ed_32%,#ffffff_72%)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -left-24 w-80 h-80 rounded-full bg-amber-200/35 blur-3xl" />
        <div className="absolute top-16 right-0 w-72 h-72 rounded-full bg-orange-200/30 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-yellow-100/45 blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Müsellimzade Yumurta Hakkında - Kayseri&apos;nin Güvenilir Yumurta Üreticisi
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-5 lg:text-left text-center">
              Kayseri&apos;de Kaliteli Yumurta Üretimi ve Satışı
            </h3>
            <p className="text-lg text-gray-600 mb-5 leading-relaxed lg:text-left text-center">
              Kayseri Melikgazi&apos;de 20 yıllık deneyimimizle, modern tesislerimizde en kaliteli yumurta üretimini gerçekleştiriyoruz.
              Sarı Duble, Beyaz Duble, Yeni Ana, Yarka, Piliç ve Klavuz yumurta çeşitlerimizle müşteri memnuniyetini önceliklendiriyoruz.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed lg:text-left text-center">
              Hijyenik koşullarda üretilen taze yumurtalarımız sıkı kalite kontrol süreçlerinden geçerek sofralara ulaşır.
              Uygun fiyat ve düzenli tedarik anlayışımızla Kayseri&apos;de güvenilir çözüm ortağı olarak hizmet veriyoruz.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-amber-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-amber-500 mb-1">20+</div>
                <div className="text-sm text-gray-600">Yıl Deneyim</div>
              </div>
              <div className="rounded-lg border border-orange-100 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl font-bold text-orange-500 mb-1">100%</div>
                <div className="text-sm text-gray-600">Doğal Üretim</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 p-8 shadow-xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-white p-4 text-center">
                <div className="text-3xl mb-2">🥚</div>
                <div className="font-semibold text-gray-800">Taze Yumurta</div>
              </div>
              <div className="rounded-lg bg-white p-4 text-center">
                <div className="text-3xl mb-2">🏆</div>
                <div className="font-semibold text-gray-800">Kalite</div>
              </div>
              <div className="rounded-lg bg-white p-4 text-center">
                <div className="text-3xl mb-2">🌱</div>
                <div className="font-semibold text-gray-800">Doğal</div>
              </div>
              <div className="rounded-lg bg-white p-4 text-center">
                <div className="text-3xl mb-2">💚</div>
                <div className="font-semibold text-gray-800">Sağlıklı</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
