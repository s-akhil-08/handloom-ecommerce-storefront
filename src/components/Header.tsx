import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Package, MapPin, LogOut, Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { addToast } = useToast();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  
  const totalCartItems = items.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSignOut = () => {
    setIsProfileOpen(false);
    setIsSigningOut(true);
    
    // Simulate slight delay for sign-out animation
    setTimeout(() => {
      logout();
      setIsSigningOut(false);
      navigate('/');
      addToast('Signed out successfully', 'success');
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        {isSigningOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-paper/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-paper p-[40px] rounded-2xl shadow-xl border border-smoke flex flex-col items-center gap-[16px]"
            >
              <div className="w-[48px] h-[48px] rounded-full border-2 border-carbon border-t-transparent animate-spin" />
              <p className="text-[14px] font-bold tracking-widest uppercase text-carbon">Signing Out...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header 
        className={`w-full sticky top-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-paper/90 backdrop-blur-md border-b border-smoke shadow-sm' 
            : 'bg-paper border-b border-transparent'
        }`}
      >
        <div className="container-custom h-[72px] flex items-center justify-between relative">
          
          {/* Left: Hamburger & Category Nav */}
          <div className="flex flex-1 items-center gap-[16px]">
            {/* Hamburger (Mobile) */}
            <button 
              className="md:hidden p-1 -ml-1 text-carbon hover:opacity-70 transition-opacity" 
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <Menu className="w-[20px] h-[20px]" />
            </button>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-[24px] lg:gap-[32px] items-center">
              <Link to="/products?category=pure-silk-gadwal" className="text-[13px] hover:text-graphite transition-colors tracking-wide whitespace-nowrap">Pure Silk Gadwal</Link>
              <Link to="/products?category=semi-silk-gadwal" className="text-[13px] hover:text-graphite transition-colors tracking-wide whitespace-nowrap">Semi-Silk Gadwal</Link>
              <Link to="/products?category=handloom-sarees" className="hidden lg:block text-[13px] hover:text-graphite transition-colors tracking-wide whitespace-nowrap">Handloom Sarees</Link>
            </nav>
          </div>

          {/* Logo - Center */}
        <div className="flex-[2] md:flex-1 flex justify-center h-full items-center">
          <Link to="/" className="flex flex-col items-center justify-center">
            <span className="text-wordmark uppercase tracking-widest text-[18px] md:text-[20px] leading-tight">SURYA TEJA</span>
            <span className="font-serif italic text-[16px] md:text-[18px] text-graphite leading-tight">Handlooms</span>
          </Link>
        </div>

          {/* Right: Utilities */}
          <div className="flex items-center justify-end gap-[16px] md:gap-[24px] flex-1">
            
            {/* Theme Toggle */}
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1 hover:opacity-70 transition-opacity cursor-pointer text-carbon"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px] stroke-[1.5px]" />
              ) : (
                <Moon className="w-[18px] h-[18px] stroke-[1.5px]" />
              )}
            </button>
            
            {/* Search */}
            <div 
              className="flex items-center h-full py-2"
              onMouseEnter={() => setIsSearchOpen(true)}
              onMouseLeave={() => setIsSearchOpen(false)}
            >
              <AnimatePresence>
                {isSearchOpen && (
                  <motion.form
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 180, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    onSubmit={handleSearchSubmit}
                    className="overflow-hidden mr-[8px]"
                  >
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-transparent border-b border-carbon outline-none text-[12px] pb-[2px]"
                      autoFocus
                    />
                  </motion.form>
                )}
              </AnimatePresence>
              <div className="p-1 hover:opacity-70 transition-opacity cursor-pointer" aria-label="Search">
                <Search className="w-[18px] h-[18px] text-carbon stroke-[1.5px]" />
              </div>
            </div>

            {/* Account / Login */}
            {user ? (
              <div 
                className="hidden md:flex relative h-full items-center"
                onMouseEnter={() => setIsProfileOpen(true)}
                onMouseLeave={() => setIsProfileOpen(false)}
              >
                <div className="p-1 hover:opacity-70 transition-opacity cursor-pointer" aria-label="Account">
                  <User className="w-[18px] h-[18px] text-carbon stroke-[1.5px]" />
                </div>
                
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-[56px] right-0 w-[200px] bg-paper shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-smoke rounded-xl overflow-hidden py-[8px]"
                    >
                      <div className="px-[16px] py-[12px] border-b border-smoke mb-[4px]">
                        <p className="text-[12px] text-graphite">Signed in as</p>
                        <p className="text-[13px] font-bold text-carbon truncate">{user.name}</p>
                      </div>
                      
                      <Link to="/profile" state={{ activeTab: 'profile' }} onClick={() => setIsProfileOpen(false)} className="flex items-center gap-[12px] px-[16px] py-[10px] text-[13px] hover:bg-stone/30 transition-colors">
                        <User className="w-[14px] h-[14px]" /> Profile Details
                      </Link>
                      <Link to="/profile" state={{ activeTab: 'orders' }} onClick={() => setIsProfileOpen(false)} className="flex items-center gap-[12px] px-[16px] py-[10px] text-[13px] hover:bg-stone/30 transition-colors">
                        <Package className="w-[14px] h-[14px]" /> Order History
                      </Link>
                      <Link to="/profile" state={{ activeTab: 'addresses' }} onClick={() => setIsProfileOpen(false)} className="flex items-center gap-[12px] px-[16px] py-[10px] text-[13px] hover:bg-stone/30 transition-colors">
                        <MapPin className="w-[14px] h-[14px]" /> Addresses
                      </Link>
                      
                      <div className="h-[1px] bg-smoke my-[4px]" />
                      
                      <button 
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-[12px] px-[16px] py-[10px] text-[13px] text-red-500 hover:bg-red-50 transition-colors text-left"
                      >
                        <LogOut className="w-[14px] h-[14px]" /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex text-[12px] font-bold uppercase tracking-widest hover:text-graphite transition-colors whitespace-nowrap">
                Login / Register
              </Link>
            )}

            {/* Wishlist */}
            <Link to="/wishlist" className="p-1 hover:opacity-70 transition-opacity relative" aria-label="Wishlist">
              <Heart className="w-[18px] h-[18px] text-carbon stroke-[1.5px]" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-[2px] -right-[2px] bg-red-500 text-paper rounded-full w-[14px] h-[14px] flex items-center justify-center text-[9px] font-bold border border-paper">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="p-1 hover:opacity-70 transition-opacity relative" aria-label="Cart">
              <ShoppingBag className="w-[18px] h-[18px] text-carbon stroke-[1.5px]" />
              {totalCartItems > 0 && (
                <span className="absolute -top-[2px] -right-[2px] bg-carbon text-paper rounded-full w-[14px] h-[14px] flex items-center justify-center text-[9px] font-bold border border-paper">
                  {totalCartItems}
                </span>
              )}
            </Link>
          </div>

        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-paper/95 backdrop-blur-md md:hidden flex flex-col"
          >
            <div className="container-custom h-[72px] flex items-center justify-between border-b border-smoke relative">
              <button 
                className="p-1 -ml-1 text-carbon hover:opacity-70 transition-opacity" 
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close Menu"
              >
                <X className="w-[20px] h-[20px]" />
              </button>
              
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
                <span className="text-wordmark uppercase tracking-widest text-[18px] leading-tight">SURYA TEJA</span>
                <span className="font-serif italic text-[16px] text-graphite leading-tight">Handlooms</span>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto py-[24px] px-[24px] flex flex-col gap-[32px]">
              <nav className="flex flex-col gap-[24px]">
                <Link to="/products?category=pure-silk-gadwal" onClick={() => setIsMobileMenuOpen(false)} className="text-[16px] font-bold tracking-wide">Pure Silk Gadwal</Link>
                <Link to="/products?category=semi-silk-gadwal" onClick={() => setIsMobileMenuOpen(false)} className="text-[16px] font-bold tracking-wide">Semi-Silk Gadwal</Link>
                <Link to="/products?category=handloom-sarees" onClick={() => setIsMobileMenuOpen(false)} className="text-[16px] font-bold tracking-wide">Handloom Sarees</Link>
              </nav>
              
              <div className="h-[1px] bg-smoke" />
              
              <div className="flex flex-col gap-[24px]">
                {user ? (
                  <>
                    <div className="flex items-center gap-[12px]">
                      <User className="w-[18px] h-[18px]" />
                      <span className="text-[14px] font-bold">{user.name}</span>
                    </div>
                    <Link to="/profile" state={{ activeTab: 'profile' }} onClick={() => setIsMobileMenuOpen(false)} className="text-[14px] text-graphite hover:text-carbon">Profile Details</Link>
                    <Link to="/profile" state={{ activeTab: 'orders' }} onClick={() => setIsMobileMenuOpen(false)} className="text-[14px] text-graphite hover:text-carbon">Order History</Link>
                    <Link to="/profile" state={{ activeTab: 'addresses' }} onClick={() => setIsMobileMenuOpen(false)} className="text-[14px] text-graphite hover:text-carbon">Addresses</Link>
                    <button 
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleSignOut();
                      }}
                      className="text-[14px] text-red-500 text-left mt-2"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-[16px] font-bold uppercase tracking-widest text-carbon flex items-center gap-2">
                    <User className="w-[18px] h-[18px]" /> Login / Register
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
