import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-blue-50 text-blue-800 py-10 mt-10 border-t border-blue-200">
      <div className="container mx-auto px-4 grid md:grid-cols-4 gap-6 items-start">
        
        {/* Brand Info */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-blue-600">ShopVerse</h3>
          <p className="text-sm text-blue-700">
            Your one-stop shop for quality products.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col space-y-2">
          <h4 className="font-semibold text-blue-600 mb-2">Quick Links</h4>
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
          <Link to="/about" className="hover:text-blue-500 transition">About</Link>
          <Link to="/contact" className="hover:text-blue-500 transition">Contact</Link>
          <Link to="/privacy-policy" className="hover:text-blue-500 transition">Privacy Policy</Link>
        </div>

        {/* Categories */}
        <div className="flex flex-col space-y-2">
          <h4 className="font-semibold text-blue-600 mb-2">Categories</h4>
          <Link to="/category/electronics" className="hover:text-blue-500 transition">Electronics</Link>
          <Link to="/category/jewelery" className="hover:text-blue-500 transition">Jewelery</Link>
          <Link to="/category/men-clothing" className="hover:text-blue-500 transition">Men's Clothing</Link>
          <Link to="/category/women-clothing" className="hover:text-blue-500 transition">Women's Clothing</Link>
        </div>

        {/* Support */}
        <div className="flex flex-col space-y-2">
          <h4 className="font-semibold text-blue-600 mb-2">Support</h4>
          <Link to="/faq" className="hover:text-blue-500 transition">FAQ</Link>
          <Link to="/shipping" className="hover:text-blue-500 transition">Shipping</Link>
          <Link to="/returns" className="hover:text-blue-500 transition">Returns</Link>
          <Link to="/terms" className="hover:text-blue-500 transition">Terms & Conditions</Link>
        </div>

      </div>

      {/* Bottom line */}
      <div className="mt-8 border-t border-blue-200 pt-4 text-center text-sm text-blue-600">
        © {new Date().getFullYear()} ShopVerse. Made with ❤️ by ShopVerse Team
      </div>
    </footer>
  );
}
