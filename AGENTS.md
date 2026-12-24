# AGENTS.md

## Yığın

Nuxt 3, Vue 3, TypeScript strict, Pinia, Express JSON API (`server-api/`), Firebase Auth/Firestore, Atomic Design.

Hedef site: Decathlon Türkiye (`https://www.decathlon.com.tr`). Öğrenci no: 210101037.

Öğretim üyesi canlı siteden logo, görsel, metin ve katalog toplamayı bu eğitim projesinde serbest bıraktı. Proje sunumdan sonra silinecektir. Canlı varlıklar `public/images/` altında yerel kopya olarak tutulur. HTML veya Cloudflare challenge dosyası görsel olarak kaydedilmez.

## Kurallar

- Bileşenler `<script setup lang="ts">` ile yazılır. Options API kullanılmaz.
- Açık `any` yasaktır. Tipler `types/` altındadır.
- Atom store veya API çağırmaz.
- Molecule yalnızca prop/emit kullanır; Pinia ve API kullanmaz.
- Organism composable veya store kullanabilir.
- Layout veri çekmez; yerleşim ve slot sağlar.
- Page `useAsyncData` / `useFetch` ile veri çeker.
- Katalog verisi Express JSON API'den gelir. json-server kullanılmaz.
- Kullanıcıya özel veri Firebase'dedir: users, carts, favorites, addresses, orders, reviews.
- Pinia bu Firebase verisinin istemci kopyasıdır.
- Firebase anahtarları boşsa yerel demo depo kullanılır; bu yol teslimdeki Firebase şartının yerine geçmez.
- Gizli anahtarlar `.env` içindedir; repoya ve ajan bağlamına konmaz.
- SSR sayfalarında `window` / `localStorage` kullanılmaz. Çerez/onay organism'i yalnızca istemcide çalışır.
- Klon bağlantıları iç rotada kalır. Çekirdek akışlar canlı Decathlon URL'lerine gitmez.
- Gerçek ödeme, kargo ve stok simüle edilir.

## Yapılmaması gerekenler

- json-server kullanmak
- SQLite veya PostgreSQL'i katalog ya da kullanıcı deposu olarak bırakmak
- Pazarama klonunu bu repoya kopyalamak
- Molecule içinden Pinia çağırmak
- `.env` dosyasını commit etmek
- Demo videosu çekmek, depoyu push etmek, öğretim üyesine GitHub erişimi vermek, sözlü savunma yapmak
