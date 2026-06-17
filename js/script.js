// ==========================================
// FORM FEEDBACK & TESTIMONI
// ==========================================
window.submitFeedback = () => {
  const isAnonim = document.getElementById("fb-anonim").checked;
  const namaInput = document.getElementById("fb-name").value;

  // Kalau dia centang anonim, namanya kita sembunyikan!
  let namaPenulis = isAnonim ? "Anonim 🥷" : namaInput;

  Swal.fire({
    title: "Terima Kasih, " + namaPenulis + "!",
    text: "Pesan dan kesanmu sudah kami simpan. Jangan kaget ya kalau nanti muncul di area Testimoni! 😉",
    icon: "success",
    confirmButtonColor: "var(--primary)",
    confirmButtonText: "Kembali Jelajah",
  }).then(() => {
    // Hapus isi form setelah berhasil
    document.getElementById("form-feedback").reset();
  });
};

// ==========================================
// HAMBURGER MENU NAVBAR
// ==========================================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    // Buka-tutup class 'active' di CSS
    navMenu.classList.toggle("active");

    // Ubah ikon dari garis tiga (fa-bars) menjadi X (fa-xmark)
    const icon = hamburger.querySelector("i");
    if (navMenu.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
}

// ==========================================
// BADGE NOTIFIKASI KERANJANG (REAL-TIME)
// ==========================================
const updateCartBadge = () => {
  // Cari elemen badge di dalam cart-icon (pakai querySelectorAll untuk antisipasi mode mobile/desktop)
  const badges = document.querySelectorAll(".cart-icon .badge");
  let currentCart = JSON.parse(localStorage.getItem("beliki_cart")) || [];

  badges.forEach((badge) => {
    if (currentCart.length > 0) {
      badge.innerText = currentCart.length; // Set angka sesuai jumlah barang unik
      badge.style.display = "inline-block"; // Tampilkan badge
    } else {
      badge.innerText = "0";
      badge.style.display = "none"; // Sembunyikan badge kalau kosong biar UI lebih clean!
    }
  });
};

// Panggil fungsi ini sekali saat halaman pertama kali dimuat!
updateCartBadge();

// ==========================================
// PENCARIAN GLOBAL
// ==========================================
const searchInputs = document.querySelectorAll(".input-pencarian");
const searchBtns = document.querySelectorAll(".btn-pencarian");

// Fungsi untuk mengeksekusi pencarian
const eksekusiPencarian = (keyword) => {
  if (keyword && keyword.trim() !== "") {
    const kataKunci = keyword.trim().toLowerCase();

    // 1. MEMORI: Simpan kata kunci ke otak browser!
    localStorage.setItem("beliki_last_search", kataKunci);

    // 2. Alihkan ke katalog sambil membawa koper data 'q'
    window.location.href = `katalog.html?q=${encodeURIComponent(kataKunci)}`;
  }
};

// 1. Deteksi saat tombol Enter ditekan di kolom input
searchInputs.forEach((input, index) => {
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      eksekusiPencarian(input.value);
    }
  });

  // 2. Deteksi saat tombol cari (kaca pembesar) diklik
  if (searchBtns[index]) {
    searchBtns[index].addEventListener("click", () => {
      eksekusiPencarian(input.value);
    });
  }
});

// ==========================================
// FUNGSI GLOBAL: ANIMASI FLY TO CART
// ==========================================
function flyToCart(imgElement) {
  // Pastikan icon keranjang di navbar  punya class ini
  const cartIcon = document.querySelector(".fa-basket-shopping");

  if (!imgElement || !cartIcon) return;

  const flyingImg = imgElement.cloneNode(true);
  const startRect = imgElement.getBoundingClientRect();
  const targetRect = cartIcon.getBoundingClientRect();

  flyingImg.style.position = "fixed";
  flyingImg.style.top = startRect.top + "px";
  flyingImg.style.left = startRect.left + "px";
  flyingImg.style.width = startRect.width + "px";
  flyingImg.style.height = startRect.height + "px";
  flyingImg.style.borderRadius = "16px";
  flyingImg.style.zIndex = "9999";
  flyingImg.style.pointerEvents = "none";
  flyingImg.style.transition = "all 0.8s cubic-bezier(0.25, 1, 0.5, 1)";

  document.body.appendChild(flyingImg);

  setTimeout(() => {
    flyingImg.style.top = targetRect.top + "px";
    flyingImg.style.left = targetRect.left + "px";
    flyingImg.style.width = "20px";
    flyingImg.style.height = "20px";
    flyingImg.style.opacity = "0";
  }, 10);

  setTimeout(() => {
    flyingImg.remove();
    cartIcon.style.transition = "transform 0.2s";
    cartIcon.style.transform = "scale(1.5)";
    setTimeout(() => {
      cartIcon.style.transform = "scale(1)";
    }, 200);
  }, 800);
}

// ==========================================
// 1. LOGIKA DARK MODE (Berjalan di semua halaman)
// ==========================================
const themeToggleBtn = document.getElementById("theme-toggle");
if (themeToggleBtn) {
  const themeIcon = themeToggleBtn.querySelector("i");
  const htmlTag = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "light";
  htmlTag.setAttribute("data-theme", savedTheme);
  updateIcon(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    let currentTheme = htmlTag.getAttribute("data-theme");
    let newTheme = currentTheme === "light" ? "dark" : "light";
    htmlTag.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateIcon(newTheme);
  });

  function updateIcon(theme) {
    if (theme === "dark") {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  }
}

// ==========================================
// 2. STICKY HEADER SAAT SCROLL (Berjalan di semua halaman)
// ==========================================
const header = document.querySelector(".navbar");
if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// ==========================================
// 3. LOGIKA HALAMAN UTAMA (index.html)
// ==========================================

// A. Typed.js
const typedElement = document.getElementById("typed-text");
if (typedElement) {
  var typed = new Typed("#typed-text", {
    strings: [
      "Majukan UMKM INDONESIA",
      "Gerakkan Ekonomi Nasional",
      "Buka Peluang Tanpa Batas",
    ],
    typeSpeed: 60,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
    showCursor: true,
    cursorChar: "|",
  });
}

const typedElement2 = document.getElementById("cari-input");
if (typedElement2) {
  var typed = new Typed("#cari-input", {
    strings: [
      "Cari sesuatu...",
      "Cari kerajinan tangan...",
      "Cari kuliner murah...",
      "Cari jasa kreatif...",
    ],
    typeSpeed: 50,
    backSpeed: 30,
    attr: "placeholder",
    loop: true,
  });
}

// B. Slideshow Gambar Hero
const heroImage = document.getElementById("hero-illustration");
if (heroImage) {
  const images = [
    "/img/ilustrasi/ilustrasi1.png",
    "/img/ilustrasi/ilustrasi2.png",
    "/img/ilustrasi/ilustrasi3.png",
    "/img/ilustrasi/ilustrasi4.png",
    "/img/ilustrasi/ilustrasi5.png",
  ];
  let currentImgIndex = 0;
  setInterval(() => {
    heroImage.style.opacity = 0;
    setTimeout(() => {
      currentImgIndex = (currentImgIndex + 1) % images.length;
      heroImage.src = images[currentImgIndex];
      heroImage.style.opacity = 1;
    }, 500);
  }, 4000);
}

// C. Swiper JS (Testimoni)
const swiperContainer = document.querySelector(".mySwiper");
if (swiperContainer) {
  const swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 3500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      320: { slidesPerView: 1, spaceBetween: 20 },
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 30 },
    },
  });
}

// ==========================================
// LOGIKA DATABASE DUMMY & RENDER KATALOG
// ==========================================

// 1. Database Bohongan (Array of Objects)
const productsData = [
  {
    id: 1,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 15000,
    image: "/img/produk/1.png",
    rating: 4.8,
    sold: 230,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Malang, Jawa Timur",
    review: "140 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 2,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 30000,
    image: "/img/produk/2.png",
    rating: 4.7,
    sold: 340,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Malang, Jawa Timur",
    review: "210 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 12000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 3,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 75000,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 120,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Malang, Jawa Timur",
    review: "85 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 15000,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 4,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 65000,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 95,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Malang, Jawa Timur",
    review: "60 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 10000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 5,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 25000,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 410,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Malang, Jawa Timur",
    review: "320 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 20000,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 6,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 40000,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 45,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Malang, Jawa Timur",
    review: "18 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 25000,
    payment: "Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Malang",
  },
  {
    id: 7,
    name: "Tamalanrea Tenun Sulawesi",
    category: "Fashion",
    mixClass: "fashion",
    price: 68000,
    image: "/img/produk/7.png",
    rating: 4.6,
    sold: 88,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Tamalanrea, Makassar",
    review: "57 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 11000,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 8,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 52000,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 63,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Tamalanrea, Makassar",
    review: "29 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 12000,
    payment: "Tunai, Transfer",
    estimation: "7 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 9,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 45000,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 980,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Tamalanrea, Makassar",
    review: "410 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 13000,
    payment: "Tunai, Transfer",
    estimation: "9 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 10,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 22000,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 310,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Tamalanrea, Makassar",
    review: "122 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 10000,
    payment: "Tunai, Transfer",
    estimation: "6 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 11,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 15000,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 70,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Tamalanrea, Makassar",
    review: "44 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 9000,
    payment: "Transfer",
    estimation: "10 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 12,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 350000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 25,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Tamalanrea, Makassar",
    review: "12 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "11 jam",
    lokasiSeller: "Tamalanrea",
  },
  {
    id: 13,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 18000,
    image: "/img/produk/1.png",
    rating: 4.7,
    sold: 215,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "135 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 9000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 14,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 28000,
    image: "/img/produk/2.png",
    rating: 4.6,
    sold: 320,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "200 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 11000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 15,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 72000,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 110,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "80 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 14000,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 16,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 63000,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 90,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "55 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 10000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 17,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 24000,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 400,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "310 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19000,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 18,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 39000,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 42,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Surabaya, Jawa Timur",
    review: "17 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 24000,
    payment: "Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Surabaya",
  },
  {
    id: 19,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 50000,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 60,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Bandung, Jawa Barat",
    review: "28 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 11000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Bandung",
  },
  {
    id: 20,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44000,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 960,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Bandung, Jawa Barat",
    review: "400 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 12000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Bandung",
  },
  {
    id: 21,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21000,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 300,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Bandung, Jawa Barat",
    review: "118 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9000,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Bandung",
  },
  {
    id: 22,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14000,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 68,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Bandung, Jawa Barat",
    review: "42 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8000,
    payment: "Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Bandung",
  },
  {
    id: 23,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 340000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Bandung, Jawa Barat",
    review: "11 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Bandung",
  },
  {
    id: 24,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 17000,
    image: "/img/produk/1.png",
    rating: 4.7,
    sold: 210,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "132 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8500,
    payment: "Tunai, Transfer",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 25,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 29000,
    image: "/img/produk/2.png",
    rating: 4.6,
    sold: 330,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "195 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 10500,
    payment: "Tunai, Transfer",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 26,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 74000,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 115,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "82 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 14500,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 27,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 64000,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 92,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "56 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 9500,
    payment: "Tunai, Transfer",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 28,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 24500,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 395,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "305 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19500,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 29,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 39500,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 43,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Jakarta, DKI Jakarta",
    review: "17.5 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 24500,
    payment: "Transfer, E-wallet",
    estimation: "1 hari",
    lokasiSeller: "Jakarta",
  },
  {
    id: 30,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 51000,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 61,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Yogyakarta, Yogyakarta",
    review: "28.5 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 10500,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Yogyakarta",
  },
  {
    id: 31,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44500,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 970,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Yogyakarta, Yogyakarta",
    review: "405 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 11500,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Yogyakarta",
  },
  {
    id: 32,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21500,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 305,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Yogyakarta, Yogyakarta",
    review: "120 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9500,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Yogyakarta",
  },
  {
    id: 33,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14500,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 69,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Yogyakarta, Yogyakarta",
    review: "43 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8500,
    payment: "Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Yogyakarta",
  },
  {
    id: 34,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 345000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24.5,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Yogyakarta, Yogyakarta",
    review: "11.5 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Yogyakarta",
  },
  {
    id: 35,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 16500,
    image: "/img/produk/1.png",
    rating: 4.7,
    sold: 208,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "130 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8200,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 36,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 28500,
    image: "/img/produk/2.png",
    rating: 4.6,
    sold: 325,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "198 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 10800,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 37,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 73000,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 112,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "81 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 14200,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 38,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 63500,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 91,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "55.5 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 9800,
    payment: "Tunai, Transfer",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 39,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 24200,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 398,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "308 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19200,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 40,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 39200,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 42.5,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Semarang, Jawa Tengah",
    review: "17.2 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 24200,
    payment: "Transfer, E-wallet",
    estimation: "1-2 hari",
    lokasiSeller: "Semarang",
  },
  {
    id: 41,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 50500,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 60.5,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Makassar, Sulawesi Selatan",
    review: "28.2 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 10200,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Makassar",
  },
  {
    id: 42,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44200,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 965,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Makassar, Sulawesi Selatan",
    review: "402 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 11200,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Makassar",
  },
  {
    id: 43,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21200,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 302,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Makassar, Sulawesi Selatan",
    review: "119 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9200,
    payment: "Tunai, Transfer",
    estimation: "7 jam",
    lokasiSeller: "Makassar",
  },
  {
    id: 44,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14200,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 68.5,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Makassar, Sulawesi Selatan",
    review: "42.5 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8200,
    payment: "Transfer",
    estimation: "9 jam",
    lokasiSeller: "Makassar",
  },
  {
    id: 45,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 342000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24.2,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Makassar, Sulawesi Selatan",
    review: "11.2 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Makassar",
  },
  {
    id: 46,
    name: "Tamalanrea Tenun Sulawesi",
    category: "Fashion",
    mixClass: "fashion",
    price: 67000,
    image: "/img/produk/7.png",
    rating: 4.6,
    sold: 87,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "56.5 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 10800,
    payment: "Tunai, Transfer",
    estimation: "9 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 47,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 51500,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 61.5,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "29.2 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 11800,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 48,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44800,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 972,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "408 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 12800,
    payment: "Tunai, Transfer",
    estimation: "10 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 49,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21800,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 308,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "121.5 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9800,
    payment: "Tunai, Transfer",
    estimation: "7 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 50,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14800,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 69.5,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "43.5 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8800,
    payment: "Transfer",
    estimation: "11 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 51,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 348000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24.8,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Palu, Sulawesi Tengah",
    review: "11.8 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Palu",
  },
  {
    id: 52,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 16800,
    image: "/img/produk/1.png",
    rating: 4.7,
    sold: 212,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "133 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8600,
    payment: "Tunai, Transfer",
    estimation: "9 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 53,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 28800,
    image: "/img/produk/2.png",
    rating: 4.6,
    sold: 328,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "199 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 10600,
    payment: "Tunai, Transfer",
    estimation: "10 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 54,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 73500,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 113,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "81.5 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 14100,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "8 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 55,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 63800,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 91.5,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "55.8 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 9600,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 56,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 24300,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 399,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "309.5 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19100,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 57,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 39300,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 42.8,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Kendari, Sulawesi Tenggara",
    review: "17.3 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 24100,
    payment: "Transfer, E-wallet",
    estimation: "9 jam",
    lokasiSeller: "Kendari",
  },
  {
    id: 58,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 50800,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 60.8,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Manado, Sulawesi Utara",
    review: "28.8 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 10400,
    payment: "Tunai, Transfer",
    estimation: "10 jam",
    lokasiSeller: "Manado",
  },
  {
    id: 59,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44300,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 968,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Manado, Sulawesi Utara",
    review: "403.5 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 11400,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Manado",
  },
  {
    id: 60,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21300,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 303,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Manado, Sulawesi Utara",
    review: "119.5 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9300,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Manado",
  },
  {
    id: 61,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14300,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 68.8,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Manado, Sulawesi Utara",
    review: "42.8 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8300,
    payment: "Transfer",
    estimation: "12 jam",
    lokasiSeller: "Manado",
  },
  {
    id: 62,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 343000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24.3,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Manado, Sulawesi Utara",
    review: "11.3 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "9 jam",
    lokasiSeller: "Manado",
  },
  {
    id: 63,
    name: "Keripik Pisang Khas",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 17200,
    image: "/img/produk/1.png",
    rating: 4.7,
    sold: 214,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "134.5 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8800,
    payment: "Tunai, Transfer",
    estimation: "8 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 64,
    name: "Kue Tradisional Lapis",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 29200,
    image: "/img/produk/2.png",
    rating: 4.6,
    sold: 332,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "200.5 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 10900,
    payment: "Tunai, Transfer",
    estimation: "9 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 65,
    name: "Batik Cap Motif Merah",
    category: "Fashion",
    mixClass: "fashion",
    price: 74200,
    image: "/img/produk/3.png",
    rating: 4.5,
    sold: 114,
    seller: "Toko Batik Desa",
    desc: "Bahan katun nyaman dipakai sehari-hari, motif tradisional yang khas.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "82.2 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 14300,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 66,
    name: "Sarung Tenun Lokal",
    category: "Fashion",
    mixClass: "fashion",
    price: 64200,
    image: "/img/produk/4.png",
    rating: 4.6,
    sold: 92.2,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "56.2 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 9700,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 67,
    name: "Minyak Kayu Putih Aromaterapi",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 24400,
    image: "/img/produk/5.png",
    rating: 4.4,
    sold: 399.5,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "310.2 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19300,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 68,
    name: "Lumut Hias Pot Kecil",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 39400,
    image: "/img/produk/6.png",
    rating: 4.3,
    sold: 43.2,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Gowa, Sulawesi Selatan",
    review: "17.4 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 24300,
    payment: "Transfer, E-wallet",
    estimation: "8 jam",
    lokasiSeller: "Gowa",
  },
  {
    id: 69,
    name: "Anyaman Alas Lokal",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 51200,
    image: "/img/produk/8.png",
    rating: 4.5,
    sold: 61.2,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Bulukumba, Sulawesi Selatan",
    review: "29.4 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 10600,
    payment: "Tunai, Transfer",
    estimation: "9 jam",
    lokasiSeller: "Bulukumba",
  },
  {
    id: 70,
    name: "Kopi Robusta Giling",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 44600,
    image: "/img/produk/9.png",
    rating: 4.7,
    sold: 974,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Bulukumba, Sulawesi Selatan",
    review: "406.5 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 11600,
    payment: "Tunai, Transfer",
    estimation: "10 jam",
    lokasiSeller: "Bulukumba",
  },
  {
    id: 71,
    name: "Sambal Terasi Rumah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21600,
    image: "/img/produk/10.png",
    rating: 4.6,
    sold: 306,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Bulukumba, Sulawesi Selatan",
    review: "120.8 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 9600,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Bulukumba",
  },
  {
    id: 72,
    name: "Bibit Cabai Rawit",
    category: "Agribisnis",
    mixClass: "agribisnis",
    price: 14600,
    image: "/img/produk/11.png",
    rating: 4.2,
    sold: 69.2,
    seller: "Kebun Benih Nusantara",
    desc: "Bibit unggul, cocok untuk pekarangan rumah, mudah tumbuh.",
    addressSeller: "Bulukumba, Sulawesi Selatan",
    review: "43.2 ulasan",
    timeOperational: "07:00 - 16:00",
    ongkir: 8600,
    payment: "Transfer",
    estimation: "12 jam",
    lokasiSeller: "Bulukumba",
  },
  {
    id: 73,
    name: "Jasa Desain Logo",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 346000,
    image: "/img/produk/12.png",
    rating: 4.9,
    sold: 24.6,
    seller: "Studio Kreatif Lokal",
    desc: "Jasa desain logo profesional untuk usaha kecil dan menengah.",
    addressSeller: "Bulukumba, Sulawesi Selatan",
    review: "11.6 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "9 jam",
    lokasiSeller: "Bulukumba",
  },
  {
    id: 74,
    name: "Medan Minyak Goreng",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 26000,
    image: "/img/produk/13.png",
    rating: 4.45,
    sold: 420,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Medan, Sumatera Utara",
    review: "315 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 21000,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Medan",
  },
  {
    id: 75,
    name: "Palembang Kue Lempir",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 23000,
    image: "/img/produk/14.png",
    rating: 4.65,
    sold: 330,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Palembang, Sumatera Selatan",
    review: "205 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 11500,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Palembang",
  },
  {
    id: 76,
    name: "Lampung Sabun Cuci",
    category: "Keperluan Sehari-hari",
    mixClass: "sehari",
    price: 19000,
    image: "/img/produk/15.png",
    rating: 4.35,
    sold: 380,
    seller: "Apotek Tradisi",
    desc: "Untuk penghangat badan dan aroma terapi ringan setiap hari.",
    addressSeller: "Lampung, Sumatera",
    review: "312 ulasan",
    timeOperational: "08:00 - 22:00",
    ongkir: 19800,
    payment: "Tunai, Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Lampung",
  },
  {
    id: 77,
    name: "Aceh Kopi Gayo",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 48000,
    image: "/img/produk/16.png",
    rating: 4.75,
    sold: 990,
    seller: "Kopi Lokal Sejati",
    desc: "Aroma kuat, rasa mantap untuk dinikmati pagi hari bersama keluarga.",
    addressSeller: "Aceh, Sumatera",
    review: "415 ulasan",
    timeOperational: "06:00 - 18:00",
    ongkir: 13500,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Aceh",
  },
  {
    id: 78,
    name: "Pontianak Anyaman Rotan",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 54000,
    image: "/img/produk/17.png",
    rating: 4.55,
    sold: 65,
    seller: "Anyam Cantik",
    desc: "Dibuat tangan, khas daerah, cocok sebagai hiasan rumah.",
    addressSeller: "Pontianak, Kalimantan Barat",
    review: "30 ulasan",
    timeOperational: "08:00 - 17:00",
    ongkir: 12500,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Pontianak",
  },
  {
    id: 79,
    name: "Banjarmasin Kue Basah",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 20000,
    image: "/img/produk/18.png",
    rating: 4.62,
    sold: 325,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Banjarmasin, Kalimantan Selatan",
    review: "118 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 10500,
    payment: "Tunai, Transfer",
    estimation: "12 jam",
    lokasiSeller: "Banjarmasin",
  },
  {
    id: 80,
    name: "Balikpapan Kayu Jati",
    category: "Kerajinan",
    mixClass: "kerajinan",
    price: 58000,
    image: "/img/produk/19.png",
    rating: 4.58,
    sold: 67,
    seller: "Kreasi Hijau Lokal",
    desc: "Untuk mempercantik pot dan meja kerja Anda.",
    addressSeller: "Balikpapan, Kalimantan Timur",
    review: "31.2 ulasan",
    timeOperational: "09:00 - 18:00",
    ongkir: 13200,
    payment: "Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Balikpapan",
  },
  {
    id: 81,
    name: "DenpasarSarung Bali",
    category: "Fashion",
    mixClass: "fashion",
    price: 66000,
    image: "/img/produk/20.png",
    rating: 4.63,
    sold: 93,
    seller: "Kreasi Tenun Kita",
    desc: "Cocok untuk acara adat dan sehari-hari, dibuat dengan tenun asli.",
    addressSeller: "Denpasar, Bali",
    review: "57.5 ulasan",
    timeOperational: "08:30 - 17:00",
    ongkir: 10200,
    payment: "Tunai, Transfer",
    estimation: "12 jam",
    lokasiSeller: "Denpasar",
  },
  {
    id: 82,
    name: "Mataram Keripik Umbi",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 17500,
    image: "/img/produk/21.png",
    rating: 4.68,
    sold: 220,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Mataram, Nusa Tenggara Barat",
    review: "136 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 9400,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Mataram",
  },
  {
    id: 83,
    name: "Kupang Sambal Roa",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 22500,
    image: "/img/produk/22.png",
    rating: 4.66,
    sold: 315,
    seller: "Warung Rasa Kampung",
    desc: "Pedas dengan cita rasa rumahan, cocok untuk nasi hangat setiap hari.",
    addressSeller: "Kupang, Nusa Tenggara Timur",
    review: "121 ulasan",
    timeOperational: "08:00 - 20:00",
    ongkir: 10100,
    payment: "Tunai, Transfer",
    estimation: "12 jam",
    lokasiSeller: "Kupang",
  },
  {
    id: 84,
    name: "Jayapura Mie Khas Papua",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 24000,
    image: "/img/produk/23.png",
    rating: 4.64,
    sold: 328,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Jayapura, Papua",
    review: "202 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 11800,
    payment: "Tunai, Transfer",
    estimation: "12 jam",
    lokasiSeller: "Jayapura",
  },
  {
    id: 85,
    name: "Pangkal PinangTeh Lokal",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 16000,
    image: "/img/produk/24.png",
    rating: 4.48,
    sold: 205,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Pangkal Pinang, Kepulauan Riau",
    review: "128 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8900,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Pangkal Pinang",
  },
  {
    id: 86,
    name: "Bangka Keripik Singkong",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 15500,
    image: "/img/produk/25.png",
    rating: 4.46,
    sold: 200,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Bangka, Bangka Belitung",
    review: "125 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 8700,
    payment: "Tunai, Transfer",
    estimation: "10 jam",
    lokasiSeller: "Bangka",
  },
  {
    id: 87,
    name: "Ternate Kacang Godog",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 18500,
    image: "/img/produk/26.png",
    rating: 4.52,
    sold: 218,
    seller: "Toko Cemilan Nusantara",
    desc: "Renyah dengan bumbu khas yang gurih dan manis. Cocok untuk teman santai.",
    addressSeller: "Ternate, Maluku",
    review: "132.5 ulasan",
    timeOperational: "08:00 - 21:00",
    ongkir: 9100,
    payment: "Tunai, Transfer",
    estimation: "12 jam",
    lokasiSeller: "Ternate",
  },
  {
    id: 88,
    name: "Ambon Dukun Kue",
    category: "Kuliner",
    mixClass: "kuliner",
    price: 21500,
    image: "/img/produk/27.png",
    rating: 4.61,
    sold: 310,
    seller: "Dapur Kue Warisan",
    desc: "Tekstur lembut dan rasa manis pas, cocok untuk sarangan atau hadiah.",
    addressSeller: "Ambon, Maluku",
    review: "198.5 ulasan",
    timeOperational: "07:00 - 20:00",
    ongkir: 10300,
    payment: "Tunai, Transfer",
    estimation: "11 jam",
    lokasiSeller: "Ambon",
  },
  {
    id: 89,
    name: "Jasa Gambar Denah",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 360000,
    image: "/img/produk/28.png",
    rating: 4.92,
    sold: 26,
    seller: "Studio Kreatif Lokal",
    desc: "Gambar denah akurat untuk kebutuhan konstruksi Anda.",
    addressSeller: "Medan, Sumatera Utara",
    review: "13.5 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Medan",
  },
  {
    id: 90,
    name: "Jasa Foto Produk",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 320000,
    image: "/img/produk/29.png",
    rating: 4.88,
    sold: 23,
    seller: "Studio Foto Lokal",
    desc: "Foto produk berkualitas untuk提升 penjualan online Anda.",
    addressSeller: "Palembang, Sumatera Selatan",
    review: "11.8 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "11 jam",
    lokasiSeller: "Palembang",
  },
  {
    id: 91,
    name: "Jasa Tulis Artikel",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 280000,
    image: "/img/produk/30.png",
    rating: 4.85,
    sold: 22,
    seller: "Toko Tulis Artikel",
    desc: "Artikel berkualitas, ditulis oleh penulis berpengalaman.",
    addressSeller: "Lampung, Sumatera",
    review: "10.5 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Lampung",
  },
  {
    id: 92,
    name: "Jasa Edit Video",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 400000,
    image: "/img/produk/31.png",
    rating: 4.94,
    sold: 27,
    seller: "Studio Kreatif Lokal",
    desc: "Edit video profesional untuk konten YouTube atau iklan.",
    addressSeller: "Aceh, Sumatera",
    review: "14.2 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "11 jam",
    lokasiSeller: "Aceh",
  },
  {
    id: 93,
    name: "Jasa Pembuatan Website",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 550000,
    image: "/img/produk/32.png",
    rating: 4.96,
    sold: 29,
    seller: "Studio Web Kreatif",
    desc: "Website modern dan responsif untuk bisnis Anda.",
    addressSeller: "Pontianak, Kalimantan Barat",
    review: "15.5 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "12 jam",
    lokasiSeller: "Pontianak",
  },
  {
    id: 94,
    name: "Jasa Konsultasi Bisnis",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 380000,
    image: "/img/produk/33.png",
    rating: 4.91,
    sold: 25.5,
    seller: "Toko Jasa Profesional",
    desc: "Konsultasi bisnis strategis untuk pertumbuhan usaha.",
    addressSeller: "Banjarmasin, Kalimantan Selatan",
    review: "12.8 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "10 jam",
    lokasiSeller: "Banjarmasin",
  },
  {
    id: 95,
    name: "Jasa Pelatihan Online",
    category: "Jasa & Kreatif",
    mixClass: "jasa",
    price: 300000,
    image: "/img/produk/34.png",
    rating: 4.87,
    sold: 23.5,
    seller: "Studio Kreatif Lokal",
    desc: "Pelatihan online interaktif untuk meningkatkan skill Anda.",
    addressSeller: "Balikpapan, Kalimantan Timur",
    review: "11.2 ulasan",
    timeOperational: "10:00 - 19:00",
    ongkir: 0,
    payment: "Transfer, E-wallet",
    estimation: "11 jam",
    lokasiSeller: "Balikpapan",
  },
];

// 2. Fungsi untuk Render Kartu Produk ke Layar
const catalogGrid = document.querySelector(".mix-container");

if (catalogGrid) {
  // 1. Format mata uang Rupiah bawaan asli 
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  // 2. DETEKSI KATA KUNCI PENCARIAN (Curi data 'q' dari URL)
  const urlParams = new URLSearchParams(window.location.search);
  const keyword = urlParams.get("q");

  let produkDitampilkan = productsData;

  // Jika user datang membawa kata kunci pencarian
  if (keyword) {
    produkDitampilkan = productsData.filter(
      (prod) =>
        prod.name.toLowerCase().includes(keyword.toLowerCase()) ||
        prod.category.toLowerCase().includes(keyword.toLowerCase()),
    );
  }

  catalogGrid.innerHTML = "";

  // =================================================================
  // SKENARIO A: JIKA PRODUK YANG DICARI TIDAK KETEMU (EMPTY STATE)
  // =================================================================
  if (produkDitampilkan.length === 0) {
    catalogGrid.innerHTML = `
      <div style="text-align: center; padding: 60px 20px; width: 100%; display: block; margin: 0 auto;">
        <img src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-2130356-1800917.png" alt="Tidak Ditemukan" style="width: 250px; opacity: 0.9; margin-bottom: 20px;">
        <h3 style="color: #333; margin-bottom: 10px; font-size: 1.5rem;">Waduh, "${keyword}" nggak ketemu nih!</h3>
        <p style="color: #8e8e93; margin-bottom: 25px; font-size: 0.95rem;">Produk tersebut belum ada di etalase UMKM BeliKi. Coba gunakan kata kunci lain atau periksa ejaanmu.</p>
        <button onclick="window.location.href='katalog.html'" style="padding: 12px 24px; background: var(--primary, #e74c3c); color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 6px rgba(231, 76, 60, 0.2);">
          <i class="fa-solid fa-rotate-left"></i> Lihat Semua Produk
        </button>
      </div>
    `;

    catalogGrid.style.display = "block";
  }
  // =================================================================
  // SKENARIO B: TAMPILAN NORMAL (BARANG KETEMU / AKSES BIASA)
  // =================================================================
  else {
    catalogGrid.style.display = "";

    produkDitampilkan.forEach((prod) => {
      const cardHTML = `
        <div class="katalog-card mix ${prod.mixClass}">
          <div class="katalog-img-box">
            <span class="katalog-badge bg-${prod.mixClass}">${prod.category}</span>
            
            <a href="detail.html?id=${prod.id}">
              <img src="${prod.image}" alt="${prod.name}">
            </a>
            
            <div class="katalog-action">
              <button class="btn-katalog-cart">
                <i class="fa-solid fa-basket-shopping"></i>
              </button>
            </div>
          </div>
          
          <div class="katalog-info">
            <a href="detail.html?id=${prod.id}" style="text-decoration: none;">
              <h3 class="katalog-title">${prod.name}</h3>
            </a>
            <div class="katalog-price">${formatRupiah(prod.price)}</div>
          </div>
        </div>
      `;

      // Masukkan ke dalam HTML
      catalogGrid.insertAdjacentHTML("beforeend", cardHTML);
    });

    // 3. INISIALISASI MIXITUP
    var mixer = mixitup(catalogGrid, {
      animation: {
        effects: "fade scale(0.5)",
        duration: 400,
        easing: "ease-in-out",
      },
      classNames: {
        block: "filter-btn",
        elementFilter: "filter-btn",
      },
    });
  }
}

// ==========================================
// GEOLOCATION API & REKOMENDASI LOKAL (V2.0)
// ==========================================
const geoSection = document.querySelector(".local-recommendation");
const locText = document.getElementById("user-location-text");
const geoGrid = document.getElementById("geo-product-grid");
const geoFallback = document.getElementById("geo-fallback-msg");
const btnRefreshLoc = document.getElementById("btn-refresh-loc");

if (geoSection) {
  const detectUserLocation = () => {
    geoGrid.innerHTML = `<div style="text-align: center; grid-column: 1 / -1; padding: 40px; color: var(--text-muted);"><i class="fa-solid fa-circle-notch fa-spin fa-2x"></i><p style="margin-top: 10px;">Melacak titik koordinatmu...</p></div>`;
    geoFallback.style.display = "none";
    locText.innerText = "Mencari lokasi...";

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          // MENGGUNAKAN API GRATIS NOMINATIM UNTUK MENDAPATKAN ALAMAT LENGKAP
          fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
          )
            .then((response) => response.json())
            .then((data) => {
              // 1. Ambil nama area kecil (Kecamatan/Kelurahan)
              let namaKota =
                data.address.suburb ||
                data.address.village ||
                data.address.city ||
                data.address.town ||
                "Lokasi Anda";
              namaKota = namaKota
                .replace("Kecamatan ", "")
                .replace("Kota ", "");

              locText.innerText = namaKota;

              // 2. Ambil komponen alamat lengkap dari API
              const jalan = data.address.road || "Jl. Utama";
              const kotaBesar =
                data.address.city ||
                data.address.town ||
                data.address.regency ||
                "Kota Anda";
              const provinsi = data.address.state || "Provinsi Anda";

              // Gabungkan jadi satu string utuh dan elegan
              const alamatLengkap = `${jalan}, ${namaKota}, ${kotaBesar}, ${provinsi}`;

              // Simpan alamat utuh ke memori browser
              localStorage.setItem("userFullAddress", alamatLengkap);

              Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: `Lokasi terdeteksi: ${namaKota}`,
                showConfirmButton: false,
                timer: 2000,
              });

              tampilkanProdukLokal(namaKota);
            })
            .catch(() => {
              locText.innerText = "Indonesia";
              tampilkanProdukLokal("Nasional");
            });
        },
        (error) => {
          locText.innerText = "Indonesia";
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "warning",
            title: "Akses lokasi dimatikan. Menampilkan rekomendasi nasional.",
            showConfirmButton: false,
            timer: 3000,
          });
          tampilkanProdukLokal("Nasional");
        },
      );
    } else {
      locText.innerText = "Browser Tidak Mendukung";
      tampilkanProdukLokal("Nasional");
    }
  };

  const tampilkanProdukLokal = (kota) => {
    geoGrid.innerHTML = "";

    let produkLokal = productsData.filter(
      (p) =>
        p.lokasiSeller &&
        p.lokasiSeller.toLowerCase().includes(kota.toLowerCase()),
    );

    if (produkLokal.length === 0) {
      geoFallback.style.display = "block";
      produkLokal = productsData.slice(0, 4);
    } else {
      geoFallback.style.display = "none";
    }

    produkLokal.forEach((product) => {
      const cardHTML = `
        <div class="product-card" style="animation: fadeIn 0.5s;">
          <a href="detail.html?id=${product.id}" style="text-decoration: none; color: inherit;">
            <div class="card-img-box" style="position: relative; overflow: hidden; border-radius: 12px;">
              <img src="${product.image}" style="width: 100%; height: 150px; object-fit: cover;">
              <div style="position: absolute; bottom: 10px; left: 10px; background: var(--bg-color); padding: 4px 8px; border-radius: 6px; font-size: 0.8rem; font-weight: bold;">
                <i class="fa-solid fa-location-dot" style="color: var(--primary);"></i> ${product.lokasiSeller || kota}
              </div>
            </div>
            <div style="padding: 12px;">
              <h4 style="margin: 0 0 8px 0;">${product.name}</h4>
              <p style="color: var(--primary); font-weight: bold; margin: 0;">Rp${product.price.toLocaleString("id-ID")}</p>
            </div>
          </a>
        </div>
      `;
      geoGrid.insertAdjacentHTML("beforeend", cardHTML);
    });
  };

  setTimeout(detectUserLocation, 1000);

  if (btnRefreshLoc) {
    btnRefreshLoc.addEventListener("click", detectUserLocation);
  }
}

// ==========================================
// LOGIKA HALAMAN DETAIL (DYNAMIC RENDERING)
// ==========================================
const detailContainer = document.querySelector(".product-detail-container");

if (detailContainer) {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);
  };

  if (productId) {
    const product = productsData.find((item) => item.id == productId);

    if (product) {

      // Update Breadcrumb
      const breadcrumb = document.querySelector(".breadcrumb");
      if (breadcrumb) {
        breadcrumb.innerHTML = `<a href='index.html'>Beranda</a> &gt; <a href='katalog.html'> ${product.category}</a> &gt; <span class="highlight-text">${product.name}</span>`;
      }

      // Update Gambar Utama
      const mainImage = document.getElementById("main-product-image");
      if (mainImage) mainImage.src = product.image;

      // Update Judul & Harga
      document.querySelector(".detail-title").innerText = product.name;

      document.querySelector(".detail-current-price").innerHTML =
        `${formatRupiah(product.price)} <span class="detail-discount-badge">99%</span>`;
      document.querySelector(".detail-original-price").innerText = formatRupiah(
        product.price * 100,
      ); // Harga asli bohongan (dikali 100)

      // Update Info UMKM (Rating, Terjual, Nama Toko)
      const ratingSection = document.querySelector(".rating-section");
      if (ratingSection) {
        ratingSection.innerHTML = `<i class="fa-solid fa-star"></i> ${product.rating} <span class="divider">|</span> ${product.sold} Terjual`;
      }

      const storeInfo = document.querySelector(".store-info-text");
      if (storeInfo) {
        storeInfo.innerHTML = `<h4>
                        Dari: <span class="store-name">${product.seller}</span>
                        <i class="fa-solid fa-circle-check verified-icon"></i>
                    </h4><p style="color: #8e8e93">
                        <i class="fa-solid fa-location-dot"></i> ${product.addressSeller}
                    </p>
                    <p style="color: #8e8e93">
                        <i class="fa-solid fa-star"></i> ${product.rating} (${product.review})
                    </p>
                    <p style="color: #8e8e93">
                        <i class="fa-regular fa-clock"></i> ${product.timeOperational}
                    </p>`;
      }

      const deliverInfo = document.querySelector(".shipping-box");
      if (deliverInfo) {
        deliverInfo.innerHTML = `<h4>Pengiriman</h4>
                <p>
                    <i class="fa-solid fa-truck-fast"></i> Ongkir ${formatRupiah(product.ongkir)} <br> ${product.payment} <br> Estimasi: ${product.estimation}
                </p>`;
      }

      // Update Teks Deskripsi
      const descContainer = document.querySelector(".detail-description");
      if (descContainer) {
        descContainer.innerHTML = `
          <p>${product.desc}</p>
          <p>Dukung terus produk UMKM lokal berkualitas untuk memajukan perekonomian Indonesia.</p>
        `;
      }

      // Update Harga Total di Kotak Checkout (Default 1 barang + Ongkir 3000)
      document.querySelector(".sum-current").innerText = formatRupiah(
        product.price,
      );
      document.querySelector(".sum-crossed").innerText = formatRupiah(
        product.price * 100,
      ); // Harga asli bohongan (dikali 100)
      document.querySelector(".ongkir").innerText = formatRupiah(
        product.ongkir,
      );
      document.querySelector(".total-price").innerText = formatRupiah(
        product.price + product.ongkir,
      );

      // (Di dalam file detail.js atau blok halaman detail)
      const btnAddCart = document.querySelector(".btn-add-cart-main");

      if (btnAddCart) {
        btnAddCart.addEventListener("click", function () {
          const imgToFly = document.getElementById("main-product-image");
          flyToCart(imgToFly); //
        });
      }

      const btnMinus = document.querySelectorAll(".qty-btn")[0]; // Tombol -
      const btnPlus = document.querySelectorAll(".qty-btn")[1]; // Tombol +
      const qtyInput = document.querySelector(".qty-input");
      const sumCurrent = document.querySelector(".sum-current");
      const totalPriceEl = document.querySelector(".total-price");
      const ongkir = product.ongkir;
      let currentQty = 1;

      // Fungsi untuk mengupdate semua harga di layar
      const updateTotal = () => {
        qtyInput.value = currentQty;
        const subTotal = product.price * currentQty; // Kalikan harga dengan jumlah
        sumCurrent.innerText = formatRupiah(subTotal);
        totalPriceEl.innerText = formatRupiah(subTotal + ongkir); // Tambah ongkir
      };

      if (btnMinus && btnPlus && qtyInput) {
        btnPlus.addEventListener("click", () => {
          currentQty++;
          updateTotal();
        });

        btnMinus.addEventListener("click", () => {
          if (currentQty > 1) {
            // Gak boleh kurang dari 1
            currentQty--;
            updateTotal();
          }
        });
      }

      // ==========================================
      // QUICK FIX 1: INTERAKSI TAB KONTEN
      // ==========================================
      const tabBtns = document.querySelectorAll(".tab-btn");
      const tabContents = document.querySelectorAll(".tab-content");

      if (tabBtns.length > 0) {
        tabBtns.forEach((btn) => {
          btn.addEventListener("click", () => {
            // Hapus class 'active' dari semua tombol tab
            tabBtns.forEach((b) => b.classList.remove("active"));

            // Sembunyikan semua wadah konten
            tabContents.forEach((content) => (content.style.display = "none"));

            // Tambahkan class 'active' ke tombol yang sedang diklik
            btn.classList.add("active");

            // Tampilkan wadah konten yang ID-nya cocok dengan data-target tombol
            const targetId = btn.getAttribute("data-target");
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
              targetContent.style.display = "block";
              // Tambahkan animasi fade-in sederhana
              targetContent.style.animation = "fadeIn 0.5s ease";
            }
          });
        });
      }

      // ==========================================
      // QUICK FIX 2: LOGIKA TOMBOL "BELI SEKARANG"
      // ==========================================
      const btnBuyNow = document.querySelector(".btn-buy-now");

      // Pastikan variabel productId dan currentQty (dari kalkulator) sudah tersedia
      if (btnBuyNow && productId) {
        btnBuyNow.addEventListener("click", () => {
          btnBuyNow.innerHTML =
            '<i class="fa-solid fa-circle-notch fa-spin"></i> Memproses...';

          setTimeout(() => {
            // Lempar pengguna ke halaman checkout!
            // URL akan membawa ID produk dan jumlah (qty) sebagai 'tiket'
            window.location.href = `checkout.html?id=${productId}&qty=${currentQty}`;
          }, 800);
        });
      }
    } else {
      // Kalau ID tidak ditemukan (misal user ngetik id=999)
      document.querySelector(".product-detail-container").innerHTML =
        `<h1>Produk tidak ditemukan :(</h1>`;
    }

    // ==========================================
    // PRINTILAN ESTETIK
    // ==========================================

    // Pastikan cuma menjalankan script ini di halaman detail
    if (document.querySelector(".main-image-box")) {
      // 1. Logika Thumbnail Gallery
      const mainImage = document.getElementById("main-product-image");
      const thumbnails = document.querySelectorAll(".thumbnail-gallery .thumb");

      // Opsional: Set gambar utama agar pakai data product dinamis dari database
      if (typeof product !== "undefined" && product) {
        mainImage.src = product.image;
        if (thumbnails.length > 0) thumbnails[0].src = product.image;
      }

      thumbnails.forEach((thumb) => {
        thumb.addEventListener("click", function () {
          thumbnails.forEach((t) => t.classList.remove("active"));
          this.classList.add("active");

          mainImage.style.opacity = 0;
          mainImage.style.transition = "opacity 0.2s ease-in-out";
          setTimeout(() => {
            mainImage.src = this.src; // Timpa src gambar utama
            mainImage.style.opacity = 1;
          }, 200);
        });
      });

      // 2. Interaksi Tombol Wishlist (Favoritkan)
      const btnWishlist = document.querySelector(".btn-wishlist");
      if (btnWishlist) {
        btnWishlist.addEventListener("click", function () {
          const icon = this.querySelector("i");
          if (icon.classList.contains("fa-regular")) {
            icon.classList.replace("fa-regular", "fa-solid"); // Jadikan solid
            this.style.color = "var(--primary, #e74c3c)"; // Ubah teks & icon jadi merah
            Swal.fire({
              toast: true,
              position: "top-end",
              icon: "success",
              title: "Disimpan ke Favorit!",
              showConfirmButton: false,
              timer: 1500,
            });
          } else {
            // Kalau diklik lagi, batalkan favorit
            icon.classList.replace("fa-solid", "fa-regular");
            this.style.color = ""; // Reset warna ke bawaan CSS 
          }
        });
      }

      // 3. Interaksi Tombol Bagikan (Share Widget)
      const btnWA = document.querySelector(".btn-share.wa");
      const btnIG = document.querySelector(".btn-share.ig");
      const btnLink = document.querySelector(".btn-share.link");

      if (btnWA) {
        btnWA.addEventListener("click", () =>
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "success",
            title: "Membuka WhatsApp...",
            showConfirmButton: false,
            timer: 1500,
          }),
        );
      }
      if (btnIG) {
        btnIG.addEventListener("click", () =>
          Swal.fire({
            toast: true,
            position: "top-end",
            icon: "info",
            title: "Membuka Instagram...",
            showConfirmButton: false,
            timer: 1500,
          }),
        );
      }
      if (btnLink) {
        btnLink.addEventListener("click", () => {
          // Ambil URL halaman saat ini yang sedang dibuka
          const currentUrl = window.location.href;

          // JS untuk menyalin teks ke clipboard perangkat
          navigator.clipboard
            .writeText(currentUrl)
            .then(() => {
              Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: "Tautan berhasil disalin!",
                text: "Kamu bisa membagikan link ini ke temanmu.",
                showConfirmButton: false,
                timer: 2000,
              });
            })
            .catch((err) => {
              Swal.fire({
                toast: true,
                position: "top-end",
                icon: "error",
                title: "Gagal menyalin tautan",
                showConfirmButton: false,
                timer: 1500,
              });
            });
        });
      }

      // 4. Interaksi Kunjungi Toko (Modal Profil)
      const btnVisitStore = document.querySelector(".btn-kunjungi-toko");
      if (btnVisitStore) {
        btnVisitStore.addEventListener("click", () => {
          const storeName = document.querySelector(".store-name")
            ? document.querySelector(".store-name").innerText
            : "Toko UMKM";

          Swal.fire({
            html: `
                <div style="text-align: center; padding: 20px 0;">
                  <div style="width: 80px; height: 80px; background: var(--admin-dark, #2c3e50); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 2.5rem; margin: 0 auto 15px auto;">
                    <i class="fa-solid fa-store"></i>
                  </div>
                  <h2 style="margin: 0; color: #333;">${storeName}</h2>
                  <p style="margin: 5px 0 15px 0; color: #8e8e93;"><i class="fa-solid fa-location-dot"></i> UMKM BeliKi</p>
                  
                  <!-- Statistik Bohongan yang Bikin Juri Terpukau -->
                  <div style="display: flex; justify-content: space-around; background: var(--bg-color); padding: 15px; border-radius: 12px; margin-bottom: 20px;">
                    <div><h3 style="margin: 0; color: var(--primary, #e74c3c);">124</h3><span style="font-size: 0.8rem; color: #8e8e93;">Produk</span></div>
                    <div><h3 style="margin: 0; color: var(--primary, #e74c3c);">4.9</h3><span style="font-size: 0.8rem; color: #8e8e93;">Rating</span></div>
                    <div><h3 style="margin: 0; color: var(--primary, #e74c3c);">98%</h3><span style="font-size: 0.8rem; color: #8e8e93;">Sukses</span></div>
                  </div>
                  
                  <button style="width: 100%; padding: 12px; background: var(--primary, #e74c3c); color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">
                    <i class="fa-solid fa-plus"></i> Ikuti Toko
                  </button>
                </div>
              `,
            showConfirmButton: false,
            showCloseButton: true,
          });
        });
      }
    }
  }
}

// ==========================================
// 4. LOGIKA HALAMAN KATALOG (katalog.html)
// ==========================================

// MixItUp Filtering
const mixContainer = document.querySelector(".mix-container");
if (mixContainer) {
  var mixer = mixitup(mixContainer, {
    animation: {
      effects: "fade scale(0.5)",
      duration: 400,
      easing: "ease-in-out",
    },
    classNames: {
      block: "filter-btn",
      elementFilter: "filter-btn",
    },
  });
}

// ==========================================
// LOGIKA PENCARIAN POPULER (RANDOM TAGS)
// ==========================================
const trendingContainer = document.getElementById("trending-container");

if (trendingContainer) {
  // Kumpulan data simulasi keyword
  const allKeywords = [
    "#KulinerMakassar",
    "#TasRotanBali",
    "#KainTenunEtnik",
    "#KopiToraja",
    "#KeripikPisang",
    "#BatikTulis",
    "#SepatuKulitLokal",
    "#MaduHutan",
    "#SambalRoa",
    "#GantunganKunciKustom",
    "#JaketBomber",
    "#AksesorisMutiara",
  ];

  // Fungsi untuk mengacak dan me-render tag
  function updateTrendingTags() {
    const shuffled = [...allKeywords].sort(() => 0.5 - Math.random());

    // Ambil 5 kata kunci teratas
    const selectedKeywords = shuffled.slice(0, 5);

    // Kosongkan container lama
    trendingContainer.innerHTML = "";

    // Looping dan buat elemen tag baru
    selectedKeywords.forEach((keyword) => {
      const tag = document.createElement("span");
      tag.className = "trending-tag";
      tag.innerHTML = `🔥 ${keyword}`;

      tag.style.animation = "fadeIn 0.5s ease";

      trendingContainer.appendChild(tag);
    });
  }

  // Panggil pertama kali saat halaman dimuat
  updateTrendingTags();

  // Atur agar berulang setiap 60 detik (60000 milidetik)
  setInterval(updateTrendingTags, 60000);
}

// ==========================================
// LOGIKA INTERACTIVE MAP (LEAFLET.JS)
// ==========================================
const mapContainer = document.getElementById("indonesia-map");

if (mapContainer) {

  var sudutBaratDaya = L.latLng(-11.0, 94.0); // Sekitar Samudra Hindia / Bawah Sumatera
  var sudutTimurLaut = L.latLng(6.0, 141.0); // Sekitar atas Papua / Filipina
  var batasIndonesia = L.latLngBounds(sudutBaratDaya, sudutTimurLaut);

  // Buat petanya dengan konfigurasi batas
  var map = L.map("indonesia-map", {
    center: [-0.7893, 113.9213], // Titik tengah Indonesia
    zoom: 5, // Zoom awal
    minZoom: 5, // KUNCI 1: Gak bisa di-zoom out lebih dari ini
    maxBounds: batasIndonesia, // KUNCI 2: Pasang tembok batas wilayah
    maxBoundsViscosity: 1.0, // KUNCI 3: Bikin temboknya "keras", peta gak akan mantul kalau ditarik paksa
  });

  // 2. Tambahkan Layer Peta dari OpenStreetMap (Gratis & Estetik)
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors BeliKi",
  }).addTo(map);

  const provinces = [
    {
      name: "Aceh",
      lat: 4.3685,
      lng: 97.0253,
      umkm: 0,
    },
    {
      name: "Sumatera Utara",
      lat: 3.5894,
      lng: 98.6739,
      umkm: 0,
    },
    {
      name: "Sumatera Barat",
      lat: -0.95,
      lng: 100.3543,
      umkm: 0,
    },
    {
      name: "Riau",
      lat: 0.5104,
      lng: 101.4383,
      umkm: 0,
    },
    {
      name: "Jambi",
      lat: -1.6101,
      lng: 103.6131,
      umkm: 0,
    },
    {
      name: "Sumatera Selatan",
      lat: -3.1897,
      lng: 104.1973,
      umkm: 1,
    },
    {
      name: "Bengkulu",
      lat: -3.8004,
      lng: 102.2604,
      umkm: 0,
    },
    {
      name: "Lampung",
      lat: -5.45,
      lng: 105.2667,
      umkm: 1,
    },
    {
      name: "Kepulauan Bangka Belitung",
      lat: -2.7053,
      lng: 106.3586,
      umkm: 0,
    },
    {
      name: "Kepulauan Riau",
      lat: 1.085,
      lng: 104.0305,
      umkm: 0,
    },
    {
      name: "DKI Jakarta",
      lat: -6.1753,
      lng: 106.8269,
      umkm: 0,
    },
    {
      name: "Jawa Barat",
      lat: -6.9218,
      lng: 107.6071,
      umkm: 0,
    },
    {
      name: "Jawa Tengah",
      lat: -7.1509,
      lng: 110.1402,
      umkm: 0,
    },
    {
      name: "DI Yogyakarta",
      lat: -7.8717,
      lng: 110.4266,
      umkm: 0,
    },
    {
      name: "Jawa Timur",
      lat: -7.2463,
      lng: 112.7378,
      umkm: 7,
    },
    {
      name: "Banten",
      lat: -6.4539,
      lng: 106.1364,
      umkm: 0,
    },
    {
      name: "Bali",
      lat: -8.3305,
      lng: 115.0906,
      umkm: 0,
    },
    {
      name: "Nusa Tenggara Barat",
      lat: -8.65,
      lng: 117.5,
      umkm: 0,
    },
    {
      name: "Nusa Tenggara Timur",
      lat: -8.6833,
      lng: 121.5,
      umkm: 0,
    },
    {
      name: "Kalimantan Barat",
      lat: -0.2788,
      lng: 111.4753,
      umkm: 1,
    },
    {
      name: "Kalimantan Tengah",
      lat: -1.6815,
      lng: 113.3824,
      umkm: 0,
    },
    {
      name: "Kalimantan Selatan",
      lat: -3.0926,
      lng: 115.2837,
      umkm: 1,
    },
    {
      name: "Kalimantan Timur",
      lat: 1.0,
      lng: 116.5,
      umkm: 0,
    },
    {
      name: "Kalimantan Utara",
      lat: 3.0,
      lng: 116.5,
      umkm: 0,
    },
    {
      name: "Sulawesi Utara",
      lat: 1.0,
      lng: 124.5,
      umkm: 0,
    },
    {
      name: "Sulawesi Tengah",
      lat: -1.43,
      lng: 121.4456,
      umkm: 0,
    },
    {
      name: "Sulawesi Selatan",
      lat: -4.1449,
      lng: 119.9256,
      umkm: 7,
    },
    {
      name: "Sulawesi Tenggara",
      lat: -4.1449,
      lng: 122.1746,
      umkm: 0,
    },
    {
      name: "Gorontalo",
      lat: 0.6999,
      lng: 122.4467,
      umkm: 0,
    },
    {
      name: "Sulawesi Barat",
      lat: -2.8441,
      lng: 119.2321,
      umkm: 0,
    },
    {
      name: "Maluku",
      lat: -3.2385,
      lng: 130.1453,
      umkm: 0,
    },
    {
      name: "Maluku Utara",
      lat: 1.571,
      lng: 127.8088,
      umkm: 0,
    },
    {
      name: "Papua",
      lat: -4.2699,
      lng: 138.0804,
      umkm: 0,
    },
    {
      name: "Papua Barat",
      lat: -1.3361,
      lng: 133.1747,
      umkm: 0,
    },
    {
      name: "Papua Selatan",
      lat: -5.0,
      lng: 139.0,
      umkm: 0,
    },
    {
      name: "Papua Tengah",
      lat: -4.0,
      lng: 136.0,
      umkm: 0,
    },
    {
      name: "Papua Pegunungan",
      lat: -4.0,
      lng: 139.0,
      umkm: 0,
    },
    {
      name: "Papua Barat Daya",
      lat: -0.867,
      lng: 131.25,
      umkm: 0,
    },
  ];

  const posisiAwal = [-0.7893, 113.9213];
  const zoomAwal = 5;
  // 4. Looping untuk membuat Marker dan Event Interaktif
  provinces.forEach((prov) => {
    const popupContent = `
      <div class="custom-popup">
        <div class="popup-icon"><i class="fa-solid fa-map-location-dot"></i></div>
        <h3>${prov.name}</h3>
        <div class="umkm-count">${prov.umkm} UMKM Terdaftar</div>
        <button class="popup-btn">Lihat Semua UMKM</button>
      </div>
    `;

    // Buat marker dan tambahkan pop-up
    var marker = L.marker([prov.lat, prov.lng]).addTo(map);
    marker.bindPopup(popupContent);

    // EFEK MAGIS 1: Saat marker diklik, kamera "terbang" mendekat (Zoom In)
    marker.on("click", function () {
      // Terbang ke koordinat marker, dengan level zoom 7 (lebih dekat)
      map.flyTo([prov.lat, prov.lng], 7, {
        animate: true,
        duration: 1.5, // Durasi terbang 1.5 detik biar dramatis
      });
    });
  });

  // EFEK MAGIS 2: Saat Pop-up ditutup (klik X atau klik area kosong), kamera "terbang" mundur (Zoom Out)
  map.on("popupclose", function () {
    map.flyTo(posisiAwal, zoomAwal, {
      animate: true,
      duration: 1.5, // Durasi terbang mundur 1.5 detik
    });
  });
}

// ==========================================
// DELEGASI EVENT UNTUK TOMBOL KERANJANG DI KATALOG/INDEX
// ==========================================
document.body.addEventListener("click", function (e) {
  // Cek apakah yang diklik adalah tombol keranjang
  const targetBtn = e.target.closest(
    ".btn-katalog-cart, .btn-mini-add, .btn-add-cart, .btn-add-cart-main",
  );

  if (targetBtn) {
    e.preventDefault(); // Mencegah pindah halaman kalau tombolnya dibungkus tag <a>

    const cardContainer = targetBtn.closest(
      ".katalog-card, .mini-card, .product-card",
    );
    let imgToFly = null;

    if (cardContainer) {
      imgToFly = cardContainer.querySelector("img");
    } else {
      imgToFly =
        document.getElementById("main-product-image") ||
        document.getElementById("detail-img");
    }

    let productId = null;

    // Skenario A: Dari Katalog
    if (cardContainer) {
      const linkDetail = cardContainer.querySelector('a[href*="id="]');
      if (linkDetail) {
        const url = new URL(linkDetail.href, window.location.origin);
        productId = url.searchParams.get("id");
      }
    }

    // Skenario B: Dari Halaman Detail
    if (!productId) {
      const urlParams = new URLSearchParams(window.location.search);
      productId = urlParams.get("id");
    }

    // ==========================================
    // LOGIKA VALIDASI & EKSEKUSI (ANTI-SPAM)
    // ==========================================
    if (productId) {
      let currentCart = JSON.parse(localStorage.getItem("beliki_cart")) || [];
      const parsedId = parseInt(productId);

      // VALIDASI: Cek apakah produk ini SUDAH ADA di dalam memori keranjang?
      if (currentCart.includes(parsedId)) {
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "info",
          title: "Produk ini sudah ada di keranjangmu!",
          showConfirmButton: false,
          timer: 2000,
        });
      } else {
        // Kalau belum ada, masukkan ke memori!
        currentCart.push(parsedId);
        localStorage.setItem("beliki_cart", JSON.stringify(currentCart));

        // 1. UPDATE ANGKA BADGE SECARA REAL-TIME!
        updateCartBadge();

        // 2. TERBANGKAN GAMBARNYA!
        if (imgToFly) {
          flyToCart(imgToFly);
        }

        // 3. Kasih notifikasi sukses
        Swal.fire({
          toast: true,
          position: "top-end",
          icon: "success",
          title: "Berhasil Masuk Keranjang!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    }
  }
});

// ==========================================
// LOGIKA HALAMAN CHECKOUT & PAYMENT GATEWAY
// ==========================================
const checkoutContainer = document.querySelector(".checkout-page-container");

if (checkoutContainer) {
  // 1. Tangkap semua parameter URL yang mungkin masuk
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const qty = parseInt(urlParams.get("qty")) || 1;
  const mode = urlParams.get("mode"); // Detektor jika berasal dari keranjang

  // Format Rupiah helper bawaan asli 
  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);

  // Set Alamat Penerima Dinamis universal (Berlaku untuk semua metode checkout)
  const alamatPenerima =
    localStorage.getItem("userFullAddress") ||
    "Jl. Perintis Kemerdekaan, Tamalanrea, Kota Makassar, Sulawesi Selatan";
  if (document.getElementById("co-receiver-address")) {
    document.getElementById("co-receiver-address").innerText = alamatPenerima;
  }

  // Generate acak TRX ID universal
  if (document.getElementById("tx-id")) {
    document.getElementById("tx-id").innerText =
      "TRX-" + Math.floor(Math.random() * 1000000);
  }

  // =================================================================
  // SKENARIO A: LOGIKA ASLI  (BELI SEKARANG / SINGLE PRODUCT)
  // =================================================================
  if (productId) {
    const product = productsData.find((item) => item.id == productId);

    if (product) {
      const breadcrumb = document.querySelector(".breadcrumb");
      if (breadcrumb) {
        breadcrumb.innerHTML = `<a href='index.html'>Beranda</a> &gt; <a href='katalog.html'> ${product.category}</a> &gt; ${product.name} &gt; <span class="highlight-text">Checkout</span>`;
      }

      const fee = 1000;
      const subtotal = product.price * qty;
      const finalTotal = subtotal + product.ongkir + fee;

      // Injeksi Data ke Layar dengan sensor proteksi data
      if (document.getElementById("co-store-name"))
        document.getElementById("co-store-name").innerText = product.seller;

      const kecamatanToko = product.lokasiSeller || "Makassar";
      if (document.getElementById("co-store-address")) {
        document.getElementById("co-store-address").innerText =
          `Jl. BeliKi No. 12, ${kecamatanToko}`;
      }

      if (document.getElementById("co-img"))
        document.getElementById("co-img").src = product.image;
      if (document.getElementById("co-name"))
        document.getElementById("co-name").innerText = product.name;
      if (document.getElementById("co-qty-text"))
        document.getElementById("co-qty-text").innerText = qty;
      if (document.getElementById("co-price"))
        document.getElementById("co-price").innerText = formatRupiah(
          product.price,
        );
      if (document.getElementById("co-subtotal"))
        document.getElementById("co-subtotal").innerText =
          formatRupiah(subtotal);

      if (document.getElementById("summary-subtotal"))
        document.getElementById("summary-subtotal").innerText =
          formatRupiah(subtotal);
      if (document.getElementById("summary-ongkir"))
        document.getElementById("summary-ongkir").innerText = formatRupiah(
          product.ongkir,
        );
      if (document.getElementById("summary-total"))
        document.getElementById("summary-total").innerText =
          formatRupiah(finalTotal);
      if (document.getElementById("modal-total"))
        document.getElementById("modal-total").innerText =
          formatRupiah(finalTotal);
    }
  }
  // =================================================================
  // SKENARIO B: LOGIKA GABUNGAN BARU (BANYAK BARANG DARI KERANJANG)
  // =================================================================
  else if (mode === "cart") {
    // Buka koper data yang dikirim dari halaman keranjang belanja
    const savedPayload = localStorage.getItem("checkoutItems");
    let checkoutPayload = savedPayload ? JSON.parse(savedPayload) : [];

    if (checkoutPayload.length === 0) {
      Swal.fire(
        "Oops!",
        "Tidak ada pesanan dari keranjang yang diproses.",
        "error",
      ).then(() => (window.location.href = "index.html"));
    } else {
      let totalSubtotal = 0;
      let flatOngkir = 15000; // Standar awal ongkir paket keranjang
      const fee = 1000;
      let namaTokoUtama = "Mitra BeliKi";
      let kecamatanTokoUtama = "Makassar";

      // Cari wadah untuk me-render list produk belanjaan
      let itemsContainer = document.getElementById("co-items-container");
      const singleImgEl = document.getElementById("co-img");

      // Trik cerdas: Jika wadah list belum dibuat di HTML, kita ubah pembungkus gambar bawaanmu menjadi wadah dinamis!
      if (!itemsContainer && singleImgEl) {
        itemsContainer =
          singleImgEl.closest(".checkout-box") || singleImgEl.parentElement;
        itemsContainer.innerHTML = ""; // Bersihkan item tunggal hardcode bawaan agar tidak double
      } else if (itemsContainer) {
        itemsContainer.innerHTML = "";
      }

      // Mulai membedah isi koper produk keranjang
      checkoutPayload.forEach((item, index) => {
        const product = productsData.find((p) => p.id == item.id);

        if (product) {
          const itemSubtotal = product.price * item.qty;
          totalSubtotal += itemSubtotal;

          // Ambil identitas dari toko produk pertama sebagai representasi pengirim utama
          if (index === 0) {
            namaTokoUtama = product.seller;
            kecamatanTokoUtama = product.lokasiSeller || "Makassar";
            flatOngkir = product.ongkir || 15000; // Menyelaraskan ongkir otomatis
          }

          // Suntik template HTML item ke dalam daftar belanjaan
          if (itemsContainer) {
            itemsContainer.innerHTML += `
              <div style="display: flex; gap: 15px; align-items: center; background: var(--bg-card);  padding: 12px; border-radius: 12px; border: 1px solid #eef2f5; margin-bottom: 10px; text-align: left;">
                <img src="${product.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                  <h4 style="margin: 0 0 4px 0; font-size: 1rem; color: var(--text-color);">${product.name}</h4>
                  <p style="margin: 0; font-size: 0.85rem; color: #8e8e93;">${item.qty} Barang x ${formatRupiah(product.price)}</p>
                </div>
                <div style="font-weight: bold; color: var(--primary, #e74c3c);">
                  ${formatRupiah(itemSubtotal)}
                </div>
              </div>
            `;
          }
        }
      });

      const finalTotal = totalSubtotal + flatOngkir + fee;

      // Injeksi data toko utama pengirim barang
      if (document.getElementById("co-store-name"))
        document.getElementById("co-store-name").innerText = namaTokoUtama;
      if (document.getElementById("co-store-address")) {
        document.getElementById("co-store-address").innerText =
          `Jl. BeliKi No. 12, ${kecamatanTokoUtama}`;
      }

      // Update total biaya tagihan keseluruhan secara masal di ringkasan belanjamu
      if (document.getElementById("summary-subtotal"))
        document.getElementById("summary-subtotal").innerText =
          formatRupiah(totalSubtotal);
      if (document.getElementById("summary-ongkir"))
        document.getElementById("summary-ongkir").innerText =
          formatRupiah(flatOngkir);
      if (document.getElementById("summary-total"))
        document.getElementById("summary-total").innerText =
          formatRupiah(finalTotal);
      if (document.getElementById("modal-total"))
        document.getElementById("modal-total").innerText =
          formatRupiah(finalTotal);

      // Update tulisan petunjuk navigasi atas (breadcrumb) khusus versi keranjang
      const breadcrumb = document.querySelector(".breadcrumb");
      if (breadcrumb) {
        breadcrumb.innerHTML = `<a href='index.html'>Beranda</a> &gt; <a href='keranjang.html'>Keranjang</a> &gt; <span class="highlight-text">Checkout</span>`;
      }
    }
  }

  // ==========================================
  // ALUR SIMULASI PEMBAYARAN (SWEETALERT + MODAL)
  // ==========================================
  const btnProcess = document.getElementById("btn-process-payment");
  const modalPayment = document.getElementById("payment-modal");
  const btnSimulateSuccess = document.getElementById("btn-simulate-success");
  const btnCancel = document.getElementById("btn-cancel-payment");
  const paymentMethod = document.getElementById("payment-method");

  // ==========================================
  // VISUAL PEMBAYARAN DINAMIS
  // ==========================================
  const paymentMethodSelect = document.getElementById("payment-method");
  const paymentVisualBox = document.getElementById("payment-visual");

  if (paymentMethodSelect && paymentVisualBox) {
    paymentMethodSelect.addEventListener("change", function () {
      // Bikin efek kedip (fade in) tiap kali diganti
      paymentVisualBox.style.opacity = "0";

      setTimeout(() => {
        if (this.value === "qris") {
          paymentVisualBox.innerHTML = `
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0 0 10px 0;">Scan QRIS via M-Banking / E-Wallet</p>
            <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" alt="QRIS BeliKi" style="width: 140px; height: 140px; border-radius: 8px; border: 1px solid #ddd; padding: 5px; background: white;">
            <p style="font-weight: bold; margin: 10px 0 0 0; color: var(--primary);">BeliKi Pay</p>
          `;
        } else if (this.value === "transfer") {
          // Bikin Bank dan Nomor VA secara acak biar greget
          const daftarBank = ["BCA", "Mandiri", "BNI", "BRI", "BSI"];
          const bankTerpilih =
            daftarBank[Math.floor(Math.random() * daftarBank.length)];
          const nomorVA =
            "8800 " +
            Math.floor(1000 + Math.random() * 9000) +
            " " +
            Math.floor(1000 + Math.random() * 9000);

          paymentVisualBox.innerHTML = `
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0 0 10px 0;">Transfer Virtual Account <strong>${bankTerpilih}</strong></p>
            <div style="background: white; padding: 12px 20px; border-radius: 8px; border: 1px dashed var(--admin-dark); display: inline-block;">
              <h3 style="margin: 0; letter-spacing: 2px; color: var(--admin-dark);">${nomorVA}</h3>
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin: 10px 0 0 0;">a.n. BeliKi UMKM Makassar</p>
          `;
        } else if (this.value === "cod") {
          paymentVisualBox.innerHTML = `
            <div style="color: #27ae60; padding: 10px 0;">
              <i class="fa-solid fa-hand-holding-dollar fa-3x" style="margin-bottom: 10px;"></i>
              <p style="font-weight: bold; margin: 0;">Bayar Tunai ke Kurir</p>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin: 5px 0 0 0;">Siapkan uang pas agar transaksi lebih cepat dan nyaman.</p>
            </div>
          `;
        }

        paymentVisualBox.style.opacity = "1";
      }, 200); // jeda 0.2 detik biar animasinya smooth
    });
  }

  // A. Tombol Bayar Sekarang Ditekan
  btnProcess.addEventListener("click", () => {
    // Loading State 1: Membuat Tagihan
    Swal.fire({
      title: "Membuat Tagihan API...",
      html: "Menghubungkan ke layanan pembayaran aman.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    // Jeda 1.5 detik seolah-olah nunggu API server
    setTimeout(() => {
      Swal.close();

      // Kalau pilih COD, langsung sukses tanpa modal gateway
      if (paymentMethod.value === "cod") {
        processSuccess();
      } else {
        // Tampilkan Modal Sandbox Gateway
        modalPayment.style.display = "flex";
      }
    }, 1500);
  });

  // B. Tombol Batal di Modal Gateway
  btnCancel.addEventListener("click", () => {
    modalPayment.style.display = "none";
    Swal.fire({
      icon: "error",
      title: "Dibatalkan",
      text: "Pembayaran belum diselesaikan.",
      confirmButtonColor: "var(--primary)",
    });
  });

  // C. Tombol Simulasi Sukses di Modal Gateway
  btnSimulateSuccess.addEventListener("click", () => {
    modalPayment.style.display = "none";

    // Loading State 2: Memverifikasi Pembayaran
    Swal.fire({
      title: "Memverifikasi Pembayaran...",
      html: "Menunggu konfirmasi dari bank.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    setTimeout(() => {
      processSuccess();
    }, 2000); // Tunggu 2 detik biar dramatis
  });

  // Fungsi Sukses dan Redirect
  function processSuccess() {
    Swal.fire({
      icon: "success",
      title: "Pembayaran Berhasil!",
      text: "Pesanan Anda sedang diproses oleh penjual.",
      confirmButtonColor: "var(--primary)",
      timer: 2500,
      timerProgressBar: true,
      willClose: () => {
        // LOMPAT KE HALAMAN TRACKING!
        window.location.href = "track.html";
      },
    });
  }
}

// ==========================================
// LOGIKA HALAMAN LACAK PESANAN (TRACKING)
// ==========================================
const mapTracker = document.getElementById("tracking-map");

if (mapTracker) {
  // 1. Inisialisasi Peta (Center di area Makassar/Gowa)
  const trackMap = L.map("tracking-map").setView([-5.1764, 119.4357], 12); // Kordinat tengah

  // Tambahkan TileLayer dari OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(trackMap);

  // 2. Tentukan Titik Pengirim dan Penerima
  const tokoLocation = [-5.2104, 119.3955]; // Kordinat Barombong (Gowa)
  const userLocation = [-5.1328, 119.4851]; // Kordinat Tamalanrea (Makassar)

  // Buat Custom Icon biar estetik
  const storeIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/3063/3063822.png", // Icon Toko
    iconSize: [35, 35],
    iconAnchor: [17, 35],
  });

  const userIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2928/2928886.png", // Icon Rumah
    iconSize: [35, 35],
    iconAnchor: [17, 35],
  });

  // Tambahkan Marker ke Peta
  L.marker(tokoLocation, { icon: storeIcon })
    .addTo(trackMap)
    .bindPopup("<b>JoseStore77</b><br>Barombong");
  L.marker(userLocation, { icon: userIcon })
    .addTo(trackMap)
    .bindPopup("<b>Lokasi Anda</b><br>Makassar");

  // 3. Gambar Garis Rute (Simulasi)
  const routeLine = L.polyline([tokoLocation, userLocation], {
    color: "#e74c3c", // Warna primary BeliKi
    weight: 4,
    dashArray: "10, 10", // Bikin garis putus-putus
    lineCap: "round",
  }).addTo(trackMap);

  // Pas-kan zoom peta agar kedua titik terlihat
  trackMap.fitBounds(routeLine.getBounds(), { padding: [30, 30] });

  // FITUR RESET ZOOM PETA
  const btnResetMap = document.getElementById("btn-reset-map");
  if (btnResetMap) {
    btnResetMap.addEventListener("click", () => {
      // Kembalikan pandangan kamera ke rute awal dengan animasi mulus
      trackMap.flyToBounds(routeLine.getBounds(), {
        padding: [30, 30],
        duration: 1.5, // Durasi terbang kembali
      });
    });
  }

  // ==========================================
  // LOGIKA TRACKING BARU & RATING MODAL
  // ==========================================
  const btnEndSim = document.getElementById("btn-end-sim");
  const modalRating = document.getElementById("rating-modal");

  if (btnEndSim) {
    btnEndSim.addEventListener(
      "click",
      () => {
        const timelineContainer = document.getElementById("tracking-timeline");
        document.getElementById("status-awal").classList.remove("active");

        const newStatuses = `
        <div class="timeline-item active" style="animation: fadeIn 0.5s;">
          <h5>Paket Telah Diterima</h5>
          <p class="desc">Pesanan telah diserahkan kepada Asman Aris.</p>
          <p class="time">Baru Saja</p>
        </div>
        <div class="timeline-item" style="animation: fadeIn 0.5s;">
          <h5>Pesanan Sedang Diantar</h5>
          <p class="desc">Kurir Daeng Mahdi meluncur ke lokasi Anda.</p>
          <p class="time">Hari Ini, 20:15 WITA</p>
        </div>
        <div class="timeline-item" style="animation: fadeIn 0.5s;">
          <h5>Paket Diserahkan ke Kurir</h5>
          <p class="desc">Toko menyerahkan paket ke BeliKi Express.</p>
          <p class="time">Hari Ini, 19:50 WITA</p>
        </div>
        <div class="timeline-item" style="animation: fadeIn 0.5s;">
          <h5>Pesanan Selesai Dikemas</h5>
          <p class="desc">Pesanan siap untuk di-pickup.</p>
          <p class="time">Hari Ini, 19:30 WITA</p>
        </div>
      `;
        // Masukkan tepat di bawah garis timeline
        timelineContainer
          .querySelector(".timeline-line")
          .insertAdjacentHTML("afterend", newStatuses);

        // 2. Ganti Info Kurir
        document.getElementById("courier-waiting").style.display = "none";
        document.getElementById("courier-assigned").style.display = "flex";

        // 3. Ubah Tombol Jadi "Beri Ulasan"
        btnEndSim.innerHTML =
          '<i class="fa-solid fa-star"></i> Beri Ulasan Sekarang';
        btnEndSim.style.backgroundColor = "var(--primary)";
        btnEndSim.style.color = "white";
        btnEndSim.style.border = "none";

        // 4. Siapkan Data Produk untuk Modal Rating (Ambil ID dari URL, atau fallback ke produk 1)
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get("id") || 1;
        const product = productsData.find((item) => item.id == productId);

        if (product) {
          document.getElementById("rating-prod-img").src = product.image;
          document.getElementById("rating-prod-name").innerText = product.name;
          document.getElementById("rating-store-name").innerHTML =
            `<i class="fa-solid fa-store"></i> ${product.seller}`;
        }

        // 5. Ganti Fungsi Klik Tombol untuk Buka Modal
        btnEndSim.onclick = () => {
          modalRating.style.display = "flex";
        };
      },
      { once: true },
    ); // Tetap pakai once: true biar gak beranak pinak wkwk
  }

  // LOGIKA BINTANG INTERAKTIF (1-5)
  const starGroups = document.querySelectorAll(".star-group");
  starGroups.forEach((group) => {
    const stars = group.querySelectorAll(".star-btn");
    stars.forEach((star, index) => {
      star.addEventListener("click", () => {
        // Reset semua bintang di grup ini jadi abu-abu
        stars.forEach((s) => s.classList.remove("active"));
        // Nyalakan bintang dari awal sampai yang diklik
        for (let i = 0; i <= index; i++) {
          stars[i].classList.add("active");
        }
      });
    });
  });

  // LOGIKA SUBMIT RATING
  const btnSubmitRating = document.getElementById("btn-submit-rating");
  if (btnSubmitRating) {
    btnSubmitRating.addEventListener("click", () => {
      modalRating.style.display = "none"; // Tutup Modal
      Swal.fire({
        icon: "success",
        title: "Terima Kasih!",
        text: "Ulasan Anda sangat berarti bagi pengembangan UMKM.",
        confirmButtonColor: "var(--primary)",
        timer: 2500,
        timerProgressBar: true,
        willClose: () => {
          window.location.href = "katalog.html";
        },
      });
    });
  }
}

// ==========================================
// HALAMAN KERANJANG (CART)
// ==========================================
const cartContainer = document.getElementById("cart-items-container");
const checkAllBtn = document.getElementById("check-all");
const summaryCount = document.getElementById("summary-count");
const summaryPrice = document.getElementById("summary-price");
const summaryTotal = document.getElementById("summary-total");
const btnCheckoutSelected = document.getElementById("btn-checkout-selected");
const btnCount = document.getElementById("btn-count");

// Fungsi Format Rupiah
const formatRp = (angka) => "Rp" + angka.toLocaleString("id-ID");

if (cartContainer) {
  // 1. Ambil data keranjang dari memori browser (misal isinya: [1, 2] -> ID produk)
  let cartMem = JSON.parse(localStorage.getItem("beliki_cart")) || [];

  // Hapus duplikat ID biar produk yang sama nggak muncul dobel di list awal
  cartMem = [...new Set(cartMem)];

  // ==========================================
  // 2. RENDER ITEM KERANJANG (DENGAN QUANTITY)
  // ==========================================
  const renderCart = () => {
    if (cartMem.length === 0) {
      cartContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; background: var(--bg-color); border-radius: 12px; border: 1px dashed var(--border-color);">
          <i class="fa-solid fa-cart-arrow-down fa-3x" style="margin-bottom: 15px; color: #ccc;"></i>
          <p style="color: var(--text-muted);">Keranjangmu masih kosong nih. Yuk belanja produk UMKM!</p>
          <a href="index.html" style="display: inline-block; margin-top: 10px; padding: 10px 20px; background: var(--primary); color: white; border-radius: 8px; text-decoration: none; font-weight: bold;">Mulai Belanja</a>
        </div>`;
      checkAllBtn.disabled = true;
      return;
    }

    cartContainer.innerHTML = "";

    cartMem.forEach((id) => {
      const product = productsData.find((p) => p.id == id);
      if (product) {
        cartContainer.innerHTML += `
          <div class="cart-item" style="background: var(--bg-color); padding: 16px; border-radius: 12px; border: 1px solid var(--border-color); display: flex; align-items: center; gap: 15px;">
            <input type="checkbox" class="cart-checkbox" style="width: 18px; height: 18px; cursor: pointer;">
            
            <img src="${product.image}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
            
            <div style="flex: 1;">
              <h4 style="margin: 0 0 5px 0;">${product.name}</h4>
              <p style="margin: 0 0 5px 0; font-size: 0.85rem; color: var(--text-muted);"><i class="fa-solid fa-store"></i> ${product.seller}</p>
              <p style="margin: 0; font-weight: bold; color: var(--primary);">${formatRp(product.price)}</p>
            </div>
            
            <div style="display: flex; align-items: center; border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; margin-right: 10px;">
              <button class="btn-qty-minus" style="padding: 5px 12px; background: var(--color-bg); border: none; cursor: pointer; font-weight: bold; color:var(--text-color);">-</button>
              
              <input type="number" class="input-qty" data-id="${product.id}" data-price="${product.price}" value="1" min="1" max="99" style="width: 40px; color:var(--text-color); background: var(--bg-color); text-align: center; border: none; border-left: 1px solid var(--border-color); border-right: 1px solid var(--border-color); outline: none; font-weight: bold; font-family: var(--font-body);">
              
              <button class="btn-qty-plus" style="padding: 5px 12px; background: var(--color-bg); border: none; cursor: pointer; font-weight: bold; color:var(--text-color);">+</button>
            </div>

            <button onclick="hapusDariKeranjang(${product.id})" style="background: transparent; border: none; color: #e74c3c; cursor: pointer; font-size: 1.2rem; padding: 10px; transition: 0.2s;"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        `;
      }
    });

    attachEvents(); // Pasang semua sensor klik!
  };

  // ==========================================
  // 3. LOGIKA KALKULASI TOTAL (Harga x Qty)
  // ==========================================
  const calculateTotal = () => {
    const cartItems = document.querySelectorAll(".cart-item");
    let totalHarga = 0;
    let totalBarang = 0;
    let selectedPayload = []; // <--- Ini Koper Data yang akan dibawa ke Checkout!

    cartItems.forEach((item) => {
      const cb = item.querySelector(".cart-checkbox");
      const qtyInput = item.querySelector(".input-qty");

      // Jika dicentang, masukkan ke hitungan
      if (cb && cb.checked) {
        let price = parseInt(qtyInput.getAttribute("data-price"));
        let id = qtyInput.getAttribute("data-id");
        let qty = parseInt(qtyInput.value);

        totalHarga += price * qty; // Harga dikali jumlah
        totalBarang += qty; // Total item bertambah

        // Masukkan ke koper data
        selectedPayload.push({ id: id, qty: qty });
      }
    });

    // Update Teks Ringkasan Belanja
    summaryCount.innerText = totalBarang;
    btnCount.innerText = totalBarang;
    summaryPrice.innerText = formatRp(totalHarga);
    summaryTotal.innerText = formatRp(totalHarga);

    // Aktifkan / Matikan Tombol Checkout
    if (selectedPayload.length > 0) {
      btnCheckoutSelected.disabled = false;
      btnCheckoutSelected.style.opacity = "1";
    } else {
      btnCheckoutSelected.disabled = true;
      btnCheckoutSelected.style.opacity = "0.5";
    }

    // SIMPAN KOPER DATA KE MEMORI UNTUK CHECKOUT
    localStorage.setItem("checkoutItems", JSON.stringify(selectedPayload));
  };

  // ==========================================
  // 4. PASANG SENSOR KLIK (Checkbox & Tombol Qty)
  // ==========================================
  const attachEvents = () => {
    const checkboxes = document.querySelectorAll(".cart-checkbox");
    const qtyInputs = document.querySelectorAll(".input-qty");
    const minusBtns = document.querySelectorAll(".btn-qty-minus");
    const plusBtns = document.querySelectorAll(".btn-qty-plus");

    // Sensor Checkbox
    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        calculateTotal();
        const allChecked = Array.from(checkboxes).every((c) => c.checked);
        checkAllBtn.checked = allChecked;
      });
    });

    checkAllBtn.addEventListener("change", function () {
      checkboxes.forEach((cb) => (cb.checked = this.checked));
      calculateTotal();
    });

    // Sensor Tombol Minus
    minusBtns.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        let val = parseInt(qtyInputs[index].value);
        if (val > 1) {
          qtyInputs[index].value = val - 1;
          calculateTotal(); // Hitung ulang harga seketika!
        }
      });
    });

    // Sensor Tombol Plus
    plusBtns.forEach((btn, index) => {
      btn.addEventListener("click", () => {
        let val = parseInt(qtyInputs[index].value);
        if (val < 99) {
          // Batas maksimal biar nggak jebol wkwk
          qtyInputs[index].value = val + 1;
          calculateTotal(); // Hitung ulang harga seketika!
        }
      });
    });

    // Sensor Jika Diubah Manual Ketik Angka
    qtyInputs.forEach((input) => {
      input.addEventListener("change", () => {
        if (input.value < 1 || isNaN(input.value)) input.value = 1;
        calculateTotal();
      });
    });
  };

  // 5. Fungsi Hapus Item dari Keranjang
  window.hapusDariKeranjang = (id) => {
    cartMem = cartMem.filter((item) => item != id); // Buang ID dari array
    localStorage.setItem("beliki_cart", JSON.stringify(cartMem)); // Simpan memori baru
    renderCart(); // Render ulang
    calculateTotal(); // Hitung ulang
    checkAllBtn.checked = false; // Reset pilih semua
  };

  // 6. Eksekusi Tombol Checkout
  btnCheckoutSelected.addEventListener("click", () => {
    // Alihkan ke halaman checkout dengan elegan
    Swal.fire({
      title: "Memproses Pesanan...",
      timer: 1500,
      didOpen: () => Swal.showLoading(),
    }).then(() => {
      window.location.href = "checkout.html?mode=cart";
    });
  });

  // Jalankan fungsi pertama kali
  renderCart();
}

// ==========================================
// HALAMAN PESANAN SAYA (VERSI INTERAKTIF)
// ==========================================
const pesananContainer = document.getElementById("pesanan-container");

if (pesananContainer) {
  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(number);

  // 1. DATA DUMMY KOMPLIT UNTUK SEMUA STATUS
  let myOrders = JSON.parse(localStorage.getItem("beliki_orders"));

  if (!myOrders || myOrders.length === 0) {
    // Kita buatkan 4 pesanan bohongan yang mewakili setiap status
    myOrders = [
      {
        trxId: "TRX-112233C",
        date: "16 Juni 2026", // Realistis hari ini
        status: "Belum Bayar",
        store: "Toko Batik Desa",
        items: [
          {
            id: productsData[2] ? productsData[2].id : productsData[0].id,
            qty: 1,
          },
        ],
        total:
          (productsData[2] ? productsData[2].price : productsData[0].price) +
          15000 +
          1000,
      },
      {
        trxId: "TRX-998877D",
        date: "15 Juni 2026",
        status: "Dikemas",
        store: "Kreasi Tenun Kita",
        items: [
          {
            id: productsData[3] ? productsData[3].id : productsData[0].id,
            qty: 3,
          },
        ],
        total:
          (productsData[3] ? productsData[3].price : productsData[0].price) *
            3 +
          15000 +
          1000,
      },
      {
        trxId: "TRX-882910B",
        date: "14 Juni 2026",
        status: "Dikirim",
        store: "Toko Cemilan Nusantara",
        items: [{ id: productsData[0].id, qty: 2 }],
        total: productsData[0].price * 2 + 15000 + 1000,
      },
      {
        trxId: "TRX-441092A",
        date: "12 Juni 2026",
        status: "Selesai",
        store: "Dapur Kue Warisan",
        items: [{ id: productsData[1].id, qty: 1 }],
        total: productsData[1].price + 15000 + 1000,
      },
    ];
    localStorage.setItem("beliki_orders", JSON.stringify(myOrders));
  }

  // 2. FUNGSI RENDER PESANAN BERDASARKAN FILTER TAB
  const renderPesanan = (filterStatus = "Semua") => {
    pesananContainer.innerHTML = ""; // Kosongkan wadah

    // Saring data berdasarkan tab yang aktif
    const filteredOrders =
      filterStatus === "Semua"
        ? myOrders
        : myOrders.filter((order) => order.status === filterStatus);

    if (filteredOrders.length === 0) {
      pesananContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; background: var(--bg-color); border-radius: 12px; border: 1px dashed var(--border-color);">
          <i class="fa-solid fa-box-open fa-3x" style="color: #ccc; margin-bottom: 15px;"></i>
          <p style="color: var(--text-muted); margin: 0;">Tidak ada pesanan untuk status "${filterStatus}".</p>
        </div>
      `;
      return;
    }

    // Render kartu pesanan
    filteredOrders.forEach((order) => {
      const mainProduct = productsData.find((p) => p.id == order.items[0].id);

      if (mainProduct) {
        // Tentukan Warna & Tombol Aksi Berdasarkan Status
        let statusColor = "#3498db"; // Biru default
        let btnAksi = "";

        if (order.status === "Belum Bayar") {
          statusColor = "#e74c3c"; // Merah
          btnAksi = `<button onclick="bayarSekarangPopUp('${order.trxId}', ${order.total})" style="padding: 8px 16px; background: #e74c3c; color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;"><i class="fa-solid fa-wallet"></i> Bayar Sekarang</button>`;
        } else if (order.status === "Dikemas") {
          statusColor = "#f39c12"; // Oranye
          btnAksi = `<button style="padding: 8px 16px; background: #f4f7f6; color: var(--text-muted); border: 1px solid var(--border-color); border-radius: 8px; font-weight: bold; cursor: not-allowed;"><i class="fa-solid fa-box"></i> Sedang Diproses</button>`;
        } else if (order.status === "Dikirim") {
          statusColor = "#3498db"; // Biru
          btnAksi = `<button onclick="window.location.href='track.html'" style="padding: 8px 16px; background: var(--primary); color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;"><i class="fa-solid fa-truck-fast"></i> Lacak Pesanan</button>`;
        } else if (order.status === "Selesai") {
          statusColor = "#27ae60"; // Hijau
          btnAksi = `<button onclick="window.location.href='detail.html?id=${mainProduct.id}'" style="padding: 8px 16px; background: white; color: var(--primary); border: 1px solid var(--primary); border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;"><i class="fa-solid fa-rotate-right"></i> Beli Lagi</button>`;
        }

        pesananContainer.innerHTML += `
          <div class="order-card">
            
            <div class="order-card-header">
              <div class="order-store-info">
                <i class="fa-solid fa-store store-icon"></i>
                <span class="store-name">${order.store || mainProduct.seller}</span>
                <span class="order-date">${order.date}</span>
              </div>
              <div class="order-status-badge" style="color: ${statusColor}; background: ${statusColor}15;">
                ${order.status}
              </div>
            </div>

            <div class="order-card-body">
              <img src="${mainProduct.image}" class="order-product-img">
              <div class="order-product-details">
                <h4 class="order-product-name">${mainProduct.name}</h4>
                <p class="order-qty-price">${order.items[0].qty} Barang x ${formatRupiah(mainProduct.price)}</p>
                ${order.items.length > 1 ? `<p class="order-more-items">+ ${order.items.length - 1} produk lainnya</p>` : ""}
              </div>
              <div class="order-total-section">
                <p class="total-label-text">Total Belanja</p>
                <h3 class="total-amount-text">${formatRupiah(order.total)}</h3>
              </div>
            </div>

            <div class="order-card-footer">
               <span class="order-trx-id">No. Pesanan: ${order.trxId}</span>
               <div class="order-action-btn">
                 ${btnAksi}
               </div>
            </div>

          </div>
        `;
      }
    });
  };

  // Render pertama kali (tampilkan Semua)
  renderPesanan("Semua");

  // 3. FUNGSI FILTER TAB INTERAKTIF
  const tabs = document.querySelectorAll(".tab-pesanan");
  tabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      // Ubah gaya tab yang aktif
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.style.borderBottom = "none";
        t.style.color = "var(--text-muted)";
      });
      this.classList.add("active");
      this.style.borderBottom = "3px solid var(--primary)";
      this.style.color = "var(--primary)";

      const statusYangDipilih = this.innerText.trim();

      // Efek loading ringan sebelum data diganti
      pesananContainer.style.opacity = "0.4";
      setTimeout(() => {
        renderPesanan(statusYangDipilih);
        pesananContainer.style.opacity = "1";
      }, 200);
    });
  });

  // 4. POP-UP JALAN PINTAS PEMBAYARAN
  window.bayarSekarangPopUp = (trxId, total) => {
    const nomorVA =
      "8800 " +
      Math.floor(1000 + Math.random() * 9000) +
      " " +
      Math.floor(1000 + Math.random() * 9000);

    Swal.fire({
      title: "Selesaikan Pembayaran",
      html: `
        <div style="text-align: center; margin-top: 10px;">
          <p style="color: var(--text-muted); margin-bottom: 5px;">Total Tagihan</p>
          <h2 style="color: var(--primary); margin: 0 0 20px 0;">${formatRupiah(total)}</h2>
          
          <div style="background: #f8f9fa; padding: 15px; border-radius: 12px; border: 1px dashed #ccc;">
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0 0 10px 0;">Transfer Virtual Account (Otomatis Dicek)</p>
            <div style="background: white; padding: 12px 20px; border-radius: 8px; border: 1px solid var(--border-color); display: inline-block;">
              <h3 style="margin: 0; letter-spacing: 2px; color: var(--admin-dark);">${nomorVA}</h3>
            </div>
            <p style="font-size: 0.8rem; color: var(--text-muted); margin: 10px 0 0 0;">Batas waktu: 23:59 WITA</p>
          </div>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: '<i class="fa-solid fa-check"></i> Saya Sudah Bayar',
      cancelButtonText: "Nanti Saja",
      confirmButtonColor: "#27ae60",
      cancelButtonColor: "#e74c3c",
    }).then((result) => {
      if (result.isConfirmed) {
        // Efek loading memproses pembayaran
        Swal.fire({
          title: "Memverifikasi...",
          text: "Mengecek pembayaranmu dengan sistem Bank.",
          timer: 2000,
          didOpen: () => Swal.showLoading(),
        }).then(() => {
          // Sulap prototipe: Pindahkan status dari Belum Bayar jadi Dikemas!
          const pesananAkanDiupdate = myOrders.find((o) => o.trxId === trxId);
          if (pesananAkanDiupdate) {
            pesananAkanDiupdate.status = "Dikemas";
            localStorage.setItem("beliki_orders", JSON.stringify(myOrders));

            // Render ulang tab "Semua" atau pindah otomatis ke tab "Dikemas"
            document.querySelectorAll(".tab-pesanan")[2].click(); // Simulasikan klik tab Dikemas

            Swal.fire(
              "Berhasil!",
              "Pembayaran telah diterima, pesananmu sedang dikemas oleh UMKM.",
              "success",
            );
          }
        });
      }
    });
  };
}

// ==========================================
// REKOMENDASI BERDASARKAN PENCARIAN TERAKHIR
// ==========================================
const renderPersonalizedActivity = () => {
  const sectionActivity = document.getElementById(
    "activity-recommendation-section",
  );
  const gridActivity = document.getElementById("activity-product-grid");
  const textSearch = document.getElementById("last-search-text");

  // Pastikan elemennya ada di halaman (mencegah error kalau dibuka di halaman selain index)
  if (!sectionActivity || !gridActivity) return;

  // 1. Cek isi memori: Apakah user pernah mencari sesuatu?
  const lastSearch = localStorage.getItem("beliki_last_search");

  if (lastSearch) {
    // 2. Cari produk yang Nama ATAU Kategorinya mirip dengan apa yang dia cari
    const matchedProducts = productsData
      .filter(
        (prod) =>
          prod.name.toLowerCase().includes(lastSearch) ||
          prod.category.toLowerCase().includes(lastSearch),
      )
      .slice(0, 4); // Ambil maksimal 4 produk biar rapi di grid!

    // 3. Kalau ada produk yang cocok, TAMPILKAN!
    if (matchedProducts.length > 0) {
      sectionActivity.style.display = "block"; // Munculkan section
      textSearch.innerText = `"${lastSearch}"`; // Ganti teks judul

      let htmlContent = "";
      matchedProducts.forEach((prod) => {
        // Template Card Produk Standar
        htmlContent += `
                    <div class="product-card" style="animation: fadeIn 0.5s;">
          <a href="detail.html?id=${prod.id}" style="text-decoration: none; color: inherit;">
            <div class="card-img-box" style="position: relative; overflow: hidden; border-radius: 12px;">
              <img src="${prod.image}" style="width: 100%; height: 150px; object-fit: cover;">
              <div style="position: absolute; bottom: 10px; left: 10px; background: var(--bg-color); padding: 4px 8px; border-radius: 6px; font-size: 0.8rem; font-weight: bold;">
                <i class="fa-solid fa-location-dot" style="color: var(--primary);"></i> ${prod.lokasiSeller || kota}
              </div>
            </div>
            <div style="padding: 12px;">
              <h4 style="margin: 0 0 8px 0;">${prod.name}</h4>
              <p style="color: var(--primary); font-weight: bold; margin: 0;">Rp${prod.price.toLocaleString("id-ID")}</p>
            </div>
          </a>
        </div>
                `;
      });
      gridActivity.innerHTML = htmlContent;
    } else {
      // Kalau pernah nyari tapi produknya ga ketemu (misal nyari "Pesawat Terbang"), sembunyikan sectionnya
      sectionActivity.style.display = "none";
    }
  }
};

// Eksekusi fungsi ini saat halaman baru saja beres dimuat!
document.addEventListener("DOMContentLoaded", () => {
  renderPersonalizedActivity();
});

// ==========================================
// LEMPAR KATEGORI DARI BERANDA
// ==========================================
const goToKategori = (namaKategori) => {
    // Alihkan ke halaman katalog dengan membawa parameter kategori
    window.location.href = `katalog.html?kategori=${encodeURIComponent(namaKategori)}`;
};

// ==========================================
// PENANGKAP KATEGORI (AUTO-FILTER MIXITUP)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Baca URL saat ini
    const urlParams = new URLSearchParams(window.location.search);
    const filterKategori = urlParams.get('kategori');

    if (filterKategori) {
        // 2. Susun format class MixItUp (misal: .kuliner)
        // Pastikan format class-nya sesuai dengan yang ada di data-filter 
        const targetFilter = `.${filterKategori.toLowerCase()}`;
        
        // 3. Cari tombol filter yang punya atribut data-filter tersebut
        const filterButton = document.querySelector(`button[data-filter="${targetFilter}"]`);

        if (filterButton) {
            // 4. KLIK SECARA GAIB! 
            // Ini akan memicu MixItUp sekaligus mengubah warna tombol jadi aktif
            setTimeout(() => {
                filterButton.click();
            }, 100); // Kasih jeda 100ms biar MixItUp selesai bernapas (inisialisasi) dulu
        }
    }
});