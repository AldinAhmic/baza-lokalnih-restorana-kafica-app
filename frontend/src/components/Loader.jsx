const Loader = () => (
  <div className="loader-overlay">
    <div style={{ textAlign: 'center' }}>
      <div className="loader-spinner" style={{ margin: '0 auto 16px' }} />
      <p style={{ fontFamily: 'Cormorant Garamond, serif', color: 'var(--brown-medium)', fontSize: '1.1rem', fontStyle: 'italic' }}>
        Učitavanje...
      </p>
    </div>
  </div>
);

export default Loader;