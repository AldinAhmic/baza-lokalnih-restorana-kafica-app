import { useState, useEffect } from 'react';
import { FiEdit2, FiTrash2, FiPlus, FiX, FiCheck, FiStar } from 'react-icons/fi';
import { toast } from 'react-toastify';
import {
  getRestaurants, createRestaurant, updateRestaurant, deleteRestaurant,
  getCafes, createCafe, updateCafe, deleteCafe,
  getUsers, deleteUser,
  getReservations, updateReservation, deleteReservation,
  getMessages, deleteMessage,
} from '../services/api';
import Loader from '../components/Loader';
import StarRating from '../components/StarRating';

// Shared table styles
const tableStyle = {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: '0 8px',
};

const thStyle = {
  textAlign: 'left',
  padding: '10px 16px',
  fontSize: '0.75rem',
  fontWeight: 700,
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
};

const tdStyle = {
  padding: '14px 16px',
  fontSize: '0.88rem',
  color: 'var(--text-dark)',
  verticalAlign: 'middle',
};

const rowStyle = {
  background: 'var(--warm-white)',
  borderRadius: 'var(--radius-sm)',
};

// =================== VENUE FORM ===================
const VenueForm = ({ initial, onSave, onClose, type }) => {
  const [form, setForm] = useState(initial || {
    name: '', address: '', rating: 4.0, description: '', image: '',
    hours: '', phone: '', priceRange: '€€',
    ...(type === 'restaurant' ? { cuisine: '' } : {}),
    mapUrl: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address) {
      toast.error('Ime i adresa su obavezni!');
      return;
    }
    onSave({ ...form, rating: parseFloat(form.rating) || 4.0, type });
  };

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-container" style={{ maxWidth: 600 }}>
        <button className="modal-close" onClick={onClose}><FiX size={18} /></button>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', color: 'var(--brown-deep)', marginBottom: 28 }}>
          {initial ? 'Uredi' : 'Dodaj novi'} {type === 'restaurant' ? 'Restoran' : 'Kafić'}
        </h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Ime *</label>
              <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Naziv" />
            </div>
            <div className="form-group">
              <label className="form-label">Ocjena</label>
              <input type="number" className="form-input" min={1} max={5} step={0.1} value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Adresa *</label>
            <input className="form-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Ulica bb, Zenica" />
          </div>
          {type === 'restaurant' && (
            <div className="form-group">
              <label className="form-label">Vrsta kuhinje</label>
              <input className="form-input" value={form.cuisine || ''} onChange={e => setForm({ ...form, cuisine: e.target.value })} placeholder="Bosanska kuhinja" />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Opis</label>
            <textarea className="form-input form-textarea" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Kratak opis..." />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Radno Vrijeme</label>
              <input className="form-input" value={form.hours} onChange={e => setForm({ ...form, hours: e.target.value })} placeholder="Pon-Pet: 10-22h" />
            </div>
            <div className="form-group">
              <label className="form-label">Telefon</label>
              <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+387 32 000 000" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Cjenovni rang</label>
              <select className="form-input" value={form.priceRange} onChange={e => setForm({ ...form, priceRange: e.target.value })}>
                {['€', '€€', '€€€', '€€€€'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Google Maps URL</label>
              <input className="form-input" value={form.mapUrl} onChange={e => setForm({ ...form, mapUrl: e.target.value })} placeholder="https://maps.google.com/..." />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">URL slike</label>
            <input className="form-input" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="https://images.unsplash.com/..." />
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button type="submit" className="btn-primary">{initial ? 'Spremi' : 'Dodaj'}</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Otkaži</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// =================== ADMIN RESTAURANTS ===================
export const AdminRestaurants = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => getRestaurants().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    try {
      if (editing) {
        await updateRestaurant(editing.id, { ...data, id: editing.id });
        toast.success('Restoran ažuriran!');
      } else {
        const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        await createRestaurant({ ...data, id: newId, reviewCount: 0 });
        toast.success('Restoran dodan!');
      }
      setShowForm(false); setEditing(null);
      load();
    } catch { toast.error('Greška!'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Obrisati restoran?')) return;
    try { await deleteRestaurant(id); toast.success('Restoran obrisan!'); load(); }
    catch { toast.error('Greška!'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>Upravljanje Restoranima</h1><p>Admin panel</p></div></div>
      <div className="container" style={{ padding: '48px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
          <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
            <FiPlus size={16} /> Dodaj Restoran
          </button>
        </div>
        <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                {['Slika', 'Naziv', 'Adresa', 'Ocjena', 'Kuhinja', 'Cijena', 'Akcije'].map(h => (
                  <th key={h} style={{ ...thStyle, padding: h === 'Slika' ? '16px' : thStyle.padding }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={rowStyle}>
                  <td style={{ ...tdStyle, width: 64 }}>
                    <img src={item.image} alt={item.name} style={{ width: 56, height: 48, objectFit: 'cover', borderRadius: 8 }} onError={e => e.target.src = 'https://via.placeholder.com/56x48?text=?'} />
                  </td>
                  <td style={tdStyle}><strong>{item.name}</strong></td>
                  <td style={{ ...tdStyle, fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: 200 }}>{item.address}</td>
                  <td style={tdStyle}><StarRating rating={item.rating} size={12} /></td>
                  <td style={tdStyle}>{item.cuisine || '-'}</td>
                  <td style={tdStyle}>{item.priceRange}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-secondary btn-sm" onClick={() => { setEditing(item); setShowForm(true); }}><FiEdit2 size={13} /></button>
                      <button className="btn-danger btn-sm" onClick={() => handleDelete(item.id)}><FiTrash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showForm && <VenueForm initial={editing} onSave={handleSave} onClose={() => { setShowForm(false); setEditing(null); }} type="restaurant" />}
    </div>
  );
};

// =================== ADMIN CAFES ===================
export const AdminCafes = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = () => getCafes().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async (data) => {
    try {
      if (editing) {
        await updateCafe(editing.id, { ...data, id: editing.id });
        toast.success('Kafić ažuriran!');
      } else {
        const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        await createCafe({ ...data, id: newId, reviewCount: 0 });
        toast.success('Kafić dodan!');
      }
      setShowForm(false); setEditing(null);
      load();
    } catch { toast.error('Greška!'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Obrisati kafić?')) return;
    try { await deleteCafe(id); toast.success('Kafić obrisan!'); load(); }
    catch { toast.error('Greška!'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>Upravljanje Kafićima</h1><p>Admin panel</p></div></div>
      <div className="container" style={{ padding: '48px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
          <button className="btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
            <FiPlus size={16} /> Dodaj Kafić
          </button>
        </div>
        <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                {['Slika', 'Naziv', 'Adresa', 'Ocjena', 'Cijena', 'Akcije'].map(h => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={rowStyle}>
                  <td style={tdStyle}>
                    <img src={item.image} alt={item.name} style={{ width: 56, height: 48, objectFit: 'cover', borderRadius: 8 }} onError={e => e.target.src = 'https://via.placeholder.com/56x48?text=?'} />
                  </td>
                  <td style={tdStyle}><strong>{item.name}</strong></td>
                  <td style={{ ...tdStyle, fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: 200 }}>{item.address}</td>
                  <td style={tdStyle}><StarRating rating={item.rating} size={12} /></td>
                  <td style={tdStyle}>{item.priceRange}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-secondary btn-sm" onClick={() => { setEditing(item); setShowForm(true); }}><FiEdit2 size={13} /></button>
                      <button className="btn-danger btn-sm" onClick={() => handleDelete(item.id)}><FiTrash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {showForm && <VenueForm initial={editing} onSave={handleSave} onClose={() => { setShowForm(false); setEditing(null); }} type="cafe" />}
    </div>
  );
};

// =================== ADMIN USERS ===================
export const AdminUsers = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => getUsers().then(d => { setItems(d); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Obrisati korisnika?')) return;
    try { await deleteUser(id); toast.success('Korisnik obrisan!'); load(); }
    catch { toast.error('Greška!'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>Upravljanje Korisnicima</h1><p>Admin panel</p></div></div>
      <div className="container" style={{ padding: '48px 24px' }}>
        <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                {['#', 'Ime', 'Email', 'Uloga', 'Datum', 'Akcije'].map(h => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={rowStyle}>
                  <td style={tdStyle}>{item.id}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--brown-rich)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 600 }}>
                        {item.name?.charAt(0)}
                      </div>
                      {item.name}
                    </div>
                  </td>
                  <td style={tdStyle}>{item.email}</td>
                  <td style={tdStyle}>
                    <span style={{
                      padding: '3px 12px',
                      background: item.role === 'admin' ? 'var(--gold-light)' : 'var(--brown-pale)',
                      color: item.role === 'admin' ? 'var(--brown-deep)' : 'var(--brown-rich)',
                      borderRadius: 100,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                    }}>
                      {item.role === 'admin' ? 'Admin' : 'Gost'}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString('bs-BA') : '-'}
                  </td>
                  <td style={tdStyle}>
                    {item.role !== 'admin' && (
                      <button className="btn-danger btn-sm" onClick={() => handleDelete(item.id)}><FiTrash2 size={13} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// =================== ADMIN RESERVATIONS ===================
export const AdminReservations = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => getReservations().then(d => {
    setItems(d.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setLoading(false);
  });
  useEffect(() => { load(); }, []);

  const handleStatus = async (id, status) => {
    const item = items.find(i => i.id === id);
    try {
      await updateReservation(id, { ...item, status });
      toast.success(`Rezervacija ${status === 'confirmed' ? 'potvrđena' : 'odbijena'}!`);
      load();
    } catch { toast.error('Greška!'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Obrisati rezervaciju?')) return;
    try { await deleteReservation(id); toast.success('Obrisano!'); load(); }
    catch { toast.error('Greška!'); }
  };

  const statusColors = {
    pending: { bg: '#fffbeb', color: '#92400e', label: 'Na čekanju' },
    confirmed: { bg: '#f0fff4', color: '#276749', label: 'Potvrđena' },
    rejected: { bg: '#fff5f5', color: '#c53030', label: 'Odbijena' },
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>Upravljanje Rezervacijama</h1><p>Admin panel</p></div></div>
      <div className="container" style={{ padding: '48px 24px' }}>
        <div style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'auto' }}>
          <table style={tableStyle}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)' }}>
                {['Korisnik', 'Mjesto', 'Datum', 'Vrijeme', 'Osobe', 'Status', 'Akcije'].map(h => (
                  <th key={h} style={thStyle}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map(item => {
                const s = statusColors[item.status] || statusColors.pending;
                return (
                  <tr key={item.id} style={rowStyle}>
                    <td style={tdStyle}>
                      <div>
                        <p style={{ fontWeight: 600 }}>{item.userName}</p>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.userEmail}</p>
                      </div>
                    </td>
                    <td style={tdStyle}>{item.venueName}</td>
                    <td style={tdStyle}>{item.date}</td>
                    <td style={tdStyle}>{item.time}</td>
                    <td style={tdStyle}>{item.persons}</td>
                    <td style={tdStyle}>
                      <span style={{ padding: '3px 10px', background: s.bg, color: s.color, borderRadius: 100, fontSize: '0.75rem', fontWeight: 600 }}>
                        {s.label}
                      </span>
                    </td>
                    <td style={tdStyle}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {item.status === 'pending' && (
                          <>
                            <button style={{ padding: '6px 12px', background: '#f0fff4', color: '#276749', border: '1px solid #9ae6b4', borderRadius: 6, cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }} onClick={() => handleStatus(item.id, 'confirmed')}>
                              <FiCheck size={12} /> Potvrdi
                            </button>
                            <button style={{ padding: '6px 12px', background: '#fff5f5', color: '#c53030', border: '1px solid #fed7d7', borderRadius: 6, cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 }} onClick={() => handleStatus(item.id, 'rejected')}>
                              <FiX size={12} /> Odbij
                            </button>
                          </>
                        )}
                        <button className="btn-danger btn-sm" onClick={() => handleDelete(item.id)}><FiTrash2 size={12} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// =================== ADMIN MESSAGES ===================
export const AdminMessages = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const load = () => getMessages().then(d => {
    setItems(d.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setLoading(false);
  });
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Obrisati poruku?')) return;
    try { await deleteMessage(id); toast.success('Poruka obrisana!'); load(); }
    catch { toast.error('Greška!'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero"><div className="container"><h1>Pregled Poruka</h1><p>Admin panel</p></div></div>
      <div className="container" style={{ padding: '48px 24px' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
            Nema poruka.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {items.map(item => (
              <div key={item.id} style={{ background: 'var(--warm-white)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden' }}>
                <div
                  style={{ padding: '20px 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16 }}
                  onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 4 }}>
                      <strong style={{ color: 'var(--brown-deep)' }}>{item.name}</strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.email}</span>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-medium)' }}><strong>Predmet:</strong> {item.subject}</p>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{new Date(item.createdAt).toLocaleDateString('bs-BA')}</span>
                  <button className="btn-danger btn-sm" onClick={e => { e.stopPropagation(); handleDelete(item.id); }}><FiTrash2 size={13} /></button>
                </div>
                {expanded === item.id && (
                  <div style={{ padding: '0 24px 20px', borderTop: '1px solid var(--border)' }}>
                    <p style={{ paddingTop: 16, color: 'var(--text-medium)', lineHeight: 1.7, fontSize: '0.92rem' }}>{item.message}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
