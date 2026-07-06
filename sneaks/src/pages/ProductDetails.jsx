import { useState } from "react";
import { Link, useParams } from "react-router";
import { formatCurrency } from "../components/ProductCard";
import { useShop } from "../context/ShopContext";
import { products } from "../data/products";

export default function ProductDetails() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);
  const { addToCart } = useShop();
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-4xl font-black text-purple-950">Product not found</h1>
        <Link to="/shop" className="mt-6 inline-block font-black text-purple-700 underline">Return to the shop</Link>
      </div>
    );
  }

  function handleAddToCart() {
    if (!selectedSize) {
      setError("Select a shoe size before adding this item to your cart.");
      return;
    }
    setError("");
    addToCart(product.id, selectedSize, quantity);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/shop" className="font-extrabold text-purple-700 hover:underline">← Back to all sneakers</Link>

      <div className="mt-7 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-[2.5rem] bg-purple-100">
          <img src={product.image} alt={`${product.name} sneaker`} className="aspect-square h-full w-full object-cover" />
        </div>

        <div className="lg:py-4">
          <p className="font-black uppercase tracking-wider text-purple-700">{product.brand} · {product.category}</p>
          <h1 className="mt-2 text-4xl font-black text-purple-950 sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="text-3xl font-black text-purple-950">{formatCurrency(product.price)}</span>
            {product.oldPrice && <span className="text-xl text-slate-400 line-through">{formatCurrency(product.oldPrice)}</span>}
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-black text-amber-800">★ {product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="mt-6 text-lg leading-8 text-slate-600">{product.description}</p>

          <dl className="mt-6 grid gap-4 rounded-3xl bg-white p-5 shadow-sm sm:grid-cols-2">
            <div><dt className="text-sm font-bold text-slate-500">Material</dt><dd className="mt-1 font-extrabold text-purple-950">{product.material}</dd></div>
            <div><dt className="text-sm font-bold text-slate-500">Colours</dt><dd className="mt-1 font-extrabold text-purple-950">{product.colors.join(", ")}</dd></div>
            <div><dt className="text-sm font-bold text-slate-500">Designed for</dt><dd className="mt-1 font-extrabold text-purple-950">{product.gender}</dd></div>
            <div><dt className="text-sm font-bold text-slate-500">Features</dt><dd className="mt-1 font-extrabold text-purple-950">{product.features.join(", ")}</dd></div>
          </dl>

          <fieldset className="mt-7">
            <legend className="text-lg font-black text-purple-950">Choose your size</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => { setSelectedSize(size); setError(""); }}
                  className={`h-12 min-w-12 rounded-2xl border-2 px-3 font-black ${selectedSize === size ? "border-purple-700 bg-purple-700 text-white" : "border-purple-200 bg-white text-purple-950 hover:border-purple-500"}`}
                  aria-pressed={selectedSize === size}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap items-end gap-4">
            <label className="font-black text-purple-950">
              Quantity
              <select
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="mt-2 block rounded-2xl border border-purple-200 bg-white px-4 py-3"
              >
                {[1, 2, 3, 4].map((number) => <option key={number} value={number}>{number}</option>)}
              </select>
            </label>
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className="min-h-12 flex-1 rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {product.inStock ? "Add to cart" : "Currently sold out"}
            </button>
          </div>

          {error && <p className="mt-3 font-bold text-red-700" role="alert">{error}</p>}
          <p className="mt-4 text-sm text-slate-500">Standard delivery takes three to five business days.</p>
        </div>
      </div>
    </div>
  );
}
