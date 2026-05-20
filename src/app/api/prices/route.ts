import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Kaytaş sitesinden veri çekme
    const response = await fetch('https://fiyatlistesi.kaytas.com.tr/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'tr-TR,tr;q=0.8,en-US;q=0.5,en;q=0.3',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const html = await response.text();
    
    // HTML'den fiyat verilerini parse etme
    const prices = parsePricesFromHTML(html);
    
    return NextResponse.json({
      success: true,
      data: prices,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error fetching prices:', error);
    
    // Hata durumunda fallback veri döndür
    const fallbackPrices = [
      {
        id: '8205',
        name: 'Sarı Duble',
        priceWithoutVAT: 164500, // 5150 * 30 + 10000
        priceWithVAT: 166060, // 5202 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8204',
        name: 'Sarı Eski Ana',
        priceWithoutVAT: 163000, // 5100 * 30 + 10000
        priceWithVAT: 164530, // 5151 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8203',
        name: 'Beyaz Duble',
        priceWithoutVAT: 158500, // 4950 * 30 + 10000
        priceWithVAT: 160000, // 5000 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8202',
        name: 'Beyaz Eski Ana',
        priceWithoutVAT: 155500, // 4850 * 30 + 10000
        priceWithVAT: 156970, // 4899 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8201',
        name: 'Yeni Ana',
        priceWithoutVAT: 130000, // 4000 * 30 + 10000
        priceWithVAT: 131200, // 4040 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8200',
        name: 'Yarka',
        priceWithoutVAT: 118000, // 3600 * 30 + 10000
        priceWithVAT: 119080, // 3636 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8199',
        name: 'Pilic',
        priceWithoutVAT: 82000, // 2400 * 30 + 10000
        priceWithVAT: 82720, // 2424 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      },
      {
        id: '8198',
        name: 'Klavuz',
        priceWithoutVAT: 70000, // 2000 * 30 + 10000
        priceWithVAT: 70600, // 2020 * 30 + 10000
        dateRange: '01.09.2025 - 07.09.2025'
      }
    ];

    return NextResponse.json({
      success: false,
      data: fallbackPrices,
      lastUpdated: new Date().toISOString(),
      error: 'Veri çekilemedi, önbellek verisi kullanılıyor'
    });
  }
}

function parsePricesFromHTML(html: string): Array<{
  id: string;
  name: string;
  priceWithoutVAT: number;
  priceWithVAT: number;
  dateRange: string;
}> {
  // HTML'den fiyat verilerini çıkarma
  const prices: Array<{
    id: string;
    name: string;
    priceWithoutVAT: number;
    priceWithVAT: number;
    dateRange: string;
  }> = [];
  
  // Regex ile tbody içindeki tr elementlerini bulma
  const tbodyMatch = html.match(/<tbody[^>]*>([\s\S]*?)<\/tbody>/);
  if (!tbodyMatch) return [];

  const tbodyContent = tbodyMatch[1];
  
  // Her tr elementi için veri çıkarma
  const trMatches = tbodyContent.match(/<tr[^>]*>([\s\S]*?)<\/tr>/g);
  if (!trMatches) return [];

  trMatches.forEach((tr, index) => {
    // td elementlerini bulma
    const tdMatches = tr.match(/<td[^>]*>([\s\S]*?)<\/td>/g);
    if (!tdMatches || tdMatches.length < 4) return;

    // Ürün adı
    const nameMatch = tdMatches[0].match(/<b>(.*?)<\/b>/);
    if (!nameMatch) return;
    const name = decodeHTMLEntities(nameMatch[1].trim());

    // KDV'siz fiyat
    const priceWithoutVATMatch = tdMatches[1].match(/<b>([0-9,]+)<\/b>/);
    if (!priceWithoutVATMatch) return;
    const priceWithoutVAT = parseInt(priceWithoutVATMatch[1].replace(/,/g, ''));

    // KDV'li fiyat
    const priceWithVATMatch = tdMatches[2].match(/<b>([0-9,]+)<\/b>/);
    if (!priceWithVATMatch) return;
    const priceWithVAT = parseInt(priceWithVATMatch[1].replace(/,/g, ''));

    // Tarih aralığı
    const dateMatch = tdMatches[3].match(/(\d{2}\.\d{2}\.\d{4} - \d{2}\.\d{2}\.\d{4})/);
    if (!dateMatch) return;
    const dateRange = dateMatch[1];

    // Yeni fiyat formülü uygula: fiyat * 30 + 10000
    const newPriceWithoutVAT = priceWithoutVAT * 30 + 10000;
    const newPriceWithVAT = priceWithVAT * 30 + 10000;

    prices.push({
      id: `price-${index}`,
      name,
      priceWithoutVAT: newPriceWithoutVAT,
      priceWithVAT: newPriceWithVAT,
      dateRange
    });
  });

  return prices;
}

function decodeHTMLEntities(text: string): string {
  const entities: { [key: string]: string } = {
    '&#231;': 'ç',
    '&#199;': 'Ç',
    '&#287;': 'ğ',
    '&#286;': 'Ğ',
    '&#305;': 'ı',
    '&#304;': 'İ',
    '&#246;': 'ö',
    '&#214;': 'Ö',
    '&#351;': 'ş',
    '&#350;': 'Ş',
    '&#252;': 'ü',
    '&#220;': 'Ü',
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&nbsp;': ' '
  };

  return text.replace(/&#?\w+;/g, (entity) => {
    return entities[entity] || entity;
  });
}
