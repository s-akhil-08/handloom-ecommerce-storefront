import { useRef, useEffect, useState } from 'react';
import PageTransition from '../components/PageTransition';
import CategoryTile from '../components/CategoryTile';
import ProductCard from '../components/ProductCard';
import { MoveRight } from 'lucide-react';
import { ProductCardSkeleton } from '../components/Skeletons';
import { fetchApi } from '../api';
import { useToast } from '../context/ToastContext';
import type { Product, Category } from '../data/mockData';
import { useHorizontalMouseScroll } from '../hooks/useHorizontalMouseScroll';

import SmoothImage from '../components/SmoothImage';

const INITIAL_CATEGORIES: Category[] = [
  {
    id: "3",
    name: "Cotton Sarre",
    image: "https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/categories/3/81PZqp4VDnL._SY741_.webp"
  },
  {
    id: "1",
    name: "Cotton Slik",
    image: "https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/categories/1/71eWiUOrpZL._SY741_.webp"
  },
  {
    id: "2",
    name: "Modal Silk Saree",
    image: "https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/categories/2/51vVITCOZAL.webp"
  }
];

export default function Home() {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { addToast } = useToast();
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const newArrivalsRef = useRef<HTMLDivElement>(null);

  // Enable mouse wheel (without Shift/Ctrl) and mouse drag scrolling for Categories and New Arrivals rails
  useHorizontalMouseScroll(scrollRef, [categories]);
  useHorizontalMouseScroll(newArrivalsRef, [newArrivals]);

  const handleScroll = () => {
    if (scrollRef.current) {
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
          const maxScroll = scrollWidth - clientWidth;
          setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
        }
      });
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      handleScroll();
    }
  }, [categories]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchApi('/api/products/?isNewArrival=true'),
          fetchApi('/api/categories/')
        ]);
        
        let fetchedNewArrivals = productsData.results || productsData || [];
        if (!Array.isArray(fetchedNewArrivals)) fetchedNewArrivals = [];

        setNewArrivals(fetchedNewArrivals);

        if (Array.isArray(categoriesData) && categoriesData.length > 0) {
          setCategories(categoriesData);
        }
      } catch (error: any) {
        addToast(error.message || 'Failed to fetch home data. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <PageTransition>
      <main className="w-full">
        {/* Categories Horizontal Scroll */}
        <section className="container-custom py-[48px] min-h-[460px] overflow-hidden">
          <div className="flex justify-between items-end mb-[24px]">
            <h2 className="text-[12px] font-bold uppercase tracking-widest text-carbon">Shop by Category</h2>
            <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite font-bold">
              <span>Scroll to explore</span>
              <MoveRight className="w-[12px] h-[12px]" />
            </div>
          </div>
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto gap-[24px] scroll-smooth scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0 cursor-grab active:cursor-grabbing select-none"
          >
            {categories.map((category, i) => (
              <div key={category.id} className="w-[80vw] md:w-[320px] lg:w-[400px] shrink-0">
                <CategoryTile 
                  id={category.id}
                  name={category.name}
                  image={category.image}
                  priority={i < 2}
                />
              </div>
            ))}
          </div>

          {/* Minimalist Scroll Progress Bar */}
          <div className="w-full h-[1px] bg-smoke mt-[8px] relative overflow-hidden">
            <div 
              className="h-full bg-carbon origin-left transition-transform duration-75 ease-out"
              style={{ transform: `scaleX(${scrollProgress})`, transformOrigin: 'left' }}
            />
          </div>
        </section>

        {/* New Arrivals Rail */}
        <section className="container-custom py-[48px] min-h-[420px] border-t border-smoke overflow-hidden">
          <div className="flex justify-between items-end mb-[24px]">
            <h2 className="text-display">
              New Arrivals
            </h2>
            {newArrivals.length > 4 && (
              <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite font-bold mb-[8px]">
                <span>Scroll to explore</span>
                <MoveRight className="w-[12px] h-[12px]" />
              </div>
            )}
          </div>
          {loading ? (
            <div className="flex overflow-x-auto gap-[20px] md:gap-[24px] scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-[260px] sm:w-[280px] md:w-[300px] shrink-0">
                  <ProductCardSkeleton />
                </div>
              ))}
            </div>
          ) : (
            <div 
              ref={newArrivalsRef}
              className="flex overflow-x-auto gap-[20px] md:gap-[24px] scroll-smooth scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0 cursor-grab active:cursor-grabbing select-none"
            >
              {newArrivals.map((product, i) => (
                <div key={product.id} className="w-[260px] sm:w-[280px] md:w-[300px] shrink-0">
                  <ProductCard product={product} showDescription={true} priority={i === 0} />
                </div>
              ))}
            </div>
          )}
        </section>
        
        {/* Editorial Section */}
        <section className="container-custom py-[48px] border-t border-smoke">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] items-center">
              <div className="aspect-[4/3] bg-stone rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                <SmoothImage src="https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/home-Image.webp" alt="Editorial" loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center text-center px-[48px]">
                <h2 className="text-display !my-[24px]">The Art of Gadwal Weaving</h2>
                <p className="text-body text-graphite mb-[24px] max-w-md">
                  Discover our exquisite collection of Gadwal sarees, where traditional craftsmanship meets timeless elegance. Woven with rich heritage and intricate detailing, each saree reflects the beauty of simplicity, tradition, and enduring style.
                </p>
                <a href="/products" className="text-nav uppercase font-bold border-b border-carbon pb-1 hover:border-transparent transition-colors">
                  View The Collection
                </a>
              </div>
           </div>
        </section>
      </main>
    </PageTransition>
  );
}
