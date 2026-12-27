import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Gem, Moon, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `uppercase tracking-widest text-xs py-2 border-b ${
      isActive
        ? 'text-[#d4af37] border-[#d4af37]'
        : 'text-gray-300 border-transparent hover:text-[#d4af37]'
    }`;

  return (
    <nav className="bg-[#080808] text-white border-b border-[#d4af37]/40">
      <div className="text-center bg-[#9c1026] text-[#f8e7ba] py-2 text-[10px] uppercase tracking-[0.3em]">
        Exceptional Diamonds. Exceptional Business.
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3">
          <Gem size={34} strokeWidth={1} className="text-[#d4af37]" />

          <div>
            <p className="font-serif text-2xl tracking-widest text-[#d4af37]">
              DIAMONDLIVE
            </p>
            <p className="text-[9px] tracking-[0.3em] text-gray-400">
              INVENTORY & SALES
            </p>
          </div>
        </Link>

        <div className="flex flex-wrap items-center gap-5">
          <NavLink to="/" end className={linkClass}>Home</NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>

              <NavLink to="/inventory" className={linkClass}>
                Inventory
              </NavLink>

              <NavLink to="/sales" className={linkClass}>
                Sales
              </NavLink>

              {user.role === 'admin' && (
                <NavLink to="/admin" className={linkClass}>
                  Admin
                </NavLink>
              )}

              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 cursor-pointer"
              >
                <LogOut size={15} /> Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="border border-[#d4af37]/40 text-[#d4af37] p-3 rounded-full cursor-pointer"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>
    </nav>
  );
}