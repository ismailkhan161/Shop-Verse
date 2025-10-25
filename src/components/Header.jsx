import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="bg-green-100 shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo in green */}
        <Link
          to="/"
          className="font-bold text-xl text-green-600 hover:text-green-700 transition-colors duration-300"
        >
          ShopVerse
        </Link>

        {/* Navigation */}
        <nav className="space-x-4 text-sm">
          <Link to="/">Home</Link>
          <Link to="/cart" className="relative">
            Cart
            <span className="ml-2 inline-block bg-green-600 text-white rounded-full px-2 text-xs">
              {totalItems}
            </span>
          </Link>
          <Link to="/checkout">Checkout</Link>
        </nav>
      </div>
    </header>
  );
}
