import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Globe } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';

export const Navigation: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setProfileDropdownOpen(false);
  };

  return (
    <nav className="bg-white border-b border-amber-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">G</span>
            </div>
            <span className="text-xl font-bold text-amber-900">GamiSaviya.lk</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-amber-600 transition">
              {t('home')}
            </Link>
            <Link to="/products" className="text-gray-700 hover:text-amber-600 transition">
              {t('products')}
            </Link>
            <Link to="/become-seller" className="text-gray-700 hover:text-amber-600 transition">
              {t('becomeSeller')}
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-amber-600 transition">
              {t('about')}
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-amber-600 transition">
              {t('contact')}
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-gray-600 hover:text-amber-600 transition"
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-medium">{language === 'en' ? 'සිං' : 'EN'}</span>
            </button>

            {/* Cart Icon (Buyers only) */}
            {isAuthenticated && user?.role === 'buyer' && (
              <Link to="/cart" className="relative text-gray-700 hover:text-amber-600 transition">
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-amber-600 transition"
                >
                  <User className="w-6 h-6" />
                  <span className="hidden md:block">{user?.name}</span>
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    <Link
                      to={
                        user?.role === 'admin'
                          ? '/admin/dashboard'
                          : user?.role === 'seller'
                          ? '/seller/dashboard'
                          : '/buyer/dashboard'
                      }
                      className="block px-4 py-2 text-gray-700 hover:bg-amber-50"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      {t('dashboard')}
                    </Link>
                    <Link
                      to={
                        user?.role === 'admin'
                          ? '/admin/profile'
                          : user?.role === 'seller'
                          ? '/seller/profile'
                          : '/buyer/profile'
                      }
                      className="block px-4 py-2 text-gray-700 hover:bg-amber-50"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      {t('profile')}
                    </Link>
                    {user?.role === 'buyer' && (
                      <Link
                        to="/buyer/orders"
                        className="block px-4 py-2 text-gray-700 hover:bg-amber-50"
                        onClick={() => setProfileDropdownOpen(false)}
                      >
                        {t('myOrders')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      {t('logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-amber-600 border border-amber-600 rounded-lg hover:bg-amber-50 transition"
                >
                  {t('login')}
                </Link>
                <Link
                  to="/register"
                  className="hidden md:block px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
                >
                  {t('register')}
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-amber-200">
            <Link
              to="/"
              className="block py-2 text-gray-700 hover:text-amber-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('home')}
            </Link>
            <Link
              to="/products"
              className="block py-2 text-gray-700 hover:text-amber-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('products')}
            </Link>
            <Link
              to="/become-seller"
              className="block py-2 text-gray-700 hover:text-amber-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('becomeSeller')}
            </Link>
            <Link
              to="/about"
              className="block py-2 text-gray-700 hover:text-amber-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('about')}
            </Link>
            <Link
              to="/contact"
              className="block py-2 text-gray-700 hover:text-amber-600"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('contact')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
