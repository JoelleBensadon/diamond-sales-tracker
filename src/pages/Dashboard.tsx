import { Gem, DollarSign, ShoppingBag, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import StatCard from '../components/StatCard';
import LoadingState from '../components/LoadingState';
import type { Diamond, Sale } from '../types';

export default function Dashboard() {
  const { user } = useAuth();
  const inventory = useApi<Diamond[]>('/diamonds');
  const sales = useApi<Sale[]>('/sales');

  const diamonds = inventory.data ?? [];
  const transactions = sales.data ?? [];

  const available = diamonds.filter(d => d.status === 'available');
  const revenue = transactions.reduce((sum, sale) => sum + sale.sellingPrice, 0);
  const inventoryValue = available.reduce((sum, d) => sum + d.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>

      <p className="text-slate-500 dark:text-slate-400 mb-8">
        Welcome back, {user?.name}
      </p>

      <LoadingState
        loading={inventory.loading || sales.loading}
        error={inventory.error || sales.error}
      />

      {!inventory.loading && !sales.loading &&
        !inventory.error && !sales.error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatCard
              title="Available Diamonds"
              value={available.length}
              icon={<Gem />}
            />

            <StatCard
              title="Total Sales"
              value={transactions.length}
              icon={<ShoppingBag />}
            />

            <StatCard
              title="Total Revenue"
              value={`$${revenue.toLocaleString()}`}
              icon={<DollarSign />}
            />

            <StatCard
              title="Inventory Value"
              value={`$${inventoryValue.toLocaleString()}`}
              icon={<Package />}
            />
          </div>

          <div className="mt-10 bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold mb-5">Recent Sales</h2>

            {transactions.length === 0 && <p>No sales recorded yet.</p>}

            {[...transactions].reverse().slice(0, 5).map(sale => (
              <div
                key={sale.id}
                className="flex justify-between gap-4 py-4 border-b border-slate-200 dark:border-slate-700"
              >
                <div>
                  <p className="font-semibold">
                    {sale.carat} ct {sale.shape}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Sold by {sale.soldBy}
                  </p>
                </div>

                <p className="font-bold text-emerald-600">
                  ${sale.sellingPrice.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}