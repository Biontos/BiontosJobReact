import { Outlet, Link } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-indigo-600 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">BiontosJob</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Главная</Link>
          <Link to="/login" className="hover:underline">Вход</Link>
        </nav>
      </header>

      {/* Content */}
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
