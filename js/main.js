// main.js – tüm sayfalarda çalışır: mobil menü + karanlık/aydınlık tema

const menuBtn = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
const themeBtn = document.getElementById("themeToggle");

// Mobil menüyü aç/kapat
menuBtn.addEventListener("click", function () {
  const acik = navList.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", acik);
});

// Temayı uygula ve düğme simgesini güncelle
function temaUygula(tema) {
  document.documentElement.setAttribute("data-theme", tema);
  themeBtn.textContent = tema === "dark" ? "☀️" : "🌙";
}

// Kayıtlı temayı yükle (localStorage kullanılamazsa aydınlık tema)
let kayitliTema = "light";
try { kayitliTema = localStorage.getItem("tema") || "light"; } catch (e) {}
temaUygula(kayitliTema);

// Düğmeye tıklanınca temayı değiştir ve kaydet
themeBtn.addEventListener("click", function () {
  const yeni = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  temaUygula(yeni);
  try { localStorage.setItem("tema", yeni); } catch (e) {}
});
