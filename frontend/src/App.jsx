import { useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { fetchPublicData } from './api';
import Catalog from './pages/Catalog';
import BuildDetail from './pages/BuildDetail';
import Home from './pages/Home';
import { About, CustomBuild, Policies, Repair } from './pages/StaticPages';
import BuildCalculator from './components/BuildCalculator';
import Admin from './pages/Admin';

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchPublicData().then(setData);
  }, []);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home data={data} />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/catalog/:id" element={<BuildDetail />} />
        <Route path="/calculator" element={<BuildCalculator />} />
        <Route path="/custom-build" element={<CustomBuild />} />
        <Route path="/repair" element={<Repair />} />
        <Route path="/about" element={<About />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
