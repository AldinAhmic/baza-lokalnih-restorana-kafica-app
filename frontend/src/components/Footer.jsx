import { Link } from 'react-router-dom';
import { GiCoffeeCup } from 'react-icons/gi';
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--brown-deep)',
      color: 'var(--brown-muted)',
      paddingTop: 60,
      paddingBottom: 32,
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <GiCoffeeCup size={24} style={{ color: 'var(--gold)' }} />
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: 'white', fontWeight: 600 }}>
                Zenica <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Food</span>
              </span>
            </div>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.7, fontWeight: 300, color: 'var(--brown-muted)', maxWidth: 240 }}>
              Otkrijte najbolje restorane i kafiće u Zenici. Vaš kulinarki vodič kroz grad na Vrbasu.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brown-muted)',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--gold)'; e.currentTarget.style.color = 'var(--brown-deep)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'var(--brown-muted)'; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Jost, sans-serif', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Navigacija
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { to: '/', label: 'Početna' },
                { to: '/restorani', label: 'Restorani' },
                { to: '/kafici', label: 'Kafići' },
                { to: '/#kontakt', label: 'Kontakt' },
              ].map(link => (
                <Link key={link.to} to={link.to} style={{
                  color: 'var(--brown-muted)',
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--brown-muted)'}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Jost, sans-serif', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Kontakt
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p style={{ fontSize: '0.88rem' }}>📍 Zenica, Bosna i Hercegovina</p>
              <p style={{ fontSize: '0.88rem' }}>📧 info@zenicafood.ba</p>
              <p style={{ fontSize: '0.88rem' }}>📞 +387 32 400 000</p>
            </div>
          </div>

          {/* Tech */}
          <div>
            <h4 style={{ color: 'white', fontFamily: 'Jost, sans-serif', fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>
              Tehnologije
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['React', 'Vite', 'Node.js', 'JSON Server', 'React Router'].map(tech => (
                <span key={tech} style={{
                  padding: '4px 10px',
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: 100,
                  fontSize: '0.75rem',
                  color: 'var(--brown-muted)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)' }}>
            © 2025 Zenica Food Guide. Sva prava zadržana.
          </p>
          <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.3)' }}>
            Made with ❤️ in Zenica
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
