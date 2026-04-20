import './App.css'

function App() {
  return (
    <div className="app">
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Visit />
      <Footer />
    </div>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="hero">
      <nav className="nav">
        <span className="nav-logo">風 KAZE</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </div>
      </nav>
      <div className="hero-content fade-in">
        <p className="hero-sub">ー カフェ ー</p>
        <h1 className="hero-title">KAZE COFFEE</h1>
        <p className="hero-tagline">Quiet moments, good coffee</p>
        <a href="#menu" className="cta-btn">View Menu</a>
      </div>
      <div className="hero-scroll">
        <span>↓</span>
      </div>
    </section>
  )
}

/* ─── About ─── */
function About() {
  return (
    <section id="about" className="about fade-in">
      <div className="section-kanji">茶</div>
      <h2 className="section-title">About Us</h2>
      <div className="about-text">
        <p>
          Nestled in a quiet corner of the city, KAZE COFFEE is a space
          inspired by the stillness of Japanese tea rooms and the warmth of
          artisan coffee culture.
        </p>
        <p>
          Every cup is carefully prepared, every detail considered — so you
          can simply be here, in this moment, with nothing else to do.
        </p>
      </div>
    </section>
  )
}

/* ─── Menu ─── */
const menuItems = [
  { name: 'Houjicha Latte', price: '¥650', cat: 'coffee', desc: 'Roasted green tea with steamed oat milk' },
  { name: 'Ceremonial Matcha', price: '¥700', cat: 'matcha', desc: 'Whisked usucha, single origin Uji' },
  { name: 'Cold Brew', price: '¥550', cat: 'coffee', desc: '24-hour slow drip, Ethiopian beans' },
  { name: 'Matcha Mochi', price: '¥400', cat: 'pastry', desc: 'Soft mochi dusted with matcha powder' },
  { name: 'Azuki Croissant', price: '¥480', cat: 'pastry', desc: 'Buttery layers with sweet red bean' },
  { name: 'Kinako Cookie', price: '¥350', cat: 'pastry', desc: 'Roasted soybean flour, subtle sweet' },
]

function Menu() {
  return (
    <section id="menu" className="menu fade-in">
      <div className="section-kanji">品</div>
      <h2 className="section-title">Our Menu</h2>
      <p className="section-subtitle">A curated selection of coffee, matcha & pastry</p>
      <div className="menu-grid">
        {menuItems.map((item, i) => (
          <div key={i} className="menu-card">
            <div className={`menu-card-icon ${item.cat}`}>
              {item.cat === 'coffee' && '☕'}
              {item.cat === 'matcha' && '🍵'}
              {item.cat === 'pastry' && '🍘'}
            </div>
            <h3>{item.name}</h3>
            <p className="menu-desc">{item.desc}</p>
            <span className="menu-price">{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Gallery ─── */
function Gallery() {
  return (
    <section id="gallery" className="gallery fade-in">
      <div className="section-kanji">景</div>
      <h2 className="section-title">Gallery</h2>
      <div className="gallery-grid">
        {['Interior', 'Counter', 'Courtyard', 'Details'].map((label, i) => (
          <div key={i} className="gallery-item">
            <div className={`gallery-placeholder gp-${i + 1}`}>
              <span className="gallery-label">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Visit ─── */
function Visit() {
  return (
    <section id="visit" className="visit fade-in">
      <div className="section-kanji">訪</div>
      <h2 className="section-title">Visit Us</h2>
      <div className="visit-content">
        <div className="visit-info">
          <div className="visit-hours">
            <h3>Hours</h3>
            <div className="hours-row">
              <span>Mon – Fri</span>
              <span>8:00 – 18:00</span>
            </div>
            <div className="hours-row">
              <span>Saturday</span>
              <span>9:00 – 19:00</span>
            </div>
            <div className="hours-row">
              <span>Sunday</span>
              <span>9:00 – 17:00</span>
            </div>
          </div>
          <div className="visit-address">
            <h3>Location</h3>
            <p>3-14-1 Shibuya, Tokyo</p>
            <p>Japan 150-0002</p>
          </div>
        </div>
        <div className="visit-map">
          <div className="map-placeholder">
            <span>〇</span>
            <p>Map Placeholder</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">風 KAZE COFFEE</span>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit</a>
        </div>
        <p className="footer-copy">© 2026 KAZE COFFEE — All rights reserved</p>
      </div>
    </footer>
  )
}

export default App
