import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { useShop } from "../context/ShopContext";

function navClass({ isActive }) {
  return `rounded-full px-4 py-2 text-sm font-bold transition ${
    isActive
      ? "bg-purple-100 text-purple-800"
      : "text-slate-700 hover:bg-purple-50 hover:text-purple-800"
  }`;
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 7H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
    </svg>
  );
}

export default function Layout() {
  const { cartCount, toast } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <div className="bg-purple-950 px-4 py-2 text-center text-sm font-bold text-white">
        Free shipping on orders over $150. Step into something new.
      </div>

      <header className="sticky top-0 z-40 border-b border-purple-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2" aria-label="Sneaks home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-purple-700 text-lg font-black text-white shadow-lg shadow-purple-200">
              S
            </span>
            <span className="text-2xl font-black tracking-tight text-purple-950">Sneaks</span>
          </Link>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <NavLink to="/shop" className={navClass}>Shop</NavLink>
            <NavLink to="/survey" className={navClass}>Survey</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              className="relative flex items-center gap-2 rounded-full bg-purple-700 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-purple-800"
            >
              <CartIcon />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="grid min-w-6 place-items-center rounded-full bg-white px-1.5 py-0.5 text-xs font-black text-purple-800">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-purple-200 text-purple-900 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-purple-100 bg-white px-4 py-4 md:hidden" aria-label="Mobile navigation">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              <NavLink to="/" end className={navClass}>Home</NavLink>
              <NavLink to="/shop" className={navClass}>Shop</NavLink>
              <NavLink to="/survey" className={navClass}>Survey</NavLink>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 bg-purple-950 text-purple-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="text-2xl font-black text-white">Sneaks</p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-purple-200">
              Find sneakers that match your style, activity, size, and budget without the clutter.
            </p>
          </div>
          <div>
            <p className="font-extrabold text-white">Explore</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link className="hover:text-white" to="/shop">All sneakers</Link>
              <Link className="hover:text-white" to="/shop?category=Running">Running</Link>
              <Link className="hover:text-white" to="/shop?category=Lifestyle">Lifestyle</Link>
            </div>
          </div>
          <div>
            <p className="font-extrabold text-white">Help us improve</p>
            <p className="mt-3 text-sm leading-6 text-purple-200">
              Your opinion matters. Tell us what worked and what could be better.
            </p>
            <Link className="mt-4 inline-block font-extrabold text-white underline" to="/survey">
              Complete the survey
            </Link>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-purple-950 px-5 py-3 text-sm font-bold text-white shadow-2xl"
          role="status"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
