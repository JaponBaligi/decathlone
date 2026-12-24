# RAPOR — 210101037 Decathlon Türkiye Clone

## Amaç

`https://www.decathlon.com.tr` eğitim klonu. Nuxt 3 + Vue 3 + TypeScript strict + Pinia. Katalog Express JSON API’den gelir. Kullanıcı verisi Firebase Auth/Firestore içindir. Öğretim üyesi canlı varlık toplamayı serbest bıraktı; proje sunumdan sonra silinecektir.

## Teslim edilen yapı

| Kalem | Durum |
| --- | --- |
| Sayfalar | 43 Nuxt sayfası (404, canlı `/lp/i`, `/help/app/home`, `/r/...` dahil) |
| Layout | `default`, `auth`, `checkout`, `account` |
| Atom / molecule / organism | 17 / 17 / 43 |
| Store | auth, cart, favorites, catalog, ui, account |
| Composable | useApi, useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast, usePageSeo |
| Middleware | auth, guest, cart-not-empty |
| Express GET | 19 uç; ürün listesinde filtre, sıralama, sayfalama |
| Tipler | `types/index.ts` içinde 12’den fazla arayüz |
| Doğrulamalı form | giriş, kayıt, iletişim, adres, ödeme, profil, yorum |
| Katalog | 4196 ürün, 575 kategori, 122 marka, 182 spor |
| Görseller | Katalog görselleri `public/images/catalog/` altında; API yerel dosya varsa `/images/catalog/{id}.jpg` döner |

## Render

- SSR: `/`, PLP, PDP, `/r/**`, arama, mağaza, spor, fırsat, marka
- Prerender: `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade`, `/kullanim-kosullari`, `/sayfa/**`, `/lp/i/**`, `/help/app/home`
- CSR: `/sepet`, `/odeme`, `/giris`, `/kayit`, `/hesabim/**`, `/favoriler`

## SEO ve durumlar

Genel sayfalar title, description, Open Graph ve Twitter kartı üretir. Veri çeken görünümler yükleme, hata ve boş durum gösterir.

## Doğrulama

- `npm run typecheck` geçti
- `npm run build` geçti
- `npm run generate` geçti; 40 rota prerender edildi, `/help/app/home` ve `/lp/i/garanti-sartlari` doğru title üretti
- Hydration: ana sayfa `serverRendered: true`; terminalde hydration mismatch yok
- Tarayıcı: ana sayfa title/OG, PDP, boş arama, boş sepet, `/lp/i/garanti-sartlari`, `/help/app/home`, `/r/...` değerlendirme sayfası, `/brands` ve `/account` yönlendirmesi, 404
- Firebase: e-posta/şifre girişi çalıştı. Profil, sepet, favori, adres, sipariş ve yorum Firestore’a yazıldı ve sayfa yenilemesinden sonra durdu.
- Tablet: 768 ve 1024 genişlikte yatay taşma yok; 1100 px altında hamburger menü; 768’de 2 sütun PLP ve mobil filtre; 1024’te 3 sütun PLP, istiflenmiş filtre ve tek sütun hesap düzeni

## Bilinen sınırlar

1. Git geçmişinde 12 commit vardır. PDF 50+ commit ister. Commit geçmişi öğrenciye aittir.
2. Demo videosu, GitHub erişimi ve sözlü savunma öğrenciye aittir.
