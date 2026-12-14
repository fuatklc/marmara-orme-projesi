# Proje raporu eki — güncel sürüm

Bu ek, klasördeki önceki Word raporuna eklenmek üzere hazırlanmıştır. Güncel kodla gelen rubrik iyileştirmeleri:

- Katalog verileri artık `data/kumaslar.json` içindedir ve `script.js` içindeki `kataloguYukle()` fonksiyonu Fetch API ile yükler.
- Katalog kartları ve teknik karşılaştırma tablosu aynı JSON verisinden oluşturulur.
- Sepet verisi `JSON.stringify` / `JSON.parse` ile `localStorage` içinde saklanır.
- Üç HTML sayfasında da sayfa başlığı ve meta açıklaması bulunur; ana içerik atlama bağlantısı ve gezinme etiketi eklenmiştir.
- Katalog tablosu başlık hücreleri, caption ve mobil yatay kaydırma ile hazırlanmıştır.
- Formdaki hata ve başarı mesajları `aria-live` ile duyurulur; girişlere etiket ve gerekli alan kontrolleri eklenmiştir.
- Ana sayfaya kontrolleri görünen WAV ses oynatıcı eklenmiştir.
- Güncel çalıştırma ve sunum yönergeleri `README.md` ile `SUNUM_NOTLARI.md` içindedir.

**Çalıştırma notu:** Fetch API nedeniyle projeyi `file://` adresinden açma. VS Code Live Server veya HTTP sunucusu kullan.

**Git notu:** Bu klasöre Git geçmişi eklenmedi. Git kurulu bilgisayarda repo başlatma, commit ve GitHub'a gönderme adımları `README.md` içindedir.
