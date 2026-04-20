import React from 'react';
import { Play } from 'lucide-react';
import './AlbumCard.css';

const AlbumCard = ({ title, artist, imgUrl }) => {
  return (
    <div className="album-card glass-panel">
      <div className="album-art-container">
        <img src={imgUrl} alt={title} className="album-art" />
        <button className="play-btn-overlay">
          <Play fill="black" size={24} color="black" />
        </button>
      </div>
      <h3 className="album-title">{title}</h3>
      <p className="album-artist">{artist}</p>
    </div>
  );
};

export default AlbumCard;
