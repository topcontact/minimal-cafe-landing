import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ─── Data ─── */
const menuItems = [
  { name: 'Houjicha Latte', price: '¥650', cat: 'matcha', desc: 'Roasted green tea with steamed oat milk', img: 'matcha-latte.jpg' },
  { name: 'Cold Brew', price: '¥550', cat: 'coffee', desc: '24-hour slow drip, Ethiopian beans', img: 'coffee.jpg' },
  { name: 'Ceremonial Matcha', price: '¥700', cat: 'matcha', desc: 'Whisked usucha, single origin Uji', img: 'matcha-latte.jpg' },
  { name: 'Matcha Mochi', price: '¥400', cat: 'pastry', desc: 'Soft mochi dusted with matcha powder', img: 'pastry.jpg' },
  { name: 'Azuki Croissant', price: '¥480', cat: 'pastry', desc: 'Buttery layers with sweet red bean', img: 'pastry.jpg' },
  { name: 'Kinako Cookie', price: '¥350', cat: 'pastry', desc: 'Roasted soybean flour, subtle sweet', img: 'pastry.jpg' },
]

const galleryItems = [
  { label: 'Interior', img: 'gallery-1.jpg' },
  { label: 'Counter', img: 'gallery-2.jpg' },
  { label: 'Courtyard', img: 'gallery-3.jpg' },
  { label: 'Details', img: 'gallery-4.jpg' },
]

/* ─── FadeIn Hook ─── */
function useFadeIn() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return [ref, visible]
}

/* ─── Components ─── */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <span className="nav-logo">風 KAZE</span>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#menu">Menu</a>
        <a href="#gallery">Gallery</a>
        <a href="#visit">Visit</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: "url('/images/hero.jpg')" }} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-sub">ー カフェ ー</p>
        <h1 className="hero-title">KAZE COFFEE</h1>
        <p className="hero-tagline">Quiet moments, good coffee</p>
        <a href="#menu" className="cta-btn">View Menu</a>
      </div>
      <div className="hero-scroll"><span>↓</span></div>
    </section>
  )
}

function About() {
  const [ref, visible] = useFadeIn()
  return (
    <section id="about" ref={ref} className={`section about ${visible ? 'fade-visible' : 'fade-hidden'}`}>
      <div className="section-kanji">茶</div>
      <h2 className="section-title">About Us</h2>
      <div className="about-text">
        <p>Nestled in a quiet corner of the city, KAZE COFFEE is a space inspired by the stillness of Japanese tea rooms and the warmth of artisan coffee culture.</p>
        <p>Every cup is carefully prepared, every detail considered — so you can simply be here, in this moment, with nothing else to do.</p>
      </div>
    </section>
  )
}

function MenuSection() {
  const [ref, visible] = useFadeIn()
  return (
    <section id="menu" ref={ref} className={`section menu ${visible ? 'fade-visible' : 'fade-hidden'}`}>
      <div className="section-kanji">品</div>
      <h2 className="section-title">Our Menu</h2>
      <p className="section-subtitle">A curated selection of coffee, matcha & pastry</p>
      <div className="menu-grid">
        {menuItems.map((item, i) => (
          <div key={i} className="menu-card">
            <div className="menu-card-img" style={{ backgroundImage: `url('/images/${item.img}')` }} />
            <div className="menu-card-body">
              <h3>{item.name}</h3>
              <p className="menu-desc">{item.desc}</p>
              <span className="menu-price">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  const [ref, visible] = useFadeIn()
  return (
    <section id="gallery" ref={ref} className={`section gallery ${visible ? 'fade-visible' : 'fade-hidden'}`}>
      <div className="section-kanji">景</div>
      <h2 className="section-title">Gallery</h2>
      <div className="gallery-grid">
        {galleryItems.map((item, i) => (
          <div key={i} className="gallery-item">
            <img src={`/images/${item.img}`} alt={item.label} loading="lazy" />
            <span className="gallery-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Visit() {
  const [ref, visible] = useFadeIn()
  return (
    <section id="visit" ref={ref} className={`section visit ${visible ? 'fade-visible' : 'fade-hidden'}`}>
      <div className="section-kanji">訪</div>
      <h2 className="section-title">Visit Us</h2>
      <div className="visit-content">
        <div className="visit-info">
          <div className="visit-hours">
            <h3>Hours</h3>
            <div className="hours-row"><span>Mon – Fri</span><span>8:00 – 18:00</span></div>
            <div className="hours-row"><span>Saturday</span><span>9:00 – 19:00</span></div>
            <div className="hours-row"><span>Sunday</span><span>9:00 – 17:00</span></div>
          </div>
          <div className="visit-address">
            <h3>Location</h3>
            <p>3-14-1 Shibuya, Tokyo</p>
            <p>Japan 150-0002</p>
          </div>
        </div>
        <div className="visit-map">
          <iframe
            title="KAZE COFFEE Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3241.7!2d139.7!3d35.66!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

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

/* ─── App ─── */
function App() {
  return (
    <div className="app">
      <Nav />
      <Hero />
      <About />
      <MenuSection />
      <Gallery />
      <Visit />
      <Footer />
    </div>
  )
}

export default App
