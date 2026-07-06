import { brands, categories, colors, sizes } from "../data/products";

function CheckboxGroup({ title, options, selected, onToggle }) {
  return (
    <fieldset className="border-b border-purple-100 pb-6">
      <legend className="mb-3 font-black text-purple-950">{title}</legend>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {options.map((option) => (
          <label key={option} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="h-4 w-4 rounded accent-purple-700"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function FilterSidebar({ filters, setFilters, clearFilters }) {
  function toggleArrayFilter(key, value) {
    setFilters((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  }

  return (
    <aside className="h-fit rounded-3xl border border-purple-100 bg-white p-5 shadow-sm lg:sticky lg:top-28">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-purple-950">Filter sneakers</h2>
        <button type="button" onClick={clearFilters} className="text-sm font-extrabold text-purple-700 underline">
          Clear
        </button>
      </div>

      <div className="mt-6 space-y-6">
        <CheckboxGroup
          title="Category"
          options={categories}
          selected={filters.categories}
          onToggle={(value) => toggleArrayFilter("categories", value)}
        />
        <CheckboxGroup
          title="Brand"
          options={brands}
          selected={filters.brands}
          onToggle={(value) => toggleArrayFilter("brands", value)}
        />
        <CheckboxGroup
          title="Size"
          options={sizes}
          selected={filters.sizes}
          onToggle={(value) => toggleArrayFilter("sizes", value)}
        />
        <CheckboxGroup
          title="Colour"
          options={colors}
          selected={filters.colors}
          onToggle={(value) => toggleArrayFilter("colors", value)}
        />

        <div className="border-b border-purple-100 pb-6">
          <label htmlFor="max-price" className="font-black text-purple-950">
            Maximum price: ${filters.maxPrice}
          </label>
          <input
            id="max-price"
            type="range"
            min="75"
            max="200"
            step="5"
            value={filters.maxPrice}
            onChange={(event) =>
              setFilters((current) => ({ ...current, maxPrice: Number(event.target.value) }))
            }
            className="mt-4 w-full"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>$75</span>
            <span>$200</span>
          </div>
        </div>

        <div className="border-b border-purple-100 pb-6">
          <label htmlFor="rating" className="font-black text-purple-950">Minimum rating</label>
          <select
            id="rating"
            value={filters.rating}
            onChange={(event) =>
              setFilters((current) => ({ ...current, rating: Number(event.target.value) }))
            }
            className="mt-3 w-full rounded-xl border border-purple-200 bg-white px-3 py-2.5 text-sm"
          >
            <option value="0">Any rating</option>
            <option value="4">4 stars and up</option>
            <option value="4.5">4.5 stars and up</option>
            <option value="4.8">4.8 stars and up</option>
          </select>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-700">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(event) =>
              setFilters((current) => ({ ...current, inStockOnly: event.target.checked }))
            }
            className="h-4 w-4 accent-purple-700"
          />
          Show in-stock items only
        </label>
      </div>
    </aside>
  );
}
