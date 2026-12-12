import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { ListChecks, LogOut, ShieldCheck } from 'lucide-react';
import { logoutUser } from '../authSlice';

function UserMenu() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === 'admin';
  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}`.toUpperCase() || 'U';

  // daisyUI dropdowns stay open while focused; blur after choosing an item so it closes.
  const closeMenu = () => document.activeElement?.blur();

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle btn-sm avatar avatar-placeholder" aria-label="Account menu">
        <div className="w-8 rounded-full bg-primary/15 text-primary ring-1 ring-primary/30">
          <span className="text-xs font-semibold">{initials}</span>
        </div>
      </div>
      <div tabIndex={0} className="dropdown-content z-50 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-2xl">
        <div className="px-3 py-2">
          <p className="truncate font-semibold">{[user?.firstName, user?.lastName].filter(Boolean).join(' ')}</p>
          <p className="truncate text-xs text-base-content/60">{user?.emailId}</p>
          {isAdmin && <span className="badge badge-primary badge-soft badge-xs mt-2">Admin</span>}
        </div>
        <div className="my-1 h-px bg-base-300" />
        <ul className="menu menu-sm w-full p-0" onClick={closeMenu}>
          <li><Link to="/"><ListChecks size={16} /> Problems</Link></li>
          {isAdmin && <li><Link to="/admin"><ShieldCheck size={16} /> Admin panel</Link></li>}
          <li>
            <button type="button" className="text-error" onClick={() => dispatch(logoutUser())}>
              <LogOut size={16} /> Log out
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default UserMenu;
