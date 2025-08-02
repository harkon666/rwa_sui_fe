import { useState } from 'react';
import Navigation from './components/Navigation';
import LandingPage from './components/pages/LandingPage';
import Collection from './components/pages/CollectionPage';
import MyCollection from './components/pages/MyCollectionPage';
import ClaimNFT from './components/pages/ClaimNFTPage';
import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <BrowserRouter>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <div className="min-h-screen bg-white">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/my-collection" element={<MyCollection />} />
            <Route path="/claim-nft" element={<ClaimNFT />} />
          </Routes>
        </div>
    </BrowserRouter>
  );
}

export default App;