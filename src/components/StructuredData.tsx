import { CompanyInfo } from '@/types';

interface StructuredDataProps {
  companyInfo: CompanyInfo;
}

export default function StructuredData({ companyInfo }: StructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://musellimzadeyumurta.com/#organization",
        "name": companyInfo.name,
        "url": "https://musellimzadeyumurta.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://musellimzadeyumurta.com/logo.png",
          "width": 200,
          "height": 200
        },
        "description": companyInfo.description,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Melikgazi",
          "addressRegion": "Kayseri",
          "addressCountry": "TR"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": companyInfo.phone,
          "contactType": "customer service",
          "availableLanguage": "Turkish"
        },
        "sameAs": [
          "https://www.facebook.com/musellimzadeyumurta",
          "https://www.instagram.com/musellimzadeyumurta",
          "https://www.twitter.com/musellimzadeyumurta"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://musellimzadeyumurta.com/#website",
        "url": "https://musellimzadeyumurta.com",
        "name": companyInfo.name,
        "description": companyInfo.description,
        "publisher": {
          "@id": "https://musellimzadeyumurta.com/#organization"
        },
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://musellimzadeyumurta.com/?s={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://musellimzadeyumurta.com/#webpage",
        "url": "https://musellimzadeyumurta.com",
        "name": "Müsellimzade Yumurta - Kayseri'nin En Kaliteli Yumurta Üreticisi",
        "isPartOf": {
          "@id": "https://musellimzadeyumurta.com/#website"
        },
        "about": {
          "@id": "https://musellimzadeyumurta.com/#organization"
        },
        "description": companyInfo.description,
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Ana Sayfa",
              "item": "https://musellimzadeyumurta.com"
            }
          ]
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://musellimzadeyumurta.com/#localbusiness",
        "name": companyInfo.name,
        "image": "https://musellimzadeyumurta.com/logo.png",
        "description": companyInfo.description,
        "url": "https://musellimzadeyumurta.com",
        "telephone": companyInfo.phone,
        "email": companyInfo.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": companyInfo.address,
          "addressLocality": "Melikgazi",
          "addressRegion": "Kayseri",
          "postalCode": "38000",
          "addressCountry": "TR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "38.7312",
          "longitude": "35.4787"
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "08:00",
            "closes": "18:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Saturday",
            "opens": "08:00",
            "closes": "16:00"
          }
        ],
        "priceRange": "₺₺",
        "servedCuisine": "Yumurta Üretimi",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Yumurta Çeşitleri",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Sarı Duble Yumurta",
                "description": "Kaliteli Sarı Duble yumurta"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Beyaz Duble Yumurta",
                "description": "Kaliteli Beyaz Duble yumurta"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Yeni Ana Yumurta",
                "description": "Kaliteli Yeni Ana yumurta"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Yumurta fiyatlarınız güncel mi?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Evet, yumurta fiyatlarımız Kaytaş sitesinden anlık olarak çekilir ve sürekli güncel tutulur."
            }
          },
          {
            "@type": "Question",
            "name": "Hangi yumurta çeşitlerini üretiyorsunuz?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sarı Duble, Sarı Eski Ana, Beyaz Duble, Beyaz Eski Ana, Yeni Ana, Yarka, Piliç ve Klavuz yumurta çeşitlerini üretiyoruz."
            }
          },
          {
            "@type": "Question",
            "name": "Kayseri'ye teslimat yapıyor musunuz?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Evet, Kayseri ve çevre ilçelere teslimat hizmetimiz bulunmaktadır."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
