import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu.tsx';
import Home from './pages/Home';
import DriftTaxi from './pages/DriftTaxi';
import TimeAttack from './pages/TimeAttack';
import ForzaKarting from './pages/ForzaKarting';

function App() {
  return (
    <Router>
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drift" element={<DriftTaxi />} />
          <Route path="/timeattack" element={<TimeAttack />} />
          <Route path="/forza" element={<ForzaKarting />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;