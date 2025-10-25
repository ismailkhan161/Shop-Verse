import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-green-100 text-green-800 py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold">ShopVerse</h3>
          <p className="text-sm text-green-700">
            Your one-stop shop for quality products.
          </p>
        </div>

        <div className="flex space-x-4 text-sm">
          <Link to="/about" className="hover:text-green-600">
            About
          </Link>
          <Link to="/contact" className="hover:text-green-600">
            Contact
          </Link>
          <Link to="/privacy-policy" className="hover:text-green-600">
            Privacy Policy
          </Link>
        </div>

        <div className="text-sm text-green-700">
          © {new Date().getFullYear()} ShopVerse. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
