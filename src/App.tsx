import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import POS from './pages/POS';
import Placeholder from './pages/Placeholder';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="pos" element={<POS />} />
        <Route path="ventes" element={<Placeholder title="Ventes" />} />
        <Route path="achats" element={<Placeholder title="Achats" />} />
        <Route path="stock" element={<Placeholder title="Stock" />} />
        <Route path="clients" element={<Placeholder title="Clients" />} />
        <Route path="finance" element={<Placeholder title="Finance" />} />
        <Route path="rapports" element={<Placeholder title="Rapports" />} />
        <Route path="parametres" element={<Placeholder title="Paramètres" />} />
      </Route>
    </Routes>
  );
}

export default App;
