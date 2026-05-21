import { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import { getCafes } from '../services/api';
import { CafeCard } from '../components/VenueCard';
import Loader from '../components/Loader';

const Kafici = () => {
  const [cafes, setCafes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating');

  useEffect(() => {
    getCafes()
      .then(data => {
        const sorted = [...data].sort((a, b) => b.rating - a.rating);
        setCafes(sorted);
        setFiltered(sorted);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...cafes];
    if (search) {
      result = result.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.address?.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (minRating > 0) {
      result = result.filter(c => c.rating >= minRating);
    }
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'reviews') result.sort((a, b) => b.reviewCount - a.reviewCount);
    setFiltered(result);
  }, [search, minRating, sortBy, cafes]);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Kafići Zenice</h1>
          <p>Top 10 najomiljenijih kafića u gradu</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 24px' }}>
        <div style={{
          display: 'flex',
          gap: 16,
          marginBottom: 48,
          flexWrap: 'wrap',
          alignItems: 'center',
          background: 'var(--warm-white)',
          padding: '24px 28px',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-sm)',
        }}>
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <FiSearch size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: 42 }}
              placeholder="Pretraži kafiće, adresu..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-medium)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
              Min. ocjena:
            </label>
            <select
              className="form-input"
              style={{ width: 'auto', padding: '12px 36px 12px 16px' }}
              value={minRating}
              onChange={e => setMinRating(parseFloat(e.target.value))}
            >
              <option value={0}>Sve</option>
              <option value={4.0}>4.0+</option>
              <option value={4.3}>4.3+</option>
              <option value={4.5}>4.5+</option>
              <option value={4.7}>4.7+</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text-medium)', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
              Sortiraj:
            </label>
            <select
              className="form-input"
              style={{ width: 'auto', padding: '12px 36px 12px 16px' }}
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="rating">Po ocjeni</option>
              <option value="name">Po imenu</option>
              <option value="reviews">Po recenzijama</option>
            </select>
          </div>

          <div style={{ marginLeft: 'auto', fontSize: '0.85rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {filtered.length} {filtered.length === 1 ? 'kafić' : 'kafića'}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Nema rezultata
            </p>
            <button onClick={() => { setSearch(''); setMinRating(0); }} className="btn-secondary" style={{ marginTop: 24 }}>
              Resetuj filtere
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {filtered.map((cafe, i) => (
              <div key={cafe.id} style={{ animationDelay: `${i * 0.1}s` }}>
                <CafeCard cafe={cafe} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Kafici;
