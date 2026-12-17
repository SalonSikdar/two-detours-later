import { useEffect, useMemo, useState } from 'react';
import {
  FaBookOpen,
  FaBriefcase,
  FaHeart,
  FaInstagram,
  FaLaptopCode,
  FaLightbulb,
  FaListUl,
  FaMapMarkedAlt,
  FaUtensils,
} from 'react-icons/fa';
import './App.css';
import { blogs, blogCategories } from './blogs';

const weddingDate = new Date('2027-01-08T07:00:00+05:30');
const homePath = process.env.PUBLIC_URL || '/';
const aboutPath = `${homePath === '/' ? '' : homePath}/about`;
const archivesPath = `${homePath === '/' ? '' : homePath}/archives`;
const itineraryPath = `${homePath === '/' ? '' : homePath}/itinerary`;
const rsvpEmailUrl = 'mailto:hello@twodetourslater.com?subject=RSVP';

function getTimeLeft() {
  const difference = weddingDate.getTime() - Date.now();
  const safeDifference = Math.max(difference, 0);

  return {
    days: Math.floor(safeDifference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((safeDifference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((safeDifference / (1000 * 60)) % 60),
    seconds: Math.floor((safeDifference / 1000) % 60),
  };
}

function SiteNav() {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a className="brand" href={homePath}>
        #TwoDetoursLater
      </a>
      <div className="nav-links">
        <a href={`${homePath}#story`}>Story</a>
        <a href={aboutPath}>Lore</a>
        <a href={archivesPath}>Archives</a>
        <a href={itineraryPath}>Itinerary</a>
      </div>
    </nav>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <a className="footer-brand" href={homePath}>
          #TwoDetoursLater
        </a>
        <p>
          Made with <FaHeart className="footer-heart" aria-label="love" /> by
          Gogo & Mithi.
        </p>
      </div>
      <a
        className="instagram-link"
        href="https://www.instagram.com/twodetourslater/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit our Instagram"
      >
        <FaInstagram aria-hidden="true" />
        <span>Instagram</span>
      </a>
    </footer>
  );
}

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <a className="not-found-logo" href={homePath} aria-label="Go home">
        <img src={`${process.env.PUBLIC_URL}/2detourslater.svg`} alt="#TwoDetoursLater" />
      </a>
      <p className="eyebrow">404 · Detour Detected</p>
      <h1>This route missed the entourage.</h1>
      <p>
        The page you wanted took a wrong turn, got distracted by wedding snacks,
        and never made it to the venue.
      </p>
      <a className="primary-action" href={homePath}>
        Back to the Wedding
      </a>
    </main>
  );
}

function Lore() {
  return (
    <main className="wedding-page">
      <SiteNav />

      <section className="about-hero">
        <p className="eyebrow">Lore</p>
        <h1>Two people, many detours, one very shared playlist.</h1>
        <p>
          A little more about Saloni, Shyamal, the life they are building, and
          the things that make them wonderfully, specifically them.
        </p>
      </section>

      <section className="about-section profile-section">
        <article className="profile-card">
          <span>Saloni</span>
          <h2>Born curious, built bright</h2>
          <div className="profile-list">
            <p><strong>Birth</strong> Add Saloni's hometown, birthday, or favorite childhood memory.</p>
            <p><strong>Work</strong> A space for what she does, what she is proud of, and how she shows up.</p>
            <p><strong>Life</strong> The rituals, friendships, and little joys that make her days feel full.</p>
            <p><strong>Passion</strong> The hobbies, causes, art, books, food, or adventures she never stops talking about.</p>
          </div>
        </article>

        <article className="profile-card">
          <span>Shyamal</span>
          <h2>Steady heart, excellent detour instincts</h2>
          <div className="profile-list">
            <p><strong>Birth</strong> Add Shyamal's hometown, birthday, or the story everyone still retells.</p>
            <p><strong>Work</strong> A space for his craft, ambitions, and the work that keeps him thinking.</p>
            <p><strong>Life</strong> The people, routines, and small comforts that keep him grounded.</p>
            <p><strong>Passion</strong> The interests he lights up about, from weekend plans to lifelong obsessions.</p>
          </div>
        </article>
      </section>

      <section className="about-section together-section" id="favorite-foods">
        <div className="section-heading">
          <p className="eyebrow">Together</p>
          <h2>Favorite Foods</h2>
        </div>
        <div className="together-grid">
          <article>
            <span>Favorite Foods</span>
            <h3>Comfort, cravings, and snack diplomacy</h3>
            <p>Add the dishes you agree on, the dishes you debate, and the meals that became memories.</p>
          </article>
        </div>
      </section>

      <section className="about-section together-section" id="favorite-music">
        <div className="section-heading">
          <p className="eyebrow">Together</p>
          <h2>Favorite Music</h2>
        </div>
        <div className="together-grid">
          <article>
            <span>Favorite Music</span>
            <h3>His songs, her songs, our songs</h3>
            <p>List Saloni's favorites, Shyamal's favorites, and the tracks that belong to both of you.</p>
          </article>
        </div>
      </section>

      <section className="about-section together-section" id="pets">
        <div className="section-heading">
          <p className="eyebrow">Together</p>
          <h2>Pets</h2>
        </div>
        <div className="together-grid">
          <article>
            <span>Pets</span>
            <h3>The tiny bosses of the household</h3>
            <p>Add names, photos, dramatic habits, snack preferences, and who they secretly love more.</p>
          </article>
        </div>
      </section>

      <section className="about-section together-section" id="travel-stories">
        <div className="section-heading">
          <p className="eyebrow">Together</p>
          <h2>Travel Stories</h2>
        </div>
        <div className="together-grid">
          <article>
            <span>Travel Stories</span>
            <h3>Maps, misses, and perfect wrong turns</h3>
            <p>Share the trips, delayed trains, scenic routes, and places that taught you how well you travel together.</p>
          </article>
        </div>
      </section>

      <section className="about-section together-section" id="socials">
        <div className="section-heading">
          <p className="eyebrow">Together</p>
          <h2>Socials</h2>
        </div>
        <div className="together-grid">
          <article>
            <span>Socials</span>
            <h3>Where the updates live</h3>
            <p>Link Instagram, photo albums, wedding updates, or any place guests can follow along.</p>
          </article>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const tagIconMap = {
  recipes: <FaUtensils aria-hidden="true" />,
  'our stories': <FaBookOpen aria-hidden="true" />,
  'travel itineraries': <FaMapMarkedAlt aria-hidden="true" />,
  workation: <FaLaptopCode aria-hidden="true" />,
  hacks: <FaLightbulb aria-hidden="true" />,
  'tech career': <FaBriefcase aria-hidden="true" />,
};

function ArchivePage() {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('');

  const filteredBlogs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return blogs.filter((blog) => {
      const matchesTag = activeTag ? blog.tags.includes(activeTag) : true;
      const searchableText = `${blog.title} ${blog.description} ${blog.tags.join(' ')} ${blog.body}`.toLowerCase();
      const matchesQuery = normalizedQuery ? searchableText.includes(normalizedQuery) : true;
      return matchesTag && matchesQuery;
    });
  }, [query, activeTag]);

  return (
    <main className="wedding-page">
      <SiteNav />

      <section className="about-hero">
        <p className="eyebrow">Archives</p>
        <h1>Blog archives</h1>
        <p>Search our stories, recipes, travel itineraries, workation notes, hacks, and tech career updates.</p>
      </section>

      <section className="archive-filters">
        <div className="search-bar">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, description, tags, or content"
            aria-label="Search blog archives"
          />
        </div>

        <div className="tag-list" aria-label="Tag filters">
          <button
            type="button"
            className={`tag-pill ${activeTag === '' ? 'active' : ''}`}
            onClick={() => setActiveTag('')}
          >
            <div className="tag-icon">
              <FaListUl aria-hidden="true" />
            </div>
            <span>All</span>
          </button>
          {blogCategories.map((tag) => (
            <button
              type="button"
              key={tag}
              className={`tag-pill ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              <div className="tag-icon">
                {tagIconMap[tag]}
              </div>
              <span>{tag}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="content-section archives-section">
        {filteredBlogs.length > 0 ? (
          <div className="archive-list">
            {filteredBlogs.map((blog) => (
              <article key={blog.id} className="archive-item">
                <span>{blog.tags.join(' · ')}</span>
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <div className="blog-meta">
                  <time dateTime={blog.date}>{formatDate(blog.date)}</time>
                </div>
                <a className="secondary-action" href={`${archivesPath}/${blog.slug}`}>
                  Read the full story
                </a>
              </article>
            ))}
          </div>
        ) : (
          <p>No blogs matched your search. Try a different tag or keyword.</p>
        )}
      </section>

      <SiteFooter />
    </main>
  );
}

function BlogDetailPage({ slug }) {
  const blog = blogs.find((entry) => entry.slug === slug || entry.id === slug);

  if (!blog) {
    return <NotFoundPage />;
  }

  return (
    <main className="wedding-page">
      <SiteNav />

      <div className="rsvp-banner">
        <div>
          <p className="eyebrow">RSVP</p>
          <h2>{blog.title}</h2>
        </div>
        <a className="primary-action rsvp-action" href={rsvpEmailUrl}>
          RSVP Now
        </a>
      </div>

      <section className="content-section detail-page">
        <div className="section-heading">
          <span>{blog.tags.join(' · ')}</span>
          <h2>{blog.title}</h2>
          <p>{blog.description}</p>
          <div className="blog-meta">
            <time dateTime={blog.date}>{formatDate(blog.date)}</time>
          </div>
        </div>

        <div className="blog-body" dangerouslySetInnerHTML={{ __html: blog.body }} />

        <div className="detail-actions" id="rsvp-form">
          <a className="primary-action rsvp-action" href={rsvpEmailUrl}>
            RSVP Now
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function ItineraryPage() {
  const scheduleDays = [
    {
      id: 'friday',
      day: 'Friday',
      date: '8th January 2027',
      time: '07:00',
      theme: 'Arrival & welcome',
      events: [
        { time: '07:00', title: 'Wedding day begins' },
        { time: '09:00', title: 'Pick up', detail: 'Kolkata, New Town, Barrackpore' },
        { time: '12:00', title: 'Arrive at the destination', detail: 'Transfer to venue' },
        { time: '12:30', title: 'Arrive at venue', detail: 'Check-in' },
        { time: '06:00', title: 'Lunch, followed by rest' },
        { time: '09:15', title: 'The Masquerade Soirée' },
      ],
    },
    {
      id: 'saturday',
      day: 'Saturday',
      date: '9th January 2027',
      time: '08:30',
      theme: 'Celebrate & explore',
      events: [
        { time: '08:30', title: 'Wedding day begins' },
        { time: '11:30', title: 'Breakfast' },
        { time: '11:30', title: 'A Pit Stop in Colour' },
        { time: '12:15', title: 'Ready, Set, Regroup' },
        { time: '05:00', title: 'The Scenic route to Sundown' },
        { time: '06:45', title: 'Time to rest', detail: 'Head back to your rooms for a little rest' },
        { time: '09:15', title: 'The Art & Absurdity of Being Together' },
      ],
    },
    {
      id: 'sunday',
      day: 'Sunday',
      date: '10th January 2027',
      time: '08:30',
      theme: 'Farewell',
      events: [
        { time: '08:30', title: 'Wedding day begins' },
        { time: '10:30', title: 'Breakfast' },
        { time: '10:30', title: 'Portraits & Farewell' },
        { time: '04:30', title: 'Checkout' },
        { time: '', title: 'Drop off', detail: 'Kolkata, New Town, Barrackpore' },
      ],
    },
  ];

  return (
    <main className="wedding-page">
      <SiteNav />

      <div className="rsvp-banner">
        <div>
          <p className="eyebrow">Itinerary</p>
          <h2>A more detailed look at the wedding day</h2>
        </div>
        <a className="primary-action rsvp-action" href={rsvpEmailUrl}>
          RSVP Now
        </a>
      </div>

      <section className="content-section detail-page" id="details">
        <div className="schedule-list">
          {scheduleDays.map((day) => (
            <div key={day.id} className="schedule-panel">
              <div className="schedule-header">
                <span>
                  <span className="schedule-day">{day.day}</span>
                  <span className="schedule-date">{day.date}</span>
                </span>
                <span className="schedule-summary">{day.time}</span>
              </div>
              <div className="schedule-body">
                <h4>{day.theme}</h4>
                <div className="schedule-events">
                  {day.events.map((event, index) => (
                    <div key={index} className="event-item">
                      <strong>{event.time || '—'}</strong>
                      <span className="event-title">{event.title}</span>
                      {event.detail && <span className="event-detail">{event.detail}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="detail-actions">
          <a className="primary-action rsvp-action" href={rsvpEmailUrl}>
            RSVP Now
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function WeddingPage() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const countdown = useMemo(
    () => [
      { label: 'Days', value: timeLeft.days },
      { label: 'Hours', value: timeLeft.hours },
      { label: 'Minutes', value: timeLeft.minutes },
      { label: 'Seconds', value: timeLeft.seconds },
    ],
    [timeLeft]
  );

  

  return (
    <main className="wedding-page">
      <SiteNav />

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">January 8, 2027 · 7:00 AM IST</p>
          <h1>Saloni & Shyamal</h1>
          <h2>#twoDetoursLater</h2>
          <p className="hero-text">
            A calm morning ceremony, a room full of favorite people, and the
            beginning of the next beautiful detour.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href={itineraryPath}>
              View Itinerary
            </a>
            <a className="secondary-action" href={archivesPath}>
              Read Updates
            </a>
          </div>
        </div>

        <div className="hero-image" aria-label="Wedding hero image">
          <div className="photo-placeholder">
            <img
              className="hero-photo"
              src={`${process.env.PUBLIC_URL}/images/hero.png`}
              alt="Saloni and Shyamal smiling together"
            />
          </div>
        </div>
      </section>

      <section className="countdown-section" aria-labelledby="countdown-title">
        <div>
          <p className="eyebrow">The Countdown</p>
          <h2 id="countdown-title">Until the DAY</h2>
        </div>
        <div className="countdown-grid">
          {countdown.map((item) => (
            <div className="countdown-tile" key={item.label}>
              <strong>{String(item.value).padStart(2, '0')}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section story-section" id="story">
        <div className="section-heading">
          <p className="eyebrow">Our Story</p>
          <h2>From a small hello to a lifetime promise</h2>
        </div>
        <div className="story-timeline" aria-label="Our relationship timeline">
          <article className="timeline-item">
            <span className="timeline-date">First Hello</span>
            <h3>The detour that started it all</h3>
            <p>
              A simple conversation turned into the kind of ease that makes two
              people want to keep finding their way back to each other.
            </p>
          </article>
          <article className="timeline-item">
            <span className="timeline-date">The Good Miles</span>
            <h3>Little plans became favorite memories</h3>
            <p>
              Trips, late calls, shared meals, and ordinary days slowly became
              the story everyone now knows was quietly becoming forever.
            </p>
          </article>
          <article className="timeline-item">
            <span className="timeline-date">The Promise</span>
            <h3>A yes to every season ahead</h3>
            <p>
              Somewhere between laughter and certainty, the next chapter became
              clear: one home, one team, and a lifetime of beautiful detours.
            </p>
          </article>
          <article className="timeline-item">
            <span className="timeline-date">8 Jan 2027</span>
            <h3>The wedding morning</h3>
            <p>
              With family and friends around them, Saloni and Shyamal begin the
              next part of the journey together.
            </p>
          </article>
        </div>
      </section>

      <section className="content-section journal-section" id="journal">
        <div className="section-heading">
          <p className="eyebrow">Wedding Blog</p>
          <h2>Notes, updates, and little behind-the-scenes moments</h2>
        </div>
        <div className="journal-grid">
          <article>
            <span>Planning</span>
            <h3>The mood for the morning</h3>
            <p>
              Soft florals, warm light, classic silhouettes, and a celebration
              that feels intimate from the first welcome.
            </p>
          </article>
          <article>
            <span>Travel</span>
            <h3>Guest travel notes</h3>
            <p>
              Use this card for hotel ideas, airport tips, local transport, and
              anything that makes arriving feel effortless.
            </p>
          </article>
          <article>
            <span>Updates</span>
            <h3>What to expect next</h3>
            <p>
              Share RSVP reminders, outfit inspiration, ceremony timing, or
              venue updates as the date gets closer.
            </p>
          </article>
        </div>
      </section>

      <section className="content-section itinerary-section" id="itinerary">
        <div className="section-heading">
          <p className="eyebrow">The Day</p>
          <h2>Ceremony itinerary</h2>
        </div>
        <div className="itinerary-grid">
          <div>
            <span>Friday</span>
            <strong>8th January 2027 · 07:00</strong>
          </div>
          <div>
            <span>Saturday</span>
            <strong>9th January 2027 · 08:30</strong>
          </div>
          <div>
            <span>Sunday</span>
            <strong>10th January 2027 · 08:30</strong>
          </div>
          <div>
            <span>Pick up</span>
            <strong>09:00 · Kolkata, New Town, Barrackpore</strong>
          </div>
          <div>
            <span>Arrive at the Destination</span>
            <strong>12:00 · Transfer to Venue</strong>
          </div>
          <div>
            <span>Arrive at Venue</span>
            <strong>12:30 · Check-in</strong>
          </div>
          <div>
            <span>Lunch</span>
            <strong>06:00 · Lunch, followed by Rest</strong>
          </div>
          <div>
            <span>The Masquerade Soirée</span>
            <strong>09:15</strong>
          </div>
          <div>
            <span>A Pit Stop in Colour</span>
          </div>
          <div>
            <span>Ready, Set, Regroup</span>
            <strong>12:15</strong>
          </div>
          <div>
            <span>The Scenic route to Sundown</span>
            <strong>05:00</strong>
          </div>
          <div>
            <span>Rest</span>
            <strong>06:45 · Head back to your rooms for a little rest</strong>
          </div>
          <div>
            <span>The Art &amp; Absurdity of Being Together</span>
            <strong>09:15</strong>
          </div>
          <div>
            <span>Breakfast</span>
            <strong>10:30</strong>
          </div>
          <div>
            <span>Farewell</span>
            <strong>Portraits &amp; Farewell · 04:30</strong>
          </div>
          <div>
            <span>Checkout</span>
            <strong>04:30</strong>
          </div>
          <div>
            <span>Drop off</span>
            <strong>Kolkata, New Town, Barrackpore</strong>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function App() {
  const pathname = window.location.pathname;

  function getRoute(path) {
    const normalize = (p) => (p.endsWith('/') && p !== '/' ? p.slice(0, -1) : p);
    const p = normalize(path);
    const home = normalize(homePath);
    const about = normalize(aboutPath);
    const archives = normalize(archivesPath);
    const itinerary = normalize(itineraryPath);

    if (p === about || p === `${home === '/' ? '' : home}/lore`) return { page: 'about' };
    if (p === home) return { page: 'home' };
    if (p === archives) return { page: 'archives' };
    if (p.startsWith(`${archives}/`)) {
      return { page: 'archiveDetail', slug: p.slice(`${archives}/`.length) };
    }
    if (p === itinerary) return { page: 'itinerary' };
    return { page: 'notfound' };
  }

  const route = getRoute(pathname);
  if (route.page === 'notfound') {
    return <NotFoundPage />;
  }

  if (route.page === 'about') {
    return <Lore />;
  }

  if (route.page === 'archives') {
    return <ArchivePage />;
  }

  if (route.page === 'archiveDetail') {
    return <BlogDetailPage slug={route.slug} />;
  }

  if (route.page === 'itinerary') {
    return <ItineraryPage />;
  }

  if (route.page === 'home') {
    return <WeddingPage />;
  }

  return <NotFoundPage />;
}

export default App;
