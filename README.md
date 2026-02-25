# 🚀 Portfolio Website

Website portofolio personal yang dibangun menggunakan **HTML**, **CSS**, dan **JavaScript** murni dengan arsitektur modular.

## 📋 Fitur

- ✅ **Beranda** - Landing page dengan typing effect dan animasi
- ✅ **Profil Diri** - Informasi latar belakang dan pendidikan
- ✅ **Skills & Minat** - Skill progress bar dan soft skills
- ✅ **Penugasan** - Penugasan 2, 3, dan 4 dengan penjelasan
- ✅ **Portofolio / Proyek** - Gallery proyek dengan filter kategori
- ✅ **Riwayat Organisasi** - Pengalaman berorganisasi
- ✅ **Kontak** - Form kontak dengan validasi

## 🛠️ Teknologi

| Teknologi | Keterangan |
|-----------|------------|
| HTML5 | Struktur semantik |
| CSS3 | Styling modular dengan CSS Variables |
| JavaScript ES6+ | Logika interaktif modular (IIFE pattern) |
| Font Awesome | Ikon |
| Google Fonts | Tipografi (Inter, JetBrains Mono) |

## 📁 Struktur Proyek

```
portfolio-website/
├── index.html              # Halaman utama
├── README.md               # Dokumentasi
├── css/
│   ├── variables.css       # Design tokens & CSS variables
│   ├── base.css            # Reset & base styles
│   ├── navbar.css          # Navigasi
│   ├── hero.css            # Section beranda/hero
│   ├── about.css           # Section profil diri
│   ├── skills.css          # Section skills & minat
│   ├── assignments.css     # Section penugasan
│   ├── portfolio.css       # Section portofolio
│   ├── contact.css         # Section kontak
│   ├── footer.css          # Footer
│   ├── animations.css      # Animasi CSS
│   └── responsive.css      # Responsive breakpoints
├── js/
│   ├── utils.js            # Utility functions
│   ├── navbar.js           # Navigasi & mobile menu
│   ├── typing.js           # Typing/typewriter effect
│   ├── scroll-animations.js # Scroll reveal animations
│   ├── skills.js           # Skill bar animations
│   ├── portfolio.js        # Portfolio filter & effects
│   ├── contact.js          # Contact form handling
│   └── main.js             # Entry point / initializer
└── assets/                 # Gambar & media
```

## 🚀 Cara Menjalankan

1. Clone repository ini:
   ```bash
   git clone https://github.com/username/portfolio-website.git
   ```

2. Buka file `index.html` di browser modern, atau gunakan Live Server:
   ```bash
   # Dengan Python
   python3 -m http.server 8000

   # Dengan Node.js
   npx serve .
   ```

3. Akses di browser: `http://localhost:8000`

## 🎨 Fitur Desain

- **Dark Theme** - Tema gelap dengan aksen indigo & cyan
- **Glassmorphism** - Efek kaca pada navbar dan kartu
- **Animasi Scroll** - Reveal animation menggunakan IntersectionObserver
- **Typing Effect** - Efek ketik otomatis di hero section
- **Responsive** - Mendukung desktop, tablet, dan mobile
- **3D Hover** - Efek tilt pada kartu portofolio
- **Progress Bars** - Animasi progress bar pada skills

## 📝 Kustomisasi

Untuk mengkustomisasi konten:
1. Edit `index.html` untuk mengubah teks dan informasi pribadi
2. Edit `css/variables.css` untuk mengubah warna, font, dan spacing
3. Tambahkan gambar ke folder `assets/`

## 🌐 Deployment

Website ini dapat di-deploy menggunakan:
- [Cloudflare Pages](https://pages.cloudflare.com/)
- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)

<!-- Jika sudah di-deploy, tambahkan link di bawah ini -->
<!-- **🔗 Live Website:** [https://your-portfolio.pages.dev](https://your-portfolio.pages.dev) -->

## 📄 Lisensi

© 2026 - Dibuat untuk Penugasan Portofolio
