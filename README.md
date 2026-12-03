# Notlarım

Tarayıcıda çalışan, sade bir not alma uygulaması.

**Dene:** https://suleymankas.github.io/ProjectNotes/

## Özellikler

- Not ekleme, düzenleme ve silme. Yazdıkça otomatik kaydedilir.
- Notları başa sabitleme (📌).
- Başlık ve içerikte arama.
- Notları JSON dosyası olarak yedekleme ve yedekten geri yükleme.
- Sistem ayarına göre açık veya koyu tema.

## Kullanım

Kurulum gerekmez. Yukarıdaki linki açın ya da depoyu indirip `index.html` dosyasına çift tıklayın.

## Notlar nerede saklanıyor?

Notlar yalnızca sizin tarayıcınızda (`localStorage`) saklanır, hiçbir sunucuya gönderilmez. Bu yüzden:

- Başka bir tarayıcıda veya cihazda notlarınız görünmez.
- Tarayıcı verilerini silerseniz notlar da silinir. Düzenli olarak **Yedek al** düğmesiyle yedek almanız önerilir.

## Teknik

Düz HTML, CSS ve JavaScript (`index.html`, `style.css`, `app.js`). Framework, derleme adımı veya bağımlılık yoktur.
