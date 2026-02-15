# 🌍 EcoRisk Assessment Platform

Platform analisis risiko ekologi terintegrasi untuk penilaian komprehensif risiko bencana, dampak ekonomi, dan keberlanjutan lingkungan.

## 📋 Deskripsi

EcoRisk Assessment Platform adalah sistem web-based yang mengintegrasikan data dari 6 kementerian/lembaga nasional untuk memberikan analisis risiko yang akurat dan komprehensif terhadap proyek-proyek pembangunan.

## ✨ Fitur Utama

### 1. **Landing Page**
- Hero section dengan CTA jelas
- Statistik platform real-time
- National Ecological Data Grid visualization
- Responsive design dengan animasi modern
- **Navigasi interaktif** (Fitur, Tentang, Kontak dengan modal)

### 2. **Risk Assessment Engine**
- Input 13+ parameter untuk analisis komprehensif
- **💡 Tooltip bantuan** pada setiap input field
- **🔄 Unit converter** (Juta ↔ Miliar Rupiah)
- Perhitungan real-time dengan 3 komponen utama:
  - Risk Analysis (Bencana & Exposure)
  - Economic Analysis (Revenue, Costs, NEB)
  - Sustainability Score (Ekonomi, Lingkungan, Sosial)

### 3. **Visual Analytics**
- **Doughnut Chart**: Distribusi faktor risiko
- **Bar Chart**: Analisis ekonomi komparatif
- **Metric Cards**: 8+ metrik detail dengan color coding
- **Progress Bars**: Visualisasi risk score dinamis

### 4. **Intelligent Explanation System**
- Modal penjelasan komprehensif
- Breakdown perhitungan step-by-step
- Rekomendasi otomatis berdasarkan hasil
- Formula transparansi penuh

### 5. **Interactive UI Elements** ⭐ NEW
- **Tooltip System**: Hover/click pada icon (?) untuk penjelasan detail
- **Modal About**: Informasi lengkap tentang platform
- **Modal Contact**: Detail kontak dan jam operasional
- **Smooth Scrolling**: Navigasi antar section yang mulus
- **Unit Converter**: Toggle antara Juta dan Miliar Rupiah

## 🎨 Design System

### Color Palette
```css
Primary: Amber/Gold (#fbbf24, #f59e0b)
Background: Slate Dark (#0f172a, #1e293b)
Success: Green (#22c55e, #4ade80)
Warning: Amber (#fbbf24, #fcd34d)
Danger: Red (#ef4444, #f87171)
```

### Typography
- Font Family: System UI / Tailwind Default
- Weights: 300 (Light), 400 (Regular), 600 (Semibold), 700 (Bold)

### Components
- Glassmorphism effects
- Gradient backgrounds
- Hover animations
- Responsive grids

## 📊 Calculation Model

### Risk Score Formula
```
Risk Score (0-100) = 
  (Loss-Benefit Ratio × 40%) +
  (Inverse Sustainability × 30%) +
  (NEB Risk Factor × 30%)
```

### Sustainability Score
```
Sustainability = 
  (Economic × 40%) +
  (Environmental × 35%) +
  (Social × 25%)
```

### Net Economic Benefit (NEB)
```
NEB = Gross Profit - Environmental Costs - Expected Loss + Economic Benefit
```

## 🚀 Instalasi & Penggunaan

### Quick Start
1. Download semua files
2. Buka `index.html` di browser modern
3. Tidak perlu instalasi server atau dependencies

### Struktur Folder
```
risk-assessment-project/
│
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Custom CSS
├── js/
│   └── app.js          # JavaScript logic
└── README.md           # Documentation
```

### Dependencies
- **Tailwind CSS**: Via CDN (https://cdn.tailwindcss.com)
- **Chart.js**: Via CDN (https://cdn.jsdelivr.net/npm/chart.js)
- **Font Awesome**: Via CDN (6.4.0)

## 💻 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🔧 Customization

### Mengubah Color Palette
Edit `tailwind.config` atau override di `styles.css`:
```css
:root {
  --primary-color: #your-color;
  --secondary-color: #your-color;
}
```

### Menambah Data Source
Edit section Data Grid di `index.html`:
```html
<div class="data-source-card">
  <!-- Your data source -->
</div>
```

### Modifikasi Formula
Edit fungsi `performCalculations()` di `app.js`

## 📈 Features Breakdown

### Input Parameters
**Risk Data (7 parameters):**
- Populasi terpapar
- Luas lahan
- Nilai properti & infrastruktur
- Frekuensi bencana historis
- Dampak deforestasi
- Vulnerability index

**Economic Data (8 parameters):**
- Produksi tahunan
- Harga per unit
- Biaya operasional
- Emisi karbon
- Kerusakan lahan
- Harga karbon
- Biaya reklamasi
- Manfaat ekonomi

### Output Metrics
- Risk Score (0-100)
- Status (Approved/Conditional/Rejected)
- Sustainability Score (0-100)
- Economic, Environmental, Social scores
- Net Economic Benefit (NEB)
- Expected Annual Loss
- Total Impact
- 8+ detailed metrics

## 🎯 Use Cases

1. **Pemerintah**: Evaluasi kelayakan proyek pembangunan
2. **Investor**: Due diligence risiko investasi
3. **Developer**: Self-assessment sebelum perizinan
4. **Konsultan**: Analisis komprehensif untuk klien
5. **Akademisi**: Riset keberlanjutan pembangunan

## 💡 Fitur Tooltip & Help System

Setiap input field dilengkapi dengan icon (?) yang memberikan penjelasan detail tentang:
- Apa yang harus diinput
- Bagaimana data digunakan dalam perhitungan
- Contoh nilai yang sesuai
- Pentingnya parameter tersebut

**Cara Menggunakan Tooltip:**
- **Desktop**: Hover mouse pada icon (?)
- **Mobile/Touch**: Tap pada icon (?)
- Tooltip akan muncul dengan penjelasan lengkap

## 🔄 Unit Converter

Platform mendukung 2 format nilai moneter:
- **Juta Rupiah**: Default, untuk proyek skala menengah
- **Miliar Rupiah**: Untuk proyek skala besar

**Cara Menggunakan:**
1. Klik tombol "Juta" atau "Miliar" di atas form
2. Nilai akan otomatis dikonversi
3. Semua perhitungan tetap akurat terlepas dari unit yang dipilih

**Field yang Terpengaruh:**
- Nilai Properti
- Nilai Infrastruktur
- Biaya Operasional
- Biaya Reklamasi
- Manfaat Ekonomi

## 🔐 Data Privacy

- Semua perhitungan dilakukan di client-side
- Tidak ada data yang dikirim ke server
- LocalStorage untuk auto-save (optional)
- Dapat dijalankan offline setelah load pertama

## 📱 Responsive Design

- Mobile: Optimized untuk layar 320px+
- Tablet: Grid layouts adapt otomatis
- Desktop: Full feature experience
- Touch-friendly UI elements

## 🐛 Known Issues & Solutions

### Issue: Chart tidak muncul
**Solution**: Pastikan Chart.js CDN loaded dengan benar
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

### Issue: Styling tidak muncul
**Solution**: Periksa Tailwind CSS CDN
```html
<script src="https://cdn.tailwindcss.com"></script>
```

### Issue: Icons tidak tampil
**Solution**: Pastikan Font Awesome CDN active
```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
```

## 🔄 Updates & Roadmap

### Version 1.0 (Current)
- ✅ Landing page dengan Data Grid
- ✅ Comprehensive risk calculator
- ✅ Visual charts (Doughnut + Bar)
- ✅ Explanation modal system
- ✅ Responsive design

### Planned Features
- [ ] PDF export report
- [ ] Historical data comparison
- [ ] Multi-project portfolio analysis
- [ ] API integration untuk real data
- [ ] Multi-language support
- [ ] Dark/Light mode toggle

## 👨‍💻 Development

### Local Development
1. Clone repository
2. Open `index.html` in browser
3. Edit files dengan code editor favorit
4. Refresh browser untuk melihat changes

### Production Deployment
1. Upload semua files ke web hosting
2. Pastikan CDN dapat diakses
3. Configure domain/subdomain
4. Optional: Setup CDN untuk assets

## 📞 Support & Contact

Untuk pertanyaan, bug reports, atau feature requests:
- Email: support@ecorisk.id
- GitHub Issues: [Link repository]
- Documentation: [Link docs]

## 📄 License

MIT License - Free to use for commercial and personal projects

## 🙏 Credits

- Design: Modern glassmorphism trend
- Charts: Chart.js library
- Icons: Font Awesome
- CSS Framework: Tailwind CSS

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Author**: EcoRisk Development Team
