import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating, size = 16, showNumber = true }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} size={size} />);
  }
  if (hasHalf) stars.push(<FaStarHalfAlt key="half" size={size} />);
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} size={size} />);
  }

  return (
    <div className="stars" style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      {stars}
      {showNumber && (
        <span style={{ 
          marginLeft: 6, 
          fontSize: '0.9rem', 
          fontWeight: 600, 
          color: 'var(--text-medium)',
          fontFamily: 'Jost, sans-serif'
        }}>
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;
