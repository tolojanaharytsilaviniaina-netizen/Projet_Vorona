
import { Routes, Route } from 'react-router-dom';

import Connexion from './Pages/Clients/Connexion';
import MotDePasseOublie from './Pages/Clients/MotDePasseOublie';
import ReinitialiserMotDePasse from './Pages/Clients/ReinitialiserMotDePasse';
import RouteProtegee from './Pages/Auth/RouteProtegee';

function Accueil() {
  return <h1>Accueil</h1>;
}

export default function App() {
  return (
    <Routes>
      {/* Pages publiques */}
      <Route path="/connexion" element={<Connexion />} />

      <Route
        path="/mot-de-passe-oublie"
        element={<MotDePasseOublie />}
      />

      <Route
        path="/reinitialiser-mot-de-passe"
        element={<ReinitialiserMotDePasse />}
      />

      {/* Pages protégées */}
      <Route element={<RouteProtegee />}>
        <Route path="/" element={<Accueil />} />
      </Route>
    </Routes>
  );
}
