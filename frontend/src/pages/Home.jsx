import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiSend } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import { GiCoffeeCup } from 'react-icons/gi';
import { FaCode, FaServer, FaRoute, FaLock, FaDatabase } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { createMessage, getMessages } from '../services/api';
import styles from './Home.module.css';

const Home = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactErrors, setContactErrors] = useState({});
  const [contactLoading, setContactLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateContact = () => {
    const errs = {};
    if (!contactForm.name.trim()) errs.name = 'Ime je obavezno';
    if (!contactForm.email.trim()) errs.email = 'Email je obavezan';
    else if (!emailRegex.test(contactForm.email)) errs.email = 'Email nije validan';
    if (!contactForm.subject.trim()) errs.subject = 'Predmet je obavezan';
    if (!contactForm.message.trim()) errs.message = 'Poruka je obavezna';
    else if (contactForm.message.trim().length < 10) errs.message = 'Poruka mora imati min. 10 znakova';
    return errs;
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const errs = validateContact();
    setContactErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setContactLoading(true);
    try {
      const allMessages = await getMessages();
      const newId = allMessages.length > 0 ? Math.max(...allMessages.map(m => m.id)) + 1 : 1;
      await createMessage({ id: newId, ...contactForm, createdAt: new Date().toISOString() });
      toast.success('Poruka uspješno poslana! Odgovorit ćemo vam uskoro. 📧');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Greška pri slanju poruke. Pokušajte ponovo.');
    } finally {
      setContactLoading(false);
    }
  };

  const techStack = [
    { icon: <FaCode />, name: 'React + Vite', desc: 'Moderni frontend framework' },
    { icon: <FaServer />, name: 'Node.js', desc: 'Backend runtime' },
    { icon: <FaDatabase />, name: 'JSON Server', desc: 'REST API baza podataka' },
    { icon: <FaRoute />, name: 'React Router', desc: 'Navigacija & rute' },
    { icon: <FaLock />, name: 'Protected Routes', desc: 'Zaštićene stranice' },
    { icon: <FaLock />, name: 'LocalStorage Auth', desc: 'Autentifikacija korisnika' },
  ];

  return (
    <div>
      {/* HERO */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroBackground}>
          <div className={styles.heroOverlay} />
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Zenica Food Guide"
            className={styles.heroBgImage}
          />
        </div>
        <div className={`${styles.heroContent} container`}>
          <div className={styles.heroBadge} style={{ marginTop: '80px'}}>
            ✦ Zenica, Bosna i Hercegovina ✦
          </div>
          <h1 className={styles.heroTitle}>
            Gastronomski<br />
            <em>Vodič</em> Zenice
          </h1>
          <p className={styles.heroSubtitle}>
            Otkrijte najljepše restorane i kafiće u gradu.<br />
            Rezervišite stol, pronađite novi omiljeni kutak.
          </p>
          <div className={styles.heroButtons}>
            <Link to="/restorani" className="btn-gold">
              Istraži Restorane <FiArrowRight size={16} />
            </Link>
            <Link to="/kafici" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>
              Istraži Kafiće <FiArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>10+</span>
              <span className={styles.heroStatLabel}>Restorana</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>10+</span>
              <span className={styles.heroStatLabel}>Kafića</span>
            </div>
            <div className={styles.heroStatDivider} />
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>100%</span>
              <span className={styles.heroStatLabel}>Provjereno</span>
            </div>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <div className={styles.scrollIndicator} />
        </div>
      </section>

      {/* MAIN CARDS */}
      <section className={styles.cardsSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: isMobile ? 32 : 56 }}>
            <span className="section-badge">Otkrijte Zenicu</span>
            <h2 className="section-title">Šta tražite danas?</h2>
            <div className="divider" />
            <p className="section-subtitle">Odaberite kategoriju i počnite kulinarsko putovanje kroz grad Zenicu</p>
          </div>

          <div className={styles.mainCards} style={{ flexDirection: isMobile ? 'column' : 'row' }}>
            <Link to="/restorani" className={styles.mainCard}>
              <div className={styles.mainCardImage}>
                <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80" alt="Restorani Zenica" />
                <div className={styles.mainCardOverlay} />
              </div>
              <div className={styles.mainCardContent}>
                <div className={styles.mainCardIcon}><MdRestaurant size={32} /></div>
                <h3 className={styles.mainCardTitle}>Restorani</h3>
                <p className={styles.mainCardDesc}>Top 10 restorana u Zenici – bosanska kuhinja, mediteranski specijaliteti, internacionalna gastronomija</p>
                <div className={styles.mainCardBtn}>Istraži <FiArrowRight size={18} /></div>
              </div>
            </Link>

            <Link to="/kafici" className={styles.mainCard}>
              <div className={styles.mainCardImage}>
                <img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80" alt="Kafići Zenica" />
                <div className={styles.mainCardOverlay} />
              </div>
              <div className={styles.mainCardContent}>
                <div className={styles.mainCardIcon}><GiCoffeeCup size={32} /></div>
                <h3 className={styles.mainCardTitle}>Kafići</h3>
                <p className={styles.mainCardDesc}>Top 10 kafića u Zenici – specialty kafa, rooftop barovi, artisan pekare i omiljeni kutci za opuštanje</p>
                <div className={styles.mainCardBtn}>Istraži <FiArrowRight size={18} /></div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT / O NAMA */}
      <section id="o-nama" className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid} style={{ gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
            <div className={styles.aboutLeft}>
              <span className="section-badge">O Projektu</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '16px 0' }}>O Nama</h2>
              <div style={{ width: 60, height: 2, background: 'var(--gold)', marginBottom: 24 }} />
              <p style={{ color: 'var(--text-medium)', lineHeight: 1.8, fontSize: '1rem', fontWeight: 300, marginBottom: 24 }}>
                <strong style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic' }}>Zenica Food Guide</strong> je
                moderan web projekat posvećen gastro sceni Zenice. Naš cilj je pomoći lokalcima i turistima
                da pronađu savršeno mjesto za obrok, kafu ili izlazak.
              </p>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.8, fontSize: '0.95rem', fontWeight: 300, marginBottom: 32 }}>
                Projekat je izgrađen koristeći najmoderniji tech stack sa svim neophodnim funkcionalnostima:
                autentifikacija korisnika, zaštićene rute, admin panel i integracija s bazom podataka.
              </p>
              <div className={styles.techGrid}>
                {techStack.map((tech, i) => (
                  <div key={i} className={styles.techItem}>
                    <div className={styles.techIcon}>{tech.icon}</div>
                    <div>
                      <p className={styles.techName}>{tech.name}</p>
                      <p className={styles.techDesc}>{tech.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!isMobile && (
              <div className={styles.aboutRight}>
                <div className={styles.aboutImageWrapper}>
                  <img
                    src="https://www.tourismbih.com/wp-content/uploads/2019/02/Visit_Zenica_Tourism.jpeg"
                    alt="About Zenica Food"
                    className={styles.aboutImage}
                  />
                  <div className={styles.aboutImageCard}>
                    <div className={styles.aboutImageCardStar}>⭐⭐⭐⭐⭐</div>
                    <p className={styles.aboutImageCardText}>Pouzdan vodič kroz Zenicu</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className={styles.contactSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: isMobile ? 32 : 56 }}>
            <span className="section-badge">Pišite Nam</span>
            <h2 className="section-title">Kontaktirajte Nas</h2>
            <div className="divider" />
            <p className="section-subtitle">Imate pitanja, prijedloge ili želite dodati vaš restoran? Pišite nam!</p>
          </div>

          <div className={styles.contactGrid} style={{ gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr' }}>
            <div className={styles.contactFormWrapper}>
              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label">Vaše Ime</label>
                    <input
                      type="text"
                      className={`form-input ${contactErrors.name ? 'error' : ''}`}
                      placeholder="Ime i prezime"
                      value={contactForm.name}
                      onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                    {contactErrors.name && <span className="form-error">{contactErrors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Adresa</label>
                    <input
                      type="email"
                      className={`form-input ${contactErrors.email ? 'error' : ''}`}
                      placeholder="vas@email.com"
                      value={contactForm.email}
                      onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    />
                    {contactErrors.email && <span className="form-error">{contactErrors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Predmet</label>
                  <input
                    type="text"
                    className={`form-input ${contactErrors.subject ? 'error' : ''}`}
                    placeholder="O čemu se radi?"
                    value={contactForm.subject}
                    onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                  />
                  {contactErrors.subject && <span className="form-error">{contactErrors.subject}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Poruka</label>
                  <textarea
                    className={`form-input form-textarea ${contactErrors.message ? 'error' : ''}`}
                    placeholder="Vaša poruka..."
                    rows={5}
                    value={contactForm.message}
                    onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                  />
                  {contactErrors.message && <span className="form-error">{contactErrors.message}</span>}
                </div>

                <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', gap: 10 }} disabled={contactLoading}>
                  {contactLoading ? 'Slanje...' : <><FiSend size={16} /> Pošalji Poruku</>}
                </button>
              </form>
            </div>

            {!isMobile && (
              <div className={styles.mapWrapper}>
                <div style={{ marginBottom: 20 }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--brown-deep)', marginBottom: 8 }}>
                    Pronađite nas
                  </h3>
                  <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', fontWeight: 300 }}>
                    Zenica, Bosna i Hercegovina
                  </p>
                </div>
                <div className={styles.mapContainer}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45228.30961419754!2d17.864800!3d44.203400!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475f5a7af2dcc7e1%3A0xa5f70d72e1e7b6b7!2sZenica!5e0!3m2!1sbs!2sba!4v1710000000000!5m2!1sbs!2sba"
                    width="100%"
                    height="100%"
                    style={{ border: 'none', borderRadius: 'var(--radius-md)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Zenica mapa"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;