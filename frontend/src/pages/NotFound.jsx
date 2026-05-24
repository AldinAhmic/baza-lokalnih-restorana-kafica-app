import { Link } from 'react-router-dom';
import { FiArrowLeft, FiHome } from 'react-icons/fi';

const NotFound = () => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '40px 24px',
    background: 'var(--cream)',
  }}>
    {/* Big 404 */}
    <div style={{
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: 'clamp(8rem, 20vw, 16rem)',
      fontWeight: 700,
      color: 'var(--brown-pale)',
      lineHeight: 1,
      marginBottom: 0,
      userSelect: 'none',
    }}>
      404
    </div>

    <div style={{
      width: 80,
      height: 2,
      background: 'var(--gold)',
      margin: '-20px auto 40px',
    }} />

    <h1 style={{
      fontFamily: 'Cormorant Garamond, serif',
      fontSize: 'clamp(1.8rem, 4vw, 3rem)',
      color: 'var(--brown-deep)',
      marginBottom: 16,
    }}>
      Stranica nije pronađena
    </h1>

    <p style={{
      color: 'var(--text-light)',
      fontSize: '1rem',
      fontWeight: 300,
      lineHeight: 1.7,
      maxWidth: 420,
      marginBottom: 48,
    }}>
      Izgleda da je ova stranica odlučila otići na večeru bez da nas obavijesti.
      Hajde da se vratimo na sigurno!
    </p>

    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
      <Link to="/" className="btn-primary">
        <FiHome size={16} /> Početna
      </Link>
      <Link to="/restorani" className="btn-secondary">
        Istraži Restorane
      </Link>
    </div>

    {/* Decorative */}
    <div style={{
      position: 'fixed',
      bottom: -60,
      right: -60,
      width: 300,
      height: 300,
      borderRadius: '50%',
      background: 'var(--brown-pale)',
      opacity: 0.2,
      pointerEvents: 'none',
    }} />
    <div style={{
      position: 'fixed',
      top: -40,
      left: -40,
      width: 200,
      height: 200,
      borderRadius: '50%',
      background: 'var(--gold-light)',
      opacity: 0.2,
      pointerEvents: 'none',
    }} />
  </div>
);

export default NotFound;
