// projeler.js – projeleri dizi + nesne olarak tutar, listeler, filtreler ve arar

// Her proje bir nesnedir; hepsi bir dizinin içinde durur.
const projeler = [
  { baslik: "Fitlife Mobil Uygulaması", kategori: "Mobil Uygulama", aciklama: "Günlük antrenman takibi için sade bir arayüz.", gorsel: "images/proje-fitlife.jpg", altmetin: "Telefonda antrenman uygulaması ekranı ve 10 kg ağırlık plakası", araclar: "Figma, Kâğıt taslak", surec: ["Kullanıcı anketi: Hedef kitle günlük antrenmanı neden bıraktığını yazdı.", "Kâğıt üzerinde 3 ekran taslağı çizildi.", "Figma'da tasarım sistemi (renk, buton, kart) kuruldu.", "Tıklanabilir prototip arkadaşlarla test edildi."] },
  { baslik: "Kitap Kulübü Uygulaması", kategori: "Mobil Uygulama", aciklama: "Okuma listeleri ve grup tartışmaları ekranları.", gorsel: "images/proje-kitap.jpg", altmetin: "Lambanın yanında yerde oturup kitap okuyan kişi", araclar: "Figma, FigJam", surec: ["Rakip uygulamalar incelendi.", "Kullanıcı yolculuğu haritası çıkarıldı.", "Ana ekran ve liste ekranları Figma'da tasarlandı.", "Koyu tema versiyonu eklendi."] },
  { baslik: "Seyahat Planlayıcı", kategori: "Mobil Uygulama", aciklama: "Rota ve bütçe planlama prototipi.", gorsel: "images/proje-seyahat.jpg", altmetin: "Harita, laptop, kamera ve defterle seyahat planı yapan kişi", araclar: "Figma, Illustrator", surec: ["Seyahat planlarken yaşanan sorunlar listelendi.", "Rota ve bütçe akışı çizildi.", "Harita ekranı için renk ve ikon seti seçildi.", "Prototip kullanıcı testine sokuldu."] },
  { baslik: "Yerel Kafe Web Sitesi", kategori: "Web Arayüzü", aciklama: "Menü ve rezervasyon sayfaları tasarımı.", gorsel: "images/proje-kafe.jpg", altmetin: "Yeşil duvarlı, ahşap masalı kafe iç mekânı", araclar: "Figma, Photoshop", surec: ["Kafe sahibiyle ihtiyaç görüşmesi yapıldı (kurgusal).", "Site haritası ve telefon taslağı hazırlandı.", "Menü ve rezervasyon sayfaları tasarlandı.", "Masaüstü ve mobil sürümler karşılaştırıldı."] },
  { baslik: "Yönetim Paneli Arayüzü", kategori: "Web Arayüzü", aciklama: "Grafikler ve tablolarla dashboard tasarımı.", gorsel: "images/proje-panel.jpg", altmetin: "Laptop ekranında grafikli yönetim paneli", araclar: "Figma", surec: ["Hangi verinin önemli olduğu belirlendi.", "Grafik türleri seçildi (çizgi, çubuk, halka).", "12 sütunlu ızgara düzeni kuruldu.", "Renk körü kullanıcılar için kontrast kontrol edildi."] },
  { baslik: "Online Mağaza Tasarımı", kategori: "Web Arayüzü", aciklama: "Ürün listeleme ve sepet akışı.", gorsel: "images/proje-magaza.jpg", altmetin: "Telefonda alışveriş uygulaması ekranı", araclar: "Figma, Photoshop", surec: ["Sepet terk oranını düşürmek için akış sadeleştirildi.", "Ürün kartı varyasyonları denendi.", "Ödeme adımı 3 ekrana indirildi.", "Mobil sepet düğmesi sabitlendi."] },
  { baslik: "Aurora Marka Kimliği", kategori: "Marka Kimliği", aciklama: "Logo, renk paleti ve tipografi rehberi.", gorsel: "images/proje-aurora.jpg", altmetin: "Aurora marka kimliği: kartvizit, çanta, defter ve renk paleti (yapay zekâ ile üretilmiş görsel)", araclar: "Illustrator, Photoshop", surec: ["Marka hikâyesi ve değerleri yazıldı.", "Logo için 20 eskiz çizildi, 3'ü seçildi.", "Renk paleti ve yazı tipi eşleşmesi belirlendi.", "Marka rehberi PDF olarak hazırlandı."] },
  { baslik: "Mavi Dalga Logo Seti", kategori: "Marka Kimliği", aciklama: "Küçük bir stüdyo için logo ve ikon seti.", gorsel: "images/proje-dalga.jpg", altmetin: "Büyük bir okyanus dalgası", araclar: "Illustrator", surec: ["Stüdyonun isteği ve hedef kitlesi anlaşıldı.", "Dalga motifi üzerinde eskizler yapıldı.", "Logo, ikon ve favicon boyutları hazırlandı.", "Açık ve koyu zemin denemeleri yapıldı."] }
];

const kapsayici = document.getElementById("projeKartlari");
const butonAlani = document.getElementById("filtreButonlari");
const aramaKutusu = document.getElementById("aramaKutusu");
const sonucSayisi = document.getElementById("sonucSayisi");
const bosMesaj = document.getElementById("bosMesaj");

let seciliKategori = "Tümü";   // şu an aktif filtre

// Dizideki kategorileri tekrarsız alıp "Tümü" ile başa ekle
function kategorileriBul() {
  const liste = ["Tümü"];
  for (const p of projeler) {
    if (!liste.includes(p.kategori)) liste.push(p.kategori);
  }
  return liste;
}

// Filtre butonlarını oluştur
function butonlariOlustur() {
  for (const kategori of kategorileriBul()) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = kategori;
    if (kategori === seciliKategori) btn.classList.add("active");
    btn.addEventListener("click", function () {      // click olayı
      seciliKategori = kategori;
      for (const b of butonAlani.children) b.classList.remove("active");
      btn.classList.add("active");
      listele();
    });
    butonAlani.appendChild(btn);
  }
}

// Kartları ekrana yaz (kategori + arama metnine göre)
function listele() {
  const aranan = aramaKutusu.value.trim().toLowerCase();
  const sonuc = projeler.filter(function (p) {
    const kategoriUygun = seciliKategori === "Tümü" || p.kategori === seciliKategori;
    const aramaUygun = p.baslik.toLowerCase().includes(aranan) ||
                       p.aciklama.toLowerCase().includes(aranan) ||
                       p.kategori.toLowerCase().includes(aranan);
    return kategoriUygun && aramaUygun;
  });

  kapsayici.innerHTML = "";
  for (const p of sonuc) {
    const kart = document.createElement("article");
    kart.className = "card project-card";
    kart.innerHTML =
      '<img class="cover" src="' + p.gorsel + '" alt="' + p.altmetin + '" loading="lazy">' +
      '<span class="tag">' + p.kategori + '</span>' +
      '<h3>' + p.baslik + '</h3>' +
      '<p>' + p.aciklama + '</p>' +
      '<button type="button" class="btn btn-small detay-btn">Detayı gör</button>';
    kart.querySelector(".detay-btn").addEventListener("click", function () {   // click olayı
      detayAc(p);
    });
    kapsayici.appendChild(kart);
  }

  sonucSayisi.textContent = sonuc.length + " proje gösteriliyor.";
  bosMesaj.hidden = sonuc.length !== 0;
}

aramaKutusu.addEventListener("input", listele);      // input olayı

butonlariOlustur();
listele();

// ---------- Proje detay penceresi (modal) ----------
const pencere = document.getElementById("projeDetay");
const detayIcerik = document.getElementById("detayIcerik");

// Seçilen projenin bilgilerini pencereye yazar ve açar
function detayAc(p) {
  let surecHtml = "";
  for (const adim of p.surec) {           // dizi üzerinde döngü
    surecHtml += "<li>" + adim + "</li>";
  }
  detayIcerik.innerHTML =
    '<div class="modal-gorsel"><img src="' + p.gorsel + '" alt="' + p.altmetin + '"></div>' +
    '<span class="tag">' + p.kategori + '</span>' +
    '<h2 id="detayBaslik">' + p.baslik + '</h2>' +
    '<p>' + p.aciklama + '</p>' +
    '<h3>Nasıl yapıldı?</h3><ol class="surec">' + surecHtml + '</ol>' +
    '<p><strong>Kullanılan araçlar:</strong> ' + p.araclar + '</p>';
  pencere.showModal();                    // pencereyi aç
}

document.getElementById("detayKapat").addEventListener("click", function () { pencere.close(); });
// Pencerenin dışındaki karartıya tıklayınca da kapat
pencere.addEventListener("click", function (olay) {
  if (olay.target === pencere) pencere.close();
});
