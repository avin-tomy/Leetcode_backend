import { NavLink, Outlet } from 'react-router';
import { ArrowLeft, Home } from 'lucide-react';

// Shared chrome for every /admin page so admins can always get back to the panel or the site.
function AdminLayout() {
  return (
    <div className="min-h-screen bg-base-200">
      <nav className="navbar bg-base-100 shadow-lg px-4">
        <div className="flex-1 gap-2">
          <NavLink to="/" className="btn btn-ghost text-xl">CodeLab</NavLink>
          <span className="badge badge-neutral">Admin</span>
        </div>
        <div className="flex-none gap-2">
          <NavLink to="/admin" end className={({ isActive }) => `btn btn-ghost btn-sm ${isActive ? 'btn-active' : ''}`}>
            <ArrowLeft size={16} /> Admin Panel
          </NavLink>
          <NavLink to="/" className="btn btn-ghost btn-sm">
            <Home size={16} /> Problems
          </NavLink>
        </div>
      </nav>
      <Outlet />
    </div>
  );
}

export default AdminLayout;
