import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Check, ShoppingBag } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { user } = useAuth();
  
  const product = mockProducts.find(p => p.id === id);
  const [size, setSize] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [visibleRecs, setVisibleRecs] = useState(4);
  const [isAdded, setIsAdded] = useState(false);
  const recommendationsRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isWishlisted = product ? isInWishlist(product.id) : false;

  if (!product) {
    return (
      <PageTransition>
        <div className="container-custom py-[48px] text-center text-[16px]">Product not found</div>
      </PageTransition>
    );
  }

  const allRecommendations = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id);
  const recommendations = allRecommendations.slice(0, visibleRecs);

  const handleAddToCart = () => {
    if (!size) {
      addToast("Please select a size", "error");
      return;
    }
    addToCart(product);
    addToast("Added to cart", "success");
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleOrderNow = () => {
    if (!user) {
      addToast("Please log in or sign up to place an order.", "info");
      return;
    }
    if (!size) {
      addToast("Please select a size", "error");
      return;
    }
    navigate('/checkout', { state: { singleProduct: { ...product, selectedSize: size } } });
  };

  const handleViewMore = () => {
    setVisibleRecs(prev => prev + 4);
  };

  const scrollToImage = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const maxScroll = scrollWidth - clientWidth;
      const scrollAmount = (maxScroll / (product.images ? product.images.length - 1 : 1)) * index;
      
      container.scrollTo({
        left: scrollAmount,
        behavior: 'smooth'
      });
      setActiveImageIndex(index);
    }
  };

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollPosition = container.scrollLeft;
      const clientWidth = container.clientWidth;
      
      const newIndex = Math.round(scrollPosition / clientWidth);
      if (newIndex !== activeImageIndex) {
        setActiveImageIndex(newIndex);
      }
    }
  };

  return (
    <PageTransition>
      <main className="w-full">
        <div className="container-custom py-[48px]">
          {/* Breadcrumb */}
          <div className="mb-[32px]">
            <button onClick={() => navigate(-1)} className="text-[12px] text-graphite hover:text-carbon transition-colors">
              ← Back
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[64px]">
            {/* Horizontal Swipeable Gallery */}
            <div className="w-full flex flex-col items-center">
              <div 
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="w-full max-w-[380px] aspect-[3/4] bg-stone rounded-xl overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scrollbar-hide"
              >
                <div className="w-full h-full shrink-0 snap-center">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - View 1`} 
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images?.slice(1).map((img, idx) => (
                  <div key={idx} className="w-full h-full shrink-0 snap-center">
                    <img 
                      src={img} 
                      alt={`${product.name} - View ${idx + 2}`} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              
              {/* Pagination Dots */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-[12px] mt-[16px]">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToImage(index)}
                      className={`h-[8px] rounded-full transition-all duration-300 ${activeImageIndex === index ? 'w-[24px] bg-carbon' : 'w-[8px] bg-graphite/40 hover:bg-graphite/70'}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="w-full lg:w-[45%] flex flex-col pt-[16px] lg:pt-[32px]"
            >
              <h1 className="font-sans font-bold text-[24px] uppercase tracking-tight mb-[8px]">
                {product.brand}
              </h1>
              <p className="font-sans text-[14px] text-graphite mb-[16px]">{product.name}</p>
              <p className="font-sans text-[20px] text-carbon font-semibold mb-[32px]">${product.price}</p>

              <div className="mb-[32px] border-y border-smoke py-[24px]">
                <div className="flex justify-between items-center mb-[16px]">
                  <span className="text-[12px] font-bold">Select Size</span>
                  <button className="text-[11px] text-graphite hover:text-carbon underline transition-colors">Size guide</button>
                </div>
                <div className="flex flex-wrap gap-[8px]">
                  {['XS', 'S', 'M', 'L', 'XL'].map(s => (
                    <button 
                      key={s}
                      onClick={() => setSize(s)}
                      className={`w-[48px] py-[8px] rounded text-[11px] border transition-all duration-200 ${size === s ? 'border-carbon bg-carbon text-paper shadow-sm scale-105' : 'border-smoke text-carbon hover:border-carbon hover:shadow-sm'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-[12px] mb-[32px]">
                <button 
                  onClick={handleOrderNow}
                  disabled={!size}
                  className="btn-primary w-full disabled:opacity-50"
                  style={{ minWidth: 0, padding: '12px 16px' }}
                >
                  Order Now
                </button>
                
                <div className="flex gap-[12px]">
                  <button 
                    onClick={handleAddToCart}
                    disabled={!size}
                    className={`flex-1 transition-colors border font-bold text-[11px] uppercase tracking-wider rounded disabled:opacity-50 flex items-center justify-center gap-[6px] ${
                      isAdded 
                        ? 'bg-green-600 text-white border-green-600' 
                        : 'bg-transparent text-carbon border-smoke hover:border-carbon hover:bg-stone'
                    }`}
                    style={{ minWidth: 0, padding: '12px 16px' }}
                  >
                    <AnimatePresence mode="wait">
                      {isAdded ? (
                        <motion.div
                          key="added"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center justify-center gap-[6px]"
                        >
                          <Check className="w-[14px] h-[14px]" />
                          <span>Added</span>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="add"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center justify-center gap-[6px]"
                        >
                          <ShoppingBag className="w-[14px] h-[14px]" />
                          <span>Add to Bag</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                    <button 
                      onClick={() => {
                        if (product) {
                          const success = toggleWishlist(product);
                          if (success && !isWishlisted) {
                            addToast("Added to wishlist", "success");
                          }
                        }
                      }}
                      className={`w-[48px] flex items-center justify-center rounded border transition-all duration-300 ${isWishlisted ? 'border-red-500 bg-red-50 text-red-500' : 'border-smoke text-carbon hover:border-carbon hover:bg-stone'}`}
                      aria-label="Add to wishlist"
                    >
                    <Heart className={`w-[20px] h-[20px] transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : 'scale-100 active:scale-90'}`} />
                  </button>
                </div>
              </div>

              <div className="mt-[8px]">
                <h3 className="text-[11px] font-bold uppercase mb-[12px]">Product Details</h3>
                <p className="text-[12px] text-graphite leading-relaxed">
                  {product.description}
                </p>
              </div>
            </motion.div>

          </div>

          {/* Recommendations */}
          {allRecommendations.length > 0 && (
            <div className="pt-[48px] border-t border-smoke mt-[48px]" ref={recommendationsRef}>
              <h2 className="text-display !my-[32px] !text-left text-[24px]">You May Also Like</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
                <AnimatePresence>
                  {recommendations.map((recProduct, i) => (
                    <motion.div
                      key={recProduct.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
                    >
                      <ProductCard product={recProduct} showDescription={true} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="mt-[48px] flex justify-center items-center gap-[16px]">
                {visibleRecs < allRecommendations.length && (
                  <button 
                    onClick={handleViewMore}
                    className="px-[24px] py-[10px] border border-carbon text-carbon rounded text-[11px] hover:bg-stone transition-colors font-semibold uppercase tracking-wider"
                  >
                    View More
                  </button>
                )}
                <button 
                  onClick={() => navigate('/')}
                  className="px-[24px] py-[10px] bg-carbon text-paper border border-carbon rounded text-[11px] hover:bg-carbon/90 transition-colors font-semibold uppercase tracking-wider shadow-sm"
                >
                  View All
                </button>
              </div>

            </div>
          )}

        </div>
      </main>
    </PageTransition>
  );
}
