import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiMapPin, FiPhone, FiClock, FiExternalLink, FiArrowLeft, FiUsers } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import { getRestaurant, getCafe } from '../services/api';
import StarRating from '../components/StarRating';
import ReservationForm from '../components/ReservationForm';
import Loader from '../components/Loader';

const DetailPage = ({ type }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [venue, setVenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchFn = type === 'restaurant' ? getRestaurant : getCafe;
    fetchFn(id)
      .then(data => setVenue(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id, type]);

  if (loading) return <Loader />;

  if (error || !venue) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 56 }}>😕</div>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', color: 'var(--brown-deep)' }}>
          Nije pronađeno
        </h2>
        <p style={{ color: 'var(--text-light)' }}>Traženi {type === 'restaurant' ? 'restoran' : 'kafić'} ne postoji.</p>
        <Link to={type === 'restaurant' ? '/restorani' : '/kafici'} className="btn-primary">
          <FiArrowLeft /> Nazad
        </Link>
      </div>
    );
  }

  const backPath = type === 'restaurant' ? '/restorani' : '/kafici';
  const backLabel = type === 'restaurant' ? 'Restorani' : 'Kafići';

  return (
    <div>
      {/* Hero Image */}
      <div style={{ position: 'relative', height: '60vh', minHeight: 400 }}>
        <img
          src={venue.image}
          alt={venue.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={e => e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=70'}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(20,10,0,0.9) 0%, rgba(20,10,0,0.3) 50%, transparent 100%)',
        }} />

        {/* Back button */}
        <div style={{ position: 'absolute', top: 24, left: 24 }}>
          <Link to={backPath} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 20px',
            background: 'rgba(250,247,242,0.95)',
            backdropFilter: 'blur(10px)',
            borderRadius: 100,
            color: 'var(--brown-deep)',
            fontSize: '0.85rem',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'all 0.3s',
          }}>
            <FiArrowLeft size={15} /> {backLabel}
          </Link>
        </div>

        {/* Venue info overlay */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '40px 40px' }}>
          <div className="container">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20 }}>
              <div>
                {(venue.cuisine || type) && (
                  <span style={{
                    display: 'inline-block',
                    padding: '5px 14px',
                    background: 'var(--gold)',
                    borderRadius: 100,
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--brown-deep)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: 12,
                  }}>
                    {venue.cuisine || (type === 'cafe' ? 'Kafić' : 'Restoran')}
                  </span>
                )}
                <h1 style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  color: 'white',
                  fontWeight: 700,
                  marginBottom: 12,
                }}>
                  {venue.name}
                </h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                  <StarRating rating={venue.rating} size={18} />
                  {venue.reviewCount && (
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>
                      ({venue.reviewCount} recenzija)
                    </span>
                  )}
                  {venue.priceRange && (
                    <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '1rem' }}>{venue.priceRange}</span>
                  )}
                </div>
              </div>
              {venue.mapUrl && (
                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  <FiExternalLink size={16} /> Otvori u Google Maps
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 48, alignItems: 'start' }}>
          {/* Left: Details */}
          <div>
            {/* Description */}
            <div style={{
              background: 'var(--warm-white)',
              padding: '36px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              marginBottom: 28,
            }}>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', color: 'var(--brown-deep)', marginBottom: 20 }}>
                O {type === 'restaurant' ? 'restoranu' : 'kafiću'}
              </h2>
              <p style={{ color: 'var(--text-medium)', lineHeight: 1.8, fontSize: '1rem', fontWeight: 300 }}>
                {venue.description}
              </p>
            </div>

            {/* Info Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 20,
              marginBottom: 28,
            }}>
              {[
                { icon: <FiMapPin size={20} />, label: 'Adresa', value: venue.address },
                { icon: <FiClock size={20} />, label: 'Radno Vrijeme', value: venue.hours },
                venue.phone && { icon: <FiPhone size={20} />, label: 'Telefon', value: venue.phone },
                venue.priceRange && { icon: <MdRestaurant size={20} />, label: 'Cjenovni Rang', value: venue.priceRange + (venue.priceRange === '€' ? ' – Povoljno' : venue.priceRange === '€€' ? ' – Srednje' : venue.priceRange === '€€€' ? ' – Skuplje' : ' – Premium') },
              ].filter(Boolean).map((item, i) => (
                <div key={i} style={{
                  padding: '24px',
                  background: 'var(--warm-white)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  display: 'flex',
                  gap: 16,
                  alignItems: 'flex-start',
                }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    background: 'var(--brown-pale)',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brown-rich)',
                    flexShrink: 0,
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>
                      {item.label}
                    </p>
                    <p style={{ color: 'var(--text-dark)', fontSize: '0.9rem', lineHeight: 1.5, fontWeight: 400 }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map button */}
            {venue.mapUrl && (
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', gap: 10 }}
              >
                <FiExternalLink size={16} /> Prikaži na Google Maps
              </a>
            )}
          </div>

          {/* Right: Reservation */}
          <div style={{
            position: 'sticky',
            top: 100,
          }}>
            <div style={{
              background: 'var(--warm-white)',
              padding: '36px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-md)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{
                  width: 44,
                  height: 44,
                  background: 'var(--brown-pale)',
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brown-rich)',
                }}>
                  <FiUsers size={20} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: 'var(--brown-deep)' }}>
                    Rezervacija
                  </h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Osigurajte vaše mjesto</p>
                </div>
              </div>
              <ReservationForm venue={venue} venueType={type} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
