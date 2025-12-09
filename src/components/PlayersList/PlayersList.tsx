import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import Player from '../Player';
import { players } from '../../data/players';

const PlayersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'age' | ''>('');

  const teams = Array.from(new Set(players.map(p => p.team)));

  let filteredPlayers = players.filter(player =>
    player.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (teamFilter === '' || player.team === teamFilter)
  );

  if (sortBy === 'rating') {
    filteredPlayers = filteredPlayers.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'age') {
    filteredPlayers = filteredPlayers.sort((a, b) => a.age - b.age);
  }

  const clearFilters = () => {
    setSearchTerm('');
    setTeamFilter('');
    setSortBy('');
  };

  return (
    <Container>
      <h2 style={{ textAlign: 'center', margin: '20px 0', color: '#001439' }}>FIFA Player Cards</h2>

      <Row className="mb-4">
        <Col md={3}>
          <Form.Control
            type="text"
            placeholder="Search players by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select value={teamFilter} onChange={(e) => setTeamFilter(e.target.value)}>
            <option value="">All Teams</option>
            {teams.map(team => (
              <option key={team} value={team}>{team}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={3}>
          <Button variant="outline-primary" onClick={() => setSortBy('rating')} className="me-2">Sort by Rating</Button>
          <Button variant="outline-primary" onClick={() => setSortBy('age')}>Sort by Age</Button>
        </Col>
        <Col md={3} className="d-flex align-items-end">
          <Button variant="outline-secondary" onClick={clearFilters}>Clear Filters</Button>
        </Col>
      </Row>

      <p style={{ textAlign: 'center', color: '#666' }}>Showing {filteredPlayers.length} of {players.length} players</p>

      <Row>
        {filteredPlayers.length > 0 ? (
          filteredPlayers.map(player => (
            <Col key={player.id} xs={12} md={4} className="d-flex justify-content-center">
              <Player {...player} />
            </Col>
          ))
        ) : (
          <Col xs={12} className="text-center">
            <p>No players found.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
};

export default PlayersList;