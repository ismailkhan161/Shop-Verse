import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useSearch } from "../context/SearchContext";
import heroImage from "../assets/website.avif";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [price, setPrice] = useState(1000);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { search } = useSearch(); // 🔥 search from global context

  useEffect(() => {
    let mounted = true;
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        if (mounted) setProducts(res.data || []);
      })
      .catch(() => {
        if (mounted) setProducts([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // 🔥 Filter using search from Navbar + price
  const filtered = products.filter(
    (p) =>
      typeof p.price === "number" &&
      p.price <= price &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="relative w-full h-[500px] overflow-hidden border-4 border-white rounded-3xl">
        <img
          src={heroImage}
          alt="Shop Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-90 rounded-3xl"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold text-white mb-4 drop-shadow-lg"
          >
            Discover Your Favorite Products
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-lg md:text-xl text-white opacity-90 mb-6 drop-shadow"
          >
            Shop the latest trends with the best deals just for you.
          </motion.p>
        </div>
      </section>

      {/* Price Filter */}
      <div className="mt-8 mb-4 flex flex-col md:flex-row gap-4 items-center px-6">
        <div className="w-full md:w-1/3">
          <label className="block text-sm mb-1">Max Price: ${price}</label>
          <input
            type="range"
            min="0"
            max="1000"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Products */}
      {loading ? (
        <motion.div
          className="text-center py-10 text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          Loading products...
        </motion.div>
      ) : (
        <motion.div
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-6 pb-10"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.06 },
            },
          }}
        >
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <ProductCard product={p} onAdd={addToCart} />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* If no product matches */}
          {filtered.length === 0 && (
            <p className="text-center col-span-full text-gray-600">
              No products found.
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}
