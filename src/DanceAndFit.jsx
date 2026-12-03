
import { Link } from "react-router-dom";
import "./DanceAndFit.css";

const whatsappNumber = "2347036842318";

const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const danceStyles = [
  {
    name: "Salsa",
    description:
      "Discover rhythm, footwork and musical expression through one of the world's most exciting social dances.",
    image:
      "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Kizomba",
    description:
      "Explore connection, musicality and smooth movement in a welcoming learning environment.",
    image:
      "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Bachata",
    description:
      "Learn the rhythm, steps and partner connection that make Bachata so enjoyable.",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=85",
  },
];

const classOptions = [
  {
    number: "01",
    title: "Private Dance Lessons",
    description:
      "Personalised sessions designed around your pace, goals and preferred dance style.",
  },
  {
    number: "02",
    title: "Group Dance Classes",
    description:
      "Learn with friends, meet new people and enjoy the energy of learning together.",
  },
  {
    number: "03",
    title: "Online Dance Lessons",
    description:
      "Learn and practise from wherever you are with guided online sessions.",
  },
  {
    number: "04",
    title: "Dance for Celebrations",
    description:
      "Bring something different to birthdays, weddings, get-togethers and special events.",
  },
];

export default function DanceAndFit() {
  return (
    <main className="dancefit-page">
      <header className="dancefit-header">
        <Link to="/danceandfitwithsasharity" className="dancefit-logo">
          <span>DANCE & FIT</span>
          <small>WITH SASHARITY</small>
        </Link>

        <nav className="dancefit-nav" aria-label="Main navigation">
          <a href="#dance">Dance</a>
          <a href="#socials">Social Lagos</a>
          <a href="#fitness">Fitness</a>
          <a href="#wellness">Wellness</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="dancefit-header-cta"
          href={whatsappLink("Hello! I would like to enquire about dance classes.")}
          target="_blank"
          rel="noreferrer"
        >
          Book a class
        </a>
      </header>

      <section className="dancefit-hero">
        <div className="dancefit-hero-content">
          <p className="dancefit-eyebrow">
            DANCE · MOVEMENT · LIFESTYLE
          </p>

          <h1>
            Find your rhythm.
            <br />
            <span>Find your people.</span>
          </h1>

          <p className="dancefit-hero-description">
            Discover Salsa, Kizomba and Bachata. Join dance experiences
            in Lagos, learn new moves and explore a lifestyle inspired
            by movement, fitness and wellness.
          </p>

          <div className="dancefit-hero-actions">
            <a href="#dance" className="dancefit-button dancefit-button-pink">
              Explore dance classes
            </a>

            <a href="#socials" className="dancefit-button dancefit-button-outline">
              Discover social dancing
            </a>
          </div>

          <p className="dancefit-hero-note">
            For beginners, experienced dancers, couples and groups.
          </p>
        </div>

        <div className="dancefit-hero-image">
          <img
            src="https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1400&q=90"
            alt="Couples enjoying a social dance experience"
          />
          <div className="dancefit-image-caption">
            <span>MOVE WITH CONFIDENCE</span>
            <span>LIVE WITH JOY</span>
          </div>
        </div>
      </section>

      <section className="dancefit-intro">
        <p className="dancefit-eyebrow">MORE THAN JUST DANCE</p>
        <h2>
          A space to move, connect
          <br />
          and enjoy life.
        </h2>
        <p>
          Dance & Fit with Sasharity brings people together through dance,
          fitness and wellness. Whether you are taking your first dance
          steps, improving your skills or simply looking for a new way
          to connect with people, there is an experience for you.
        </p>
      </section>

      <section className="dancefit-section dancefit-dance-section" id="dance">
        <div className="dancefit-section-heading">
          <div>
            <p className="dancefit-eyebrow">LEARN · PRACTISE · ENJOY</p>
            <h2>Discover your dance.</h2>
          </div>

          <p>
            Learn at your own pace, build confidence and enjoy the
            experience of dancing.
          </p>
        </div>

        <div className="dancefit-style-grid">
          {danceStyles.map((style) => (
            <article className="dancefit-style-card" key={style.name}>
              <div className="dancefit-style-image">
                <img src={style.image} alt={`${style.name} dance`} />
              </div>
              <div className="dancefit-style-content">
                <h3>{style.name}</h3>
                <p>{style.description}</p>
                <a
                  href={whatsappLink(
                    `Hello! I am interested in learning ${style.name}. Please share your class details.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Enquire about {style.name} <span></span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dancefit-classes">
        <div className="dancefit-classes-image">
          <img
            src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=85"
            alt="People enjoying a guided movement and fitness session"
          />
        </div>

        <div className="dancefit-classes-content">
          <p className="dancefit-eyebrow">YOUR DANCE JOURNEY</p>
          <h2>There is a class for you.</h2>

          <p>
            Whether you prefer learning one-on-one, joining a group
            or bringing dance to your next celebration, we can create
            an experience that works for you.
          </p>

          <div className="dancefit-class-list">
            {classOptions.map((option) => (
              <div className="dancefit-class-option" key={option.number}>
                <span>{option.number}</span>
                <div>
                  <h3>{option.title}</h3>
                  <p>{option.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="dancefit-price">
            <span>Dance classes</span>
            <strong>Starting from ₦30,000</strong>
            <small>Final pricing depends on the class format and requirements.</small>
          </div>

          <a
            className="dancefit-button dancefit-button-pink"
            href={whatsappLink("Hello! I would like to book a dance class with Sasharity.")}
            target="_blank"
            rel="noreferrer"
          >
            Enquire about classes
          </a>
        </div>
      </section>

      <section className="dancefit-socials" id="socials">
        <div className="dancefit-socials-content">
          <p className="dancefit-eyebrow">THE LAGOS DANCE COMMUNITY</p>
          <h2>
            Lagos has a rhythm.
            <br />
            Come be part of it.
          </h2>
          <p>
            Discover social dancing in Lagos, connect with fellow dance
            lovers and experience Salsa, Kizomba and Bachata beyond the
            classroom.
          </p>

          <div className="dancefit-venue">
            <span>OUR CURRENT SESSION VENUE</span>
            <strong>Chambres Oriental Hotel</strong>
            <p>Victoria Island, Lagos, Nigeria</p>
          </div>

          <div className="dancefit-social-actions">
            <a
              className="dancefit-button dancefit-button-pink"
              href={whatsappLink("Hello! Please share information about your Lagos social dance sessions and upcoming events.")}
              target="_blank"
              rel="noreferrer"
            >
              Ask about upcoming socials
            </a>

            <a
              href="https://www.instagram.com/danceandfitwithsasharity/"
              target="_blank"
              rel="noreferrer"
              className="dancefit-text-link"
            >
              Follow our dance experiences 
            </a>
          </div>
        </div>

        <div className="dancefit-socials-image">
          <img
            src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85"
            alt="People enjoying a lively social event"
          />
        </div>
      </section>

      <section className="dancefit-events">
        <div className="dancefit-section-heading">
          <div>
            <p className="dancefit-eyebrow">MAKE YOUR OCCASION DIFFERENT</p>
            <h2>Bring dance to your event.</h2>
          </div>
          <p>
            Add movement, music and an interactive experience to your
            next gathering.
          </p>
        </div>

        <div className="dancefit-event-grid">
          <article>
            <span>01</span>
            <h3>Birthdays</h3>
            <p>Make your celebration memorable with a fun dance session.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Get-togethers</h3>
            <p>Give friends and family a new way to connect and have fun.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Corporate & Group Events</h3>
            <p>Bring people together through an engaging group experience.</p>
          </article>
        </div>

        <a
          className="dancefit-button dancefit-button-outline"
          href={whatsappLink("Hello! I would like to organise a dance experience for an event.")}
          target="_blank"
          rel="noreferrer"
        >
          Plan a dance experience
        </a>
      </section>

      <section className="dancefit-fitness" id="fitness">
        <div className="dancefit-fitness-image">
          <img
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85"
            alt="Person exercising during a fitness session"
          />
        </div>

        <div className="dancefit-fitness-content">
          <p className="dancefit-eyebrow">MOVE EVERY DAY</p>
          <h2>Fitness that fits your lifestyle.</h2>
          <p>
            Simple, practical movement routines to help you stay active.
            Explore home workouts, core exercises, dance fitness and
            beginner-friendly workout ideas.
          </p>
          <a
            href={whatsappLink("Hello! I would like to know more about fitness and workout sessions.")}
            target="_blank"
            rel="noreferrer"
            className="dancefit-text-link"
          >
            Ask about fitness sessions 
          </a>
        </div>
      </section>

      <section className="dancefit-wellness" id="wellness">
        <div className="dancefit-wellness-content">
          <p className="dancefit-eyebrow">A HEALTHIER WAY OF LIVING</p>
          <h2>Wellness is a journey, not a race.</h2>
          <p>
            Explore practical ideas around healthy eating, weight
            management, weight maintenance, calorie awareness and
            sustainable everyday habits.
          </p>

          <div className="dancefit-wellness-topics">
            <span>Healthy eating</span>
            <span>Weight management</span>
            <span>Movement</span>
            <span>Everyday habits</span>
          </div>
        </div>

        <div className="dancefit-wellness-image">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85"
            alt="Fresh healthy meal with vegetables and nutritious ingredients"
          />
        </div>
      </section>

      <section className="dancefit-food">
        <div className="dancefit-food-image">
          <img
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=85"
            alt="Freshly baked pastries"
          />
        </div>

        <div className="dancefit-food-content">
          <p className="dancefit-eyebrow">SASHARITY HEALTHY FOODS</p>
          <h2>Eat well. Enjoy every bite.</h2>
          <p>
            Discover our collection of wheat and oat-based cakes and
            pastries, thoughtfully prepared for people who want to make
            more mindful food choices.
          </p>
          <Link
            to="/sasharitycakes/healthy-cakes-pastries"
            className="dancefit-button dancefit-button-pink"
          >
            Explore healthy cakes & pastries
          </Link>
        </div>
      </section>

      <section className="dancefit-instagram">
        <p className="dancefit-eyebrow">FOLLOW THE MOVEMENT</p>
        <h2>Stay connected with Sasharity.</h2>
        <p>
          Dance moments, Lagos socials, workout inspiration and everyday
          wellness.
        </p>
        <a
          href="https://www.instagram.com/danceandfitwithsasharity/"
          target="_blank"
          rel="noreferrer"
          className="dancefit-button dancefit-button-outline"
        >
          Follow @danceandfitwithsasharity
        </a>
      </section>

      <footer className="dancefit-footer" id="contact">
        <div>
          <Link to="/" className="dancefit-logo">
            <span>DANCE & FIT</span>
            <small>WITH SASHARITY</small>
          </Link>
          <p>Dance. Connect. Move. Live Well.</p>
        </div>

        <div className="dancefit-footer-links">
          <a href="#dance">Dance classes</a>
          <a href="#socials">Social Lagos</a>
          <a href="#fitness">Fitness</a>
          <a href="#wellness">Wellness</a>
          <a href="https://www.instagram.com/danceandfitwithsasharity/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>

        <div className="dancefit-footer-bottom">
          <span>© {new Date().getFullYear()} Dance & Fit with Sasharity.</span>
          <a href={whatsappLink("Hello Sasharity! I would like to make an enquiry.")} target="_blank" rel="noreferrer">
            Contact via WhatsApp
          </a>
        </div>
      </footer>
    </main>
  );
}
