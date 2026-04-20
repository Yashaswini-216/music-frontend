import React from 'react';
import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar glass">
      <div className="brand">
        <div className="logo-icon"></div>
        <h1 className="text-gradient">NeonFlow</h1>
      </div>

      <nav className="nav-menu">
        <a href="#" className="nav-link active">
          <Home size={24} />
          <span>Home</span>
        </a>
        <a href="#" className="nav-link">
          <Search size={24} />
          <span>Search</span>
        </a>
        <a href="#" className="nav-link">
          <Library size={24} />
          <span>Your Library</span>
        </a>
      </nav>

      <div className="nav-menu mt-auto">
        <a href="#" className="nav-link action-link">
          <div className="icon-box create">
            <PlusSquare size={20} />
          </div>
          <span>Create Playlist</span>
        </a>
        <a href="#" className="nav-link action-link">
          <div className="icon-box liked">
            <Heart size={20} />
          </div>
          <span>Liked Songs</span>
        </a>
      </div>
      
      <div className="divider"></div>
      
      <div className="playlists-scroll">
        <a href="#" className="playlist-link">Synthwave Nights</a>
        <a href="#" className="playlist-link">Cyberpunk 2077 Mix</a>
        <a href="#" className="playlist-link">Neon Chill</a>
        <a href="#" className="playlist-link">Dark Retro</a>
        <a href="#" className="playlist-link">Focus Flow</a>
      </div>
    </aside>
  );
};

export default Sidebar;
