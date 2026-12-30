"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";

export function ProductOptions({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(product.color);

  return (
    <div className="product-options">
      <div className="option-block">
        <div className="option-heading">
          <span>Color</span>
          <span className="option-value">{selectedColor}</span>
        </div>
        <button
          type="button"
          className={`color-choice ${selectedColor === product.color ? "is-selected" : ""}`}
          onClick={() => setSelectedColor(product.color)}
          aria-label={`Color ${product.color}`}
          aria-pressed={selectedColor === product.color}
        >
          <span style={{ backgroundColor: product.colorHex }} />
        </button>
      </div>
      <div className="option-block">
        <div className="option-heading">
          <span>Talla</span>
          <span className="option-value">{selectedSize ? `Seleccionada: ${selectedSize}` : "Elige una talla"}</span>
        </div>
        <div className="size-choices">
          {product.sizes.map((size) => (
            <button
              key={size}
              type="button"
              className={`size-choice ${selectedSize === size ? "is-selected" : ""}`}
              onClick={() => setSelectedSize(size)}
              aria-pressed={selectedSize === size}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      <div className={`stock-note ${selectedSize ? "stock-confirmed" : ""}`} aria-live="polite">
        <span className="stock-indicator" />
        {selectedSize ? `Disponible en talla ${selectedSize}` : "Disponibilidad en tienda"}
      </div>
      <p className="sample-note">Los colores y existencias pueden variar.</p>
    </div>
  );
}
