// beceriler.js – beceri verisi nesne dizisi olarak tutulur ve döngüyle listelenir
const beceriler = [
  { ad: "Figma", simge: "🧩", seviye: 95 },
  { ad: "Adobe Illustrator", simge: "✒️", seviye: 90 },
  { ad: "Adobe Photoshop", simge: "🖼️", seviye: 85 },
  { ad: "Tipografi ve Renk Kuramı", simge: "🔤", seviye: 88 },
  { ad: "Prototipleme", simge: "🖱️", seviye: 80 },
  { ad: "HTML ve CSS (temel)", simge: "💻", seviye: 65 }
];

const alan = document.getElementById("beceriKapsayici");

for (const b of beceriler) {
  const satir = document.createElement("div");
  satir.innerHTML =
    '<p class="skill-head"><span class="skill-icon" aria-hidden="true">' + b.simge + '</span><strong>' + b.ad + '</strong> – %' + b.seviye + '</p>' +
    '<div class="skill-bar" role="img" aria-label="' + b.ad + ' seviyesi yüzde ' + b.seviye + '"><span style="width:' + b.seviye + '%"></span></div>';
  alan.appendChild(satir);
}
