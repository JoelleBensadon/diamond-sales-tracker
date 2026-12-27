import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import DiamondCard from '../components/DiamondCard';
import LoadingState from '../components/LoadingState';
import type { Diamond } from '../types';

export default function Inventory() {
  const { data, loading, error } = useApi<Diamond[]>('/diamonds');
  const { user } = useAuth();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');

  const filtered = (data ?? []).filter(diamond => {
    const matchesSearch =
      `${diamond.shape} ${diamond.color} ${diamond.clarity} ${diamond.carat}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      status === 'all' || diamond.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">Diamond Inventory</h1>

        {user?.role === 'admin' && (
          <Link
            to="/inventory/add"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            <Plus size={18} /> Add Diamond
          </Link>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <input
          aria-label="Search diamonds"
          placeholder="Search diamonds..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 border border-slate-300 dark:border-slate-600 dark:bg-slate-800 rounded-lg p-3"
        />

        <select
          aria-label="Filter by status"
          value={status}
          onChange={e => setStatus(e.target.value)}
          className="border border-slate-300 dark:border-slate-600 dark:bg-slate-800 rounded-lg p-3"
        >
          <option value="all">All Diamonds</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      <LoadingState loading={loading} error={error} />

      {!loading && !error && (
        <>
          <p className="text-slate-500 dark:text-slate-400 mb-5">
            {filtered.length} diamonds found
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(diamond => (
              <DiamondCard key={diamond.id} diamond={diamond} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}