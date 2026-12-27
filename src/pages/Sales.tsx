import { useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApi } from '../hooks/useApi';
import { api } from '../services/api';
import LoadingState from '../components/LoadingState';
import type { Diamond, Sale } from '../types';

export default function Sales() {
  const [params] = useSearchParams();
  const inventory = useApi<Diamond[]>('/diamonds');
  const sales = useApi<Sale[]>('/sales');

  const [diamondId, setDiamondId] = useState(params.get('diamondId') ?? '');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);

  const available = (inventory.data ?? []).filter(
    diamond => diamond.status === 'available'
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!diamondId || !price || Number(price) <= 0) {
      setError('Select a diamond and enter a valid selling price.');
      return;
    }

    setSaving(true);

    try {
      await api<Sale>('/sales', {
        method: 'POST',
        body: JSON.stringify({
          diamondId: Number(diamondId),
          sellingPrice: Number(price),
        }),
      });

      setSuccess('Sale recorded successfully!');
      setDiamondId('');
      setPrice('');

      await Promise.all([inventory.refetch(), sales.refetch()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sale failed');
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    'w-full border border-slate-300 dark:border-slate-600 dark:bg-slate-900 rounded-lg p-3 mt-2';

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Sales Tracker</h1>

      <LoadingState
        loading={inventory.loading || sales.loading}
        error={inventory.error || sales.error}
      />

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 rounded-xl p-6 mb-10 space-y-5"
      >
        <h2 className="text-xl font-bold">Record a Sale</h2>

        <label className="block">
          Select Diamond
          <select
            value={diamondId}
            onChange={e => setDiamondId(e.target.value)}
            required
            className={inputClass}
          >
            <option value="">Choose a diamond</option>

            {available.map(diamond => (
              <option key={diamond.id} value={diamond.id}>
                #{diamond.id} - {diamond.carat} ct {diamond.shape}
                {' - $'}{diamond.price}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          Selling Price ($)
          <input
            type="number"
            min="0.01"
            step="0.01"
            required
            value={price}
            onChange={e => setPrice(e.target.value)}
            className={inputClass}
          />
        </label>

        {error && <p role="alert" className="text-red-500">{error}</p>}
        {success && <p role="status" className="text-green-600">{success}</p>}

        <button
          type="submit"
          disabled={saving || inventory.loading || !!inventory.error}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg cursor-pointer disabled:opacity-50"
        >
          {saving ? 'Recording...' : 'Record Sale'}
        </button>
      </form>

      <h2 className="text-xl font-bold mb-5">Sales History</h2>

      <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-xl">
        <table className="w-full text-left whitespace-nowrap">
          <thead className="bg-slate-100 dark:bg-slate-700">
            <tr>
              {['Diamond', 'Carat', 'Selling Price', 'Sold By', 'Date'].map(title => (
                <th key={title} className="p-4">{title}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {[...(sales.data ?? [])].reverse().map(sale => (
              <tr
                key={sale.id}
                className="border-b border-slate-200 dark:border-slate-700"
              >
                <td className="p-4">{sale.shape}</td>
                <td className="p-4">{sale.carat} ct</td>
                <td className="p-4 text-green-600 font-semibold">
                  ${sale.sellingPrice.toLocaleString()}
                </td>
                <td className="p-4">{sale.soldBy}</td>
                <td className="p-4">
                  {new Date(sale.date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!sales.loading && !sales.error && sales.data?.length === 0 && (
          <p className="p-5">No sales recorded yet.</p>
        )}
      </div>
    </div>
  );
}