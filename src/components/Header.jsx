import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useSearch } from "../context/SearchContext";
import { HiMenu, HiX } from "react-icons/hi";

export default function Header() {
  const { totalItems } = useCart();
  const { search, setSearch } = useSearch();
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Simulated login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    console.log("Searching for:", search);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("Logged out successfully");
    navigate("/");
  };

  return (
    <header className="bg-blue-50 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
            alt="logo"
            className="w-10 h-10"
          />
          <h1 className="text-2xl font-bold text-blue-600">ShopVerse</h1>
        </Link>

        {/* Hamburger Menu (Mobile) */}
        <button
          className="md:hidden text-2xl text-blue-600"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* Nav + Search */}
        <div className={`flex-col md:flex-row md:flex md:items-center w-full md:w-auto gap-4 md:gap-8 absolute md:static top-full left-0 md:top-auto md:left-auto bg-blue-50 md:bg-transparent shadow md:shadow-none p-4 md:p-0 transition-all duration-300 ${menuOpen ? "flex" : "hidden md:flex"}`}>

          {/* Search */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full border border-blue-200 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-300"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition w-full md:w-auto"
            >
              Search
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 text-blue-700 font-medium mt-2 md:mt-0">
            <Link to="/" className="hover:text-blue-500 transition">Home</Link>
            <Link to="/cart" className="relative hover:text-blue-500 transition">
              Cart
              <span className="ml-1 bg-blue-600 text-white rounded-full px-2 py-0.5 text-xs absolute -right-4 -top-2">
                {totalItems}
              </span>
            </Link>
            <Link to="/checkout" className="hover:text-blue-500 transition">Checkout</Link>

            {/* Conditional Login / Profile */}
            {!isLoggedIn ? (
              <>
                <Link to="/login" className="hover:text-blue-500 transition">Login</Link>
                <Link to="/signup" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition text-sm">Sign Up</Link>
              </>
            ) : (
              <>
                <Link to="/profile" className="hover:text-blue-500 transition">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition text-sm"
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
