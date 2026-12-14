# Marmara Örme — üniversite projesi

Üç sayfalı örme kumaş tanıtım sitesi: ana sayfa, dinamik katalog ve doğrulamalı iletişim formu.

## Rubrikte gösterilecek özellikler

- HTML5 semantik yapısı: `header`, `nav`, `main`, `section`, `article`, `form`, `table`, `footer`; üç ayrı sayfa ve sayfa içi bağlantılar.
- CSS: ortak `style.css`, Grid/Flexbox yerleşimleri, renk/boşluk sistemi, mobil kırılımlar, klavye odağı ve yatay kaydırılabilen teknik tablo.
- JavaScript: katalog yükleme ve filtreleme, kart ekleme/çıkarma, metraj formülü, form doğrulama ve mobil menü.
- Fetch API: `script.js`, ürün verisini `data/kumaslar.json` dosyasından alır.
- JSON ve localStorage: katalog JSON biçimindedir; seçilen kumaş kodları tarayıcıda JSON olarak saklanır ve sayfalar arasında korunur.
- Erişilebilirlik: görsel alt metinleri, form etiketleri, klavye ile görünür odak, atlama bağlantısı ve canlı durum bildirimleri.
- Multimedya: üretim SVG görseli ve oynatılabilir WAV tanıtım kaydı.

## Çalıştırma

Fetch API, tarayıcı güvenliği nedeniyle `index.html` dosyasına çift tıklayarak açıldığında yerel JSON dosyasını yükleyemez. Projeyi bir HTTP sunucusuyla aç:

1. Klasörü VS Code'da aç.
2. Live Server eklentisi kuruluysa `index.html` dosyasına sağ tıkla ve **Open with Live Server** seç.
3. Alternatif: terminalde bu klasörde `py -m http.server 8000` çalıştır, ardından `http://localhost:8000` adresini aç.

## Demo sırasında anlat

- Filtre düğmesine basınca `data-kategori` değeriyle ürün listesi daralır.
- `kataloguYukle()` Fetch API ile JSON'u alır; başarılı olunca aynı veri kart ve tabloyu üretir.
- Sepete ekleme, diziye ürün kodu ekler; `JSON.stringify` + `localStorage.setItem` ile kalıcılaştırır. Diğer sayfada `JSON.parse` ile okunur.
- Metraj formülü: `(kg × 1000) / (gramaj × en_metre)`. Girdiler değiştikçe `input` olayıyla hesap yeniden yapılır.
- Form, ad-soyad, telefon, e-posta ve onay kutusunu kontrol eder; uygun değilse erişilebilir uyarı gösterir. Geçerli olunca alanları doldurulmuş bir e-posta taslağı açar.

## Git ve GitHub

Kaynak kodunun public GitHub deposu: https://github.com/fuatklc/marmara-orme-projesi

Projeyi bilgisayarına almak için:

```powershell
git clone https://github.com/fuatklc/marmara-orme-projesi.git
```

Yaptığın değişiklikleri GitHub'a göndermek için proje klasöründe `git add .`, `git commit -m "Açıklayıcı değişiklik mesajı"` ve `git push` komutlarını kullan.
## Proje verileri

Bu proje eğitim amaçlı bir örnektir. Firma adı, iletişim adresi, ürün teknik değerleri ve süreç açıklamalarını kendi projenin gerçek bilgilerine göre düzenle. Form verileri bir sunucuya gönderilmez; e-posta uygulamasında taslak açılır.


## Ekran kaydı

Ekran Kaydı klasöründeki sunum videosu da proje dosyalarıyla birlikte depoda bulunur.

