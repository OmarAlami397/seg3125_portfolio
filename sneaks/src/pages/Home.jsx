import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/products";

const categoryDescriptions = {
  Lifestyle: "Everyday pairs that complete the outfit.",
  Running: "Lightweight support for every kilometre.",
  Basketball: "Grip, cushioning, and court-ready support.",
  Skate: "Durable shapes with flexible board feel.",
  Training: "Stable comfort for movement and workouts.",
};

export default function Home() {
  const featuredProducts = products.filter((product) => product.inStock).slice(0, 4);

  return (
    <>
      <section className="overflow-hidden bg-purple-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-block rounded-full bg-purple-700 px-4 py-2 text-sm font-black uppercase tracking-wider">
              Up to 30% off selected styles
            </span>
            <h1 className="mt-6 text-5xl font-black leading-tight sm:text-6xl">
              Find your next <span className="text-purple-300">step.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-purple-100">
              Explore sneakers by style, activity, colour, size, and price. Your next favourite pair is closer than you think.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="rounded-full bg-white px-6 py-3.5 font-black text-purple-900 hover:bg-purple-100">
                Shop all sneakers
              </Link>
              <Link to="/shop?category=Lifestyle" className="rounded-full border border-purple-400 px-6 py-3.5 font-black text-white hover:bg-purple-900">
                Explore lifestyle
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rotate-3 rounded-[3rem] bg-purple-600/40" />
            <img
              src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1200&q=90"
              alt="Featured sneaker"
              className="relative aspect-[4/3] w-full rounded-[3rem] object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-black uppercase tracking-wider text-purple-700">Shop your way</p>
            <h2 className="mt-2 text-3xl font-black text-purple-950 sm:text-4xl">Choose a category</h2>
          </div>
          <p className="max-w-xl text-slate-600">Start broad, then use the shop filters to narrow the results to exactly what you need.</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/shop?category=${encodeURIComponent(category)}`}
              className="rounded-3xl border border-purple-100 bg-white p-5 shadow-sm hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-purple-100 text-xl font-black text-purple-800">
                {category.charAt(0)}
              </span>
              <h3 className="mt-5 text-lg font-black text-purple-950">{category}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{categoryDescriptions[category]}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-black uppercase tracking-wider text-purple-700">Popular right now</p>
              <h2 className="mt-2 text-3xl font-black text-purple-950 sm:text-4xl">Featured sneakers</h2>
            </div>
            <Link to="/shop" className="hidden font-black text-purple-700 underline sm:block">View all</Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-purple-200 p-8 sm:p-12">
          <p className="font-black uppercase tracking-wider text-purple-800">Limited-time deal</p>
          <div className="mt-3 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-black text-purple-950 sm:text-5xl">Step into the sale!</h2>
              <p className="mt-3 max-w-2xl text-lg text-purple-900">Save on selected lifestyle sneakers while sizes last.</p>
            </div>
            <Link to="/shop" className="w-fit rounded-full bg-purple-800 px-6 py-3.5 font-black text-white hover:bg-purple-950">
              Claim the deal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
