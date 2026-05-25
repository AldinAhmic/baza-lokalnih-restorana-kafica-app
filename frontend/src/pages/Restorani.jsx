import { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import { getRestaurants } from '../services/api';
import { RestaurantCard } from '../components/VenueCard';
import Loader from '../components/Loader';

const Restorani = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('rating');
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    getRestaurants()
      .then(data => {
        const sorted = [...data].sort((a, b) => b.rating - a.rating);
        setRestaurants(sorted);
        setFiltered(sorted);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...restaurants];
    if (search) {
      result = result.filter(r =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.cuisine?.toLowerCase().includes(search.toLowerCase()) ||
        r.address?.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (minRating > 0) {
      result = result.filter(r => r.rating >= minRating);
    }
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'reviews') result.sort((a, b) => b.reviewCount - a.reviewCount);
    setFiltered(result);
  }, [search, minRating, sortBy, restaurants]);

  if (loading) return <Loader />;

  return (
    <div>
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <h1>Restorani Zenice</h1>
          <p>Top 10 najbolje ocijenjenih restorana u gradu</p>
        </div>
      </div>

      <div className="container" style={{ padding: isMobile ? '32px 16px' : '60px 24px' }}>
        {/* Filters */}
        <div style={{
          display: 'flex',
          gap: 12,
          marginBottom: isMobile ? 24 : 48,
          flexDirection: isMobile ? 'column' : 'row',
          flexWrap: 'wrap',
          alignItems: isMobile ? 'stretch' : 'center',
          background: 'var(--warm-white)',
          padding: isMobile ? '16px' : '24px 28px',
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
              placeholder="Pretraži restorane..."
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
              style={{ flex: 1, padding: '12px 16px' }}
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
              style={{ flex: 1, padding: '12px 16px' }}
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="rating">Po ocjeni</option>
              <option value="name">Po imenu</option>
              <option value="reviews">Po recenzijama</option>
            </select>
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {filtered.length} {filtered.length === 1 ? 'restoran' : 'restorana'}
          </div>
        </div>

        {/* List */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Nema rezultata
            </p>
            <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>Pokušajte s drugačijim filterima</p>
            <button onClick={() => { setSearch(''); setMinRating(0); }} className="btn-secondary" style={{ marginTop: 24 }}>
              Resetuj filtere
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 16 : 28 }}>
            {filtered.map((restaurant, i) => (
              <div key={restaurant.id} style={{ animationDelay: `${i * 0.1}s` }}>
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Restorani;