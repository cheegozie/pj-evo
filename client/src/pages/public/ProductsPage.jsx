import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import api from "../../api/client";
import { getFallbackProducts } from "../../data/catalog";
import { categories } from "../../utils/constants";
import PageTransition from "../../components/ui/PageTransition";
import Card from "../../components/ui/Card";
import { Input, Select } from "../../components/ui/FormControls";
import ProductCard from "../../components/public/ProductCard";
import Button from "../../components/ui/Button";
import SkeletonCard from "../../components/ui/SkeletonCard";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";

  const [filters, setFilters] = useState({
    category: initialCategory,
    search: "",
    sort: "newest",
    condition: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    page: 1,
  });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: initialCategory,
      page: 1,
    }));
  }, [initialCategory]);

  const queryParams = useMemo(() => {
    return Object.fromEntries(
      Object.entries(filters).filter(([key, value]) => value !== "" && !(key === "page" && value === 1))
    );
  }, [filters]);

  const { data, isLoading } = useQuery({
    queryKey: ["products", queryParams],
    queryFn: async () => {
      try {
        const response = await api.get("/products", { params: queryParams });
        const payload = response.data;
        if (!payload?.items?.length) {
          return getFallbackProducts(queryParams);
        }
        return payload;
      } catch {
        return getFallbackProducts(queryParams);
      }
    },
  });

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === "page" ? value : 1,
    }));
  };

  const pages = data?.pages || 1;

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Helmet>
        <title>Products | PJ EVO TECH</title>
        <meta
          name="description"
          content="Browse laptops, phones, solar, speakers and networking accessories from PJ EVO TECH."
        />
      </Helmet>

      <h1 className="font-display text-5xl text-cream">Products</h1>
      <p className="mt-2 text-sm text-muted">Sales inventory across devices and accessories.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[280px_1fr]">
        <Card className="h-fit space-y-4">
          <h2 className="text-lg font-semibold text-cream">Filters</h2>
          <div>
            <label className="mb-1 block text-xs text-muted">Search</label>
            <Input
              value={filters.search}
              onChange={(event) => updateFilter("search", event.target.value)}
              placeholder="Name or brand"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">Category</label>
            <Select
              value={filters.category}
              onChange={(event) => updateFilter("category", event.target.value)}
            >
              <option value="">All</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">Condition</label>
            <Select
              value={filters.condition}
              onChange={(event) => updateFilter("condition", event.target.value)}
            >
              <option value="">All</option>
              <option value="new">New</option>
              <option value="used">Used</option>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-muted">Brand</label>
            <Input
              value={filters.brand}
              onChange={(event) => updateFilter("brand", event.target.value)}
              placeholder="e.g. Dell"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs text-muted">Min Price</label>
              <Input
                type="number"
                value={filters.minPrice}
                onChange={(event) => updateFilter("minPrice", event.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">Max Price</label>
              <Input
                type="number"
                value={filters.maxPrice}
                onChange={(event) => updateFilter("maxPrice", event.target.value)}
              />
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() =>
              setFilters({
                category: "",
                search: "",
                sort: "newest",
                condition: "",
                brand: "",
                minPrice: "",
                maxPrice: "",
                page: 1,
              })
            }
          >
            Reset Filters
          </Button>
        </Card>

        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{data?.total || 0} item(s)</p>
            <Select
              className="w-44"
              value={filters.sort}
              onChange={(event) => updateFilter("sort", event.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
              : data?.items?.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            <Button
              variant="ghost"
              disabled={filters.page <= 1}
              onClick={() => updateFilter("page", filters.page - 1)}
            >
              Prev
            </Button>
            <span className="text-sm text-muted">
              Page {filters.page} / {pages}
            </span>
            <Button
              variant="ghost"
              disabled={filters.page >= pages}
              onClick={() => updateFilter("page", filters.page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProductsPage;

