// === MÜZİK ===
const music = document.getElementById("bgMusic");
const toggleBtn = document.getElementById("musicToggle");
const gotoPano = document.getElementById("gotoPano");

// Müzik başlat / durdur
if (toggleBtn && music) {
  toggleBtn.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(()=>{});
      localStorage.setItem("muzikAcik", "true");
      toggleBtn.textContent = "⏸️ Müziği Kapat";
    } else {
      music.pause();
      localStorage.setItem("muzikAcik", "false");
      toggleBtn.textContent = "🎶 Müziği Aç / Kapat";
    }
  });
}

// Sayfa yüklenince durumu hatırla
window.addEventListener("load", () => {
  if (music && localStorage.getItem("muzikAcik") === "true") {
    music.play().catch(()=>{});
    if (toggleBtn) toggleBtn.textContent = "⏸️ Müziği Kapat";
  }
});

// Panoya git (index'te)
if (gotoPano) {
  gotoPano.addEventListener("click", () => {
    window.location.href = "pano.html";
  });
}

// === PANO ===
const pano = document.getElementById("pano");
const dropZone = document.getElementById("dropZone");
const addImageBtn = document.getElementById("addImageBtn");
const fileInput = document.getElementById("fileInput");
const saveBtn = document.getElementById("saveBtn");
const homeBtn = document.getElementById("homeBtn");

// Müzik pano sayfasında da devam etsin
if (music && localStorage.getItem("muzikAcik") === "true") {
  music.play().catch(()=>{});
}

// Resim ekleme
if (addImageBtn && fileInput && pano) {
  addImageBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    for (let file of e.target.files) {
      if (!file.type.startsWith("image/")) continue;
      const reader = new FileReader();
      reader.onload = (ev) => addImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  });
}

// Sürükle bırak
if (pano && dropZone) {
  pano.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.display = "block";
  });
  pano.addEventListener("dragleave", () => dropZone.style.display = "none");
  pano.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.style.display = "none";
    for (let file of e.dataTransfer.files) {
      if (!file.type.startsWith("image/")) continue;
      const reader = new FileReader();
      reader.onload = (ev) => addImage(ev.target.result);
      reader.readAsDataURL(file);
    }
  });
}

// Resmi panoya ekle
function addImage(src) {
  const img = document.createElement("img");
  img.src = src;
  img.className = "pano-resim";
  img.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    img.remove();
    saveImages();
  });
  pano.appendChild(img);
  saveImages();
}

// Kaydetme
function saveImages() {
  const all = [...pano.querySelectorAll(".pano-resim")].map(i => i.src);
  localStorage.setItem("panoResimleri", JSON.stringify(all));
}

// Kaydet butonu
if (saveBtn) {
  saveBtn.addEventListener("click", saveImages);
}

// Kaydedilen resimleri getir
window.addEventListener("load", () => {
  if (!pano) return;
  const kayitli = JSON.parse(localStorage.getItem("panoResimleri") || "[]");
  kayitli.forEach(src => addImage(src));
});

// Ana menüye dön
if (homeBtn) {
  homeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });
}
