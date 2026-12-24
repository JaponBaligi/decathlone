# Decathlon Türkiye Clone — 210101037

Eğitim amaçlı ön yüz klonu. Hedef site: [https://www.decathlon.com.tr](https://www.decathlon.com.tr).

Decathlon Türkiye seçildi çünkü katalog, sepet, üyelik, mağaza ve içerik sayfaları bir e-ticaret ödevinin tüm akışlarını kapsar. Öğretim üyesi canlı siteden logo, görsel, metin ve katalog toplamayı bu proje için serbest bıraktı. Proje sunumdan sonra silinecektir.

## Yığın

- **İstemci:** Nuxt 3, Vue 3, TypeScript strict, Pinia, Atomic Design
- **Katalog API:** Express + yerel JSON (`server-api/`)
- **Kullanıcı verisi:** Firebase Auth (e-posta/şifre) + Firestore (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`)
- Pinia, Firebase verisinin istemci kopyasıdır

## Kurulum

```bash
npm install
copy .env.example .env
npm run dev
```

- Uygulama: http://127.0.0.1:3000
- API: http://localhost:3001

Yerel `.env` dosyasına Firebase web anahtarları yazılır. Bu dosya commit edilmez. Authentication altında e-posta/şifre açık olmalıdır. Firestore oluşturulmalı ve `firestore.rules` yayınlanmalıdır.

Anahtarlar boşsa uygulama yerel demo depoyu kullanır. Demo hesap: `demo@decathlon.local` / `demo1234`. Bu yol teslimdeki Firebase şartının yerine geçmez.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | API + Nuxt |
| `npm run api` | Yalnızca katalog API |
| `npm run typecheck` | `nuxt typecheck` |
| `npm run build` | Üretim derlemesi (API’yi geçici başlatır) |
| `npm run generate` | Statik üretim (API’yi geçici başlatır) |

## Klasör ağacı

```
210101037_decathlon_clone/
├── assets/css/tokens.css
├── components/atoms|molecules|organisms
├── composables/
├── data/                 # menü, koleksiyon, fırsat, canlı CMS eşlemesi
├── layouts/              # default, auth, checkout, account
├── middleware/           # auth, guest, cart-not-empty
├── pages/
├── plugins/
├── public/images|fonts
├── scripts/
├── server-api/           # Express JSON katalog
├── stores/
├── types/
├── utils/
├── firestore.rules
├── nuxt.config.ts
├── README.md
├── RAPOR.md
└── AI-LOG.md
```

## Mimari

- Atom: store veya API çağırmaz
- Molecule: yalnızca prop/emit
- Organism: composable veya store kullanabilir
- Layout: veri çekmez
- Page: `useAsyncData` / `useFetch`
- Genel sayfalar `usePageSeo` ile title, description ve Open Graph üretir

Katalog: 4196 ürün, 575 kategori, 122 marka, 182 spor. Ürün görselleri `public/images/catalog/` altındadır.

Bileşen sayıları: 17 atom, 17 molecule, 43 organism. Store: auth, cart, favorites, catalog, ui, account. Composable: `useApi`, `useAuth`, `useCart`, `useProducts`, `useDebounce`, `useFormValidation`, `useToast`, `usePageSeo`.

## Sayfalar

| Rota | İçerik |
| --- | --- |
| `/` | Ana sayfa |
| `/tum-urunler` | Tüm ürünler |
| `/tum-urunler/:slug` | Koleksiyon PLP |
| `/kategori/:slug` | Kategori PLP |
| `/spor/:slug` | Spor PLP |
| `/ekipmanlar/:slug` | Ekipman PLP |
| `/tum-sporlar` | Spor dizini |
| `/tum-sporlar/:slug...` | İç içe spor PLP |
| `/arama` | Arama |
| `/p/:slug` | Ürün detay |
| `/r/:slug...` | Ürün değerlendirmeleri (canlı `/r/{slug}/...`) |
| `/deals` | Fırsatlar |
| `/deals/:slug` | Fırsat alt sayfası |
| `/markalar` | Marka listesi |
| `/marka/:slug` | Marka PLP |
| `/brands` | `/markalar` yönlendirmesi |
| `/magazalar` | Mağaza listesi |
| `/magaza/:slug` | Mağaza detayı |
| `/store-locator` | `/magazalar` yönlendirmesi |
| `/kampanya/:slug` | Kampanya |
| `/hakkimizda` | Hakkımızda |
| `/sss` | SSS |
| `/iletisim` | İletişim formu |
| `/gizlilik` | Gizlilik |
| `/iade` | İade |
| `/kullanim-kosullari` | Kullanım koşulları |
| `/sayfa/:slug` | CMS sayfası |
| `/lp/i/:slug` | Canlı CMS yolu eşlemesi |
| `/help/app/home` | Yardım merkezi |
| `/sepet` | Sepet |
| `/checkout/cart` | `/sepet` yönlendirmesi |
| `/odeme` | Ödeme |
| `/siparis/:orderNumber` | Sipariş onayı |
| `/giris` `/kayit` `/sifremi-unuttum` | Kimlik |
| `/favoriler` | Favoriler |
| `/hesabim` | Profil |
| `/account` | `/hesabim` yönlendirmesi |
| `/hesabim/siparisler` | Sipariş listesi |
| `/hesabim/siparisler/:orderNumber` | Sipariş detayı |
| `/hesabim/adresler` | Adresler |
| `/hesabim/favoriler` | Hesap favorileri |
| `/hesabim/yorumlar` | Hesap yorumları |
| `/*` | 404 |

Pencereler: mini sepet, mobil menü, mobil filtre, adres modalı, giriş modalı, hızlı bakış, toast, çerez bandı.

## Route kuralları

| Mod | Rotalar | Gerekçe |
| --- | --- | --- |
| SSR | `/`, PLP, PDP, `/r/**`, arama, mağaza, spor, fırsat, marka | SEO ve ilk yüklemede güncel katalog gerekir |
| SSG / prerender | `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade`, `/kullanim-kosullari`, `/sayfa/**`, `/lp/i/**`, `/help/app/home` | İçerik nadiren değişir; `nuxt generate` HTML üretir |
| CSR | `/sepet`, `/odeme`, `/siparis/**`, `/giris`, `/kayit`, `/sifremi-unuttum`, `/hesabim/**`, `/favoriler` | Kullanıcıya özel veri; SEO gerekmez |

## Notlar

- Ödeme, kargo ve stok simüle edilir
- Klon içi bağlantılar iç rotada kalır
- json-server, SQLite ve PostgreSQL katalog/kullanıcı deposu olarak kullanılmaz

## Bilinen eksikler

1. Git geçmişinde 12 commit vardır. PDF 50+ commit ister.
2. Demo videosu, GitHub erişimi ve sözlü savunma öğrenciye aittir.
