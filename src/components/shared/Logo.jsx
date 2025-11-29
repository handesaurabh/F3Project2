import React from 'react';
import restaurantLogo from '../../assets/icons/restaurant-logo.svg';

const Logo = ({ size = 80 }) => {
  return (
    <img 
      src={restaurantLogo} 
      alt="Restaurant Logo" 
      width={size} 
      height={size} 
      style={{ 
        borderRadius: '50%',
        border: '2px solid white',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
      }}
    />
  );
};

export default Logo;