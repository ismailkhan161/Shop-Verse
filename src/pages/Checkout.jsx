import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address) {
      alert("Please fill all fields");
      return;
    }
    alert("Order placed successfully!");
    clearCart();
    navigate("/");
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 px-6 py-4">
      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-3 bg-blue-50 p-6 rounded shadow-sm">
        <h2 className="text-3xl font-bold text-blue-600 mb-4">Checkout Details</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border w-full px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border w-full px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="border w-full px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="border w-full px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
        />
        <input
          name="zip"
          placeholder="ZIP"
          value={form.zip}
          onChange={(e) => setForm({ ...form, zip: e.target.value })}
          className="border w-full px-3 py-2 rounded focus:ring-2 focus:ring-blue-600"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full font-semibold hover:bg-blue-700 transition"
        >
          Place Order
        </button>
      </form>

      {/* Summary Section */}
      <div className="border p-4 rounded bg-blue-50 shadow-sm">
        <h3 className="font-semibold text-blue-700 mb-4 text-xl">Order Summary</h3>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm text-blue-800">
            <span>
              {item.title} x {item.qty}
            </span>
            <span>${(item.qty * item.price).toFixed(2)}</span>
          </div>
        ))}

        <hr className="my-3 border-blue-300" />

        <p className="font-bold text-blue-900 text-lg">
          Total: ${totalPrice.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
