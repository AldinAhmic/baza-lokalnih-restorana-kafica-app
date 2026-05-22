import { useState, useEffect } from 'react';
import { FiCalendar, FiClock, FiUsers, FiMapPin, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getUserReservations, deleteReservation } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const statusColors = {
  pending: { bg: '#fffbeb', color: '#92400e', border: '#fde68a', label: 'Na čekanju' },
  confirmed: { bg: '#f0fff4', color: '#276749', border: '#9ae6b4', label: 'Potvrđena' },
  rejected: { bg: '#fff5f5', color: '#c53030', border: '#fed7d7', label: 'Odbijena' },
};

const Rezervacije = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getUserReservations(user.id)
      .then(data => setReservations(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))))
      .finally(() => setLoading(false));
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Da li ste sigurni da želite otkazati ovu rezervaciju?')) return;
    try {
      await deleteReservation(id);
      setReservations(prev => prev.filter(r => r.id !== id));
      toast.success('Rezervacija otkazana.');
    } catch {
      toast.error('Greška pri otkazivanju rezervacije.');
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Moje Rezervacije</h1>
          <p>Pregled svih vaših rezervacija</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px', maxWidth: 900 }}>
        {reservations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>📅</div>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', color: 'var(--brown-deep)', marginBottom: 12 }}>
              Nema rezervacija
            </h2>
            <p style={{ color: 'var(--text-light)' }}>
              Još niste napravili nijednu rezervaciju. Posjetite restoran ili kafić i rezervišite stol.
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 8 }}>
              Ukupno: {reservations.length} {reservations.length === 1 ? 'rezervacija' : 'rezervacija'}
            </p>
            {reservations.map(res => {
              const status = statusColors[res.status] || statusColors.pending;
              return (
                <div key={res.id} style={{
                  background: 'var(--warm-white)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '28px 32px',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'var(--transition)',
                  display: 'flex',
                  gap: 24,
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                }}>
                  {/* Date visual */}
                  <div style={{
                    background: 'var(--brown-rich)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    textAlign: 'center',
                    flexShrink: 0,
                    minWidth: 72,
                  }}>
                    <p style={{ color: 'var(--gold)', fontSize: '1.8rem', fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, lineHeight: 1 }}>
                      {new Date(res.date).getDate()}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 4 }}>
                      {new Date(res.date).toLocaleDateString('bs-BA', { month: 'short' })}
                    </p>
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: 'var(--brown-deep)' }}>
                        {res.venueName}
                      </h3>
                      <span style={{
                        padding: '4px 12px',
                        background: status.bg,
                        color: status.color,
                        border: `1px solid ${status.border}`,
                        borderRadius: 100,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}>
                        {status.label}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-light)', fontSize: '0.88rem' }}>
                        <FiCalendar size={14} />
                        {new Date(res.date).toLocaleDateString('bs-BA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-light)', fontSize: '0.88rem' }}>
                        <FiClock size={14} />
                        {res.time}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-light)', fontSize: '0.88rem' }}>
                        <FiUsers size={14} />
                        {res.persons} {res.persons === 1 ? 'osoba' : 'osobe'}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-light)', fontSize: '0.88rem' }}>
                        <FiMapPin size={14} />
                        {res.venueType === 'restaurant' ? 'Restoran' : 'Kafić'}
                      </div>
                    </div>

                    {res.note && (
                      <p style={{ marginTop: 12, padding: '10px 14px', background: 'var(--cream)', borderRadius: 8, fontSize: '0.85rem', color: 'var(--text-medium)', fontStyle: 'italic' }}>
                        "{res.note}"
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  {res.status === 'pending' && (
                    <button
                      onClick={() => handleDelete(res.id)}
                      className="btn-danger btn-sm"
                      style={{ flexShrink: 0 }}
                    >
                      <FiTrash2 size={14} /> Otkaži
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rezervacije;
