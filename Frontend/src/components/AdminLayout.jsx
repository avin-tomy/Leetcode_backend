import { Suspense } from 'react';
import { Outlet } from 'react-router';
import AppNavbar from './AppNavbar';

// Shared chrome for every /admin page.
function AdminLayout() {
  return (
    <div className="min-h-dvh">
      <AppNavbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Suspense fallback={<div className="grid h-64 place-items-center"><span className="loading loading-spinner text-primary" /></div>}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

export default AdminLayout;
