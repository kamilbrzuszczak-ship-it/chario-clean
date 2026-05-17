import { useEffect, useRef } from 'react'

export default function App() {
  const rootRef = useRef(null)

  useEffect(() => {
    if (!rootRef.current) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle('c-visible', e.isIntersecting)
        ),
      { threshold: 0.08 }
    )
    rootRef.current.querySelectorAll('.c-reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="chario-root" ref={rootRef}>
      <style>{`
        :root {
          --bg: #080604;
          --surface: #110e0a;
          --amber: #B87A3D;
          --cream: #f0ebe0;
          --muted: #7a6a5a;
          --border: rgba(184,122,61,0.15);
        }

        .chario-root {
          background: var(--bg);
          color: var(--cream);
          font-family: 'IBM Plex Mono', monospace;
          overflow-x: hidden;
        }

        .c-display { font-family: 'Cormorant Garamond', serif; }
        .c-label {
          font-size: 10px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--amber);
          font-family: 'IBM Plex Mono', monospace;
        }

        /* ── Scroll reveal ── */
        .c-reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .c-reveal.c-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .c-reveal {
            transition: opacity 0.3s ease;
            transform: none;
          }
          .c-reveal.c-visible {
            transform: none;
          }
        }

        /* ── Nav ── */
        .c-nav {
          position: absolute; top: 0; left: 0; right: 0; z-index: 20;
          display: flex; justify-content: space-between; align-items: center;
          padding: 28px 56px;
          border-bottom: 1px solid rgba(240,235,224,0.07);
        }
        .c-nav-logo {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          font-weight: 400;
        }
        .c-nav-links {
          display: flex; gap: 36px;
          font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase;
          color: var(--muted);
        }
        .c-nav-links a {
          color: inherit; text-decoration: none;
          transition: color 0.2s;
        }
        .c-nav-links a:hover { color: var(--cream); }
        .c-nav-links a:focus-visible {
          color: var(--cream);
          outline: 1px solid var(--amber);
          outline-offset: 4px;
        }

        /* ── Hero ── */
        .c-hero {
          position: relative;
          height: 100vh; min-height: 700px;
          display: flex; align-items: flex-end;
          overflow: hidden;
        }
        .c-hero-bg {
          position: absolute; inset: 0;
          background: url('/img/img_4_1440x1014.jpg') center/cover no-repeat;
        }
        .c-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(8,6,4,0.50) 0%,
            rgba(8,6,4,0.20) 35%,
            rgba(8,6,4,0.70) 72%,
            rgba(8,6,4,0.97) 100%
          );
        }
        .c-hero-content {
          position: relative; z-index: 10;
          width: 100%;
          display: flex; align-items: flex-end; justify-content: space-between;
          padding: 0 56px 68px;
          gap: 40px;
        }
        .c-hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(72px, 10vw, 140px);
          line-height: 0.88;
          font-weight: 400;
          letter-spacing: -0.01em;
          max-width: 720px;
        }
        .c-hero-aside {
          display: flex; flex-direction: column;
          align-items: flex-end; gap: 24px;
          padding-bottom: 6px;
        }
        .c-hero-tag {
          font-size: 10px; letter-spacing: 0.35em;
          text-transform: uppercase; color: var(--amber);
          writing-mode: vertical-rl; transform: rotate(180deg);
        }
        .c-btn-outline {
          padding: 14px 32px;
          border: 1px solid var(--amber);
          font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase;
          color: var(--cream); background: transparent; cursor: pointer;
          font-family: 'IBM Plex Mono', monospace;
          transition: background 0.3s;
          white-space: nowrap;
        }
        .c-btn-outline:hover { background: rgba(184,122,61,0.12); }
        .c-btn-outline:focus-visible {
          outline: 1px solid var(--amber);
          outline-offset: 4px;
          background: rgba(184,122,61,0.12);
        }
        .c-btn-solid {
          padding: 18px 52px;
          background: var(--cream);
          color: var(--bg);
          border: none; cursor: pointer;
          font-size: 10px; letter-spacing: 0.25em; text-transform: uppercase;
          font-family: 'IBM Plex Mono', monospace;
          transition: opacity 0.2s;
        }
        .c-btn-solid:hover { opacity: 0.88; }
        .c-btn-solid:focus-visible {
          outline: 2px solid var(--amber);
          outline-offset: 4px;
          opacity: 0.88;
        }

        /* ── Manifesto ── */
        .c-manifesto {
          padding: 96px 56px;
          border-bottom: 1px solid var(--border);
          display: flex; flex-direction: column; align-items: center;
          text-align: center; gap: 56px;
        }
        .c-manifesto-quote {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(32px, 5vw, 72px);
          font-style: italic; font-weight: 300;
          line-height: 1.15; max-width: 920px;
        }
        .c-stats { display: flex; }
        .c-stat {
          padding: 24px 56px;
          border-left: 1px solid var(--border);
          text-align: center;
        }
        .c-stat:first-child { border-left: none; }
        .c-stat-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(56px, 6vw, 80px);
          font-weight: 300; color: var(--amber); line-height: 1;
        }
        .c-stat-label {
          font-size: 9px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--muted);
          margin-top: 8px;
        }

        /* ── About ── */
        .c-about {
          display: grid; grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid var(--border);
          min-height: 620px;
        }
        .c-about-img {
          background: url('/img/img_10_1920x1285.jpg') center/cover no-repeat;
          position: relative;
        }
        .c-about-img::after {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(to right, transparent 60%, var(--bg) 100%);
        }
        .c-about-text {
          padding: 80px 64px;
          display: flex; flex-direction: column;
          justify-content: center; gap: 28px;
          position: relative; overflow: hidden;
        }
        .c-about-deco {
          position: absolute; right: -20px; bottom: -20px;
          font-family: 'Cormorant Garamond', serif;
          font-size: 200px; font-weight: 300; line-height: 1;
          color: var(--amber); opacity: 0.08;
          pointer-events: none; user-select: none;
          z-index: 0;
        }
        .c-about-text h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 5vw, 68px);
          line-height: 1.02; font-weight: 400;
          position: relative; z-index: 1;
        }
        .c-about-text p {
          font-size: 14px; line-height: 1.75;
          color: var(--muted); max-width: 460px;
          font-weight: 300; position: relative; z-index: 1;
        }

        /* ── Philosophy ── */
        .c-philosophy {
          padding: 96px 56px;
          border-bottom: 1px solid var(--border);
        }
        .c-philosophy-header {
          display: flex; justify-content: space-between;
          align-items: flex-end; margin-bottom: 56px;
        }
        .c-philosophy-header h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 5vw, 68px);
          line-height: 1; font-weight: 400;
        }
        .c-phil-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 1px; background: var(--border);
        }
        .c-phil-card {
          background: var(--bg); padding: 44px 36px;
          transition: background 0.4s;
        }
        .c-phil-card:hover { background: var(--surface); }
        .c-phil-num {
          font-size: 10px; letter-spacing: 0.35em;
          color: var(--amber); margin-bottom: 36px;
          font-family: 'IBM Plex Mono', monospace;
        }
        .c-phil-card h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(28px, 2.5vw, 40px);
          margin-bottom: 18px; font-weight: 400;
        }
        .c-phil-card p {
          font-size: 13px; line-height: 1.75;
          color: var(--muted); font-weight: 300;
        }

        /* ── Gallery ── */
        .c-gallery {
          padding: 96px 56px;
          border-bottom: 1px solid var(--border);
        }
        .c-gallery h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(40px, 5vw, 68px);
          margin-bottom: 44px; font-weight: 400;
        }
        .c-gallery-grid {
          display: grid;
          grid-template-columns: 1.55fr 1fr;
          grid-template-rows: 380px 260px;
          gap: 4px;
        }
        .c-gimg {
          overflow: hidden; position: relative; cursor: pointer;
          background: var(--surface);
        }
        .c-gimg img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.7s ease, filter 0.5s ease;
          filter: brightness(0.82) saturate(0.9);
          display: block;
        }
        .c-gimg:hover img {
          transform: scale(1.05);
          filter: brightness(1) saturate(1);
        }
        .c-gimg-caption {
          position: absolute; bottom: 0; left: 0; right: 0;
          padding: 20px 24px;
          background: linear-gradient(transparent, rgba(8,6,4,0.88));
          font-size: 10px; letter-spacing: 0.3em;
          text-transform: uppercase; color: var(--amber);
          opacity: 0; transition: opacity 0.35s;
        }
        .c-gimg:hover .c-gimg-caption { opacity: 1; }
        .c-gimg-tall { grid-row: span 2; }

        /* ── Lifestyle ── */
        .c-lifestyle {
          position: relative;
          height: 72vh; min-height: 520px;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .c-lifestyle-bg {
          position: absolute; inset: 0;
          background: url('/img/img_8_1700x1001.jpg') center/cover no-repeat;
        }
        .c-lifestyle-overlay {
          position: absolute; inset: 0;
          background: rgba(8,6,4,0.58);
        }
        .c-lifestyle-content {
          position: relative; z-index: 2;
          text-align: center; padding: 0 40px;
        }
        .c-lifestyle-content blockquote {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(48px, 7vw, 96px);
          font-style: italic; font-weight: 300;
          line-height: 1.08;
        }
        .c-lifestyle-content cite {
          display: block; margin-top: 24px;
          font-size: 10px; letter-spacing: 0.35em;
          text-transform: uppercase; color: var(--amber);
          font-style: normal;
          font-family: 'IBM Plex Mono', monospace;
        }

        /* ── CTA ── */
        .c-cta {
          padding: 128px 56px;
          text-align: center;
          border-bottom: 1px solid var(--border);
        }
        .c-cta h2 {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(60px, 9vw, 130px);
          line-height: 0.90; font-weight: 400;
          margin-bottom: 44px;
        }
        .c-cta p {
          color: var(--muted); font-size: 14px;
          line-height: 1.75; max-width: 520px;
          margin: 0 auto 44px; font-weight: 300;
        }

        /* ── Footer ── */
        .c-footer {
          padding: 28px 56px;
          display: flex; justify-content: space-between;
          font-size: 10px; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--muted);
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .c-nav { padding: 24px 32px; }
          .c-hero-content { padding: 0 32px 56px; }
          .c-manifesto { padding: 72px 32px; }
          .c-stats { flex-wrap: wrap; justify-content: center; }
          .c-stat { padding: 16px 32px; }
          .c-about { grid-template-columns: 1fr; }
          .c-about-img { min-height: 360px; display: block; }
          .c-about-img::after { background: linear-gradient(to bottom, transparent 60%, var(--bg) 100%); }
          .c-about-text { padding: 56px 32px; }
          .c-philosophy { padding: 72px 32px; }
          .c-gallery { padding: 72px 32px; }
          .c-lifestyle { height: 60vh; }
          .c-cta { padding: 96px 32px; }
          .c-footer { padding: 24px 32px; }
        }

        @media (max-width: 768px) {
          .c-nav-links { display: none; }
          .c-hero-content { flex-direction: column; align-items: flex-start; gap: 24px; padding: 0 24px 48px; }
          .c-hero-aside { align-items: flex-start; flex-direction: row; gap: 16px; }
          .c-hero-tag { writing-mode: horizontal-tb; transform: none; }
          .c-manifesto { padding: 56px 24px; gap: 40px; }
          .c-stat { padding: 12px 24px; }
          .c-phil-grid { grid-template-columns: 1fr; }
          .c-gallery-grid { grid-template-columns: 1fr; grid-template-rows: 280px 200px 200px; }
          .c-gimg-tall { grid-row: span 1; }
          .c-about-text { padding: 48px 24px; }
          .c-philosophy { padding: 56px 24px; }
          .c-gallery { padding: 56px 24px; }
          .c-cta { padding: 72px 24px; }
          .c-footer { flex-direction: column; gap: 8px; padding: 20px 24px; }
        }
      `}</style>

      {/* ── NAVIGATION ── */}
      <nav className="c-nav">
        <a href="/" className="c-nav-logo c-display" style={{ textDecoration: 'none', color: 'inherit' }}>Chario</a>
        <div className="c-nav-links">
          <a href="#about">O nas</a>
          <a href="#philosophy">Technologie</a>
          <a href="#gallery">Kolekcja</a>
          <a href="#contact">Kontakt</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="c-hero">
        <div className="c-hero-bg" />
        <div className="c-hero-overlay" />
        <div className="c-hero-content">
          <h1 className="c-hero-title c-display">
            Włoskie<br />
            kolumny<br />
            stworzone<br />
            dla muzyki.
          </h1>
          <div className="c-hero-aside">
            <span className="c-hero-tag">Milano — Since 1975</span>
            <button type="button" className="c-btn-outline">Poznaj kolekcję →</button>
          </div>
        </div>
      </section>

      {/* ── MANIFESTO ── */}
      <section className="c-manifesto c-reveal">
        <p className="c-label">Filozofia</p>
        <blockquote className="c-manifesto-quote c-display">
          „Dźwięk bez kompromisów — dokładnie tak jak zamierzył artysta."
        </blockquote>
        <div className="c-stats">
          <div className="c-stat">
            <div className="c-stat-num c-display">50</div>
            <div className="c-stat-label">lat rzemiosła</div>
          </div>
          <div className="c-stat">
            <div className="c-stat-num c-display">100%</div>
            <div className="c-stat-label">Made in Italy</div>
          </div>
          <div className="c-stat">
            <div className="c-stat-num c-display">Milano</div>
            <div className="c-stat-label">od 1975 roku</div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="c-about c-reveal">
        <div className="c-about-img" />
        <div className="c-about-text">
          <p className="c-label">O firmie</p>
          <h2 className="c-display">
            Ponad 50 lat<br />
            włoskiego<br />
            rzemiosła audio.
          </h2>
          <p>
            Założona w Mediolanie w 1975 roku firma Chario należy do wąskiego grona
            producentów, którzy nadal projektują i budują kolumny niemal całkowicie
            we Włoszech. Marka zdobyła uznanie audiofilów dzięki połączeniu nauki,
            tradycji stolarskiej oraz wyjątkowo muzykalnego charakteru brzmienia.
          </p>
          <p>
            Własne badania z zakresu psychoakustyki i elektroakustyki przekładają się
            na głośniki o naturalnej, przestrzennej scenie — dokładnie takiej jak
            w sali koncertowej.
          </p>
          <div className="c-about-deco c-display" aria-hidden="true">1975</div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section id="philosophy" className="c-philosophy c-reveal">
        <div className="c-philosophy-header">
          <div>
            <p className="c-label" style={{ marginBottom: '14px' }}>Technologie</p>
            <h2 className="c-display">Trzy filary Chario</h2>
          </div>
        </div>
        <div className="c-phil-grid">
          {[
            {
              n: '01',
              title: 'Psychoakustyka',
              body: 'Badania nad percepcją dźwięku w rzeczywistych przestrzeniach pozwalają tworzyć kolumny oferujące naturalną, trójwymiarową scenę dźwiękową — dokładnie taką jak w sali koncertowej.',
            },
            {
              n: '02',
              title: 'Ręczna produkcja',
              body: 'Każdy głośnik montowany jest ręcznie w manufakturze pod Mediolanem. Selekcja podzespołów i wieloetapowa kontrola jakości na każdym etapie produkcji.',
            },
            {
              n: '03',
              title: 'Włoskie drewno',
              body: 'Obudowy wykonane z wyselekcjonowanego włoskiego orzecha i wiśni. Drewno nie tylko wygląda — rezonuje we właściwy sposób, nadając brzmieniu ciepło i naturalność.',
            },
          ].map(({ n, title, body }) => (
            <div key={n} className="c-phil-card">
              <div className="c-phil-num">{n}</div>
              <h3 className="c-display">{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="c-gallery c-reveal">
        <p className="c-label" style={{ marginBottom: '14px' }}>Kolekcja</p>
        <h2 className="c-display">Ikoniczne serie</h2>
        <div className="c-gallery-grid">
          <div className="c-gimg c-gimg-tall">
            <img src="/img/img_0_1440x1014.jpg" alt="Chario Academy Series" loading="lazy" />
            <div className="c-gimg-caption">Academy Series</div>
          </div>
          <div className="c-gimg">
            <img src="/img/img_4_1440x1014.jpg" alt="Chario Constellation Series" loading="lazy" />
            <div className="c-gimg-caption">Constellation Series</div>
          </div>
          <div className="c-gimg">
            <img src="/img/img_6_1257x1800.jpg" alt="Chario craftsmanship detail" loading="lazy" />
            <div className="c-gimg-caption">Craftsmanship</div>
          </div>
        </div>
      </section>

      {/* ── LIFESTYLE ── */}
      <section className="c-lifestyle c-reveal">
        <div className="c-lifestyle-bg" />
        <div className="c-lifestyle-overlay" />
        <div className="c-lifestyle-content">
          <blockquote className="c-display">
            „Poczuj różnicę<br />
            prawdziwego Hi‑Fi."
          </blockquote>
          <cite>Chario Acoustics — Milano</cite>
        </div>
      </section>

      {/* ── CTA / CONTACT ── */}
      <section id="contact" className="c-cta c-reveal">
        <p className="c-label" style={{ marginBottom: '20px' }}>Kontakt</p>
        <h2 className="c-display">
          Doświadcz<br />
          prawdziwego<br />
          włoskiego Hi‑Fi.
        </h2>
        <p>
          Odkryj kolumny Chario i poznaj filozofię marki, która od niemal
          pięciu dekad tworzy jedne z najbardziej charakterystycznych włoskich
          systemów głośnikowych.
        </p>
        <button type="button" className="c-btn-solid">Discover Chario</button>
      </section>

      {/* ── FOOTER ── */}
      <footer className="c-footer">
        <span>© 2026 Chario Acoustics</span>
        <span>Handcrafted Loudspeakers — Milan, Italy</span>
      </footer>
    </div>
  )
}
