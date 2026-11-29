// iletisim.js – form doğrulama ve mesajı localStorage'a kaydetme

const form = document.getElementById("iletisimFormu");
const sonucAlani = document.getElementById("formSonuc");

// Alan kimlikleri ve doğrulama fonksiyonları (her biri hata metni döndürür, geçerliyse "")
const kurallar = {
  ad: function (deger) {
    if (deger === "") return "Lütfen adını ve soyadını yaz.";
    if (deger.length < 3) return "Ad soyad en az 3 karakter olmalı.";
    return "";
  },
  eposta: function (deger) {
    if (deger === "") return "Lütfen e-posta adresini yaz.";
    const desen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!desen.test(deger)) return "Geçerli bir e-posta gir (örn. ornek@mail.com).";
    return "";
  },
  konu: function (deger) {
    return deger === "" ? "Lütfen bir konu seç." : "";
  },
  mesaj: function (deger) {
    if (deger === "") return "Lütfen mesajını yaz.";
    if (deger.length < 10) return "Mesaj en az 10 karakter olmalı.";
    return "";
  }
};

// Tek bir alanı doğrula ve hatayı göster
function alanKontrol(id) {
  const alan = document.getElementById(id);
  const hata = kurallar[id](alan.value.trim());
  document.getElementById(id + "Hata").textContent = hata;
  alan.classList.toggle("invalid", hata !== "");
  return hata === "";
}

// Yazarken hatayı anında güncelle (input olayı)
for (const id in kurallar) {
  document.getElementById(id).addEventListener("input", function () { alanKontrol(id); });
}

// Kayıtlı mesaj sayısını oku
function kayitliMesajlar() {
  try { return JSON.parse(localStorage.getItem("mesajlar")) || []; } catch (e) { return []; }
}

// Gönderme (submit olayı)
form.addEventListener("submit", function (olay) {
  olay.preventDefault();                       // sayfanın yenilenmesini engelle
  sonucAlani.textContent = "";
  sonucAlani.className = "";

  let hepsiGecerli = true;
  for (const id in kurallar) {
    if (!alanKontrol(id)) hepsiGecerli = false;
  }
  if (!hepsiGecerli) {
    sonucAlani.textContent = "Lütfen işaretli alanları düzeltip tekrar dene.";
    return;
  }

  // Geçerliyse mesajı nesne olarak localStorage'a ekle
  const yeniMesaj = {
    ad: document.getElementById("ad").value.trim(),
    eposta: document.getElementById("eposta").value.trim(),
    konu: document.getElementById("konu").value,
    mesaj: document.getElementById("mesaj").value.trim(),
    tarih: new Date().toLocaleString("tr-TR")
  };
  const liste = kayitliMesajlar();
  liste.push(yeniMesaj);
  let kaydedildi = true;
  try { localStorage.setItem("mesajlar", JSON.stringify(liste)); } catch (e) { kaydedildi = false; }

  sonucAlani.className = "success";
  sonucAlani.textContent = "Teşekkürler " + yeniMesaj.ad + ", mesajın alındı!" +
    (kaydedildi ? " (Tarayıcıda kayıtlı mesaj sayısı: " + liste.length + ")" : "");
  form.reset();
});
