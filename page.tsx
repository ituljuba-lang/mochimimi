 "use client";

import { useMemo, useState } from "react";
import { brands, outlets } from "./data";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedOutlet, setSelectedOutlet] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filters = ["Semua", "Coffee", "Tea", "Ice cream & tea", "Tea & drinks"];
  const filteredBrands = useMemo(() => {
    return brands.filter((brand) => {
      const matchesQuery = `${brand.name} ${brand.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = activeFilter === "Semua" || brand.category === activeFilter;
      return matchesQuery && matchesFilter;
    });
  }, [query, activeFilter]);

  const currentBrand = brands.find((brand) => brand.id === selectedBrand);
  const brandOutlets = outlets.filter((outlet) => outlet.brandId === selectedBrand);

  function resetSelection() {
    setSelectedBrand(null);
    setSelectedOutlet(null);
  }

  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        Satu tempat untuk pesan berbagai minuman favoritmu
      </div>

      <header className="site-header">
        <a className="wordmark" href="#" onClick={resetSelection} aria-label="MochiMimi home">
          <span className="logo-mark">m</span>
          <span>mochi<span className="wordmark-accent">mimi</span><small>ORDER • PICKUP • ENJOY</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#brands">Jelajahi brand</a>
          <a href="#how-it-works">Cara pesan</a>
        </nav>
        <a className="header-cta" href="#brands">Mulai pesan <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> YOUR DAILY LITTLE TREAT</div>
          <h1>Good drinks,<br /><em>good mood.</em></h1>
          <p className="hero-description">
            Craving something lovely? Temukan minuman favoritmu dari berbagai brand,
            pilih outlet, lalu pesan dengan cara yang lebih mudah.
          </p>
          <a className="primary-button" href="#brands">Temukan minuman <span>↓</span></a>
          <div className="hero-note"><span className="tiny-stars">✳ ✳ ✳</span> Banyak pilihan, satu pengalaman yang manis.</div>
        </div>
        <div className="hero-art" aria-label="Ilustrasi minuman">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-card art-card-back"><span>little<br />moments</span><b>✳</b></div>
          <div className="drink drink-left"><div className="cup-lid" /><div className="cup-body"><span className="cup-label">M</span><i /></div></div>
          <div className="drink drink-right"><div className="cup-lid" /><div className="cup-body"><span className="cup-label">M</span><i /></div></div>
          <div className="art-sticker">sip<br />happens <b>♡</b></div>
          <div className="art-caption">A LITTLE JOY IN EVERY SIP</div>
        </div>
      </section>

      <section className="brand-section" id="brands">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> PICK YOUR FAVOURITE</div>
            <h2>What are we <em>sipping</em> today?</h2>
            <p>Pilih brand favoritmu untuk melihat outlet yang tersedia.</p>
          </div>
          <div className="brand-count"><strong>0{brands.length}</strong><span>BRANDS<br />TO EXPLORE</span></div>
        </div>

        <div className="search-row">
          <label className="search-box">
            <span>⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari brand favoritmu..." />
            {query && <button onClick={() => setQuery("")} aria-label="Hapus pencarian">×</button>}
          </label>
          <div className="filters" aria-label="Filter kategori">
            {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
          </div>
        </div>

        <div className="brand-grid">
          {filteredBrands.map((brand, index) => (
            <button className={`brand-card ${selectedBrand === brand.id ? "selected" : ""}`} key={brand.id} onClick={() => { setSelectedBrand(brand.id); setSelectedOutlet(null); }} style={{ "--brand-accent": brand.accent } as React.CSSProperties}>
              <span className="brand-index">0{index + 1}</span>
              <span className="brand-symbol">{brand.name.slice(0, 1)}</span>
              <span className="brand-name">{brand.name}</span>
              <span className="brand-category">{brand.category}</span>
              <span className="brand-arrow">↗</span>
            </button>
          ))}
          {filteredBrands.length === 0 && <div className="empty-search">Brand tidak ditemukan. Coba kata kunci lain.</div>}
        </div>

        {currentBrand && (
          <div className="selection-panel">
            <div className="selection-top">
              <div>
                <div className="eyebrow"><span /> BRAND DIPILIH</div>
                <h3>{currentBrand.name}</h3>
                <p>{currentBrand.description}</p>
              </div>
              <button className="text-button" onClick={resetSelection}>Ganti brand ×</button>
            </div>
            <div className="outlet-area">
              <div className="outlet-title"><span className="pin">⌖</span><div><strong>Pilih outlet</strong><small>Pesananmu akan diproses oleh outlet pilihan.</small></div></div>
              {brandOutlets.length > 0 ? (
                <div className="outlet-list">
                  {brandOutlets.map((outlet) => (
                    <button key={outlet.id} className={`outlet-card ${selectedOutlet === outlet.id ? "selected" : ""}`} onClick={() => setSelectedOutlet(outlet.id)} disabled={!outlet.isOpen}>
                      <span><strong>{outlet.name}</strong><small>{outlet.address}, {outlet.city}</small></span>
                      <span className={outlet.isOpen ? "open-status" : "closed-status"}>{outlet.isOpen ? "Buka" : "Tutup"}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="outlet-empty">
                  <span className="empty-icon">⌖</span>
                  <div><strong>Daftar outlet segera hadir</strong><p>Data outlet {currentBrand.name} belum dimasukkan. Hubungkan daftar outlet asli untuk mengaktifkan pemilihan lokasi dan katalog menu.</p></div>
                </div>
              )}
            </div>
            {selectedOutlet && <div className="notice-success">Outlet dipilih. Tahap katalog menu akan diaktifkan setelah data produk outlet tersedia.</div>}
          </div>
        )}
      </section>

      <section className="how-section" id="how-it-works">
        <div className="how-heading">
          <div className="eyebrow"><span /> EASY AS 1, 2, SIP</div>
          <h2>Your treat, <em>three steps away.</em></h2>
        </div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><div className="step-icon">⌕</div><h3>Choose your brand</h3><p>Temukan brand dan minuman yang sedang kamu inginkan.</p></article>
          <article className="step-card"><span className="step-number">02</span><div className="step-icon">⌖</div><h3>Pick your outlet</h3><p>Pilih lokasi outlet yang sesuai dengan rencana pickup-mu.</p></article>
          <article className="step-card"><span className="step-number">03</span><div className="step-icon">♡</div><h3>Order & enjoy</h3><p>Lanjutkan pesanan, lakukan pembayaran, lalu nikmati minumanmu.</p></article>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark footer-wordmark" href="#"><span className="logo-mark">m</span><span>mochi<span className="wordmark-accent">mimi</span><small>ORDER • PICKUP • ENJOY</small></span></a>
        <p>A little joy in every sip.</p>
        <span>© {new Date().getFullYear()} MochiMimi. Made for your happy breaks.</span>
      </footer>
    </main>
  );
}
