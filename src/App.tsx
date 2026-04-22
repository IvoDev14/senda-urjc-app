import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import VoyContigo from './pages/VoyContigo';
import EmergencyAlert from './pages/EmergencyAlert';
import ReportIncident from './pages/ReportIncident';
import VolunteersBoard from './pages/VolunteersBoard';
import RouteComparator from './pages/RouteComparator';
import UserProfile from './pages/UserProfile';

function App() {
  return (
    <Router>
      <Routes>
        {/* Quick Directory purely for Prototype Nav convenience */}
        <Route path="/directory" element={
          <div className="p-8 space-y-4 max-w-md mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-center">Prototype Directory</h1>
            <a href="/" className="block p-4 border rounded shadow hover:bg-gray-50">1. Home (Pantalla Principal)</a>
            <a href="/voy-contigo" className="block p-4 border rounded shadow hover:bg-gray-50">2. Modo Voy Contigo</a>
            <a href="/emergency" className="block p-4 border rounded shadow hover:bg-gray-50">3. Alerta de Seguridad</a>
            <a href="/report" className="block p-4 border rounded shadow hover:bg-gray-50">4. Reportar Incidencia</a>
            <a href="/volunteers" className="block p-4 border rounded shadow hover:bg-gray-50">5. Tablón de Voluntarios</a>
            <a href="/comparator" className="block p-4 border rounded shadow hover:bg-gray-50">6. Comparador de Rutas</a>
            <a href="/profile" className="block p-4 border rounded shadow hover:bg-gray-50">7. Perfil de Usuario</a>
          </div>
        } />
        
        {/* Core Screen Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/voy-contigo" element={<VoyContigo />} />
        <Route path="/emergency" element={<EmergencyAlert />} />
        <Route path="/report" element={<ReportIncident />} />
        <Route path="/volunteers" element={<VolunteersBoard />} />
        <Route path="/comparator" element={<RouteComparator />} />
        <Route path="/profile" element={<UserProfile />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
