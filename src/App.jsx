import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DiscoveryPage from './pages/DiscoveryPage';
import CollectionPage from './pages/collectionPage';
import SearchModal from './components/SearchModal';
import './App.css';

function App() {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  return (
    <div className="app-container">
      <Navbar onSearchClick={() => setIsSearchModalOpen(true)} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DiscoveryPage />} />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>
      </main>

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
      />
    </div>
  );
}

export default App;