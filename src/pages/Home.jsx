import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { motion, AnimatePresence } from "framer-motion"; //  Framer Motion

export default function Home() {
  const [products, setProducts] = useState([]);
  const [price, setPrice] = useState(1000);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(
    (p) =>
      p.price <= price && p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Filters and Search */}
      <div className="mb-4 flex flex-col md:flex-row gap-4 items-center">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="border px-3 py-2 rounded flex-1"
        />
        <div className="w-60">
          <label>Max Price: ${price}</label>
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

      {/* Loading Animation */}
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
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.1 },
            },
          }}
        >
          <AnimatePresence>
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }} // 👈 animate when visible
                viewport={{ once: true, amount: 0.2 }} // only once, when 20% visible
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <ProductCard product={p} onAdd={addToCart} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
