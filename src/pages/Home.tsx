import { useRef, useEffect, useState, useCallback } from 'react';
import PageTransition from '../components/PageTransition';
import CategoryTile from '../components/CategoryTile';
import NewArrivalCard from '../components/NewArrivalCard';
import { MoveRight } from 'lucide-react';
import { ProductCardSkeleton } from '../components/Skeletons';
import { fetchApi } from '../api';
import { useToast } from '../context/ToastContext';
import type { Product, Category } from '../data/mockData';
import { useHorizontalMouseScroll } from '../hooks/useHorizontalMouseScroll';
import NotFoundPage from './NotFoundPage';

import GadwalWeavingShowcaseSection from '../components/GadwalWeavingShowcaseSection';

export default function Home() {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingNewArrivals, setLoadingNewArrivals] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showErrorPage, setShowErrorPage] = useState(false);
  const [errorStatusCode, setErrorStatusCode] = useState<number | string>(500);
  const { addToast } = useToast();
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const newArrivalsRef = useRef<HTMLDivElement>(null);
  const firstErrorTimeRef = useRef<number | null>(null);
  const retryTimerRef = useRef<any>(null);
  const hasToastedRef = useRef<boolean>(false);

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

  const hasLoadedRef = useRef(false);

  const loadData = useCallback(async (isSilent = false) => {
    if (!isSilent) {
      setLoadingNewArrivals(true);
      setLoadingCategories(true);
    }

    try {
      const [productsData, categoriesData] = await Promise.all([
        fetchApi('/api/products/?isNewArrival=true'),
        fetchApi('/api/categories/')
      ]);

      let fetchedNewArrivals = productsData?.results || productsData || [];
      if (!Array.isArray(fetchedNewArrivals)) fetchedNewArrivals = [];
      
      let list = Array.isArray(categoriesData) ? categoriesData : (categoriesData?.results || []);
      if (!Array.isArray(list)) list = [];

      setNewArrivals(fetchedNewArrivals);
      setCategories(list);
      hasLoadedRef.current = true;
      
      setShowErrorPage(false);
      firstErrorTimeRef.current = null;
      hasToastedRef.current = false;
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
        retryTimerRef.current = null;
      }
    } catch (error: any) {
      // If data is already loaded and this is a background refresh, fail silently and keep current data
      if (isSilent || hasLoadedRef.current) {
        return;
      }

      const message = error?.message || 'Failed to fetch home page data.';
      
      let statusCode: number | string = 500;
      const statusMatch = String(message).match(/API error:\s*(\d+)/i);
      if (statusMatch) {
        statusCode = parseInt(statusMatch[1], 10);
      } else if (String(message).toLowerCase().includes('failed to fetch')) {
        statusCode = 503;
      }

      setErrorStatusCode(statusCode);

      if (!firstErrorTimeRef.current) {
        firstErrorTimeRef.current = Date.now();
      }

      if (!hasToastedRef.current) {
        addToast(`${message}. Retrying silently in background...`, 'error');
        hasToastedRef.current = true;
      }

      const elapsed = Date.now() - firstErrorTimeRef.current;
      if (elapsed >= 15000) {
        setShowErrorPage(true);
        if (retryTimerRef.current) {
          clearTimeout(retryTimerRef.current);
          retryTimerRef.current = null;
        }
      } else {
        if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
        retryTimerRef.current = setTimeout(() => {
          loadData(false);
        }, 3000);
      }
    } finally {
      if (!isSilent) {
        setLoadingNewArrivals(false);
        setLoadingCategories(false);
      }
    }
  }, [addToast]);

  useEffect(() => {
    let isMounted = true;
    loadData(false);

    // Gentle background refresh every 60 seconds
    const pollInterval = setInterval(() => {
      if (isMounted) {
        loadData(true);
      }
    }, 60000);

    return () => {
      isMounted = false;
      clearInterval(pollInterval);
      if (retryTimerRef.current) {
        clearTimeout(retryTimerRef.current);
      }
    };
  }, [loadData]);

  if (showErrorPage && !hasLoadedRef.current) {
    return (
      <NotFoundPage
        statusCode={errorStatusCode}
        onRetry={() => {
          firstErrorTimeRef.current = null;
          hasToastedRef.current = false;
          setShowErrorPage(false);
          loadData(false);
        }}
        title="Server Connection Error"
        description="Unable to load home page content from the backend server. Please check your connection and try again."
      />
    );
  }

  return (
    <PageTransition>
      <main className="w-full">
        {/* Categories Horizontal Scroll */}
        <section className="container-custom py-[32px] md:py-[40px] min-h-[420px] overflow-hidden">
          <div className="flex justify-between items-end mb-[16px] md:mb-[20px]">
            <h2 className="text-[12px] font-bold uppercase tracking-widest text-carbon">Shop by Category</h2>
            {categories.length > 3 && (
              <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite font-bold">
                <span>Scroll to explore</span>
                <MoveRight className="w-[12px] h-[12px]" />
              </div>
            )}
          </div>
          
          {loadingCategories ? (
            <div className="flex overflow-x-auto gap-[24px] scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="w-[80vw] md:w-[320px] lg:w-[400px] shrink-0">
                  <div className="w-full aspect-[3/4] bg-stone/40 animate-pulse rounded-lg border border-smoke" />
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <div className="py-12 text-center text-[13px] text-graphite">
              No categories available.
            </div>
          ) : (
            <>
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
              {categories.length > 1 && (
                <div className="w-full h-[1.1px] bg-smoke mt-[8px] relative overflow-hidden">
                  <div 
                    className="h-full bg-carbon origin-left transition-transform duration-75 ease-out"
                    style={{ transform: `scaleX(${scrollProgress})`, transformOrigin: 'left' }}
                  />
                </div>
              )}
            </>
          )}
        </section>

        {/* New Arrivals Rail */}
        <section className="container-custom py-[32px] md:py-[40px] min-h-[380px] border-t border-smoke overflow-hidden">
          <div className="flex justify-between items-end mb-[16px] md:mb-[20px]">
            <h2 className="text-display">
              New Arrivals
            </h2>
            {newArrivals.length > 4 && (
              <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite font-bold">
                <span>Scroll to explore</span>
                <MoveRight className="w-[12px] h-[12px]" />
              </div>
            )}
          </div>
          {loadingNewArrivals ? (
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
                  <NewArrivalCard product={product} showDescription={true} priority={i === 0} />
                </div>
              ))}
            </div>
          )}
        </section>
        
        {/* Dynamic Gadwal Weaving Showcase Section */}
        <GadwalWeavingShowcaseSection />
      </main>
    </PageTransition>
  );
}
