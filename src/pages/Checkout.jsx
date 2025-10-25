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
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border w-full px-3 py-2 rounded"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border w-full px-3 py-2 rounded"
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="border w-full px-3 py-2 rounded"
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="border w-full px-3 py-2 rounded"
        />
        <input
          name="zip"
          placeholder="ZIP"
          value={form.zip}
          onChange={(e) => setForm({ ...form, zip: e.target.value })}
          className="border w-full px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Place Order
        </button>
      </form>

      <div className="border p-4 rounded">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        {cart.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>
              {item.title} x {item.qty}
            </span>
            <span>${(item.qty * item.price).toFixed(2)}</span>
          </div>
        ))}
        <hr className="my-2" />
        <p className="font-bold">Total: ${totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
}
