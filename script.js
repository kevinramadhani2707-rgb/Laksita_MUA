
// Nomor WhatsApp MUA Laksita
const nomorWhatsApp = "62882008444473";

// Mengatur menu navigasi
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Menutup menu setelah salah satu menu diklik
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
  new Date().getFullYear();

// Mengatur formulir booking WhatsApp
document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Mengambil data dari formulir
  const nama = document.getElementById("name").value.trim();
  const layanan = document.getElementById("service").value;
  const tanggal = document.getElementById("date").value || "Belum ditentukan";
  const catatan = document.getElementById("message").value.trim() || "-";

  // Membuat pesan booking
  const pesan = `Halo MUA Laksita, saya ingin konsultasi/booking makeup.

Nama: ${nama}
Layanan: ${layanan}
Tanggal acara: ${tanggal}
Catatan: ${catatan}

Terima kasih.`;

  // Mengubah pesan menjadi format URL
  const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

  // Membuka WhatsApp
  window.open(url, "_blank");
});
