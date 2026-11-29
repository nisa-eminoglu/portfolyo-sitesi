// anasayfa.js – "Öne çıkan işler" galerisi (nesne dizisi + döngü)
const ozetler = [
  { baslik: "Fitlife Mobil Uygulaması", etiket: "Mobil Uygulama", gorsel: "images/proje-fitlife.jpg", altmetin: "Telefonda antrenman uygulaması ekranı" },
  { baslik: "Aurora Marka Kimliği", etiket: "Marka Kimliği", gorsel: "images/proje-aurora.jpg", altmetin: "Aurora marka kimliği çalışması" },
  { baslik: "Yönetim Paneli Arayüzü", etiket: "Web Arayüzü", gorsel: "images/proje-panel.jpg", altmetin: "Laptop ekranında grafikli yönetim paneli" }
];

const galeri = document.getElementById("galeri");

for (const o of ozetler) {
  const baglanti = document.createElement("a");
  baglanti.href = "projeler.html";
  baglanti.className = "gallery-item";
  baglanti.innerHTML = '<img src="' + o.gorsel + '" alt="' + o.altmetin + '" loading="lazy">' +
                       '<span class="gallery-text"><strong>' + o.baslik + '</strong><br>' + o.etiket + '</span>';
  galeri.appendChild(baglanti);
}
