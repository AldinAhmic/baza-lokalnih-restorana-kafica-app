import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUsers, FiCoffee, FiCalendar, FiMessageSquare, FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import { MdRestaurant } from 'react-icons/md';
import { getRestaurants, getCafes, getUsers, getReservations, getMessages } from '../services/api';
import Loader from '../components/Loader';

const StatCard = ({ icon, label, value, color, to }) => (
  <Link to={to} style={{
    background: 'var(--warm-white)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px',
    border: '1px solid var(--border)',
    textDecoration: 'none',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  }}
  onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{
        width: 52,
        height: 52,
        background: `${color}20`,
        borderRadius: 'var(--radius-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        fontSize: '1.4rem',
      }}>
        {icon}
      </div>
      <FiArrowRight size={18} style={{ color: 'var(--text-muted)' }} />
    </div>
    <div>
      <p style={{ fontSize: '2.4rem', fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, color: 'var(--brown-deep)', lineHeight: 1 }}>
        {value}
      </p>
      <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: 6, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </p>
    </div>
  </Link>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [recentRes, setRecentRes] = useState([]);

  useEffect(() => {
    Promise.all([getRestaurants(), getCafes(), getUsers(), getReservations(), getMessages()])
      .then(([restaurants, cafes, users, reservations, messages]) => {
        setStats({
          restaurants: restaurants.length,
          cafes: cafes.length,
          users: users.length,
          reservations: reservations.length,
          messages: messages.length,
          pendingReservations: reservations.filter(r => r.status === 'pending').length,
        });
        setRecentRes(reservations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const statusColors = {
    pending: { bg: '#fffbeb', color: '#92400e', label: 'Na čekanju' },
    confirmed: { bg: '#f0fff4', color: '#276749', label: 'Potvrđena' },
    rejected: { bg: '#fff5f5', color: '#c53030', label: 'Odbijena' },
  };

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Admin Panel</h1>
          <p>Upravljajte sadržajem Zenica Food Guide platforme</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginBottom: 48 }}>
          <StatCard icon={<MdRestaurant />} label="Restorana" value={stats.restaurants} color="#C9A96E" to="/admin/restorani" />
          <StatCard icon={<FiCoffee />} label="Kafića" value={stats.cafes} color="#8B5A2B" to="/admin/kafici" />
          <StatCard icon={<FiUsers />} label="Korisnika" value={stats.users} color="#5C3317" to="/admin/korisnici" />
          <StatCard icon={<FiCalendar />} label="Rezervacija" value={stats.reservations} color="#C4956A" to="/admin/rezervacije" />
          <StatCard icon={<FiMessageSquare />} label="Poruka" value={stats.messages} color="#7A6558" to="/admin/poruke" />
        </div>

        {/* Quick actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 48 }}>
          <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--brown-deep)', marginBottom: 20 }}>
              Brze Akcije
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { to: '/admin/restorani', label: 'Upravljaj Restoranima', icon: <MdRestaurant size={16} /> },
                { to: '/admin/kafici', label: 'Upravljaj Kafićima', icon: <FiCoffee size={16} /> },
                { to: '/admin/korisnici', label: 'Upravljaj Korisnicima', icon: <FiUsers size={16} /> },
                { to: '/admin/rezervacije', label: 'Upravljaj Rezervacijama', icon: <FiCalendar size={16} /> },
                { to: '/admin/poruke', label: 'Pregled Poruka', icon: <FiMessageSquare size={16} /> },
              ].map(item => (
                <Link key={item.to} to={item.to} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 18px',
                  background: 'var(--cream)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--text-medium)',
                  textDecoration: 'none',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  transition: 'all 0.2s',
                  border: '1px solid transparent',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--brown-pale)'; e.currentTarget.style.borderColor = 'var(--brown-light)'; e.currentTarget.style.color = 'var(--brown-rich)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--cream)'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = 'var(--text-medium)'; }}
                >
                  {item.icon} {item.label}
                  <FiArrowRight size={14} style={{ marginLeft: 'auto' }} />
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Reservations */}
          <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', padding: '32px', border: '1px solid var(--border)' }}>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', color: 'var(--brown-deep)', marginBottom: 20 }}>
              Nedavne Rezervacije
            </h3>
            {recentRes.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Nema rezervacija</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {recentRes.map(res => {
                  const s = statusColors[res.status] || statusColors.pending;
                  return (
                    <div key={res.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      padding: '12px 16px',
                      background: 'var(--cream)',
                      borderRadius: 'var(--radius-sm)',
                    }}>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brown-deep)' }}>{res.userName}</p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{res.venueName} · {res.date} · {res.persons} oso.</p>
                      </div>
                      <span style={{
                        padding: '3px 10px',
                        background: s.bg,
                        color: s.color,
                        borderRadius: 100,
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}>
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;