import { Link } from 'react-router-dom';
import { ShieldCheck, Plus, Package, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Admin() {
  const { user } = useAuth();

  const actions = [
    {
      title: 'Add Diamond',
      description: 'Add new diamonds to inventory.',
      path: '/inventory/add',
      icon: Plus,
    },
    {
      title: 'Manage Inventory',
      description: 'View, edit, and delete available diamonds.',
      path: '/inventory',
      icon: Package,
    },
    {
      title: 'Sales Reports',
      description: 'Review sales and revenue.',
      path: '/dashboard',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-3 mb-3">
        <ShieldCheck className="text-blue-500" size={32} />
        <h1 className="text-3xl font-bold">Admin Panel</h1>
      </div>

      <p className="text-slate-500 dark:text-slate-400 mb-8">
        Welcome, {user?.name}. You have administrator access.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {actions.map(({ title, description, path, icon: Icon }) => (
          <Link
            key={title}
            to={path}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg"
          >
            <Icon className="text-blue-500 mb-4" size={32} />
            <h2 className="text-xl font-bold mb-2">{title}</h2>
            <p className="text-slate-500 dark:text-slate-400">
              {description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}