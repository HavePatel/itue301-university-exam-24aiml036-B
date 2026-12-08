import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { NavBar } from './components/NavBar';
import { LoginPage } from './pages/LoginPage';
import { BookParcelPage } from './pages/BookParcelPage';
import { MyParcelsPage } from './pages/MyParcelsPage';
const AgentPanel = lazy(() => import('./pages/AgentPanel'));
export default function App() {
  return <BrowserRouter><AuthProvider><NavBar /><main className="container"><Suspense fallback={<p>Loading agent tools…</p>}><Routes>
    <Route path="/" element={<LoginPage />} />
    <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
    <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
    <Route path="/agent" element={<ProtectedRoute allowedRoles={['agent']}><AgentPanel /></ProtectedRoute>} />
    <Route path="*" element={<h2>Page not found</h2>} />
  </Routes></Suspense></main></AuthProvider></BrowserRouter>;
}
