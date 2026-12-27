import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Inventory = lazy(() => import('./pages/Inventory'));
const DiamondDetails = lazy(() => import('./pages/DiamondDetails'));
const DiamondForm = lazy(() => import('./pages/DiamondForm'));
const Sales = lazy(() => import('./pages/Sales'));
const Admin = lazy(() => import('./pages/Admin'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />

      <main>
        <Suspense fallback={<p className="text-center py-20">Loading...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            <Route path="/inventory" element={
              <ProtectedRoute>
                <Inventory />
              </ProtectedRoute>
            } />

            <Route path="/inventory/:id" element={
              <ProtectedRoute>
                <DiamondDetails />
              </ProtectedRoute>
            } />

            <Route path="/inventory/add" element={
              <ProtectedRoute adminOnly>
                <DiamondForm />
              </ProtectedRoute>
            } />

            <Route path="/inventory/:id/edit" element={
              <ProtectedRoute adminOnly>
                <DiamondForm />
              </ProtectedRoute>
            } />

            <Route path="/sales" element={
              <ProtectedRoute>
                <Sales />
              </ProtectedRoute>
            } />

            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <Admin />
              </ProtectedRoute>
            } />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  );
}