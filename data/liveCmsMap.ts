export const liveCmsMap: Record<string, string> = {
  'biz-kimiz': 'biz-kimiz',
  'bize-ulasin': 'bize-ulasin',
  'web-sitesi-uyelik-sozlesmesi': 'uyelik-sozlesmesi',
  'bilgi-toplumu-hizmetleri': 'bilgi-toplumu-hizmetleri',
  degerlerimiz: 'degerlerimiz',
  'entegre-yonetim-sistemi-politikasi': 'kalite-politikasi',
  'garanti-sartlari': 'garanti-kosullari',
  'teslimat-bilgileri': 'teslimat-bilgileri',
  'iade-politikasi': 'iade-politikasi',
  'odeme-secenekleri': 'odeme-secenekleri',
  'kisisel-verilerin-korunmasi': 'kvkk',
  'yasal-bildirimler': 'yasal-bildirimler',
  'cerez-politikasi': 'cerez-politikasi',
  'gizlilik-ve-guvenlik': 'gizlilik',
  'urun-geri-cagirma': 'urun-geri-cagirma',
  'Urun-Siralama-ve-Listeleme-Bilgilendirmesi': 'yasal-bildirimler',
  'urun-siralama-ve-listeleme-bilgilendirmesi': 'yasal-bildirimler',
}

export function resolveLiveCmsSlug(slug: string) {
  return liveCmsMap[slug] || liveCmsMap[slug.toLocaleLowerCase('tr-TR')] || slug
}
