import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import type { Diamond } from '../types';

export default function DiamondForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [shape, setShape] = useState('Round');
  const [carat, setCarat] = useState('');
  const [color, setColor] = useState('D');
  const [clarity, setClarity] = useState('VS1');
  const [cut, setCut] = useState('Excellent');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;

    api<Diamond>(`/diamonds/${id}`)
      .then(diamond => {
        setShape(diamond.shape);
        setCarat(String(diamond.carat));
        setColor(diamond.color);
        setClarity(diamond.clarity);
        setCut(diamond.cut);
        setPrice(String(diamond.price));
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    if (!carat || !price || Number(carat) <= 0 || Number(price) <= 0) {
      setError('Carat weight and price must be greater than zero.');
      return;
    }

    setSaving(true);

    try {
      const diamond = await api<Diamond>(
        id ? `/diamonds/${id}` : '/diamonds',
        {
          method: id ? 'PUT' : 'POST',
          body: JSON.stringify({
            shape,
            carat: Number(carat),
            color,
            clarity,
            cut,
            price: Number(price),
          }),
        }
      );

      navigate(`/inventory/${diamond.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save diamond');
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    'w-full border border-slate-300 dark:border-slate-600 dark:bg-slate-900 rounded-lg p-3 mt-2';

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link to="/inventory" className="text-blue-500">
        ← Back to Inventory
      </Link>

      <h1 className="text-3xl font-bold my-6">
        {id ? 'Edit Diamond' : 'Add Diamond'}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-800 rounded-xl p-8 space-y-5"
      >
        <label className="block">
          Shape
          <select
            value={shape}
            onChange={e => setShape(e.target.value)}
            className={inputClass}
          >
            {['Round', 'Oval', 'Emerald', 'Pear', 'Marquise', 'Cushion', 'Radiant', 'Princess', 'Heart'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Carat Weight
          <input
            type="number"
            min="0.01"
            step="0.01"
            required
            value={carat}
            onChange={e => setCarat(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          Color
          <select
            value={color}
            onChange={e => setColor(e.target.value)}
            className={inputClass}
          >
            {['D', 'E', 'F', 'G', 'H', 'I', 'J', 'Pink', 'Blue', 'Yellow'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Clarity
          <select
            value={clarity}
            onChange={e => setClarity(e.target.value)}
            className={inputClass}
          >
            {['FL', 'IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Cut
          <select
            value={cut}
            onChange={e => setCut(e.target.value)}
            className={inputClass}
          >
            {['Excellent', 'Very Good', 'Good', 'Fair'].map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>

        <label className="block">
          Price ($)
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

        {error && (
          <p role="alert" className="text-red-500">{error}</p>
        )}

        <button
          type="submit"
          disabled={saving || loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold cursor-pointer disabled:opacity-50"
        >
          {loading ? 'Loading...' : saving ? 'Saving...' : 'Save Diamond'}
        </button>
      </form>
    </div>
  );
}