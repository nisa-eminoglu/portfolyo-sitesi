// blog.js – blog yazıları nesne dizisinden kartlara dönüştürülür
const yazilar = [
  { kapak: "palet", baslik: "Renk paleti seçerken 3 kural", tarih: "12 Eylül 2026", ozet: "Ana, ikincil ve vurgu rengini dengeli kullanmak okunabilirliği artırır." },
  { kapak: "mobil", baslik: "Mobil önce tasarım neden önemli?", tarih: "28 Ekim 2026", ozet: "Küçük ekrandan başlamak gereksiz öğeleri ayıklamanı sağlar." },
  { kapak: "kontrast", baslik: "Kontrast ve erişilebilirlik", tarih: "10 Kasım 2026", ozet: "Yazı ile arka plan arasındaki fark herkes için okunabilirliği belirler." }
];

// Yazı türüne göre kapak fotoğrafı ve alt metni
const kapaklar = {
  palet: { yol: "images/blog-renk.jpg", alt: "Ahşap masada açılmış renk örnek yelpazesi" },
  mobil: { yol: "images/blog-mobil.jpg", alt: "Yeşil zeminde duran telefon" },
  kontrast: { yol: "images/blog-kontrast.jpg", alt: "Siyah zeminde beyaz sayfada siyah ve kırmızı yazılar" }
};

const alanBlog = document.getElementById("blogKapsayici");

for (const y of yazilar) {
  const kart = document.createElement("article");
  kart.className = "card";
  kart.innerHTML = '<div class="blog-kapak">' + '<img src="' + kapaklar[y.kapak].yol + '" alt="' + kapaklar[y.kapak].alt + '" loading="lazy">' + '</div><span class="tag">' + y.tarih + '</span><h3>' + y.baslik + '</h3><p>' + y.ozet + '</p>';
  alanBlog.appendChild(kart);
}
