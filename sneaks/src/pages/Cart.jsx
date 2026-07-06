import { Link } from "react-router";
import CheckoutProgress from "../components/CheckoutProgress";
import { formatCurrency } from "../components/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Cart() {
  const { cartItems, subtotal, shipping, tax, total, updateQuantity, removeFromCart } = useShop();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <CheckoutProgress currentStep={1} />
      <h1 className="text-4xl font-black text-purple-950">Your cart</h1>
      <p className="mt-3 text-slate-600">Review sizes and quantities before continuing.</p>

      {!cartItems.length ? (
        <div className="mt-10 rounded-3xl border border-dashed border-purple-300 bg-purple-50 p-12 text-center">
          <h2 className="text-2xl font-black text-purple-950">Your cart is empty</h2>
          <p className="mt-3 text-slate-600">Explore the store and add a pair you love.</p>
          <Link to="/shop" className="mt-6 inline-block rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800">
            Shop sneakers
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map(({ key, product, size, quantity }) => (
              <article key={key} className="grid gap-5 rounded-3xl border border-purple-100 bg-white p-4 shadow-sm sm:grid-cols-[150px_1fr]">
                <img src={product.image} alt={`${product.name} sneaker`} className="aspect-square w-full rounded-2xl object-cover" />
                <div className="flex flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-black uppercase tracking-wider text-purple-600">{product.brand}</p>
                      <Link to={`/product/${product.id}`} className="mt-1 block text-xl font-black text-purple-950 hover:text-purple-700">{product.name}</Link>
                      <p className="mt-2 text-sm text-slate-600">Size: <strong>{size}</strong></p>
                    </div>
                    <p className="font-black text-purple-950">{formatCurrency(product.price * quantity)}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <label className="text-sm font-bold text-slate-700">
                      Quantity
                      <select
                        value={quantity}
                        onChange={(event) => updateQuantity(key, Number(event.target.value))}
                        className="ml-2 rounded-xl border border-purple-200 bg-white px-3 py-2"
                      >
                        {[1, 2, 3, 4].map((number) => <option key={number} value={number}>{number}</option>)}
                      </select>
                    </label>
                    <button type="button" onClick={() => removeFromCart(key)} className="text-sm font-extrabold text-red-700 underline">
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-3xl bg-purple-950 p-6 text-white lg:sticky lg:top-28">
            <h2 className="text-2xl font-black">Order summary</h2>
            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-bold">{formatCurrency(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>Shipping</dt><dd className="font-bold">{shipping ? formatCurrency(shipping) : "Free"}</dd></div>
              <div className="flex justify-between"><dt>Estimated tax</dt><dd className="font-bold">{formatCurrency(tax)}</dd></div>
              <div className="flex justify-between border-t border-purple-700 pt-4 text-lg"><dt className="font-black">Total</dt><dd className="font-black">{formatCurrency(total)}</dd></div>
            </dl>
            <Link to="/checkout" className="mt-6 block rounded-full bg-white px-5 py-3.5 text-center font-black text-purple-950 hover:bg-purple-100">
              Proceed to checkout
            </Link>
            <Link to="/shop" className="mt-4 block text-center text-sm font-bold text-purple-200 underline">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
