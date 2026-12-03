---
name: kontrol
description: Notlar uygulamasında yapılan bir değişikliği doğrular - JS sözdizimini denetler, uygulamayı tarayıcıda açar ve kullanıcıya Türkçe deneme adımları verir. Bir özellik ekledikten veya düzelttikten sonra kullan.
---

1. `node --check app.js` çalıştır. Hata varsa düzelt ve tekrar çalıştır.
2. `index.html`, `style.css`, `app.js` arasında tutarlılığı kontrol et: `app.js`'te `getElementById` ile aranan her kimlik `index.html`'de var mı; yeni CSS sınıfları gerçekten kullanılıyor mu.
3. Değişiklik notların veri yapısına dokunduysa: `localStorage`'daki eski notların ve eski JSON yedeklerin hâlâ okunabildiğinden emin ol.
4. `open index.html` ile uygulamayı aç.
5. Kullanıcıya Türkçe, numaralı kısa adımlarla neyi deneyeceğini söyle (hangi düğmeye basacak, ne görmeli). Kendin tarayıcıda tıklayamadıysan bunu açıkça belirt.
