// import { useState, useRef, useEffect, useMemo } from 'react';
// import { createPortal } from 'react-dom';
// import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
// import { useParams, useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Heart, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
// import type { Product, ProductVariant } from '../data/mockData';
// import { useWishlist } from '../context/WishlistContext';
// import { useToast } from '../context/ToastContext';
// import { useGuestLimit } from '../context/GuestLimitContext';
// import PageTransition from '../components/PageTransition';
// import ProductCard from '../components/ProductCard';
// import { ProductDetailsSkeleton } from '../components/Skeletons';
// import { fetchApi } from '../api';

// export default function ProductDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { isInWishlist, toggleWishlist } = useWishlist();
//   const { addToast } = useToast();
//   const { incrementViewCount } = useGuestLimit();
  
//   const [product, setProduct] = useState<Product | null>(null);
//   const [recommendations, setRecommendations] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       if (!id) return;
//       setLoading(true);
//       setSelectedVariant(null);
//       try {
//         const prodData = await fetchApi(`/api/products/${id}/`);
//         setProduct(prodData);
//         setActiveImageIndex(0);
//         incrementViewCount();

//         // Fetch recommendations based on category
//         if (prodData.category) {
//           const allProducts = await fetchApi(`/api/products/?category=${prodData.category}`);
//           setRecommendations(allProducts.filter((p: Product) => p.id !== prodData.id).slice(0, 4));
//         }
//       } catch (error: any) {
//         addToast(error.message || 'Error fetching product data. Please try again.', 'error');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [id, incrementViewCount]);

//   const [activeImageIndex, setActiveImageIndex] = useState(0);
//   const [isFullScreen, setIsFullScreen] = useState(false);
//   const [fullScreenIndex, setFullScreenIndex] = useState(0);
//   const [isContacting, setIsContacting] = useState(false);
//   const recommendationsRef = useRef<HTMLDivElement>(null);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   const activeGallery = useMemo(() => {
//     if (selectedVariant) {
//       if (Array.isArray(selectedVariant.images) && selectedVariant.images.length > 0) {
//         return selectedVariant.images;
//       }
//       if (selectedVariant.image) {
//         return [selectedVariant.image];
//       }
//     }
//     const list: string[] = [];
//     if (product?.image) {
//       list.push(product.image);
//     }
//     if (Array.isArray(product?.images)) {
//       product.images.forEach((img: string) => {
//         if (img && !list.includes(img)) {
//           list.push(img);
//         }
//       });
//     }
//     return list.length > 0 ? list : [''];
//   }, [product, selectedVariant]);

//   const orderedVariants = useMemo(() => {
//     if (!Array.isArray(product?.variants)) return [];
    
//     const map = new Map<string, ProductVariant>();
//     product.variants.forEach((v) => {
//       const key = (v.color || '').trim().toLowerCase();
//       if (key && !map.has(key)) {
//         map.set(key, v);
//       } else if (key && v.is_main) {
//         map.set(key, v);
//       }
//     });

//     const list = Array.from(map.values());
//     list.sort((a, b) => (b.is_main ? 1 : 0) - (a.is_main ? 1 : 0));
//     return list;
//   }, [product]);

//   const isMainActive = selectedVariant === null;
//   const allImagesLength = activeGallery.length;

//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (!isFullScreen) return;
//       if (e.key === 'Escape') {
//         setIsFullScreen(false);
//         document.body.style.overflow = 'unset';
//       }
//       if (e.key === 'ArrowRight') setFullScreenIndex(prev => prev === allImagesLength - 1 ? 0 : prev + 1);
//       if (e.key === 'ArrowLeft') setFullScreenIndex(prev => prev === 0 ? allImagesLength - 1 : prev - 1);
//     };
//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [isFullScreen, allImagesLength]);

//   const isWishlisted = product ? isInWishlist(product.id) : false;

//   if (loading) {
//     return (
//       <PageTransition>
//         <ProductDetailsSkeleton />
//       </PageTransition>
//     );
//   }

//   if (!product) {
//     return (
//       <PageTransition>
//         <div className="container-custom py-[48px] text-center text-[16px]">Product not found</div>
//       </PageTransition>
//     );
//   }

//   const handleVariantSelect = (v: ProductVariant) => {
//     if ((v.images && v.images.length > 0) || v.image) {
//       setSelectedVariant(v);
//       setActiveImageIndex(0);
//       if (scrollContainerRef.current) {
//         scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
//       }
//     } else if (v.id && v.id !== product?.id) {
//       navigate(`/product/${v.id}`);
//     }
//   };

//   const handleContactNow = async (e?: React.MouseEvent) => {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     if (isContacting || !product) return;
    
//     setIsContacting(true);
//     try {
//       const response = await fetchApi('/api/products/contact/', {
//         method: 'POST',
//         body: JSON.stringify({ product_id: product.id })
//       });
//       if (response.success && response.whatsapp_url) {
//         window.open(response.whatsapp_url, '_blank');
//       } else {
//         addToast(response.error || "Failed to initiate contact", "error");
//       }
//     } catch (error: any) {
//       addToast(error.message || "Failed to connect to WhatsApp. Please try again.", "error");
//     } finally {
//       setIsContacting(false);
//     }
//   };

//   const scrollToImage = (index: number) => {
//     if (scrollContainerRef.current) {
//       const container = scrollContainerRef.current;
//       const scrollWidth = container.scrollWidth;
//       const clientWidth = container.clientWidth;
//       const maxScroll = scrollWidth - clientWidth;
//       const imagesLength = activeGallery.length;
//       const scrollAmount = (maxScroll / (imagesLength > 1 ? imagesLength - 1 : 1)) * index;
      
//       container.scrollTo({
//         left: scrollAmount,
//         behavior: 'smooth'
//       });
//       setActiveImageIndex(index);
//     }
//   };

//   const handleScroll = () => {
//     if (scrollContainerRef.current) {
//       const container = scrollContainerRef.current;
//       const scrollPosition = container.scrollLeft;
//       const clientWidth = container.clientWidth;
      
//       const newIndex = Math.round(scrollPosition / clientWidth);
//       if (newIndex !== activeImageIndex) {
//         setActiveImageIndex(newIndex);
//       }
//     }
//   };

//   const allImages = activeGallery;

//   const openFullScreen = (index: number) => {
//     setFullScreenIndex(index);
//     setIsFullScreen(true);
//     document.body.style.overflow = 'hidden';
//   };

//   const closeFullScreen = () => {
//     setIsFullScreen(false);
//     document.body.style.overflow = 'unset';
//   };

//   const nextImage = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setFullScreenIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
//   };

//   const prevImage = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setFullScreenIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
//   };

//   const isVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

//   return (
//     <PageTransition>
//       <main className="w-full">
//         <div className="container-custom py-[48px]">
//           {/* Breadcrumb */}
//           <div className="mb-[32px]">
//             <button onClick={() => navigate(-1)} className="text-[12px] text-graphite hover:text-carbon transition-colors">
//               ← Back
//             </button>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[64px]">
//             {/* Gallery Section */}
//             <div className="w-full flex flex-col items-center">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={`gallery-${product.id}-${selectedVariant?.color || 'main'}`}
//                   initial={{ opacity: 0, scale: 0.96 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.96 }}
//                   transition={{ duration: 0.3, ease: "easeOut" }}
//                   className="w-full flex flex-col-reverse md:flex-row gap-[16px] items-center md:items-start justify-center"
//                 >
//                   {/* Vertical (Desktop) / Horizontal (Mobile) Gallery Thumbnails */}
//                   {activeGallery.length > 1 && (
//                     <div className="flex md:flex-col gap-[10px] overflow-x-auto md:overflow-y-auto max-w-full md:max-h-[480px] scrollbar-hide p-[2px]">
//                       {activeGallery.map((mediaUrl, index) => (
//                         <button
//                           key={index}
//                           onClick={() => scrollToImage(index)}
//                           className={`w-[60px] h-[75px] sm:w-[68px] sm:h-[86px] rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-200 ${
//                             activeImageIndex === index 
//                               ? 'border-carbon shadow-md scale-105' 
//                               : 'border-transparent opacity-70 hover:opacity-100 hover:border-smoke'
//                           }`}
//                           aria-label={`Select image ${index + 1}`}
//                         >
//                           {isVideo(mediaUrl) ? (
//                             <video src={mediaUrl} className="w-full h-full object-cover pointer-events-none" />
//                           ) : (
//                             <img src={mediaUrl} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
//                           )}
//                         </button>
//                       ))}
//                     </div>
//                   )}

//                   {/* Main Image Viewport */}
//                   <div className="w-full flex flex-col items-center flex-1 max-w-[380px]">
//                     <div 
//                       ref={scrollContainerRef}
//                       onScroll={handleScroll}
//                       className="w-full aspect-[3/4] bg-stone rounded-xl overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scrollbar-hide shadow-sm"
//                     >
//                       {activeGallery.map((mediaUrl, idx) => (
//                         <div key={idx} className="w-full h-full shrink-0 snap-center relative">
//                           {isVideo(mediaUrl) ? (
//                             <video 
//                               src={mediaUrl}
//                               className="w-full h-full object-cover cursor-pointer"
//                               onClick={() => openFullScreen(idx)}
//                               autoPlay
//                               muted
//                               loop
//                               playsInline
//                             />
//                           ) : (
//                             <img 
//                               src={mediaUrl} 
//                               alt={`${product.name} - View ${idx + 1}`} 
//                               className="w-full h-full object-cover cursor-pointer"
//                               onClick={() => openFullScreen(idx)}
//                             />
//                           )}
//                         </div>
//                       ))}
//                     </div>
                    
//                     {/* Pagination Dots for Mobile */}
//                     {activeGallery.length > 1 && (
//                       <div className="flex md:hidden gap-[12px] mt-[16px]">
//                         {activeGallery.map((_, index) => (
//                           <button
//                             key={index}
//                             onClick={() => scrollToImage(index)}
//                             className={`h-[8px] rounded-full transition-all duration-300 ${activeImageIndex === index ? 'w-[24px] bg-carbon' : 'w-[8px] bg-graphite/40 hover:bg-graphite/70'}`}
//                             aria-label={`Go to slide ${index + 1}`}
//                           />
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
//             </div>

//             {/* Details */}
//             <div className="w-full flex flex-col pt-[16px] lg:pt-[32px]">
//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={`details-${product.id}`}
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: 10 }}
//                   transition={{ duration: 0.3, ease: "easeOut" }}
//                   className="flex flex-col"
//                 >
//                   <div className="mb-[32px]">
//                     <span className="font-sans font-bold text-[11px] text-graphite uppercase tracking-widest mb-[8px] block">
//                       {product.brand}
//                     </span>
//                     <h1 className="font-serif text-[32px] md:text-[40px] text-carbon leading-[1.1] tracking-tight">
//                       {product.name}
//                     </h1>
//                   </div>

//                   {/* Variants Selector */}
//                   {orderedVariants.length > 0 && (
//                     <div className="mb-[32px]">
//                       <div className="flex items-center justify-between mb-[12px]">
//                         <h3 className="text-[11px] font-bold uppercase tracking-widest text-carbon">Colors / Variants</h3>
//                         <button
//                           onClick={() => {
//                             if (!isMainActive) {
//                               setSelectedVariant(null);
//                               setActiveImageIndex(0);
//                             }
//                           }}
//                           disabled={isMainActive}
//                           className={`text-[11px] uppercase tracking-wider transition-colors font-medium ${
//                             isMainActive
//                               ? 'text-graphite/30 cursor-not-allowed no-underline pointer-events-none'
//                               : 'text-graphite hover:text-carbon underline cursor-pointer'
//                           }`}
//                         >
//                           Main Gallery
//                         </button>
//                       </div>
//                       <div className="flex flex-wrap items-center gap-[10px] sm:gap-[12px] pb-[8px] w-full relative">
//                         {orderedVariants.map((v, idx) => {
//                           const isSelected = selectedVariant ? selectedVariant.color === v.color : (v.is_main && isMainActive);
//                           const thumb = v.image || product?.image;
//                           return (
//                             <button
//                               key={v.id || idx}
//                               onClick={() => handleVariantSelect(v)}
//                               className={`flex items-center gap-[8px] px-[12px] py-[6px] rounded-full border transition-all duration-200 shrink-0 ${
//                                 isSelected 
//                                   ? 'border-carbon bg-carbon text-paper shadow-sm font-bold' 
//                                   : 'border-smoke hover:border-carbon bg-white text-graphite hover:text-carbon font-medium'
//                               }`}
//                             >
//                               {thumb && (
//                                 <img 
//                                   src={thumb} 
//                                   alt={v.color} 
//                                   className="w-[22px] h-[22px] rounded-full object-cover border border-paper/40"
//                                 />
//                               )}
//                               <span className="text-[12px] uppercase tracking-wider whitespace-nowrap">
//                                 {v.color}
//                               </span>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex flex-col gap-[12px] mb-[32px] border-t border-smoke pt-[32px]">
//                     <div className="flex gap-[12px]">
//                       <button 
//                         type="button"
//                         onClick={handleContactNow}
//                         disabled={isContacting}
//                         className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-75"
//                         style={{ minWidth: 0, padding: '12px 16px' }}
//                       >
//                         {isContacting ? (
//                           <>
//                             <Loader2 className="w-4 h-4 animate-spin" />
//                             <span>Connecting...</span>
//                           </>
//                         ) : (
//                           'Contact Now'
//                         )}
//                       </button>
//                       <button 
//                         onClick={() => {
//                           if (product) {
//                             const success = toggleWishlist(product);
//                             if (success && !isWishlisted) {
//                               addToast("Added to wishlist", "success");
//                             }
//                           }
//                         }}
//                         className={`w-[48px] flex items-center justify-center rounded border transition-all duration-300 ${isWishlisted ? 'border-red-500 bg-red-50 text-red-500' : 'border-smoke text-carbon hover:border-carbon hover:bg-stone'}`}
//                         aria-label="Add to wishlist"
//                       >
//                         <Heart className={`w-[20px] h-[20px] transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : 'scale-100 active:scale-90'}`} />
//                       </button>
//                     </div>
//                   </div>

//                   <div className="mt-[8px]">
//                     <h3 className="text-[11px] font-bold uppercase mb-[12px]">Product Details</h3>
//                     <p className="text-[12px] text-graphite leading-relaxed">
//                       {product.description}
//                     </p>
//                   </div>
//                 </motion.div>
//               </AnimatePresence>
//             </div>

//           </div>

//           {/* Recommendations */}
//           <div className="pt-[48px] border-t border-smoke mt-[48px]" ref={recommendationsRef}>
//             <h2 className="text-display !my-[32px] !text-left text-[24px]">You May Also Like</h2>
            
//             {recommendations.length === 0 ? (
//               <div className="text-left py-4 text-graphite text-[14px]">No related products available.</div>
//             ) : (
//               <>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
//                   <AnimatePresence>
//                     {recommendations.map((recProduct, i) => (
//                       <motion.div
//                         key={recProduct.id}
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, scale: 0.95 }}
//                         transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
//                       >
//                         <ProductCard product={recProduct} showDescription={true} />
//                       </motion.div>
//                     ))}
//                   </AnimatePresence>
//                 </div>

//                 <div className="mt-[48px] flex justify-center items-center gap-[16px]">
//                   {recommendations.length >= 4 && (
//                     <button 
//                       onClick={() => navigate(`/products?category=${product.category}`)}
//                       className="px-[24px] py-[10px] bg-carbon text-paper border border-carbon rounded text-[11px] hover:bg-carbon/90 transition-colors font-semibold uppercase tracking-wider shadow-sm"
//                     >
//                       View More from this Collection
//                     </button>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>

//         </div>
//       </main>

//       {/* Full Screen Image Viewer Modal */}
//       {typeof document !== 'undefined' && createPortal(
//         <AnimatePresence>
//           {isFullScreen && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               className="fixed inset-0 z-[9999] bg-carbon/95 backdrop-blur-sm flex flex-col items-center justify-center"
//               onClick={closeFullScreen}
//             >
//               {/* Close Button */}
//               <button 
//                 className="absolute top-[24px] right-[24px] z-[10010] p-2 bg-paper/10 hover:bg-paper/20 rounded-full transition-colors text-paper"
//                 onClick={closeFullScreen}
//                 aria-label="Close full screen"
//               >
//                 <X className="w-[24px] h-[24px]" />
//               </button>

//               {/* Navigation Buttons */}
//               {allImages.length > 1 && (
//                 <>
//                   <button 
//                     className="absolute left-[8px] md:left-[48px] top-1/2 -translate-y-1/2 z-[10010] p-2 md:p-3 bg-paper/20 hover:bg-paper/40 rounded-full transition-colors text-paper"
//                     onClick={prevImage}
//                     aria-label="Previous image"
//                   >
//                     <ChevronLeft className="w-[24px] h-[24px] md:w-[32px] md:h-[32px]" />
//                   </button>
//                   <button 
//                     className="absolute right-[8px] md:right-[48px] top-1/2 -translate-y-1/2 z-[10010] p-2 md:p-3 bg-paper/20 hover:bg-paper/40 rounded-full transition-colors text-paper"
//                     onClick={nextImage}
//                     aria-label="Next image"
//                   >
//                     <ChevronRight className="w-[24px] h-[24px] md:w-[32px] md:h-[32px]" />
//                   </button>
//                 </>
//               )}

//               {/* Image Container with Zoom */}
//               <div 
//                 className="w-full h-full flex items-center justify-center p-[16px] md:p-[48px] overflow-hidden relative z-[10000]"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={fullScreenIndex}
//                     initial={{ opacity: 0, scale: 0.95 }}
//                     animate={{ opacity: 1, scale: 1 }}
//                     exit={{ opacity: 0, scale: 0.95 }}
//                     transition={{ duration: 0.2 }}
//                     className="w-full h-full flex items-center justify-center"
//                   >
//                     {isVideo(allImages[fullScreenIndex]) ? (
//                       <video
//                         src={allImages[fullScreenIndex]}
//                         controls
//                         autoPlay
//                         className="max-w-full max-h-full object-contain pointer-events-auto"
//                       />
//                     ) : (
//                       <TransformWrapper
//                         initialScale={1}
//                         minScale={1}
//                         maxScale={4}
//                         centerOnInit
//                       >
//                         <TransformComponent wrapperClass="w-full h-full flex items-center justify-center">
//                           <img
//                             src={allImages[fullScreenIndex]}
//                             alt={`${product.name} - Full Screen View`}
//                             className="max-w-full max-h-full object-contain pointer-events-auto"
//                           />
//                         </TransformComponent>
//                       </TransformWrapper>
//                     )}
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
              
//               {/* Mobile Navigation Dots */}
//               {allImages.length > 1 && (
//                 <div className="absolute bottom-[48px] left-1/2 -translate-x-1/2 flex gap-[8px] z-[10010]">
//                   {allImages.map((_, index) => (
//                     <button
//                       key={index}
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         setFullScreenIndex(index);
//                       }}
//                       className={`h-[8px] rounded-full transition-all duration-300 ${fullScreenIndex === index ? 'w-[24px] bg-paper' : 'w-[8px] bg-paper/50 hover:bg-paper/80'}`}
//                       aria-label={`Go to image ${index + 1}`}
//                     />
//                   ))}
//                 </div>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>,
//         document.body
//       )}
//     </PageTransition>
//   );
// }




import { useState, useRef, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import type { Product, ProductVariant } from '../data/mockData';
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
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      setLoading(true);
      setSelectedVariant(null);
      try {
        const prodData = await fetchApi(`/api/products/${id}/`);
        setProduct(prodData);
        setActiveImageIndex(0);
        incrementViewCount();

        // Fetch recommendations based on category
        if (prodData.category) {
          const allProductsData = await fetchApi(`/api/products/?category=${prodData.category}`);
          const productList = Array.isArray(allProductsData) ? allProductsData : (allProductsData?.results || []);
          setRecommendations(productList.filter((p: Product) => p.id !== prodData.id).slice(0, 4));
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

  const activeGallery = useMemo(() => {
    if (selectedVariant) {
      if (Array.isArray(selectedVariant.images) && selectedVariant.images.length > 0) {
        return selectedVariant.images;
      }
      if (selectedVariant.image) {
        return [selectedVariant.image];
      }
    }
    const list: string[] = [];
    if (product?.image) {
      list.push(product.image);
    }
    if (Array.isArray(product?.images)) {
      product.images.forEach((img: string) => {
        if (img && !list.includes(img)) {
          list.push(img);
        }
      });
    }
    return list.length > 0 ? list : [''];
  }, [product, selectedVariant]);

  const orderedVariants: ProductVariant[] = useMemo(() => {
    return Array.isArray(product?.variants) ? product.variants : [];
  }, [product]);

  useEffect(() => {
    if (orderedVariants.length > 0) {
      setSelectedVariant((prev) => {
        if (!prev) return orderedVariants[0];
        const match = orderedVariants.find(
          (v) => (v.color || '').trim().toLowerCase() === (prev.color || '').trim().toLowerCase()
        );
        return match || orderedVariants[0];
      });
    } else {
      setSelectedVariant(null);
    }
  }, [orderedVariants]);

  const allImagesLength = activeGallery.length;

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

  const handleVariantSelect = (v: ProductVariant) => {
    if ((v.images && v.images.length > 0) || v.image) {
      setSelectedVariant(v);
      setActiveImageIndex(0);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    } else if (v.id && v.id !== product?.id) {
      navigate(`/product/${v.id}`);
    }
  };

  const handleContactNow = async (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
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
      const clientWidth = container.clientWidth;
      container.scrollTo({
        left: clientWidth * index,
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

  const allImages = activeGallery;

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
            {/* Gallery Section */}
            <div className="w-full flex flex-col items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`gallery-${product.id}-${selectedVariant?.color || 'main'}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="w-full flex flex-col-reverse md:flex-row gap-[16px] items-center md:items-start justify-center"
                >
                  {/* Vertical (Desktop) / Horizontal (Mobile) Gallery Thumbnails */}
                  {activeGallery.length > 1 && (
                    <div className="flex md:flex-col gap-[10px] overflow-x-auto md:overflow-y-auto max-w-full md:max-h-[480px] scrollbar-hide p-[2px]">
                      {activeGallery.map((mediaUrl, index) => (
                        <button
                          key={index}
                          onClick={() => scrollToImage(index)}
                          className={`w-[60px] h-[75px] sm:w-[68px] sm:h-[86px] rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-200 ${
                            activeImageIndex === index 
                              ? 'border-carbon shadow-md scale-105' 
                              : 'border-transparent opacity-70 hover:opacity-100 hover:border-smoke'
                          }`}
                          aria-label={`Select image ${index + 1}`}
                        >
                          {isVideo(mediaUrl) ? (
                            <video src={mediaUrl} className="w-full h-full object-cover pointer-events-none" />
                          ) : (
                            <img src={mediaUrl} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Main Image Viewport */}
                  <div className="w-full flex flex-col items-center flex-1 max-w-[380px]">
                    <div 
                      ref={scrollContainerRef}
                      onScroll={handleScroll}
                      className="w-full aspect-[3/4] bg-stone rounded-xl overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scrollbar-hide shadow-sm"
                    >
                      {activeGallery.map((mediaUrl, idx) => (
                        <div key={idx} className="w-full h-full shrink-0 snap-center relative">
                          {isVideo(mediaUrl) ? (
                            <video 
                              src={mediaUrl}
                              className="w-full h-full object-cover cursor-pointer"
                              onClick={() => openFullScreen(idx)}
                              autoPlay
                              muted
                              loop
                              playsInline
                            />
                          ) : (
                            <img 
                              src={mediaUrl} 
                              alt={`${product.name} - View ${idx + 1}`} 
                              className="w-full h-full object-cover cursor-pointer"
                              onClick={() => openFullScreen(idx)}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                    
                    {/* Pagination Dots for Mobile */}
                    {activeGallery.length > 1 && (
                      <div className="flex md:hidden gap-[12px] mt-[16px]">
                        {activeGallery.map((_, index) => (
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
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Details */}
            <div className="w-full flex flex-col pt-[16px] lg:pt-[32px]">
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
                  {orderedVariants.length > 0 && (
                    <div className="mb-[32px]">
                      <div className="flex items-center justify-between mb-[12px]">
                        <h3 className="text-[11px] font-bold uppercase tracking-widest text-carbon">Colors / Variants</h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-[10px] sm:gap-[12px] pb-[8px] w-full relative">
                        {orderedVariants.map((v, idx) => {
                          const isSelected = selectedVariant ? selectedVariant.color === v.color : v.is_main;
                          const thumb = v.image || product?.image;
                          return (
                            <button
                              key={v.id || idx}
                              onClick={() => handleVariantSelect(v)}
                              className={`flex items-center gap-[8px] px-[12px] py-[6px] rounded-full border transition-all duration-200 shrink-0 ${
                                isSelected 
                                  ? 'border-carbon bg-carbon text-paper shadow-sm font-bold' 
                                  : 'border-smoke hover:border-carbon bg-white text-graphite hover:text-carbon font-medium'
                              }`}
                            >
                              {thumb && (
                                <img 
                                  src={thumb} 
                                  alt={v.color} 
                                  className="w-[22px] h-[22px] rounded-full object-cover border border-paper/40"
                                />
                              )}
                              <span className="text-[12px] uppercase tracking-wider whitespace-nowrap">
                                {v.color}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-[12px] mb-[32px] border-t border-smoke pt-[32px]">
                    <div className="flex gap-[12px]">
                      <button 
                        type="button"
                        onClick={handleContactNow}
                        disabled={isContacting}
                        className="flex-1 btn-primary flex items-center justify-center gap-2 disabled:opacity-75"
                        style={{ minWidth: 0, padding: '12px 16px' }}
                      >
                        {isContacting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Connecting...</span>
                          </>
                        ) : (
                          'Contact Now'
                        )}
                      </button>
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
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
