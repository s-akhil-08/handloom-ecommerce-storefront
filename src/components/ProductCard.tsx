import { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { fetchApi } from '../api';
import type { Product } from '../data/mockData';
import SmoothImage from './SmoothImage';

interface ProductCardProps {
  product: Product;
  showDescription?: boolean;
  priority?: boolean;
}

export default function ProductCard({ product, showDescription = true, priority = false }: ProductCardProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  
  const isWishlisted = isInWishlist(product.id);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const imgScrollRef = useRef<HTMLDivElement>(null);

  const cardGallery = useMemo(() => {
    const list: string[] = [];
    if (product.image) list.push(product.image);
    
    if (Array.isArray(product.images)) {
      product.images.forEach(img => {
        if (img && !list.includes(img)) list.push(img);
      });
    }

    if (Array.isArray(product.variants)) {
      product.variants.forEach(v => {
        if (v.image && !list.includes(v.image)) list.push(v.image);
        if (Array.isArray(v.images)) {
          v.images.forEach(img => {
            if (img && !list.includes(img)) list.push(img);
          });
        }
      });
    }

    return list.length > 0 ? list : [product.image || ''];
  }, [product]);

  const handleCardScroll = () => {
    if (imgScrollRef.current) {
      const container = imgScrollRef.current;
      const scrollPosition = container.scrollLeft;
      const clientWidth = container.clientWidth || 1;
      const progress = scrollPosition / clientWidth;
      const newIndex = Math.round(progress);
      if (newIndex !== currentImgIndex) {
        setCurrentImgIndex(newIndex);
      }
    }
  };

  const scrollToCardImg = (index: number) => {
    if (imgScrollRef.current) {
      const container = imgScrollRef.current;
      const clientWidth = container.clientWidth || 1;
      container.scrollTo({
        left: clientWidth * index,
        behavior: 'smooth'
      });
      setCurrentImgIndex(index);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const success = toggleWishlist(product);
    if (success && !isWishlisted) {
      addToast("Added to wishlist", "success");
    }
  };

  const [isContacting, setIsContacting] = useState(false);

  const handleContactNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isContacting) return;
    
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
    } catch (error) {
      console.error("Contact error:", error);
      addToast("Failed to connect to WhatsApp. Please try again.", "error");
    } finally {
      setIsContacting(false);
    }
  };

  const isVideo = (url: string) => /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwiping = useRef<boolean>(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current !== null && touchStartY.current !== null) {
      const diffX = Math.abs(e.touches[0].clientX - touchStartX.current);
      const diffY = Math.abs(e.touches[0].clientY - touchStartY.current);
      if (diffX > 8 && diffX > diffY) {
        isSwiping.current = true;
      }
    }
  };

  const handleImageAreaClick = (e: React.MouseEvent) => {
    if (isSwiping.current) {
      e.preventDefault();
      e.stopPropagation();
      isSwiping.current = false;
    }
  };

  return (
    <div className="group flex flex-col w-full card-hover bg-paper p-[16px] relative h-full">
      <Link 
        to={`/product/${product.id}`} 
        aria-label={product.name} 
        onClick={handleImageAreaClick}
        className="flex flex-col flex-1 mb-[16px] text-left"
      >
        {/* Main Image & Multi-Image Gallery Container */}
        <div className="flex flex-col w-full mb-[12px]">
          <div className="relative w-full aspect-[3/4] bg-stone rounded-md overflow-hidden shadow-sm group/cardimg">
            {/* Scrollable Gallery Track */}
            <div 
              ref={imgScrollRef}
              onScroll={handleCardScroll}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              className="w-full h-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scrollbar-hide select-none"
            >
              {cardGallery.map((imgUrl, idx) => (
                <div key={idx} className="min-w-full w-full max-w-full h-full shrink-0 snap-start snap-always relative overflow-hidden">
                  {isVideo(imgUrl) ? (
                    <video 
                      src={imgUrl} 
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  ) : priority && idx === 0 ? (
                    <img 
                      src={imgUrl} 
                      alt={`${product.name} ${idx + 1}`} 
                      width={300}
                      height={400}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      sizes="(max-width: 640px) 260px, (max-width: 768px) 280px, 300px"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                    />
                  ) : (
                    <SmoothImage 
                      src={imgUrl} 
                      alt={`${product.name} ${idx + 1}`} 
                      width={300}
                      height={400}
                      sizes="(max-width: 640px) 260px, (max-width: 768px) 280px, 300px"
                      decoding="async"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Pinned In-Card Slide Navigation Arrows */}
            {cardGallery.length > 1 && (
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-between px-[6px] opacity-100 md:opacity-0 md:group-hover/cardimg:opacity-100 transition-opacity duration-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const prevIdx = (currentImgIndex - 1 + cardGallery.length) % cardGallery.length;
                    scrollToCardImg(prevIdx);
                  }}
                  className="pointer-events-auto w-[28px] h-[28px] rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer"
                  aria-label="Previous product image"
                >
                  <ChevronLeft className="w-[16px] h-[16px]" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const nextIdx = (currentImgIndex + 1) % cardGallery.length;
                    scrollToCardImg(nextIdx);
                  }}
                  className="pointer-events-auto w-[28px] h-[28px] rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center shadow-md transition-all active:scale-95 cursor-pointer"
                  aria-label="Next product image"
                >
                  <ChevronRight className="w-[16px] h-[16px]" />
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-col flex-1">
          <h3 className="font-serif text-[18px] md:text-[20px] text-carbon leading-tight truncate mb-[4px]">{product.name}</h3>
          <span className="font-sans font-bold text-[10px] text-graphite uppercase tracking-widest mb-[8px]">{product.brand}</span>
          {showDescription && (
            <span className="font-sans text-[12px] text-graphite line-clamp-2 leading-relaxed min-h-[36px]">{product.description}</span>
          )}
        </div>
      </Link>
      
      <div className="mt-auto flex gap-[8px] relative z-10">
        <button 
          type="button"
          onClick={handleContactNow}
          disabled={isContacting}
          className="flex-1 py-[8px] text-[10px] font-bold uppercase rounded border border-carbon bg-carbon text-paper hover:bg-carbon/90 transition-colors flex items-center justify-center gap-1.5 disabled:opacity-75"
        >
          {isContacting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Connecting...</span>
            </>
          ) : (
            'Contact Now'
          )}
        </button>
        
        <button 
          type="button"
          onClick={handleWishlistToggle}
          className={`w-[36px] flex items-center justify-center rounded border transition-all duration-300 ${
            isWishlisted 
              ? 'border-red-500 bg-red-50 text-red-500' 
              : 'border-smoke text-carbon hover:border-carbon hover:bg-stone'
          }`}
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart className={`w-[14px] h-[14px] transition-transform duration-300 ${isWishlisted ? 'fill-current scale-110' : 'scale-100 active:scale-90'}`} />
        </button>
      </div>
    </div>
  );
}
