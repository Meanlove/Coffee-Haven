import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import Swal from "sweetalert2";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  // Navigation links
  const navLinks = [
    { to: "/", label: "ទំព័រដើម" },
    { to: "/menu", label: "មឺនុយ" },
    { to: "/about", label: "អំពីយើង" },
    { to: "/contact", label: "ទំនាក់ទំនង" },
  ];

  // Check authentication and cart on component mount
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      setIsLoggedIn(true);
    }
    updateCartCount();
  }, []);

  // Listen for cart updates
  useEffect(() => {
    const handleCartUpdate = () => {
      updateCartCount();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    return () => window.removeEventListener("cartUpdated", handleCartUpdate);
  }, []);

  // Update cart count
  const updateCartCount = () => {
    const savedCart = localStorage.getItem("cart");
    const count = savedCart
      ? JSON.parse(savedCart).reduce((sum, item) => sum + item.quantity, 0)
      : 0;
    setCartItemsCount(count);
  };

  // Handle login with SweetAlert
  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      password: formData.get("password"),
      profilePicture: user?.profilePicture || null,
    };

    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem("user", JSON.stringify(userData));

    Swal.fire({
      title: "ជោគជ័យ!",
      text: "អ្នកបានចូលគណនីដោយជោគជ័យ",
      icon: "success",
      draggable: true,
      confirmButtonText: "យល់ព្រម",
      background: "#fefce8",
      color: "#92400e",
      confirmButtonColor: "#d97706",
    });

    closeModal();
    setIsMobileMenuOpen(false);
  };

  // Handle register with SweetAlert
  const handleRegister = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      Swal.fire({
        title: "កំហុស!",
        text: "លេខសំងាត់មិនត្រូវគ្នា!",
        icon: "error",
        draggable: true,
        confirmButtonText: "យល់ព្រម",
        background: "#fefce8",
        color: "#92400e",
        confirmButtonColor: "#d97706",
      });
      return;
    }

    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      password: password,
      profilePicture: null,
    };

    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem("user", JSON.stringify(userData));

    Swal.fire({
      title: "ជោគជ័យ!",
      text: "អ្នកបានបង្កើតគណនីដោយជោគជ័យ",
      icon: "success",
      draggable: true,
      confirmButtonText: "យល់ព្រម",
      background: "#fefce8",
      color: "#92400e",
      confirmButtonColor: "#d97706",
    });

    closeModal();
    setIsMobileMenuOpen(false);
  };

  // Handle forgot password with SweetAlert
  const handleForgotPassword = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");

    Swal.fire({
      title: "ជោគជ័យ!",
      text: `តំណកំណត់លេខសំងាត់ថ្មីត្រូវបានផ្ញើទៅ: ${email}`,
      icon: "success",
      draggable: true,
      confirmButtonText: "យល់ព្រម",
      background: "#fefce8",
      color: "#92400e",
      confirmButtonColor: "#d97706",
    });

    setShowForgotPassword(false);
  };

  // Handle logout with SweetAlert
  const handleLogout = () => {
    Swal.fire({
      title: "តើអ្នកពិតជាចង់ចាកចេញមែនទេ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ចាកចេញ",
      cancelButtonText: "បោះបង់",
      draggable: true,
      background: "#fefce8",
      color: "#92400e",
      confirmButtonColor: "#d97706",
      cancelButtonColor: "#6b7280",
    }).then((result) => {
      if (result.isConfirmed) {
        setIsLoggedIn(false);
        setUser(null);
        localStorage.removeItem("user");
        setShowProfileDropdown(false);
        setIsMobileMenuOpen(false);

        Swal.fire({
          title: "ចាកចេញដោយជោគជ័យ!",
          text: "អ្នកបានចាកចេញពីគណនីរបស់អ្នក",
          icon: "success",
          draggable: true,
          confirmButtonText: "យល់ព្រម",
          background: "#fefce8",
          color: "#92400e",
          confirmButtonColor: "#d97706",
        });
      }
    });
  };

  // Close modal
  const closeModal = () => {
    setShowLoginModal(false);
    setIsRegisterMode(false);
    setShowForgotPassword(false);
  };

  // Reset modal states
  const resetModalStates = () => {
    setIsRegisterMode(false);
    setShowForgotPassword(false);
  };

  // Handle profile picture change
  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const updatedUser = { ...user, profilePicture: e.target.result };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

        Swal.fire({
          title: "ជោគជ័យ!",
          text: "រូបភាពប្រវត្តិរូបត្រូវបានផ្លាស់ប្តូរ",
          icon: "success",
          draggable: true,
          confirmButtonText: "យល់ព្រម",
          background: "#fefce8",
          color: "#92400e",
          confirmButtonColor: "#d97706",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger file input
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle navigation
  const handleNavigation = (path) => {
    setShowProfileDropdown(false);
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.mobile-menu-button')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        style={{ fontFamily: "Metal, cursive" }}
        className="bg-amber-900 fixed top-0 left-0 right-0 z-50 shadow-xl border-b-4 border-amber-700"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo Section */}
            <div className="flex items-center space-x-3 md:space-x-4">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src="https://i.pinimg.com/736x/f8/40/38/f84038a011ac094001b82a371e7c0ff2.jpg"
                    alt="Coffee Haven Logo"
                    className="h-10 w-10 md:h-14 md:w-14 rounded-full object-cover border-2 md:border-4 border-amber-200 shadow-lg hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              <div className="text-white">
                <h1 className="font-bold text-lg md:text-2xl">
                  <span className="text-amber-300">Coffee</span>
                  <span className="text-amber-100">Haven</span>
                </h1>
                <p className="text-amber-200 text-xs hidden sm:block">PREMIUM ROASTS</p>
              </div>
            </div>

            {/* Desktop Navigation Links - Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-1 bg-amber-800 bg-opacity-50 rounded-xl p-1 border border-amber-700">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 lg:px-6 py-2 lg:py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "text-amber-900 bg-amber-200 shadow-lg scale-105"
                        : "text-amber-100 hover:text-amber-900 hover:bg-amber-300"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions Section */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Cart Icon */}
              <NavLink
                to="/cart"
                className="text-amber-100 hover:text-amber-300 transition-colors duration-200 p-2 rounded-full hover:bg-amber-800 relative"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-amber-400 text-amber-900 text-xs rounded-full flex items-center justify-center font-bold">
                    {cartItemsCount > 99 ? "99+" : cartItemsCount}
                  </span>
                )}
              </NavLink>

              {/* User Section */}
              {isLoggedIn ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                    className="flex items-center space-x-2 bg-amber-700 hover:bg-amber-600 text-amber-100 font-bold px-3 py-2 rounded-full text-sm transition-all duration-300 hover:scale-105"
                  >
                    <div className="w-6 h-6 md:w-8 md:h-8 bg-amber-500 rounded-full flex items-center justify-center text-white overflow-hidden text-xs md:text-sm">
                      {user?.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        user?.name?.charAt(0) || "U"
                      )}
                    </div>
                    <span className="hidden lg:inline">{user?.name || "User"}</span>
                  </button>

                  {/* Profile Dropdown */}
                  {showProfileDropdown && (
                    <div className="absolute right-0 mt-2 w-48 md:w-56 bg-white rounded-lg shadow-xl border border-amber-200 py-2 z-50">
                      {/* User Info */}
                      <div className="px-3 md:px-4 py-2 md:py-3 border-b border-amber-100">
                        <div className="flex items-center space-x-2 md:space-x-3">
                          <div className="relative">
                            <div className="w-8 h-8 md:w-12 md:h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold overflow-hidden text-sm md:text-base">
                              {user?.profilePicture ? (
                                <img
                                  src={user.profilePicture}
                                  alt="Profile"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                user?.name?.charAt(0) || "U"
                              )}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-amber-900 truncate">
                              {user?.name}
                            </p>
                            <p className="text-xs text-amber-600 truncate">
                              {user?.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Dropdown Menu Items */}
                      <button
                        onClick={() => handleNavigation("/profile")}
                        className="w-full text-left px-3 md:px-4 py-2 text-sm text-amber-700 hover:bg-amber-50 transition-colors flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span>My Profile</span>
                      </button>

                      <button
                        onClick={() => handleNavigation("/order-history")}
                        className="w-full text-left px-3 md:px-4 py-2 text-sm text-amber-700 hover:bg-amber-50 transition-colors flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span>Order History</span>
                      </button>

                      <div className="border-t border-amber-100 my-1"></div>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 md:px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // Login Button
                <button
                  onClick={() => {
                    setShowLoginModal(true);
                    resetModalStates();
                  }}
                  className="bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-2 md:px-6 md:py-3 rounded-full text-sm transition-all duration-300 hover:scale-105"
                >
                  Sign in
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center space-x-2">
              {/* Cart Icon for Mobile */}
              <NavLink
                to="/cart"
                className="text-amber-100 hover:text-amber-300 transition-colors duration-200 p-2 rounded-full hover:bg-amber-800 relative"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-amber-400 text-amber-900 text-xs rounded-full flex items-center justify-center font-bold">
                    {cartItemsCount > 9 ? "9+" : cartItemsCount}
                  </span>
                )}
              </NavLink>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="mobile-menu-button text-amber-100 hover:text-amber-300 p-2 rounded-lg hover:bg-amber-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu md:hidden bg-amber-800 border-t border-amber-700 shadow-lg">
            <div className="px-4 py-2 space-y-1">
              {/* Mobile Navigation Links */}
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-base font-semibold transition-all duration-300 ${
                      isActive
                        ? "text-amber-900 bg-amber-200 shadow-lg"
                        : "text-amber-100 hover:text-amber-900 hover:bg-amber-300"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {/* Mobile User Section */}
              <div className="border-t border-amber-700 pt-2 mt-2">
                {isLoggedIn ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 px-4 py-3">
                      <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white overflow-hidden">
                        {user?.profilePicture ? (
                          <img
                            src={user.profilePicture}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          user?.name?.charAt(0) || "U"
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-amber-100 font-semibold">{user?.name}</p>
                        <p className="text-amber-200 text-sm">{user?.email}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleNavigation("/profile")}
                      className="w-full text-left px-4 py-3 text-amber-100 hover:bg-amber-700 rounded-lg transition-colors flex items-center space-x-3"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span>My Profile</span>
                    </button>

                    <button
                      onClick={() => handleNavigation("/order-history")}
                      className="w-full text-left px-4 py-3 text-amber-100 hover:bg-amber-700 rounded-lg transition-colors flex items-center space-x-3"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>Order History</span>
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-red-300 hover:bg-red-900 rounded-lg transition-colors flex items-center space-x-3"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setShowLoginModal(true);
                      resetModalStates();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold px-4 py-3 rounded-lg text-base transition-all duration-300 text-center"
                  >
                    Sign in
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Login Modal with Responsive Improvements */}
{showLoginModal && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto border border-slate-200">
      {/* Modal Header */}
      <div className="text-center mb-4 sm:mb-6">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {showForgotPassword ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            ) : isRegisterMode ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            )}
          </svg>
        </div>
        <h2 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {showForgotPassword
            ? "Reset Password"
            : isRegisterMode
            ? "Create Account"
            : "Welcome Back"}
        </h2>
        <p className="text-slate-600 mt-1 text-xs sm:text-sm">
          {showForgotPassword
            ? "Enter your email to reset your password"
            : isRegisterMode
            ? "Create your account to start ordering"
            : "Sign in to your account to continue"}
        </p>
      </div>

      {/* Forgot Password Form */}
      {showForgotPassword ? (
        <form onSubmit={handleForgotPassword} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              placeholder="Enter your email address"
            />
          </div>

          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForgotPassword(false)}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 sm:py-3 px-3 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-2 sm:py-3 px-3 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Send Reset Link
            </button>
          </div>
        </form>
      ) : (
        /* Login/Register Form */
        <form
          onSubmit={isRegisterMode ? handleRegister : handleLogin}
          className="space-y-3 sm:space-y-4"
        >
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 sm:mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              placeholder="Enter your full name"
            />
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 sm:mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone Field for Register */}
          {isRegisterMode && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 sm:mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                placeholder="Enter your phone number"
              />
            </div>
          )}

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1 sm:mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
              placeholder="Enter your password"
            />
          </div>

          {/* Confirm Password Field (Register only) */}
          {isRegisterMode && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1 sm:mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                required
                className="w-full px-3 py-2 sm:py-3 text-sm sm:text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                placeholder="Confirm your password"
              />
            </div>
          )}

          {/* Form Links */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0 pt-1 sm:pt-2">
            {!isRegisterMode && (
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-blue-600 hover:text-blue-700 text-xs sm:text-sm transition-colors font-medium text-left sm:text-center"
              >
                Forgot password?
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsRegisterMode(!isRegisterMode)}
              className="text-purple-600 hover:text-purple-700 text-xs sm:text-sm font-medium transition-colors text-left sm:text-center"
            >
              {isRegisterMode
                ? "Already have an account? Sign in"
                : "Don't have an account? Register"}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 pt-2 sm:pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-2 sm:py-3 px-3 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-2 sm:py-3 px-3 rounded-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              {isRegisterMode ? "Register" : "Sign in"}
            </button>
          </div>
        </form>
      )}

      {/* Close Button for Mobile */}
      <button
        onClick={closeModal}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 text-slate-400 hover:text-slate-600 transition-colors md:hidden"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
)}
    </>
  );
};

export default Navbar;