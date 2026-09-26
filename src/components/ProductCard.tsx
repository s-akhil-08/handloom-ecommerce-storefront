import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Loader2 } from 'lucide-react';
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

  return (
    <div className="group flex flex-col w-full card-hover bg-paper p-[16px] relative h-full">
      <Link to={`/product/${product.id}`} className="block w-full mb-[16px] relative">
        <div className="w-full aspect-[3/4] bg-stone rounded-md overflow-hidden shadow-sm relative">
          {isVideo(product.image) ? (
            <video 
              src={product.image} 
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <SmoothImage 
              src={product.image} 
              alt="" 
              aria-hidden="true"
              width={300}
              height={400}
              decoding="async"
              {...(priority ? { fetchPriority: "high", loading: "eager" } : { loading: "lazy" })}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>
      </Link>
      
      <div className="flex flex-col flex-1 text-left">
        <Link to={`/product/${product.id}`} className="flex flex-col mb-[16px]">
          <h3 className="font-serif text-[18px] md:text-[20px] text-carbon leading-tight truncate mb-[4px]">{product.name}</h3>
          <span className="font-sans font-bold text-[10px] text-graphite uppercase tracking-widest mb-[8px]">{product.brand}</span>
          {showDescription && (
            <span className="font-sans text-[12px] text-graphite line-clamp-2 leading-relaxed min-h-[36px]">{product.description}</span>
          )}
        </Link>
        
        <div className="mt-auto flex gap-[8px]">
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
  );
}
