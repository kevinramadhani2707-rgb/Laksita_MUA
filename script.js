
// Nomor WhatsApp MUA Laksita
const nomorWhatsApp = "62882008444473";

// Mengatur menu navigasi
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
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
}

// Menampilkan tahun secara otomatis di footer
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Mengatur tombol Booking Sekarang
const tombolBooking = document.getElementById("bookingButton");

if (tombolBooking) {
  tombolBooking.addEventListener("click", (event) => {
    event.preventDefault();

    const pesan =
      "Halo MUA Laksita, saya ingin konsultasi dan booking makeup. Terima kasih.";

    const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesan)}`;

    window.open(url, "_blank");
  });
}
