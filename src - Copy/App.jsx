import React from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlayerControls from './components/PlayerControls';

function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <MainContent />
      <PlayerControls />
    </div>
  );
}

export default App;
