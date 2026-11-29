// sertifikalar.js – sertifika nesne dizisi listelenir (hepsi kurgusaldır)
const sertifikalar = [
  { ad: "UI/UX Tasarım Temelleri", kurum: "Örnek Online Akademi", yil: 2023 },
  { ad: "Figma ile Prototipleme", kurum: "Örnek Tasarım Okulu", yil: 2024 },
  { ad: "Marka Kimliği Tasarımı", kurum: "Örnek Online Akademi", yil: 2024 },
  { ad: "Erişilebilir Web Tasarımı", kurum: "Örnek Web Kursu", yil: 2025 }
];

// Yıla göre renkli bir rozet (SVG) üretir
function rozet(yil) {
  return '<svg class="rozet" viewBox="0 0 60 60" role="img" aria-label="Sertifika rozeti">' +
    '<circle cx="30" cy="26" r="20" fill="#0f766e"/><circle cx="30" cy="26" r="14" fill="none" stroke="#fff" stroke-width="2"/>' +
    '<path d="M22 26 l6 6 l11 -12" fill="none" stroke="#fb923c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M18 42 l-4 16 l10 -6 l6 6 l0 -14z M42 42 l4 16 l-10 -6 l-6 6 l0 -14z" fill="#14b8a6"/></svg>';
}

const liste = document.getElementById("sertifikaKapsayici");

for (const s of sertifikalar) {
  const oge = document.createElement("li");
  oge.innerHTML = rozet(s.yil) + '<div><strong>' + s.ad + '</strong><br>' + s.kurum + ' · ' + s.yil + '</div>';
  liste.appendChild(oge);
}
