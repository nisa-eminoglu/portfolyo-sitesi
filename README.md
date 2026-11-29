# Deniz Yıldız – Portfolyo Sitesi

> Web Programlama dersi (MBLP213) dönem sonu projesidir. Sitedeki kişi, projeler, sertifikalar ve blog yazıları **kurgusaldır**.

**Canlı site:** https://KULLANICI-ADI.github.io/portfolyo-sitesi/

## Amaç
Grafik/UI tasarımcı olan kurgusal bir kişi için hazırlanmış, çok sayfalı ve mobil uyumlu bir portfolyo sitesidir. Ziyaretçi tasarımcıyı tanıyabilir, projeleri kategoriye göre filtreleyip arayabilir ve iletişim formuyla mesaj bırakabilir.

## Sayfalar
| Sayfa | İçerik |
|---|---|
| `index.html` | Tanıtım ve öne çıkan işler |
| `projeler.html` | Proje listesi, kategori filtresi, arama ve detay penceresi |
| `hakkimda.html` | Kısa tanıtım, eğitim ve deneyim |
| `beceriler.html` | Araçlar ve yetkinlik seviyeleri |
| `sertifikalar.html` | Sertifika ve eğitim listesi |
| `blog.html` | Tasarım notları |
| `iletisim.html` | Doğrulamalı iletişim formu |

## Özellikler
- Semantik HTML5 (`header`, `nav`, `main`, `section`, `footer`, `dialog`)
- Harici `style.css`, CSS değişkenleri, Flexbox ve Grid, `@media` ile mobil uyum
- JavaScript: fonksiyonlar, diziler, nesneler, döngüler
- DOM ve olaylar: `click`, `input`, `submit` (filtre, arama, detay penceresi, mobil menü)
- Form doğrulaması: boş ve hatalı girişte hata mesajı
- `localStorage`: karanlık/aydınlık tema tercihi ve gönderilen mesajlar
- Erişilebilirlik: alt metinler, klavye ile gezinme, `aria-*` nitelikleri

## Kullanılan Teknolojiler
HTML5, CSS3, JavaScript (ES6), Git ve GitHub Pages. Yazı tipi: Poppins (Google Fonts).

## Klasör Yapısı
```
portfolyo-sitesi/
├── index.html, projeler.html, hakkimda.html, beceriler.html,
│   sertifikalar.html, blog.html, iletisim.html
├── css/style.css
├── js/        (main, anasayfa, projeler, beceriler, sertifikalar, blog, iletisim)
└── images/
```

## Çalıştırma
Klasörü VS Code ile açıp `index.html` dosyasına sağ tıklayarak **Open with Live Server** seçilir (veya `index.html` doğrudan tarayıcıda açılır).

## Ekran Görüntüleri
**Masaüstü (Ana sayfa)**

![Masaüstü görünümü](images/ekran-masaustu.png)

**Mobil (Projelerim)**

<img src="images/ekran-mobil.png" alt="Mobil görünüm" width="300">

## Kaynaklar ve Yapay Zekâ Kullanımı
- Kod (HTML, CSS, JavaScript) ve sitedeki SVG çizimleri, Claude (Anthropic) yapay zekâ asistanı ile birlikte hazırlanmıştır.
- Fotoğraflar [Unsplash](https://unsplash.com) lisansı kapsamındadır:
  Olena Bohovyk, Emily Bernal, Gustavo Boaron, 0x3d, Nik, Dalibor Janecek, Evgenia Krasnopolska, leosprspctive, Louis Hansel, Apex Virtual Education, CardMapr.nl, Matt Paul Catalano.
- "Aurora Marka Kimliği" görseli Google Gemini ile yapay zekâ tarafından üretilmiştir.
- Yazı tipi: Poppins (Google Fonts, SIL Open Font License).
