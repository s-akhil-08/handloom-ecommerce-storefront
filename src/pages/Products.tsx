import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeletons';
import PageTransition from '../components/PageTransition';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchApi } from '../api';
import { useToast } from '../context/ToastContext';
import type { Product, Category } from '../data/mockData';

const ITEMS_PER_PAGE = 12;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const pageParam = searchParams.get('page');
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchApi(`/api/products/${categoryId ? `?category=${categoryId}` : ''}`),
          fetchApi('/api/categories/')
        ]);
        setProducts(productsData.results || productsData || []);
        setCategories(categoriesData);
      } catch (error: any) {
        addToast(error.message || 'Error fetching products. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryId]);

  const category = categories.find(c => c.id === categoryId);
  
  // Pagination logic
  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev);
        newParams.set('page', newPage.toString());
        return newParams;
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Reset to page 1 if category changes
    if (currentPage !== 1 && currentProducts.length === 0 && !loading) {
      handlePageChange(1);
    }
  }, [categoryId, currentProducts.length, currentPage, loading]);

  return (
    <PageTransition>
      <main className="w-full">
        <div className="container-custom py-10 lg:py-16">
          <div className="mb-[24px]">
            <Link to="/" className="text-caption text-graphite hover:text-carbon transition-colors inline-flex items-center gap-[8px]">
              ← Back to Home
            </Link>
          </div>

          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-display !mt-0 !mb-[32px]"
          >
            {category ? `${category.name}'S FASHION` : 'ALL PIECES'}
          </motion.h1>

          {/* Filters/Sort Bar */}
          <div className="flex justify-between items-center py-[16px] border-y border-smoke mb-[32px]">
            <span className="text-[12px] font-medium text-graphite">{products.length} Results</span>
            <div className="flex gap-[24px]">
              <button className="text-[12px] font-medium text-carbon hover:underline decoration-1 underline-offset-4">Filters</button>
              <button className="text-[12px] font-medium text-carbon hover:underline decoration-1 underline-offset-4">Sort</button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] gap-y-[32px]">
              {Array.from({ length: 8 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : currentProducts.length === 0 ? (
            <div className="text-center py-20 text-graphite text-[14px]">
              {categoryId ? "No products available in this category." : "No products found."}
            </div>
          ) : (
            <>
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] gap-y-[32px]">
                {currentProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="flex"
                  >
                    <ProductCard product={product} showDescription={true} />
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-[64px] flex justify-center items-center gap-[16px]">
                  <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-[32px] h-[32px] flex items-center justify-center border border-smoke rounded hover:border-carbon hover:bg-stone disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft className="w-[16px] h-[16px]" />
                  </button>
                  
                  <div className="flex gap-[8px]">
                    {Array.from({ length: totalPages }).map((_, idx) => {
                      const page = idx + 1;
                      return (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`w-[32px] h-[32px] flex items-center justify-center rounded text-[12px] font-medium transition-colors ${
                            currentPage === page
                              ? 'bg-carbon text-paper border border-carbon'
                              : 'border border-transparent text-carbon hover:border-smoke hover:bg-stone'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-[32px] h-[32px] flex items-center justify-center border border-smoke rounded hover:border-carbon hover:bg-stone disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    aria-label="Next Page"
                  >
                    <ChevronRight className="w-[16px] h-[16px]" />
                  </button>
                </div>
              )}
            </>
          )}

        </div>
      </main>
    </PageTransition>
  );
}
