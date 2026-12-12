import { NavLink } from 'react-router';
import { useSelector } from 'react-redux';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import UserMenu from './UserMenu';

const linkClass = ({ isActive }) =>
  `btn btn-ghost btn-sm font-medium ${isActive ? 'bg-base-200 text-base-content' : 'text-base-content/65'}`;

function AppNavbar() {
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Logo />
        <div className="ml-6 hidden items-center gap-1 sm:flex">
          <NavLink to="/" end className={linkClass}>Problems</NavLink>
          {user?.role === 'admin' && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <UserMenu />
        </div>
      </nav>
    </header>
  );
}

export default AppNavbar;
