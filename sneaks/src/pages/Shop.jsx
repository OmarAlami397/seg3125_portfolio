import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import FilterSidebar from "../components/FilterSidebar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function createInitialFilters(category) {
  return {
    categories: category ? [category] : [],
    brands: [],
    sizes: [],
    colors: [],
    maxPrice: 200,
    rating: 0,
    inStockOnly: false,
  };
}

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState(() => createInitialFilters(searchParams.get("category")));
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const categoryParam = searchParams.get("category") ?? "";

  useEffect(() => {
    setFilters(createInitialFilters(categoryParam));
    setSearch("");
  }, [categoryParam]);

  function clearFilters() {
    setFilters(createInitialFilters(""));
    setSearch("");
  }

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const searchMatch =
        !normalizedSearch ||
        [product.name, product.brand, product.category, product.description, ...product.features]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      const categoryMatch = !filters.categories.length || filters.categories.includes(product.category);
      const brandMatch = !filters.brands.length || filters.brands.includes(product.brand);
      const sizeMatch = !filters.sizes.length || filters.sizes.some((size) => product.sizes.includes(size));
      const colorMatch = !filters.colors.length || filters.colors.some((color) => product.colors.includes(color));
      const priceMatch = product.price <= filters.maxPrice;
      const ratingMatch = product.rating >= filters.rating;
      const stockMatch = !filters.inStockOnly || product.inStock;

      return searchMatch && categoryMatch && brandMatch && sizeMatch && colorMatch && priceMatch && ratingMatch && stockMatch;
    });

    return [...result].sort((a, b) => {
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "newest") return Number(b.newArrival) - Number(a.newArrival);
      return b.popularity - a.popularity;
    });
  }, [filters, search, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-black uppercase tracking-wider text-purple-700">Explore and narrow</p>
        <h1 className="mt-2 text-4xl font-black text-purple-950 sm:text-5xl">Find your pair</h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Search broadly, then combine category, brand, size, colour, price, rating, and availability filters.
        </p>
      </div>

      <div className="mt-8 grid gap-4 rounded-3xl border border-purple-100 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto]">
        <label className="sr-only" htmlFor="product-search">Search sneakers</label>
        <input
          id="product-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by sneaker, brand, category, or feature..."
          className="w-full rounded-2xl border border-purple-200 px-4 py-3 text-slate-800 placeholder:text-slate-400"
        />
        <div className="flex items-center gap-3">
          <label htmlFor="sort" className="text-sm font-extrabold text-slate-700">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="rounded-2xl border border-purple-200 bg-white px-4 py-3 text-sm font-bold"
          >
            <option value="popular">Most popular</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="rating">Highest rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[270px_1fr]">
        <FilterSidebar filters={filters} setFilters={setFilters} clearFilters={clearFilters} />

        <section aria-live="polite">
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="font-extrabold text-purple-950">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} match your filters
            </p>
            <button type="button" onClick={clearFilters} className="text-sm font-bold text-purple-700 underline lg:hidden">
              Clear filters
            </button>
          </div>

          {filteredProducts.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-purple-300 bg-purple-50 p-10 text-center">
              <h2 className="text-2xl font-black text-purple-950">No sneakers match yet</h2>
              <p className="mt-3 text-slate-600">Remove one or more filters, raise the maximum price, or try another search.</p>
              <button type="button" onClick={clearFilters} className="mt-6 rounded-full bg-purple-700 px-5 py-3 font-black text-white hover:bg-purple-800">
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
