import { useState } from 'react';
import { FiCalendar, FiClock, FiUsers, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { createReservation, getReservations } from '../services/api';

const ReservationForm = ({ venue, venueType }) => {
  const { user, isAuthenticated } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    date: '',
    time: '',
    persons: 2,
    note: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Ime je obavezno';
    if (!form.date) errs.date = 'Datum je obavezan';
    else {
      const selected = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) errs.date = 'Datum ne može biti u prošlosti';
    }
    if (!form.time) errs.time = 'Vrijeme je obavezno';
    if (!form.persons || form.persons < 1) errs.persons = 'Min. 1 osoba';
    if (form.persons > 20) errs.persons = 'Max. 20 osoba';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const allRes = await getReservations();
      const newId = allRes.length > 0 ? Math.max(...allRes.map(r => r.id)) + 1 : 1;

      await createReservation({
        id: newId,
        userId: user?.id || null,
        userName: form.name,
        userEmail: user?.email || '',
        venueId: venue.id,
        venueName: venue.name,
        venueType,
        date: form.date,
        time: form.time,
        persons: parseInt(form.persons),
        note: form.note,
        status: 'pending',
        createdAt: new Date().toISOString(),
      });

      setSuccess(true);
      toast.success('Rezervacija uspješno poslana! Kontaktiraćemo vas uskoro.');
    } catch {
      toast.error('Greška pri slanju rezervacije. Pokušajte ponovo.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '48px 32px',
        background: '#f0fff4',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid #9ae6b4',
      }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', color: '#276749', marginBottom: 12 }}>
          Rezervacija primljena!
        </h3>
        <p style={{ color: '#276749', fontSize: '0.95rem' }}>
          Vaša rezervacija za <strong>{venue.name}</strong> je poslana.<br />
          Datum: <strong>{form.date}</strong> u <strong>{form.time}</strong> za <strong>{form.persons}</strong> {form.persons === 1 ? 'osobu' : 'osobe'}.
        </p>
        <button
          onClick={() => { setSuccess(false); setForm({ name: user?.name || '', date: '', time: '', persons: 2, note: '' }); }}
          className="btn-secondary"
          style={{ marginTop: 24 }}
        >
          Nova rezervacija
        </button>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{
        padding: '32px',
        background: 'var(--cream)',
        borderRadius: 'var(--radius-lg)',
        textAlign: 'center',
        border: '1px solid var(--border)',
      }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
        <h4 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: 'var(--brown-deep)', marginBottom: 8 }}>
          Prijava potrebna
        </h4>
        <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
          Molimo prijavite se ili registrujte kako biste napravili rezervaciju.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="form-group">
        <label className="form-label">Vaše ime</label>
        <div style={{ position: 'relative' }}>
          <FiUser size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className={`form-input ${errors.name ? 'error' : ''}`}
            style={{ paddingLeft: 40 }}
            placeholder="Ime i prezime"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="form-group">
          <label className="form-label">Datum</label>
          <div style={{ position: 'relative' }}>
            <FiCalendar size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="date"
              className={`form-input ${errors.date ? 'error' : ''}`}
              style={{ paddingLeft: 40 }}
              min={new Date().toISOString().split('T')[0]}
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })}
            />
          </div>
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Vrijeme</label>
          <div style={{ position: 'relative' }}>
            <FiClock size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="time"
              className={`form-input ${errors.time ? 'error' : ''}`}
              style={{ paddingLeft: 40 }}
              value={form.time}
              onChange={e => setForm({ ...form, time: e.target.value })}
            />
          </div>
          {errors.time && <span className="form-error">{errors.time}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Broj osoba</label>
        <div style={{ position: 'relative' }}>
          <FiUsers size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="number"
            className={`form-input ${errors.persons ? 'error' : ''}`}
            style={{ paddingLeft: 40 }}
            min={1}
            max={20}
            value={form.persons}
            onChange={e => setForm({ ...form, persons: e.target.value })}
          />
        </div>
        {errors.persons && <span className="form-error">{errors.persons}</span>}
      </div>

      <div className="form-group">
        <label className="form-label">Napomena (opcijono)</label>
        <textarea
          className="form-input form-textarea"
          placeholder="Posebni zahtjevi, alergije, proslava..."
          value={form.note}
          onChange={e => setForm({ ...form, note: e.target.value })}
          rows={3}
        />
      </div>

      <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }} disabled={loading}>
        {loading ? 'Slanje...' : 'Pošalji Rezervaciju'}
      </button>
    </form>
  );
};

export default ReservationForm;
