import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="text-7xl font-black text-purple-300">404</p>
      <h1 className="mt-4 text-4xl font-black text-purple-950">This page stepped away</h1>
      <p className="mt-4 text-lg text-slate-600">The page you requested does not exist.</p>
      <Link to="/" className="mt-7 inline-block rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800">
        Return home
      </Link>
    </div>
  );
}
