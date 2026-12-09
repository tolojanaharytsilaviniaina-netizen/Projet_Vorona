import { Routes, Route } from 'react-router-dom';
import Connexion from './Pages/Clients/Connexion';          // adapte le chemin
import RouteProtegee from './Pages/Auth/RouteProtegee';   // adapte le chemin

function Accueil() {
  return <h1>Accueil</h1>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<Connexion />} />

      <Route element={<RouteProtegee />}>
        <Route path="/" element={<Accueil />} />
      </Route>
    </Routes>
  );
}