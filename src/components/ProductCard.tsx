import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import type { Product } from '../data/mockData';

interface ProductCardProps {
  product: Product;
  showDescription?: boolean;
}

export default function ProductCard({ product, showDescription = true }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { user } = useAuth();
  const [isAdded, setIsAdded] = useState(false);
  
  const isWishlisted = isInWishlist(product.id);

  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    addToast("Added to cart", "success");
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const success = toggleWishlist(product);
    if (success && !isWishlisted) {
      addToast("Added to wishlist", "success");
    }
  };

  const handleOrderNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      addToast("Please log in or sign up to place an order.", "info");
      return;
    }
    navigate('/checkout', { state: { singleProduct: product } });
  };

  return (
    <div className="group flex flex-col w-full card-hover bg-paper p-[16px] relative h-full">
      <Link to={`/product/${product.id}`} className="block w-full mb-[16px] relative">
        <div className="w-full aspect-[3/4] bg-stone rounded-md overflow-hidden shadow-sm relative">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </Link>
      
      <div className="flex flex-col flex-1 text-left">
        <Link to={`/product/${product.id}`} className="flex flex-col">
          <span className="font-sans font-bold text-[11px] text-carbon uppercase tracking-wide mb-[4px]">{product.brand}</span>
          <span className="font-sans text-[13px] text-carbon truncate font-medium">{product.name}</span>
          {showDescription && (
            <span className="font-sans text-[12px] text-graphite/80 line-clamp-2 mt-[6px] min-h-[36px]">{product.description}</span>
          )}
          <span className="font-sans text-[14px] text-carbon mt-[12px] font-bold mb-[16px]">${product.price}</span>
        </Link>
        
        <div className="mt-auto flex flex-col gap-[8px]">
          <button 
            onClick={handleOrderNow}
            className="w-full py-[8px] text-[10px] font-bold uppercase rounded border border-carbon bg-carbon text-paper hover:bg-carbon/90 transition-colors flex items-center justify-center"
          >
            Order Now
          </button>
          
          <div className="flex gap-[8px]">
            <button 
              onClick={handleAddToCart}
              className={`flex-1 py-[8px] text-[10px] font-bold uppercase rounded border transition-colors flex items-center justify-center gap-[4px] ${
                isAdded 
                  ? 'bg-green-600 text-white border-green-600' 
                  : 'bg-transparent text-carbon border-smoke hover:border-carbon hover:bg-stone'
              }`}
            >
              <AnimatePresence mode="wait">
                {isAdded ? (
                  <motion.div
                    key="added"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-[4px]"
                  >
                    <Check className="w-[12px] h-[12px]" />
                    <span>Added</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="add"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-[4px]"
                  >
                    <ShoppingBag className="w-[12px] h-[12px]" />
                    <span>Add to Bag</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <button 
              onClick={handleWishlistToggle}
              className={`w-[36px] flex items-center justify-center rounded border transition-all duration-300 ${
                isWishlisted 
                  ? 'border-red-500 bg-red-50 text-red-500' 
                  : 'border-smoke text-carbon hover:border-carbon hover:bg-stone'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-[14px] h-[14px] transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : 'scale-100 active:scale-90'}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
