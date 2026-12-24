# TalentDesk

Node.js 24.16 ve npm 11 ile geliştirme ortamı. Komutlar proje kökünden çalışır.

## Kurulum

- `npm ci --prefix frontend` Angular, Router, Bootstrap, RxJS, TypeScript ve derleme araçlarını frontend kilit dosyasından kurar. SCSS desteği Angular derleyicisinden gelir.
- `npm ci --prefix backend` Express, dotenv, PostgreSQL sürücüsü pg, Prisma istemcisi ve adaptörü ile TypeScript, tsx, tip tanımları ve Prisma CLI araçlarını kurar.
- İlk kurulumda kullanılan `npm install` bağımlılıkları package.json aralıklarından çözüp package-lock.json oluşturur. Tekrar kurulumda npm ci kilitli sürümleri kullanır ve ilgili node_modules klasörünü yeniler.
- PowerShell'de ilk yerel ayar için `Copy-Item backend/.env.example backend/.env` komutunu yalnızca .env yoksa çalıştır. DATABASE_URL içindeki yer tutucuları kendi PostgreSQL bilgilerinle değiştir. Bağlantı adresindeki özel karakterleri URL kodlamasıyla yaz. Yerel sunucu ve talentdesk veritabanı ayrıca sağlanır.

## Geliştirme

1. İlk terminalde `npm run dev --prefix backend` tsx ile API'yi izleme modunda başlatır.
2. İkinci terminalde `npm run dev --prefix frontend` Angular geliştirme sunucusunu başlatır.
3. http://localhost:4200 boş uygulama kabuğudur. http://localhost:4200/api/health isteği geliştirme proxy'si üzerinden http://127.0.0.1:3000/api/health adresine gider. Sağlık kontrolü yalnızca HTTP sunucusunu sınar.

## Yapılandırma

- Her iki package.json komutları ve bağımlılıkları, package-lock.json dosyaları tam sürümleri tanımlar.
- frontend/angular.json derleme, Bootstrap CSS, global SCSS ve geliştirme sunucusunu yapılandırır. frontend/proxy.conf.json API hedefini belirler. PORT değişirse hedefi de güncelle.
- frontend/tsconfig.json TypeScript ve Angular şablon kontrollerini etkinleştirir. src/main.ts uygulamayı başlatır. src/app.routes.ts henüz boştur.
- backend/tsconfig.json Node ESM için src altındaki TypeScript dosyalarını dist altına derler.
- backend/.env.example PORT ve DATABASE_URL için örnektir. dotenv yerel .env dosyasını yükler. PORT varsayılanı 3000'dir.
- backend/prisma.config.ts şema yolunu ve bağlantı adresini belirler. backend/prisma/schema.prisma PostgreSQL sağlayıcısını ve istemci çıktı dizinini tanımlar. Henüz model yoktur.
- Kök .gitignore gizli ayarları, bağımlılıkları ve derleme çıktılarını dışlar. backend/.gitignore üretilen Prisma istemcisini dışlar.

## Kontroller

- `npm run build --prefix frontend` Angular üretim derlemesini oluşturur.
- `npm run build --prefix backend` API'yi derler. `npm start --prefix backend` derlenmiş API'yi çalıştırır.
- `npm run db:validate --prefix backend` Prisma şemasını denetler. Veritabanına bağlanmaz.
