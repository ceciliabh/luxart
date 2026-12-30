"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/storefront";
import { products } from "@/lib/products";

const categories = ["Todas", "Ropa", "Calzado", "Accesorios"];
const sizes = ["Todas", "XS", "S", "M", "L", "XL", "23", "24", "25", "26", "27", "Única"];
const colors = ["Todos", ...Array.from(new Set(products.map((product) => product.color)))];

export function Catalog({ initialCategory }: { initialCategory?: string }) {
  const [category, setCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "Todas",
  );
  const [size, setSize] = useState("Todas");
  const [color, setColor] = useState("Todos");
  const [price, setPrice] = useState("Todos");
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "Todas" || product.category === category;
    const matchesSize = size === "Todas" || product.sizes.includes(size);
    const matchesColor = color === "Todos" || product.color === color;
    const matchesPrice =
      price === "Todos" ||
      (price === "under-900" && product.price < 900) ||
      (price === "900-1200" && product.price >= 900 && product.price <= 1200) ||
      (price === "over-1200" && product.price > 1200);
    const normalizedQuery = query.trim().toLocaleLowerCase("es-MX");
    const matchesQuery = !normalizedQuery ||
      product.name.toLocaleLowerCase("es-MX").includes(normalizedQuery) ||
      product.category.toLocaleLowerCase("es-MX").includes(normalizedQuery);
    return matchesCategory && matchesSize && matchesColor && matchesPrice && matchesQuery;
  }), [category, size, color, price, query]);

  const clearFilters = () => {
    setCategory("Todas");
    setSize("Todas");
    setColor("Todos");
    setPrice("Todos");
    setQuery("");
  };

  return (
    <>
      <div className="catalog-toolbar">
        <div className="filter-group">
          <label className="catalog-search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar una pieza"
              aria-label="Buscar una pieza"
            />
          </label>
          <label className="filter-select">
            <span>Categoría</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="filter-select">
            <span>Talla</span>
            <select value={size} onChange={(event) => setSize(event.target.value)}>
              {sizes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="filter-select">
            <span>Color</span>
            <select value={color} onChange={(event) => setColor(event.target.value)}>
              {colors.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="filter-select">
            <span>Precio</span>
            <select value={price} onChange={(event) => setPrice(event.target.value)}>
              <option value="Todos">Todos</option>
              <option value="under-900">Menos de $900</option>
              <option value="900-1200">$900 — $1,200</option>
              <option value="over-1200">Más de $1,200</option>
            </select>
          </label>
        </div>
        <div className="catalog-count">
          <span>{filteredProducts.length} piezas</span>
          {(category !== "Todas" || size !== "Todas" || color !== "Todos" || price !== "Todos" || query !== "") && (
            <button className="clear-filters" onClick={clearFilters}>Limpiar filtros</button>
          )}
        </div>
      </div>
      {filteredProducts.length ? (
        <ProductGrid items={filteredProducts} />
      ) : (
        <div className="empty-results">
          <p className="eyebrow">SIN RESULTADOS</p>
          <h2>Probemos con otra combinación.</h2>
          <button className="text-button" onClick={clearFilters}>Ver toda la colección <span>↗</span></button>
        </div>
      )}
    </>
  );
}
