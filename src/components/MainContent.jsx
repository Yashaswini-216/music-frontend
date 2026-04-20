import React from 'react';
import AlbumCard from './AlbumCard';
import './MainContent.css';

const MOCK_ALBUMS = [
  { id: 1, title: 'Midnight City', artist: 'Neon Dreamers', imgUrl: 'https://images.unsplash.com/photo-1614113489855-66422ad300a4?w=500&q=80' },
  { id: 2, title: 'Electric Vibes', artist: 'Cyber Synths', imgUrl: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=500&q=80' },
  { id: 3, title: 'Retro Future', artist: 'The Synthtones', imgUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80' },
  { id: 4, title: 'Galactic Groove', artist: 'DJ Jupiter', imgUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80' },
  { id: 5, title: 'Neon Nights', artist: 'Vapor Wave', imgUrl: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=500&q=80' },
  { id: 6, title: 'Deep Space', artist: 'Astral Flow', imgUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&q=80' },
];

const MainContent = () => {
  return (
    <main className="main-content">
      <div className="hero-banner glass-panel">
        <div className="hero-content">
          <span className="featured-tag">Featured Playlist</span>
          <h1 className="hero-title">Neon Essentials</h1>
          <p className="hero-desc">The ultimate collection of synthwave, cyberpunk, and dark neon tracks.</p>
          <div className="hero-actions">
            <button className="btn-primary">Play Now</button>
            <button className="btn-secondary">Follow</button>
          </div>
        </div>
      </div>

      <section className="category-section">
        <div className="section-header">
          <h2>Top Mixes for You</h2>
          <a href="#" className="see-all">See all</a>
        </div>
        <div className="album-grid">
          {MOCK_ALBUMS.map(album => (
            <AlbumCard key={album.id} {...album} />
          ))}
        </div>
      </section>

      <section className="category-section">
        <div className="section-header">
          <h2>Recently Played</h2>
          <a href="#" className="see-all">See all</a>
        </div>
        <div className="album-grid">
          {MOCK_ALBUMS.slice().reverse().map(album => (
            <AlbumCard key={album.id + 10} {...album} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default MainContent;
