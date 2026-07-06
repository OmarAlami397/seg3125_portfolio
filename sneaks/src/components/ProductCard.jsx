import { Link } from "react-router";

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(value);
}

export default function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-100">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden bg-purple-50">
        <img
          src={product.image}
          alt={`${product.name} sneaker`}
          className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-purple-950 px-3 py-1 text-xs font-black text-white">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-purple-600">
              {product.brand} · {product.category}
            </p>
            <Link to={`/product/${product.id}`} className="mt-1 block text-xl font-black text-purple-950 hover:text-purple-700">
              {product.name}
            </Link>
          </div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.inStock ? "bg-green-100 text-green-800" : "bg-slate-200 text-slate-600"}`}>
            {product.inStock ? "In stock" : "Sold out"}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
          {product.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-sm">
          <span className="font-black text-amber-500">★ {product.rating}</span>
          <span className="text-slate-500">({product.reviews})</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-5">
          <div>
            <p className="text-xl font-black text-purple-950">{formatCurrency(product.price)}</p>
            {product.oldPrice && (
              <p className="text-sm text-slate-400 line-through">{formatCurrency(product.oldPrice)}</p>
            )}
          </div>
          <Link
            to={`/product/${product.id}`}
            className="rounded-full bg-purple-700 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-purple-800"
          >
            View product
          </Link>
        </div>
      </div>
    </article>
  );
}
