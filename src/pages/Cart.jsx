import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQty, totalItems, totalPrice } = useCart();

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="p-8 text-center border rounded">
          Cart is empty. <Link to="/">Go Shopping</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeFromCart}
                onUpdate={updateQty}
              />
            ))}
          </div>

          <aside className="border p-4 rounded">
            <p>Total items: {totalItems}</p>
            <p>Total price: ${totalPrice.toFixed(2)}</p>
            <Link
              to="/checkout"
              className="block bg-green-600 text-white text-center py-2 rounded mt-3"
            >
              Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

