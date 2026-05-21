import { useState, useEffect } from 'react';
import { getCafes } from '../services/api';
import { CafeCard } from '../components/VenueCard';
import Loader from '../components/Loader';

const Kafici = () => {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCafes()
      .then(data => {
        const sorted = [...data].sort((a, b) => b.rating - a.rating);
        setCafes(sorted);
      })
      .finally(() => setLoading(false));
  }, []);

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
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {cafes.map((cafe, i) => (
            <div key={cafe.id} style={{ animationDelay: `${i * 0.1}s` }}>
              <CafeCard cafe={cafe} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Kafici;