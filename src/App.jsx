import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import Products from './pages/Products.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Connects from './pages/Connects.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<Products />} />
      <Route path="/project/:id" element={<ProjectDetail />} />
      <Route path="/connects" element={<Connects />} />
    </Routes>
  );
}

export default App;