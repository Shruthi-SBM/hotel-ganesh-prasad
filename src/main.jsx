
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Home,
  Utensils,
  Images,
  BedDouble,
  MapPin,
  Phone,
  Menu as MenuIcon,
  X,
  ArrowUpRight,
  ChevronRight,
  Sun,
  Moon,
  Navigation,
  ChevronLeft
} from 'lucide-react';

import './style.css';

const A = '/images/';

const MAP_LINK = 'https://maps.app.goo.gl/34Wp7y9byV5XKHJp7';

const photos = [
  ['Spacious hall', 'dorm-hall-2.webp'],
  ['Dining hall', 'dorm-hall-1.webp'],
  ['Double bedroom', 'room-1.webp'],
  ['Single bedroom', 'room-2.webp'],
  ['Special bedroom', 'room-3.webp'],
  ['Corridor', 'corridor.webp'],
  ['Staircase', 'staircase.webp'],
  ['Spacious hall', 'dorm-hall-2.webp'],
  ['Dormitory', 'dormitory.webp'],
  ['Hotel exterior', 'exterior.png'],
  ['Single bedroom', 'room-5.png'],
  ['Guest room', 'room-4.webp'],
];
const roomTypes = [
  {
    name: 'Double Bed Room',
    desc: 'A comfortable room for two guests.',
    files: ['room-1.webp', 'room-2.webp']
  },
  {
    name: 'Single Bed Room',
    desc: 'A simple, comfortable space for one guest.',
    files: ['room-5.png']
  },
  {
    name: 'Special Bed Room',
    desc: 'Explore our special room interiors.',
    files: ['room-3.webp', 'room-4.webp']
  },
  {
    name: 'Dormitory Hall',
    desc: 'View the spacious dormitory hall.',
    files: [ 'dorm-hall-2.webp','dorm-hall-1.webp']
  },
  {
    name: 'Bed Dormitory',
    desc: 'View the dormitory with individual beds.',
    files: ['bed-dorm-1.webp', 'bed-dorm-2.webp']
  }
];

const links = [
  ['Home', Home],
  ['Rooms & Stay', BedDouble],
  ['Gallery', Images],
  ['Contact & Location', MapPin]
];

function App() {
  const [page, setPage] = useState('Home');

  // DARK MODE IS ENABLED BY DEFAULT
  const [dark, setDark] = useState(true);

  const [drawer, setDrawer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(t);
  }, []);

  // APPLY DARK / LIGHT THEME
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);
useEffect(() => {
  if (!window.history.state?.hgpPage) {
    window.history.replaceState(
      { hgpPage: 'Home', hgpLightbox: null },
      '',
      window.location.href
    );
  }

  const handlePopState = event => {
    const state = event.state || { hgpPage: 'Home', hgpLightbox: null };
    setPage(state.hgpPage || 'Home');
    setLightbox(state.hgpLightbox || null);
    setDrawer(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.addEventListener('popstate', handlePopState);
  return () => window.removeEventListener('popstate', handlePopState);
}, []);

useEffect(() => {
  const handleKeyDown = event => {
    if (event.key === 'Escape' && lightbox) {
      if (window.history.state?.hgpLightbox) {
        window.history.back();
      } else {
        setLightbox(null);
      }
    }
  };

  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, [lightbox]);
  useEffect(() => {
    const el = document.querySelector('.main-content');

    if (el) {
      el.classList.remove('page-enter');
      void el.offsetWidth;
      el.classList.add('page-enter');
    }
  }, [page]);

  useEffect(() => {
    const fn = e => {
      let c = document.querySelector('.cursor-dot');

      if (c) {
        c.style.left = e.clientX + 'px';
        c.style.top = e.clientY + 'px';

        c.classList.toggle(
          'cursor-active',
          !!e.target.closest('button,a')
        );
      }
    };

    window.addEventListener('mousemove', fn);

    return () => window.removeEventListener('mousemove', fn);
  }, []);

  const go = nextPage => {
    if (nextPage === page) {
      setDrawer(false);
      return;
    }

    window.history.pushState(
      { hgpPage: nextPage, hgpLightbox: null },
      '',
      window.location.href
    );

    setPage(nextPage);
    setDrawer(false);
    setLightbox(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRoom = files => {
    const nextLightbox = { files, index: 0 };

    window.history.pushState(
      { hgpPage: page, hgpLightbox: nextLightbox },
      '',
      window.location.href
    );

    setLightbox(nextLightbox);
  };

  const closeLightbox = () => {
    if (window.history.state?.hgpLightbox) {
      window.history.back();
    } else {
      setLightbox(null);
    }
  };

  const movePhoto = delta => {
    setLightbox(current => {
      if (!current) return current;

      const nextLightbox = {
        ...current,
        index: (current.index + delta + current.files.length) % current.files.length
      };

      if (window.history.state?.hgpLightbox) {
        window.history.replaceState(
          { ...window.history.state, hgpLightbox: nextLightbox },
          '',
          window.location.href
        );
      }

      return nextLightbox;
    });
  };

  return (
    <>
      <div className="cursor-dot" aria-hidden="true"></div>

      {/* INTRO LOADING SCREEN */}

      <div className={'intro ' + (!loading ? 'gone' : '')}>
        <div className="intro-logo-wrap">
          <div className="intro-orbit"></div>
          <img src={A + 'logo hgp.png'} alt="Hotel Ganesh Prasad" />
        </div>

        <div className="intro-name">
          HOTEL GANESH PRASAD
        </div>

        <div className="intro-place">
          MARANAKATTE · KARNATAKA
        </div>

        <div className="loader-line">
          <i />
        </div>
      </div>

      <div className="app-shell">

        {/* DESKTOP SIDEBAR */}

        <aside className="sidebar">

          <button
            className="brand"
            onClick={() => go('Home')}
          >
            <img src={A + 'logo hgp.png'} alt="HGP Logo" />

            <span>
              <b>HOTEL GANESH</b>
              <b>PRASAD</b>
              <small>MARANAKATTE</small>
            </span>
          </button>

          <div className="side-label">
            EXPLORE
          </div>

          <nav>
            {links.map(([n, I]) => (
              <button
                key={n}
                className={page === n ? 'active' : ''}
                onClick={() => go(n)}
              >
                <I size={18} />

                <span>{n}</span>

                {page === n && <i />}
              </button>
            ))}
          </nav>

          <div className="side-bottom">

           

            <button
  className="theme-btn"
  onClick={() => setDark(!dark)}
  aria-label="Toggle theme"
  title={dark ? 'Light mode' : 'Dark mode'}
>
  {dark ? <Sun size={20} /> : <Moon size={20} />}
</button>
          </div>
        </aside>

        {/* MOBILE HEADER */}

        <header className="mobile-head">

          <button
            className="icon-btn"
            onClick={() => setDrawer(!drawer)}
          >
            {drawer ? <X /> : <MenuIcon />}
          </button>

          <button
            className="mobile-brand"
            onClick={() => go('Home')}
          >
            <img src={A + 'logo hgp.png'} alt="HGP Logo" />
            <b>HOTEL GANESH PRASAD</b>
          </button>

          <button
            className="icon-btn"
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>

        </header>

        {/* MOBILE DRAWER */}

        {drawer && (
          <div className="mobile-drawer">

            {links.map(([n, I]) => (
              <button
                key={n}
                onClick={() => go(n)}
              >
                <I size={18} />

                {n}

                <ChevronRight size={16} />
              </button>
            ))}

            <div className="drawer-hours">
              Restaurant 6:30 AM–7:30 PM
              <br />
              Lodging open 24 hours
            </div>

          </div>
        )}

        {/* MAIN CONTENT */}

        <main className="main-content">

          {/* HOME PAGE */}

          {page === 'Home' && (
            <>
              <section
                className="home-cover"

                onMouseMove={e => {
                  const r = e.currentTarget.getBoundingClientRect();

                  e.currentTarget.style.setProperty(
                    '--px',
                    ((e.clientX - r.left) / r.width - 0.5).toFixed(3)
                  );

                  e.currentTarget.style.setProperty(
                    '--py',
                    ((e.clientY - r.top) / r.height - 0.5).toFixed(3)
                  );
                }}

                onMouseLeave={e => {
                  e.currentTarget.style.setProperty('--px', '0');
                  e.currentTarget.style.setProperty('--py', '0');
                }}
              >

                <div className="hero-depth-ring"></div>

                <img
                  className="home-cover-photo"
                  src={A + 'exterior.png'}
                  alt="Hotel Ganesh Prasad exterior"
                />

                <div className="home-cover-shade"></div>

                <div className="home-cover-content">

                  <span className="home-kicker">
                    MARANAKATTE · KARNATAKA
                  </span>

                  <h1>HOTEL GANESH PRASAD</h1>

                  <p>Restaurant &amp; Lodging</p>

                  <div className="home-cover-actions">

                    <button
                      className="cover-btn cover-btn-solid"
                      onClick={() => go('Rooms & Stay')}
                    >
                      Explore stay
                      <ArrowUpRight size={16} />
                    </button>

                  </div>

                </div>

                <div className="cover-bottom">

                  <div className="cover-service">

                    <span className="cover-service-icon">
                      <Utensils size={19} />
                    </span>

                    <div>
                      <b>Restaurant</b>

                      <small>
                        Open daily · 6:30 AM – 7:30 PM
                      </small>
                    </div>

                  </div>

                  <div className="cover-service">

                    <span className="cover-service-icon">
                      <BedDouble size={20} />
                    </span>

                    <div>
                      <b>Lodging</b>

                      <small>Open 24 hours</small>
                    </div>

                  </div>

                </div>

              </section>
            </>
          )}

          {/* ROOMS & STAY PAGE */}

          {page === 'Rooms & Stay' && (
            <>

              <PageHead
                kicker="ROOMS & LODGING"
                title={
                  <>
                    Choose your <em>stay.</em>
                  </>
                }
              />

              <div className="room-type-grid">

                {roomTypes.map((r, i) => (
                  <article
                    className="room-type-card"
                    key={r.name}
                  >

                    <div className="room-type-no">
                      0{i + 1} / HGP STAY
                    </div>

                    <h2>{r.name}</h2>

                    <p>{r.desc}</p>

                    <button
                      className="primary"
                      onClick={() => openRoom(r.files)}
                    >
                      View
                      <ArrowUpRight size={16} />
                    </button>

                  </article>
                ))}

              </div>

              <div className="room-phone">

                <span>
                  For room availability and stay details
                </span>

                <a href="tel:+919731436336">
                  <Phone size={17} />
                  +91 97314 36336
                </a>

              </div>

            </>
          )}

          {/* GALLERY PAGE */}

          {page === 'Gallery' && (
            <>

              <PageHead
                kicker="HOTEL GALLERY"
                title={
                  <>
                    A glimpse of <em>our spaces.</em>
                  </>
                }
              />

              <div className="gallery-grid">

                {photos.map(([label, file], i) => (
                  <button
                    className={'gallery-item g' + i}
                    key={`${file}-${i}`}
                    onClick={() => openRoom([file])}
                  >
                    <img
                      src={A + file}
                      alt={label}
                    />
                  </button>
                ))}

              </div>

            </>
          )}

          {/* CONTACT & LOCATION PAGE */}

          {page === 'Contact & Location' && (
            <>

              <PageHead
                kicker="CONTACT & LOCATION"
                title={
                  <>
                    Find us in <em>Maranakatte.</em>
                  </>
                }
              />

              <div className="contact-grid">

                <div className="contact-card">

                  <span className="eyebrow">
                    OWNER
                  </span>

                  <h2>M. SHANKARA BHAT</h2>

                  <div className="contact-line">

                    <span>
                      <Phone />
                    </span>

                    <div>
                      <small>CONTACT NUMBER</small>

                      <a href="tel:+919731436336">
                        +91 9731436336
                      </a>
                    </div>

                  </div>

                  <div className="contact-line">

                    <span>@</span>

                    <div>
                      <small>EMAIL ID</small>

                      <a href="mailto:shankarbhatmsb@gmail.com">
                        shankarbhatmsb@gmail.com
                      </a>
                    </div>

                  </div>

                  <div className="contact-line">

                    <span>
                      <MapPin />
                    </span>

                    <div>
                      <small>LOCATION</small>

                      <b>
                        Maranakatte, Chittoor,
                        <br />
                        Karnataka 576233, India
                      </b>
                    </div>

                  </div>

                  <a
                    className="primary link-btn"
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View location
                    <Navigation size={16} />
                  </a>

                </div>

                {/* GOOGLE MAP - EXACT HOTEL COORDINATES */}

                <div className="map-wrap">

                  <iframe
                    title="Hotel Ganesh Prasad - Google Maps Location"
                    src="https://www.google.com/maps?q=13.7280625,74.7806875&z=18&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  <div className="map-caption">

                    <MapPin size={17} />

                    <span>
                      <b>Hotel Ganesh Prasad</b>

                      <small>
                        Maranakatte, Karnataka 576233
                      </small>
                    </span>

                    <a
                      href={MAP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open map ↗
                    </a>

                  </div>

                </div>

              </div>

            </>
          )}

        </main>

      </div>

      {/* IMAGE LIGHTBOX */}

      {lightbox && (
        <div
          className="lightbox"
          onClick={closeLightbox}
        >

          <button
            className="lightbox-close"
            aria-label="Close"
            onClick={event => {
              event.stopPropagation();
              closeLightbox();
            }}
          >
            <X />
          </button>

          {lightbox.files.length > 1 && (
            <button
              className="lightbox-prev"
              onClick={e => {
                e.stopPropagation();
                movePhoto(-1);
              }}
            >
              <ChevronLeft />
            </button>
          )}

          <img
            src={A + lightbox.files[lightbox.index]}
            onClick={e => e.stopPropagation()}
            alt="Hotel gallery"
          />

          {lightbox.files.length > 1 && (
            <>
              <button
                className="lightbox-next"
                onClick={e => {
                  e.stopPropagation();
                  movePhoto(1);
                }}
              >
                <ChevronRight />
              </button>

              <span className="lightbox-count">
                {lightbox.index + 1} / {lightbox.files.length}
              </span>
            </>
          )}

        </div>
      )}

    </>
  );
}

function PageHead({ kicker, title, desc }) {
  return (
    <section className="page-head">

      <div className="eyebrow">
        <span />
        {kicker}
      </div>

      <h1>{title}</h1>

      <p>{desc}</p>

    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
