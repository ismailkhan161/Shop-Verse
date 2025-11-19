import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data));
  }, [id]);

  if (!product) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid md:grid-cols-2 gap-8">
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="h-60 object-contain rounded border p-3 shadow"
        />
      </div>
      <div>
        <h2 className="text-3xl font-bold text-blue-600">{product.title}</h2>
        <p className="mt-3 text-gray-700">{product.description}</p>
        <p className="mt-4 text-2xl font-semibold text-blue-700">${product.price}</p>
        <button
          onClick={() => addToCart(product)}
          className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded font-semibold w-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
