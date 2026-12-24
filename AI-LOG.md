# AI-LOG — 210101037 Decathlon Clone

Bu günlük, ajanın proje kapanışında yaptığı işleri kaydeder.

## 1. Gereksinim taraması

PDF minima ve mevcut Vue/Vite + SQLite yığını karşılaştırıldı. Nuxt 3, TypeScript strict, Pinia, Express JSON API ve Firebase hedefi netleştirildi.

## 2. Katalog aktarımı

SQLite katalog JSON’a aktarıldı. `server-api/` altında json-server olmadan Express GET uçları kuruldu. Filtre, sıralama ve sayfalama ürün listesinde çalışıyor.

## 3. Nuxt iskeleti

Nuxt 3, `@pinia/nuxt`, layout’lar, middleware (`auth`, `guest`, `cart-not-empty`) ve `routeRules` (SSR / prerender / CSR) eklendi.

## 4. Atomic Design portu

Atom, molecule ve organism bileşenleri TypeScript’e taşındı. Overlay’ler `app.vue` içinde organism olarak bağlandı.

## 5. Firebase ve demo depo

Auth/Firestore eklentileri yazıldı. Anahtarlar boşken `demoDb` kullanılır. Bu yol Firebase teslim şartının yerine geçmez.

## 6. Canlı varlıklar

Ana sayfa ve katalog görselleri `public/images/` altına indirildi. API, dosya varsa yerel yolu döndürür.

## 7. Tip denetimi

`nuxt typecheck` hataları giderildi. Strict TypeScript açık bırakıldı.

## 8. Derleme

`nuxt build` ve `nuxt generate` çalıştırıldı. Generate sırasında katalog API’si `scripts/with-api.mjs` ile ayağa kalkar.

## 9. Tarayıcı doğrulaması

Ana sayfa, PLP, arama, mağaza, hesap, sipariş, adres modalı, giriş modalı, hızlı bakış, mobil menü, mobil filtre ve 404 akışları kontrol edildi.

## 10. Katman düzeltmeleri

`PromoBanner` organism klasörüne alındı. Ürün kartına hızlı bakış eklendi. Overlay `z-index` değerleri sabit header’ın üstüne çıkarıldı.

## 11. 404 durumu

Bilinmeyen rota artık HTTP 404 döner. Hata sayfası Pinia payload hatası üretmeyecek şekilde sadeleştirildi.

## 12. Eski yığın

SQLite dosyası ve kullanılmayan `client/` / `server/` klasörleri çalışma ağacından kaldırıldı. Katalog `server-api/data/` JSON dosyalarındadır.

## 13. Firestore kuralları

Kurallar yayınlandıktan sonra test hesabıyla profil, sepet, favori, adres, sipariş ve yorum yazıldı. Sayfa yenilemesinden sonra kayıtlar durdu. `firestore.rules` kullanıcıyı yalnızca kendi belgelerine bağlar.
