import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty, totalItems, totalPrice } = useCart();

  return (
    <div className="px-6 py-4">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="p-8 text-center border rounded bg-blue-50 text-blue-700">
          Cart is empty.{" "}
          <Link to="/" className="text-blue-600 underline font-semibold">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeFromCart}
                onUpdate={updateQty}
              />
            ))}
          </div>

          {/* Sidebar */}
          <aside className="border p-4 rounded bg-blue-50 shadow-sm">
            <p className="text-blue-800 font-semibold">
              Total items: {totalItems}
            </p>
            <p className="text-blue-800 font-semibold">
              Total price: ${totalPrice.toFixed(2)}
            </p>

            <Link
              to="/checkout"
              className="block bg-blue-600 text-white text-center py-2 rounded mt-3 hover:bg-blue-700 transition"
            >
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
