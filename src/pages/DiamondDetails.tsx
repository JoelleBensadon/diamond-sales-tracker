import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import DiamondImage from '../components/DiamondImage';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import LoadingState from '../components/LoadingState';
import type { Diamond } from '../types';

export default function DiamondDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: diamond, loading, error } = useApi<Diamond>(`/diamonds/${id}`);
  const [deleteError, setDeleteError] = useState('');

  async function deleteDiamond() {
    if (!window.confirm('Delete this diamond?')) return;

    try {
      await api(`/diamonds/${id}`, { method: 'DELETE' });
      navigate('/inventory');
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Delete failed');
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link to="/inventory" className="text-blue-500">
        ← Back to Inventory
      </Link>

      <LoadingState loading={loading} error={error} />

      {diamond && !loading && !error && (
        <div className="grid md:grid-cols-2 gap-8 mt-6 bg-white dark:bg-slate-800 rounded-xl p-8">
          <div className="bg-slate-100 dark:bg-slate-900 rounded-xl min-h-64 flex items-center justify-center">
            <div className="scale-125">
              <DiamondImage shape={diamond.shape} color={diamond.color} />
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold mb-4">
              {diamond.carat} ct {diamond.shape}
            </h1>

            <div className="space-y-3">
              <p>Diamond ID: #{diamond.id}</p>
              <p>Shape: {diamond.shape}</p>
              <p>Carat: {diamond.carat}</p>
              <p>Color: {diamond.color}</p>
              <p>Clarity: {diamond.clarity}</p>
              <p>Cut: {diamond.cut}</p>
              <p>Status: <span className={`inline-block px-3 py-1 rounded-md font-bold uppercase text-xs ${
      diamond.status === 'sold'
        ? 'bg-[#b5122b] text-white'
        : 'bg-[#d4af37] text-black'
    }`}>{diamond.status}</span></p>
            </div>

            <p className="text-3xl font-bold text-blue-500 my-6">
              ${Number(diamond.price ?? 0).toLocaleString()}
            </p>

            <div className="flex flex-wrap gap-3">
              {diamond.status === 'available' && (
                <Link
                  to={`/sales?diamondId=${diamond.id}`}
                  className="bg-blue-600 text-white px-5 py-3 rounded-lg"
                >
                  Record Sale
                </Link>
              )}

              {user?.role === 'admin' && diamond.status === 'available' && (
                <>
                  <Link
                    to={`/inventory/${id}/edit`}
                    className="bg-slate-600 text-white px-5 py-3 rounded-lg"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={deleteDiamond}
                    className="bg-red-600 text-white px-5 py-3 rounded-lg cursor-pointer"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>

            {deleteError && (
              <p role="alert" className="text-red-500 mt-4">{deleteError}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}