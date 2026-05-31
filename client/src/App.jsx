import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LanguageSelectPage from './pages/LanguageSelectPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import MapPage from './pages/MapPage';
import TripsPage from './pages/TripsPage';
import MessagesPage from './pages/MessagesPage';
import ChatPage from './pages/ChatPage';
import ProfilePage from './pages/ProfilePage';
import BottomNav from './components/BottomNav';
import WatercolorBackground from './components/WatercolorBackground';

function App() {
  const location = useLocation();
  const hideNav = ['/login', '/signup', '/language'].includes(location.pathname);

  return (
    <div className="page-shell">
      <WatercolorBackground />
      <Routes>
        <Route path="/" element={<Navigate to="/language" replace />} />
        <Route path="/language" element={<LanguageSelectPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/trips" element={<TripsPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/chat/:friendId" element={<ChatPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/language" replace />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}

export default App;
