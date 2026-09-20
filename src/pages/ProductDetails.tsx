import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '../data/mockData';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useGuestLimit } from '../context/GuestLimitContext';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import { ProductDetailsSkeleton } from '../components/Skeletons';
import { fetchApi } from '../api';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const { incrementViewCount } = useGuestLimit();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const prodData = await fetchApi(`/api/products/${id}/`);
        setProduct(prodData);
        setActiveImageIndex(0);
        incrementViewCount();

        // Fetch recommendations based on category
        if (prodData.category) {
          const allProducts = await fetchApi(`/api/products/?category=${prodData.category}`);
          setRecommendations(allProducts.filter((p: Product) => p.id !== prodData.id).slice(0, 4));
        }
      } catch (error: any) {
        addToast(error.message || 'Error fetching product data. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, incrementViewCount]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [fullScreenIndex, setFullScreenIndex] = useState(0);
  const [isContacting, setIsContacting] = useState(false);
  const recommendationsRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const allImagesLength = Array.isArray(product?.images) && product.images.length > 0 ? product.images.length : 1;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullScreen) return;
      if (e.key === 'Escape') {
        setIsFullScreen(false);
        document.body.style.overflow = 'unset';
      }
      if (e.key === 'ArrowRight') setFullScreenIndex(prev => prev === allImagesLength - 1 ? 0 : prev + 1);
      if (e.key === 'ArrowLeft') setFullScreenIndex(prev => prev === 0 ? allImagesLength - 1 : prev - 1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullScreen, allImagesLength]);

  const isWishlisted = product ? isInWishlist(product.id) : false;

  if (loading) {
    return (
      <PageTransition>
        <ProductDetailsSkeleton />
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition>
        <div className="container-custom py-[48px] text-center text-[16px]">Product not found</div>
      </PageTransition>
    );
  }

  const handleVariantSelect = (variantId: string) => {
    navigate(`/product/${variantId}`);
  };

  const handleContactNow = async () => {
    if (isContacting || !product) return;
    
    setIsContacting(true);
    try {
      const response = await fetchApi('/api/products/contact/', {
        method: 'POST',
        body: JSON.stringify({ product_id: product.id })
      });
      if (response.success && response.whatsapp_url) {
        window.open(response.whatsapp_url, '_blank');
      } else {
        addToast(response.error || "Failed to initiate contact", "error");
      }
    } catch (error: any) {
      addToast(error.message || "Failed to connect to WhatsApp. Please try again.", "error");
    } finally {
      setIsContacting(false);
    }
  };

  const scrollToImage = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const maxScroll = scrollWidth - clientWidth;
      const imagesLength = Array.isArray(product.images) ? product.images.length : 1;
      const scrollAmount = (maxScroll / (imagesLength > 1 ? imagesLength - 1 : 1)) * index;
      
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

  const allImages = Array.isArray(product?.images) && product.images.length > 0 ? product.images : [product?.image || ''];

  const openFullScreen = (index: number) => {
    setFullScreenIndex(index);
    setIsFullScreen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeFullScreen = () => {
    setIsFullScreen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFullScreenIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFullScreenIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const isVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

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
              <AnimatePresence mode="wait">
                <motion.div
                  key={`gallery-${product.id}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="w-full flex flex-col items-center"
                >
                  <div 
                    ref={scrollContainerRef}
                    onScroll={handleScroll}
                    className="w-full max-w-[380px] aspect-[3/4] bg-stone rounded-xl overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scrollbar-hide"
                  >
                    <div className="w-full h-full shrink-0 snap-center relative">
                      {isVideo(product.image) ? (
                        <video 
                          src={product.image}
                          className="w-full h-full object-cover cursor-pointer"
                          onClick={() => openFullScreen(0)}
                          autoPlay
                          muted
                          loop
                          playsInline
                        />
                      ) : (
                        <img 
                          src={product.image} 
                          alt={`${product.name} - View 1`} 
                          className="w-full h-full object-cover cursor-pointer"
                          onClick={() => openFullScreen(0)}
                        />
                      )}
                    </div>
                    {(Array.isArray(product.images) ? product.images.slice(1) : []).map((mediaUrl, idx) => (
                      <div key={idx} className="w-full h-full shrink-0 snap-center relative">
                        {isVideo(mediaUrl) ? (
                          <video 
                            src={mediaUrl}
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={() => openFullScreen(idx + 1)}
                            autoPlay
                            muted
                            loop
                            playsInline
                          />
                        ) : (
                          <img 
                            src={mediaUrl} 
                            alt={`${product.name} - View ${idx + 2}`} 
                            className="w-full h-full object-cover cursor-pointer"
                            onClick={() => openFullScreen(idx + 1)}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  
                  {/* Pagination Dots */}
                  {Array.isArray(product.images) && product.images.length > 1 && (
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
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Details */}
            <div className="w-full lg:w-[45%] flex flex-col pt-[16px] lg:pt-[32px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`details-${product.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex flex-col"
                >
                  <div className="mb-[32px]">
                    <span className="font-sans font-bold text-[11px] text-graphite uppercase tracking-widest mb-[8px] block">
                      {product.brand}
                    </span>
                    <h1 className="font-serif text-[32px] md:text-[40px] text-carbon leading-[1.1] tracking-tight">
                      {product.name}
                    </h1>
                  </div>

                  {/* Variants Selector */}
                  {Array.isArray(product.variants) && product.variants.length > 0 && (
                    <div className="mb-[32px]">
                      <h3 className="text-[11px] font-bold uppercase mb-[12px] tracking-widest text-carbon">Colors</h3>
                      <div className="flex overflow-x-auto gap-[24px] pb-[8px] scrollbar-hide w-full max-w-full relative">
                        {product.variants.map((v) => {
                          const isSelected = v.id === product.id;
                          return (
                            <button
                              key={v.id}
                              onClick={() => handleVariantSelect(v.id)}
                              className={`text-[12px] uppercase tracking-wider whitespace-nowrap transition-colors pb-1 relative ${
                                isSelected 
                                  ? 'font-bold text-carbon' 
                                  : 'font-medium text-graphite hover:text-carbon'
                              }`}
                            >
                              {v.color}
                              {isSelected && (
                                <motion.div
                                  layoutId="variantIndicator"
                                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-carbon"
                                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-[12px] mb-[32px] border-t border-smoke pt-[32px]">
                    <div className="flex gap-[12px]">
                      <button 
                        onClick={handleContactNow}
                        className="flex-1 btn-primary"
                        style={{ minWidth: 0, padding: '12px 16px' }}
                      >
                        Contact Now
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
              </AnimatePresence>
            </div>

          </div>

          {/* Recommendations */}
          <div className="pt-[48px] border-t border-smoke mt-[48px]" ref={recommendationsRef}>
            <h2 className="text-display !my-[32px] !text-left text-[24px]">You May Also Like</h2>
            
            {recommendations.length === 0 ? (
              <div className="text-left py-4 text-graphite text-[14px]">No related products available.</div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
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
                  {recommendations.length >= 4 && (
                    <button 
                      onClick={() => navigate(`/products?category=${product.category}`)}
                      className="px-[24px] py-[10px] bg-carbon text-paper border border-carbon rounded text-[11px] hover:bg-carbon/90 transition-colors font-semibold uppercase tracking-wider shadow-sm"
                    >
                      View More from this Collection
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

        </div>
      </main>

      {/* Full Screen Image Viewer Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {isFullScreen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[9999] bg-carbon/95 backdrop-blur-sm flex flex-col items-center justify-center"
              onClick={closeFullScreen}
            >
              {/* Close Button */}
              <button 
                className="absolute top-[24px] right-[24px] z-[10010] p-2 bg-paper/10 hover:bg-paper/20 rounded-full transition-colors text-paper"
                onClick={closeFullScreen}
                aria-label="Close full screen"
              >
                <X className="w-[24px] h-[24px]" />
              </button>

              {/* Navigation Buttons */}
              {allImages.length > 1 && (
                <>
                  <button 
                    className="absolute left-[8px] md:left-[48px] top-1/2 -translate-y-1/2 z-[10010] p-2 md:p-3 bg-paper/20 hover:bg-paper/40 rounded-full transition-colors text-paper"
                    onClick={prevImage}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-[24px] h-[24px] md:w-[32px] md:h-[32px]" />
                  </button>
                  <button 
                    className="absolute right-[8px] md:right-[48px] top-1/2 -translate-y-1/2 z-[10010] p-2 md:p-3 bg-paper/20 hover:bg-paper/40 rounded-full transition-colors text-paper"
                    onClick={nextImage}
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-[24px] h-[24px] md:w-[32px] md:h-[32px]" />
                  </button>
                </>
              )}

              {/* Image Container with Zoom */}
              <div 
                className="w-full h-full flex items-center justify-center p-[16px] md:p-[48px] overflow-hidden relative z-[10000]"
                onClick={(e) => e.stopPropagation()}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={fullScreenIndex}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    {isVideo(allImages[fullScreenIndex]) ? (
                      <video
                        src={allImages[fullScreenIndex]}
                        controls
                        autoPlay
                        className="max-w-full max-h-full object-contain pointer-events-auto"
                      />
                    ) : (
                      <TransformWrapper
                        initialScale={1}
                        minScale={1}
                        maxScale={4}
                        centerOnInit
                      >
                        <TransformComponent wrapperClass="w-full h-full flex items-center justify-center">
                          <img
                            src={allImages[fullScreenIndex]}
                            alt={`${product.name} - Full Screen View`}
                            className="max-w-full max-h-full object-contain pointer-events-auto"
                          />
                        </TransformComponent>
                      </TransformWrapper>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              
              {/* Mobile Navigation Dots */}
              {allImages.length > 1 && (
                <div className="absolute bottom-[48px] left-1/2 -translate-x-1/2 flex gap-[8px] z-[10010]">
                  {allImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setFullScreenIndex(index);
                      }}
                      className={`h-[8px] rounded-full transition-all duration-300 ${fullScreenIndex === index ? 'w-[24px] bg-paper' : 'w-[8px] bg-paper/50 hover:bg-paper/80'}`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </PageTransition>
  );
}
