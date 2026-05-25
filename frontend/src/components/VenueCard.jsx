import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiArrowRight } from 'react-icons/fi';
import StarRating from './StarRating';

const VenueCard = ({ venue, type }) => {
  const path = type === 'restaurant' ? `/restorani/${venue.id}` : `/kafici/${venue.id}`;
  const [isMobile, setIsMobile] = useState(window.innerWidth < 600);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 600);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      background: 'var(--warm-white)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border)',
      transition: 'var(--transition)',
      animation: 'fadeInUp 0.5s ease forwards',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
      e.currentTarget.style.transform = 'translateY(-4px)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      e.currentTarget.style.transform = 'translateY(0)';
    }}
    >
      {/* Image */}
      <div style={{
        position: 'relative',
        width: isMobile ? '100%' : '40%',
        flexShrink: 0,
        height: isMobile ? 220 : 315,
      }}>
        <img
          src={venue.image}
          alt={venue.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          loading="lazy"
          onError={e => e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=60'}
        />
        <div style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: 'rgba(250,247,242,0.95)',
          backdropFilter: 'blur(8px)',
          padding: '5px 12px',
          borderRadius: '100px',
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--brown-rich)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          {venue.cuisine || (type === 'cafe' ? 'Kafić' : 'Restoran')}
        </div>
        {venue.priceRange && (
          <div style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'var(--brown-rich)',
            padding: '5px 12px',
            borderRadius: '100px',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'white',
          }}>
            {venue.priceRange}
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        padding: isMobile ? '20px' : '32px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 20,
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, marginBottom: 12 }}>
            <h3 style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: isMobile ? '1.4rem' : 'clamp(1.4rem, 2vw, 1.8rem)',
              color: 'var(--brown-deep)',
              lineHeight: 1.2,
            }}>
              {venue.name}
            </h3>
            <div style={{ flexShrink: 0 }}>
              <StarRating rating={venue.rating} size={15} />
              {venue.reviewCount && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4, textAlign: 'right' }}>
                  {venue.reviewCount} recenzija
                </p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-light)', marginBottom: 16 }}>
            <FiMapPin size={14} />
            <span style={{ fontSize: '0.88rem' }}>{venue.address}</span>
          </div>

          {!isMobile && (
            <p style={{ color: 'var(--text-medium)', fontSize: '0.92rem', lineHeight: 1.7, fontWeight: 300 }}>
              {venue.description}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: '1px solid var(--border)' }}>
          {venue.hours && (
            <div>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>Radno Vrijeme</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-medium)', fontWeight: 500 }}>{venue.hours.split(',')[0]}</p>
            </div>
          )}
          <Link to={path} className="btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            Detalji <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const RestaurantCard = ({ restaurant }) => <VenueCard venue={restaurant} type="restaurant" />;
export const CafeCard = ({ cafe }) => <VenueCard venue={cafe} type="cafe" />;

export default VenueCard;