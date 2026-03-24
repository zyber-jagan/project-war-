import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import TimelinePage from './pages/TimelinePage';
import MapPage from './pages/MapPage';
import DonationsPage from './pages/DonationsPage';
import PeaceBanner from './components/PeaceBanner';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <PeaceBanner />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/donations" element={<DonationsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
