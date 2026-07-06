import { Link, useLocation } from "react-router";
import CheckoutProgress from "../components/CheckoutProgress";
import { formatCurrency } from "../components/ProductCard";

export default function Confirmation() {
  const { state } = useLocation();
  const orderNumber = state?.orderNumber ?? "SNK-DEMO";
  const email = state?.email ?? "your email address";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <CheckoutProgress currentStep={4} />
      <section className="rounded-[2.5rem] border border-purple-100 bg-white p-8 text-center shadow-xl shadow-purple-100 sm:p-12">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-4xl font-black text-green-700">✓</span>
        <p className="mt-6 font-black uppercase tracking-wider text-purple-700">Order confirmed</p>
        <h1 className="mt-2 text-4xl font-black text-purple-950 sm:text-5xl">Thanks for shopping with Sneaks!</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Your order <strong>{orderNumber}</strong> is complete. A confirmation would be sent to <strong>{email}</strong>.
        </p>
        {state?.total !== undefined && (
          <p className="mt-4 font-black text-purple-950">Order total: {formatCurrency(state.total)}</p>
        )}

        <div className="mt-8 rounded-3xl bg-purple-50 p-6">
          <h2 className="text-2xl font-black text-purple-950">How was your Sneaks experience?</h2>
          <p className="mt-2 text-slate-600">Your feedback helps us make every step better.</p>
          <Link to="/survey" className="mt-5 inline-block rounded-full bg-purple-700 px-6 py-3 font-black text-white hover:bg-purple-800">
            Complete the short survey
          </Link>
        </div>

        <Link to="/shop" className="mt-7 inline-block font-black text-purple-700 underline">Continue shopping</Link>
      </section>
    </div>
  );
}
