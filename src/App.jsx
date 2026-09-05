import { Routes, Route, Navigate } from 'react-router-dom';
import MainMenu from './components/MainMenu';
import GameBoard from './components/GameBoard';
import Collection from './components/Collection';
import Decks from './components/Decks';
import Store from './components/Store';
import Settings from './components/Settings';
import PackOpening from './components/PackOpening';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainMenu />} />
      <Route path="/game" element={<GameBoard />} />
      <Route path="/collection" element={<Collection />} />
      <Route path="/decks" element={<Decks />} />
      <Route path="/store" element={<Store />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/pack-opening" element={<PackOpening />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
