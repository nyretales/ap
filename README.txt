ARUNGPALAKKA APPAREL — THE BUGIS HERITAGE COLLECTION (PREVIEW)

Cara menjalankan: ekstrak ZIP, buka index.html (atau Live Server di VS Code).

Isi:
- Intro 3D perspektif: kartu mockup kaos mengalir ke arah penonton. Tombol masuk berupa pil liquid glass
  (WebGL) dengan logo kecil di tengahnya; saat diklik pil melebar 50%, lalu halaman berganti ke halaman utama.
  Kode tombol: glass-button.js. Yang bisa diubah ada di bagian "nilai yang boleh diubah" di atas file itu
  (TEXT = tulisan kecil yang berjejer di dalam kaca, FONT_PX/ROW_H = ukuran dan jarak barisnya, WIDEN = lebar saat diklik, ENTER_AFTER = jeda sebelum pindah halaman).
  Warna isi kaca (emas) dan tulisan kecilnya: --glass-ground, --glass-type, --glass-gold di style.css (.glass).
  Logo di tengah tombol disematkan di glass-button.js (LOGO_SRC, dari assets/logo-entry.webp, 160px).
  Bila logo diganti, buat ulang data URI-nya. Tanpa WebGL, tombol tampil sebagai pil emas polos.
- 14 koleksi dari folder desain (Angngarru', Arung Palakka, Badik, Budaya Bugis, Bugis Typografi,
  AP Full Print, Massaung Manu, Mattompang Kawali, Pengantin Tak Direstui, Phinisi,
  Rumah Bugis, Sigajang Rilaleng Lipa, Wali Pitue) + Bone Infografis, total 181 mockup (assets/tees).
- Modal produk: galeri varian, kisah, pesan koleksi, pre-order via WhatsApp.
- Form Early Access -> WhatsApp.

Yang perlu kamu cek/ganti (script.js bagian `products`, index.html):
- Harga: tampil harga coret + harga diskon "Launching Month" (WAS_PRICE di script.js; harga diskon = field price di products).
- Nomor WhatsApp (WA_NUMBER) masih nomor lama: 082319527214.
- Logo resmi: assets/logo.png (emas, transparan).
- Mockup "Budaya Bugis" no.15 (latar abu-abu) tidak dipakai.

Tema halaman utama (glassmorphism):
- Latar: kain warna-warni berlipat (assets/fabric-bg.webp), tetap di tempat saat halaman digulir. Panel-panel di atasnya
  berupa kaca asap (buram + garis tepi terang). Aturan tema ada di bagian paling bawah style.css, hanya berlaku di
  .store dan .product-modal, jadi intro tidak berubah.
- Mengganti kain: python tools/make-fabric.py (butuh numpy, scipy, pillow). Atau cukup timpa assets/fabric-bg.webp dengan gambar lain.
- Terang-gelap kain: ubah dua angka rgba(14,4,22,...) di .fabric::after (style.css). Warna isi kaca: --base di bagian itu.

Kartu kategori (menggantikan filter):
- Bagian "Setiap desain punya cerita" kini berisi 14 kartu kategori. Ketuk kartu -> terbalik, menampilkan satu kaos acak dari kategori itu
  (berbeda tiap kali dibalik). Ketuk kaosnya -> halaman kategori (#k-<key>) berisi semua kaos + harga; ketuk kaos -> jendela produk.
- Keterangan singkat di depan kartu: field `short` di script.js (products). Gaya: bagian paling bawah style.css.

LAPISAN "AGENTIC LIQUID GLASS" (sesuai ubah_situs.md) — ditambahkan di atas fondasi, tanpa mengubahnya:
- Bento showcase (index.html, di #catView sebelum #catGrid): klik -> openProduct() yang sudah ada.
- Kurator Heritage (curator.js, rule-based tanpa LLM): pil melayang (muncul setelah enterStore() + scroll 30%),
  tombol di Shop, kartu di Bento. Nama persona: konstanta CURATOR_NAME di curator.js. "Ulangi" dan "Matikan Kurator" selalu ada.
- Chip alasan di modal produk: REASONS di script.js. Field tags per produk: ditambahkan di products[] (tidak mengubah field lain).
- Approval Gate sebelum WhatsApp: openApprovalGate() di script.js (dipakai modal produk dan Kurator).
- Gaya: blok baru di paling bawah style.css (token --glass-*, .glass-card, .agent-pill, .reason-chip, .bento-*, .curator-*, .approval-*).
- Tidak diubah: glass-button.js, initIntroGallery, palet, WAS_PRICE, font, assets/.
