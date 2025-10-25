import React from "react";

export default function ProductCard({ product, onAdd }) {
  if (!product) return null;

  return (
    <div className="border rounded-2xl p-4 text-center shadow-md hover:shadow-lg transition bg-white flex flex-col h-full">
      <div className="flex-1 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-40 object-contain mb-3"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src =
              "https://via.placeholder.com/200x200?text=No+Image";
          }}
        />
      </div>

      <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mt-2">
        {product.title}
      </h3>

      <p className="mt-2 text-amber-700 font-bold">${product.price}</p>

      <button
        onClick={() => onAdd && onAdd(product)}
        className="mt-3 bg-amber-600 text-white px-4 py-1 rounded-full hover:bg-amber-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
