// import { useRef, useEffect, useState } from 'react';
// import { motion, useScroll } from 'framer-motion';
// import PageTransition from '../components/PageTransition';
// import CategoryTile from '../components/CategoryTile';
// import ProductCard from '../components/ProductCard';
// import { MoveRight } from 'lucide-react';
// import { CategoryTileSkeleton, ProductCardSkeleton } from '../components/Skeletons';
// import { fetchApi } from '../api';
// import { useToast } from '../context/ToastContext';
// import type { Product, Category } from '../data/mockData';

// export default function Home() {
//   const [newArrivals, setNewArrivals] = useState<Product[]>([]);
//   const [categories, setCategories] = useState<Category[]>([]);
//   const [loading, setLoading] = useState(true);
//   const { addToast } = useToast();
  
//   const scrollRef = useRef<HTMLDivElement>(null);
  
//   const { scrollXProgress } = useScroll({ 
//     container: scrollRef 
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [productsData, categoriesData] = await Promise.all([
//           fetchApi('/api/products/?isNewArrival=true'),
//           fetchApi('/api/categories/')
//         ]);
        
//         let fetchedNewArrivals = productsData.results || productsData || [];
//         if (!Array.isArray(fetchedNewArrivals)) fetchedNewArrivals = [];
        
//         fetchedNewArrivals = fetchedNewArrivals
//           .sort((a: Product, b: Product) => {
//             if (a.createdAt && b.createdAt) {
//               return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
//             }
//             return 0;
//           })
//           .slice(0, 4);

//         setNewArrivals(fetchedNewArrivals);
//         setCategories(categoriesData);
//       } catch (error: any) {
//         addToast(error.message || 'Failed to fetch home data. Please try again.', 'error');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <PageTransition>
//         <main className="w-full">
//           {/* Categories Skeleton Rail */}
//           <section className="container-custom py-[48px] overflow-hidden">
//             <div className="flex justify-between items-end mb-[24px]">
//               <div className="h-[14px] w-[140px] animate-pulse bg-stone/60 rounded" />
//             </div>
//             <div className="flex overflow-x-auto gap-[24px] pb-[16px] scrollbar-hide">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <CategoryTileSkeleton key={i} />
//               ))}
//             </div>
//           </section>

//           {/* New Arrivals Skeleton Grid */}
//           <section className="container-custom py-[48px] border-t border-smoke">
//             <div className="h-[32px] w-[200px] animate-pulse bg-stone/60 rounded mb-[32px]" />
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] gap-y-[32px]">
//               {Array.from({ length: 4 }).map((_, i) => (
//                 <ProductCardSkeleton key={i} />
//               ))}
//             </div>
//           </section>
//         </main>
//       </PageTransition>
//     );
//   }

//   return (
//     <PageTransition>
//       <main className="w-full">
//         {/* Categories Horizontal Scroll */}
//         <section className="container-custom py-[48px] overflow-hidden">
//           <div className="flex justify-between items-end mb-[24px]">
//             <h2 className="text-[12px] font-bold uppercase tracking-widest text-carbon">Shop by Category</h2>
//             <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite/60 font-semibold">
//               <span>Scroll to explore</span>
//               <MoveRight className="w-[12px] h-[12px]" />
//             </div>
//           </div>
          
//           <div 
//             ref={scrollRef}
//             className="flex overflow-x-auto gap-[24px] snap-x snap-mandatory scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0"
//           >
//             {categories.map((category, i) => (
//               <motion.div 
//                 key={category.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true, margin: "-50px" }}
//                 transition={{ duration: 0.5, delay: i * 0.1 }}
//                 className="w-[80vw] md:w-[320px] lg:w-[400px] shrink-0 snap-center md:snap-start"
//               >
//                 <CategoryTile 
//                   id={category.id}
//                   name={category.name}
//                   image={category.image}
//                 />
//               </motion.div>
//             ))}
//           </div>

//           {/* Minimalist Scroll Progress Bar */}
//           <div className="hidden md:block w-full h-[1px] bg-smoke mt-[8px]">
//             <motion.div 
//               className="h-full bg-carbon origin-left"
//               style={{ scaleX: scrollXProgress }}
//             />
//           </div>
//         </section>

//         {/* New Arrivals Rail */}
//         <section className="container-custom py-[48px] border-t border-smoke">
//           <motion.h2 
//             initial={{ opacity: 0 }}
//             whileInView={{ opacity: 1 }}
//             viewport={{ once: true }}
//             className="text-display"
//           >
//             New Arrivals
//           </motion.h2>
//           <div className="grid grid-cols-1 sm:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] gap-y-[32px]">
//             {newArrivals.map((product, i) => (
//               <motion.div
//                 key={product.id}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: i * 0.1 }}
//               >
//                 <ProductCard product={product} showDescription={true} />
//               </motion.div>
//             ))}
//           </div>
//         </section>
        
//         {/* Editorial Section */}
//         <section className="container-custom py-[48px] border-t border-smoke">
//            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] items-center">
//               <motion.div 
//                 initial={{ opacity: 0, scale: 0.98 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.7 }}
//                 className="aspect-[4/3] bg-stone rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
//               >
//                 <img src="https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/WhatsApp%20Image%202026-09-01%20at%2010.23.13%20PM-1200x900.jpeg" alt="Editorial" className="w-full h-full object-cover" />
//               </motion.div>
//               <motion.div 
//                 initial={{ opacity: 0, x: 20 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.7, delay: 0.2 }}
//                 className="flex flex-col items-center text-center px-[48px]"
//               >
//                 <h2 className="text-display !my-[24px]">The Art of Gadwal Weaving</h2>
//                 <p className="text-body text-graphite mb-[24px] max-w-md">
//                   Discover our exquisite collection of Gadwal sarees, where traditional craftsmanship meets timeless elegance. Woven with rich heritage and intricate detailing, each saree reflects the beauty of simplicity, tradition, and enduring style.
//                 </p>
//                 <a href="/products" className="text-nav uppercase font-bold border-b border-carbon pb-1 hover:border-transparent transition-colors">
//                   Shop the edit
//                 </a>
//               </motion.div>
//            </div>
//         </section>
//       </main>
//     </PageTransition>
//   );
// }



import { useRef, useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import CategoryTile from '../components/CategoryTile';
import ProductCard from '../components/ProductCard';
import { MoveRight } from 'lucide-react';
import { CategoryTileSkeleton, ProductCardSkeleton } from '../components/Skeletons';
import { fetchApi } from '../api';
import { useToast } from '../context/ToastContext';
import type { Product, Category } from '../data/mockData';

export default function Home() {
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { addToast } = useToast();
  
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const maxScroll = scrollWidth - clientWidth;
      setScrollProgress(maxScroll > 0 ? scrollLeft / maxScroll : 0);
    }
  };

  useEffect(() => {
    if (!loading && scrollRef.current) {
      handleScroll();
    }
  }, [loading, categories]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          fetchApi('/api/products/?isNewArrival=true'),
          fetchApi('/api/categories/')
        ]);
        
        let fetchedNewArrivals = productsData.results || productsData || [];
        if (!Array.isArray(fetchedNewArrivals)) fetchedNewArrivals = [];
        
        fetchedNewArrivals = fetchedNewArrivals.sort((a: Product, b: Product) => {
          if (a.createdAt && b.createdAt) {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          }
          return 0;
        });

        setNewArrivals(fetchedNewArrivals);
        setCategories(categoriesData);
      } catch (error: any) {
        addToast(error.message || 'Failed to fetch home data. Please try again.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <PageTransition>
        <main className="w-full">
          {/* Categories Skeleton Rail */}
          <section className="container-custom py-[48px] overflow-hidden">
            <div className="flex justify-between items-end mb-[24px]">
              <div className="h-[14px] w-[140px] animate-pulse bg-stone/60 rounded" />
            </div>
            <div className="flex overflow-x-auto gap-[24px] pb-[16px] scrollbar-hide">
              {Array.from({ length: 4 }).map((_, i) => (
                <CategoryTileSkeleton key={i} />
              ))}
            </div>
          </section>

          {/* New Arrivals Skeleton Grid */}
          <section className="container-custom py-[48px] border-t border-smoke">
            <div className="h-[32px] w-[200px] animate-pulse bg-stone/60 rounded mb-[32px]" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] gap-y-[32px]">
              {Array.from({ length: 4 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          </section>
        </main>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="w-full">
        {/* Categories Horizontal Scroll */}
        <section className="container-custom py-[48px] overflow-hidden">
          <div className="flex justify-between items-end mb-[24px]">
            <h2 className="text-[12px] font-bold uppercase tracking-widest text-carbon">Shop by Category</h2>
            <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite/60 font-semibold">
              <span>Scroll to explore</span>
              <MoveRight className="w-[12px] h-[12px]" />
            </div>
          </div>
          
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto gap-[24px] scroll-smooth scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0"
          >
            {categories.map((category, i) => (
              <motion.div 
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="w-[80vw] md:w-[320px] lg:w-[400px] shrink-0"
              >
                <CategoryTile 
                  id={category.id}
                  name={category.name}
                  image={category.image}
                />
              </motion.div>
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
        <section className="container-custom py-[48px] border-t border-smoke overflow-hidden">
          <div className="flex justify-between items-end mb-[24px]">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-display"
            >
              New Arrivals
            </motion.h2>
            {newArrivals.length > 4 && (
              <div className="hidden md:flex items-center gap-[8px] text-[10px] uppercase tracking-widest text-graphite/60 font-semibold mb-[8px]">
                <span>Scroll to explore</span>
                <MoveRight className="w-[12px] h-[12px]" />
              </div>
            )}
          </div>
          <div className="flex overflow-x-auto gap-[20px] md:gap-[24px] scroll-smooth scrollbar-hide pb-[16px] -mx-[16px] px-[16px] md:-mx-0 md:px-0">
            {newArrivals.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="w-[260px] sm:w-[280px] md:w-[300px] shrink-0"
              >
                <ProductCard product={product} showDescription={true} />
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Editorial Section */}
        <section className="container-custom py-[48px] border-t border-smoke">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="aspect-[4/3] bg-stone rounded-xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)]"
              >
                <img src="https://uytbsuhxcnswyeiybnyd.supabase.co/storage/v1/object/public/product-images/WhatsApp%20Image%202026-09-01%20at%2010.23.13%20PM-1200x900.jpeg" alt="Editorial" className="w-full h-full object-cover" />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex flex-col items-center text-center px-[48px]"
              >
                <h2 className="text-display !my-[24px]">The Art of Gadwal Weaving</h2>
                <p className="text-body text-graphite mb-[24px] max-w-md">
                  Discover our exquisite collection of Gadwal sarees, where traditional craftsmanship meets timeless elegance. Woven with rich heritage and intricate detailing, each saree reflects the beauty of simplicity, tradition, and enduring style.
                </p>
                <a href="/products" className="text-nav uppercase font-bold border-b border-carbon pb-1 hover:border-transparent transition-colors">
                  Shop the edit
                </a>
              </motion.div>
           </div>
        </section>
      </main>
    </PageTransition>
  );
}
