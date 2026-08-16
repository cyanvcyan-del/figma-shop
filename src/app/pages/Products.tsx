import { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router";
import { Search, SlidersHorizontal, ChevronDown, X, Grid3X3, List, ChevronLeft, ChevronRight } from "lucide-react";
import { products, categories, brands, formatPrice } from "../data/mockData";
import ProductCard from "../components/ProductCard";

const sortOptions = [
  { value: "default", label: "پیش‌فرض" },
  { value: "price-asc", label: "ارزان‌ترین" },
  { value: "price-desc", label: "گران‌ترین" },
  { value: "rating", label: "بیشترین امتیاز" },
  { value: "new", label: "جدیدترین" },
];

const PAGE_SIZE = 9;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const qParam = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "";
  const brandParam = searchParams.get("brand") || "";
  const sortParam = searchParams.get("sort") || "default";

  const [localSearch, setLocalSearch] = useState(qParam);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoryParam ? [categoryParam] : []);
  const [selectedBrands, setSelectedBrands] = useState<string[]>(brandParam ? [brandParam] : []);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100000000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState(sortParam);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setPage(1);
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (localSearch) {
      const q = localSearch.toLowerCase();
      result = result.filter((p) => p.name.includes(q) || p.brand.includes(q) || p.category.includes(q));
    }
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.some((c) => p.category.includes(c)));
    }
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }
    if (inStockOnly) {
      result = result.filter((p) => p.inStock);
    }
    result = result.filter((p) => p.price >= priceMin && p.price <= priceMax);

    switch (sort) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "new": result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }
    return result;
  }, [localSearch, selectedCategories, selectedBrands, inStockOnly, priceMin, priceMax, sort]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeFiltersCount = selectedCategories.length + selectedBrands.length + (inStockOnly ? 1 : 0);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceMin(0);
    setPriceMax(100000000);
    setInStockOnly(false);
    setLocalSearch("");
    setPage(1);
  };

  const uniqueCategories = [...new Set(products.map((p) => p.category))];
  const uniqueBrands = [...new Set(products.map((p) => p.brand))];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">همه محصولات</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} محصول یافت شد</p>
        </div>
        <nav className="text-sm text-muted-foreground hidden md:flex items-center gap-1">
          <Link to="/" className="hover:text-primary">خانه</Link>
          <ChevronLeft className="w-4 h-4" />
          <span>محصولات</span>
        </nav>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => { setLocalSearch(e.target.value); setPage(1); }}
            placeholder="جستجو در محصولات..."
            className="w-full bg-card border border-border rounded-xl py-2.5 ps-10 pe-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm border transition-colors md:hidden ${
              filterOpen ? "bg-primary text-white border-primary" : "bg-card border-border hover:border-primary/30"
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            فیلترها
            {activeFiltersCount > 0 && (
              <span className="bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value); setPage(1); }}
              className="bg-card border border-border rounded-xl py-2.5 pe-4 ps-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          </div>
          <div className="flex border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2.5 transition-colors ${viewMode === "grid" ? "bg-primary text-white" : "bg-card hover:bg-muted"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2.5 transition-colors ${viewMode === "list" ? "bg-primary text-white" : "bg-card hover:bg-muted"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar Filters */}
        <aside className={`w-64 flex-shrink-0 space-y-5 ${filterOpen ? "block" : "hidden"} md:block`}>
          {activeFiltersCount > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">فیلترهای فعال ({activeFiltersCount})</span>
              <button onClick={clearFilters} className="text-xs text-red-500 hover:underline flex items-center gap-1">
                <X className="w-3 h-3" />
                حذف همه
              </button>
            </div>
          )}

          {/* Category Filter */}
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="font-semibold text-sm mb-3">دسته‌بندی</h3>
            <div className="space-y-2">
              {uniqueCategories.map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="w-4 h-4 rounded accent-primary"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">{cat}</span>
                  <span className="text-xs text-muted-foreground me-auto">
                    ({products.filter((p) => p.category === cat).length})
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="font-semibold text-sm mb-3">برند</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {uniqueBrands.map((brand) => (
                <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 rounded accent-primary"
                  />
                  <span className="text-sm group-hover:text-primary transition-colors">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="bg-card rounded-xl border border-border p-4">
            <h3 className="font-semibold text-sm mb-3">محدوده قیمت</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-muted-foreground">حداقل قیمت</label>
                <input
                  type="range"
                  min={0}
                  max={100000000}
                  step={500000}
                  value={priceMin}
                  onChange={(e) => { setPriceMin(Number(e.target.value)); setPage(1); }}
                  className="w-full accent-primary mt-1"
                />
                <p className="text-xs font-medium">{formatPrice(priceMin)}</p>
              </div>
              <div>
                <label className="text-xs text-muted-foreground">حداکثر قیمت</label>
                <input
                  type="range"
                  min={0}
                  max={100000000}
                  step={500000}
                  value={priceMax}
                  onChange={(e) => { setPriceMax(Number(e.target.value)); setPage(1); }}
                  className="w-full accent-primary mt-1"
                />
                <p className="text-xs font-medium">{formatPrice(priceMax)}</p>
              </div>
            </div>
          </div>

          {/* In Stock */}
          <div className="bg-card rounded-xl border border-border p-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => { setInStockOnly(e.target.checked); setPage(1); }}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm font-medium">فقط کالاهای موجود</span>
            </label>
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {paginated.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="text-xl font-bold mb-2">محصولی یافت نشد</h3>
              <p className="text-muted-foreground mb-4">فیلترها را تغییر دهید یا جستجوی جدیدی انجام دهید</p>
              <button onClick={clearFilters} className="bg-primary text-white px-6 py-2.5 rounded-xl hover:bg-primary/90 transition-colors">
                حذف فیلترها
              </button>
            </div>
          ) : (
            <>
              <div className={viewMode === "grid"
                ? "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4"
                : "space-y-3"
              }>
                {paginated.map((p) =>
                  viewMode === "list" ? (
                    <div key={p.id} className="bg-card rounded-xl border border-border p-4 flex gap-4 hover:shadow-md transition-all">
                      <img src={p.image} alt={p.name} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted-foreground">{p.brand}</p>
                        <Link to={`/products/${p.id}`} className="font-medium text-sm hover:text-primary line-clamp-2 mt-0.5">{p.name}</Link>
                        <div className="mt-2 flex items-center justify-between">
                          <div>
                            {p.originalPrice > p.price && (
                              <p className="text-xs text-muted-foreground line-through">{formatPrice(p.originalPrice)}</p>
                            )}
                            <p className="font-bold text-red-600">{formatPrice(p.price)}</p>
                          </div>
                          <Link to={`/products/${p.id}`} className="bg-primary text-white text-xs px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                            مشاهده
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <ProductCard key={p.id} product={p} />
                  )
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                        p === page
                          ? "bg-primary text-white"
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="p-2 rounded-lg border border-border hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
