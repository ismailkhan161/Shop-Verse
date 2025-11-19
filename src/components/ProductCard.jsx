import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAdd }) {
  if (!product) return null;

  return (
    <div className="border rounded-2xl p-4 text-center shadow-md hover:shadow-lg transition bg-white flex flex-col h-full">
      
      {/* Clickable image + title */}
      <Link to={`/product/${product.id}`} className="flex-1 flex flex-col items-center justify-center">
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
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-2 mt-2">
          {product.title}
        </h3>
      </Link>

      {/* Price */}
      <p className="mt-2 text-blue-700 font-bold">${product.price}</p>

      {/* Buttons */}
      <div className="mt-3 flex flex-col gap-2">
        <button
          onClick={() => onAdd && onAdd(product)}
          className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>

        <Link
          to={`/product/${product.id}`}
          className="text-blue-600 hover:underline text-sm"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
