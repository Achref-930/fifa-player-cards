import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import PropTypes from 'prop-types';
import { Player as PlayerType } from '../../types/player.types';
import styles from './Player.module.css';

interface PlayerProps extends PlayerType {}

const Player: React.FC<PlayerProps> = ({
  name = 'Unknown Player',
  team = 'Unknown Team',
  nationality = 'Unknown',
  jerseyNumber = 0,
  age = 0,
  imageUrl = '',
  position = 'Unknown',
  rating = 0
}) => {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  const positionColor = position === 'Forward' ? 'primary' : position === 'Midfielder' ? 'success' : position === 'Defender' ? 'warning' : 'info';

  return (
    <Card
      className={styles.playerCard}
      style={{
        width: '300px',
        margin: '20px',
        borderRadius: '15px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        backgroundColor: '#ffffff',
        border: 'none'
      }}
    >
      <Card.Img
        variant="top"
        src={imageError ? 'https://via.placeholder.com/300x200?text=Image+Not+Available' : imageUrl}
        onError={handleImageError}
        style={{
          borderTopLeftRadius: '15px',
          borderTopRightRadius: '15px',
          height: '200px',
          width: '100%',
          objectFit: 'contain',
          backgroundColor: '#f8f9fa'
        }}
      />
      <Card.Body style={{ padding: '20px' }}>
        <Card.Title style={{ color: '#001439', fontWeight: 'bold', fontSize: '1.2rem' }}>{name}</Card.Title>
        <Badge bg={positionColor} className="mb-2">{position}</Badge>
        <Card.Text style={{ color: '#666', fontSize: '0.9rem' }}>
          <strong>Team:</strong> {team}<br />
          <strong>Nationality:</strong> {nationality}<br />
          <strong>Jersey:</strong> {jerseyNumber}<br />
          <strong>Age:</strong> {age}<br />
          <strong>Position:</strong> {position}<br />
          <strong>Rating:</strong> <span style={{ color: '#ff4655', fontWeight: 'bold' }}>{rating}</span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

Player.propTypes = {
  name: PropTypes.string.isRequired,
  team: PropTypes.string.isRequired,
  nationality: PropTypes.string.isRequired,
  jerseyNumber: PropTypes.number.isRequired,
  age: PropTypes.number.isRequired,
  imageUrl: PropTypes.string.isRequired,
  position: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
};

export default Player;