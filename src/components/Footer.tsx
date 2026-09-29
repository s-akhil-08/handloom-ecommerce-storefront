import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, ChevronDown, ArrowRight } from 'lucide-react';
import { fetchApi } from '../api';

const DEFAULT_CATEGORIES = [
  { id: "1", name: "Cotton Slik" },
  { id: "4", name: "Mirror Work Saree" },
  { id: "3", name: "Semi-Gadwal" },
  { id: "2", name: "Silk" }
];

export default function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [categories, setCategories] = useState<any[]>(DEFAULT_CATEGORIES);
  const [loadingCats, setLoadingCats] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setLoadingCats(true);
    fetchApi('/api/categories/')
      .then((data) => {
        if (!isMounted) return;
        const catList = Array.isArray(data) ? data : (data?.results || []);
        if (catList.length > 0) {
          setCategories(catList);
        }
      })
      .catch(() => {
        // Fallback to default categories silently
      })
      .finally(() => {
        if (isMounted) setLoadingCats(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Display top 6 categories in footer for clean vertical balance
  const displayedCategories = categories.slice(0, 6);
  const hasMoreCategories = categories.length > 6;

  return (
    <footer className="bg-stone/50 backdrop-blur-md text-carbon pt-[72px] pb-[48px] w-full mt-[72px] border-t border-smoke">
      {/* <div className="container-custom max-w-[960px] grid grid-cols-1 md:grid-cols-3 gap-[32px] md:gap-[80px] lg:gap-[100px]"> */}
      <div className="container-custom max-w-[1100px] grid grid-cols-1 md:grid-cols-3 gap-[32px] md:gap-[70px] lg:gap-[100px]">

        
        <div>
          <h3 className="font-sans text-[13px] font-bold mb-[24px] uppercase tracking-wider">SURYA TEJA HANDLOOM</h3>
          <p className="font-sans text-[13px] text-graphite mb-[16px] leading-relaxed pr-[16px]">
            Handlooms in your pocket. Shop easily and quickly on our website.
          </p>
        </div>

        <div>
          <h3 className="font-sans text-[13px] font-bold mb-[24px] uppercase tracking-wider">CATEGORIES</h3>
          <div className="flex flex-col gap-[16px] font-sans text-[13px] text-graphite">
            {loadingCats && categories.length === 0 ? (
              <span className="text-graphite/70 animate-pulse">Loading categories...</span>
            ) : categories.length === 0 ? (
              <span>No categories available</span>
            ) : (
              <>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-[12px] md:gap-[16px]">
                  {displayedCategories.map((cat) => (
                    <li key={cat.id}>
                      <Link 
                        to={`/products?category=${cat.id}`} 
                        className="hover:text-carbon hover:translate-x-1 transition-all duration-300 inline-block font-medium truncate max-w-full"
                        title={cat.name}
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/products" 
                  className="mt-[4px] inline-flex items-center gap-[6px] text-[11px] font-bold uppercase tracking-wider text-carbon hover:text-carbon/70 transition-colors group"
                >
                  <span>{hasMoreCategories ? `View All Categories (${categories.length})` : 'Browse All Products'}</span>
                  <ArrowRight className="w-[12px] h-[12px] group-hover:translate-x-1 transition-transform" />
                </Link>
              </>
            )}
          </div>
        </div>

        <div>
          <h3 className="font-sans text-[13px] font-bold mb-[24px] uppercase tracking-wider">CUSTOMER SERVICE</h3>
          <ul className="flex flex-col gap-[16px] font-sans text-[13px] text-graphite">
            <li className="flex flex-col">
              <button 
                onClick={() => setIsContactOpen(!isContactOpen)}
                className="flex items-center gap-[4px] hover:text-carbon transition-colors text-left"
              >
                Contact Us
                <ChevronDown className={`w-[14px] h-[14px] transition-transform duration-300 ${isContactOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isContactOpen && (
                <div className="pt-[16px] pb-[4px] flex flex-col gap-[16px] overflow-hidden transition-all duration-300">
                  <div className="flex flex-col gap-[8px]">
                    <span className="text-[16px] font-bold text-carbon">C. Santhosh Kumar</span>
                    <a href="tel:+919885878551" className="flex items-center gap-[8px] hover:text-carbon transition-colors text-graphite">
                      <Phone className="w-[14px] h-[14px]" />
                      +91 98858 78551
                    </a>
                    <a href="tel:+919381513921" className="flex items-center gap-[8px] hover:text-carbon transition-colors text-graphite">
                      <Phone className="w-[14px] h-[14px]" />
                      +91 93815 13921
                    </a>
                  </div>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=suryatejagadwalsareehouse@gmail.com" target="_blank" rel="noopener noreferrer"
                    className="flex w-full min-w-0 items-start gap-2 text-graphite transition-colors hover:text-carbon">
                    <Mail className="mt-[2px] h-[14px] w-[14px] shrink-0" />
                    <span className="min-w-0 break-all">
                      suryatejagadwalsareehouse@gmail.com
                    </span>
                  </a>
                </div>
              )}
            </li>
            {/* <li><Link to="#" className="hover:text-carbon hover:translate-x-1 transition-all duration-300 inline-block">FAQs</Link></li> */}
          </ul>
        </div>

        {/* <div>
          <h3 className="font-sans text-[13px] font-bold mb-[24px] uppercase tracking-wider">ABOUT SURYA TEJA</h3>
          <ul className="flex flex-col gap-[16px] font-sans text-[13px] text-graphite">
            <li><Link to="/about" className="hover:text-carbon hover:translate-x-1 transition-all duration-300 inline-block">About Us</Link></li>
          </ul>
        </div> */}

      </div>

      <div className="container-custom mt-[48px] md:mt-[72px] pt-[32px] border-t border-smoke flex justify-start">
        <div className="flex flex-col items-start gap-[16px] md:gap-[20px]">
          <span className="text-[11px] font-bold uppercase tracking-widest text-carbon">Follow Us</span>
          <div className="flex gap-[24px] items-center">
            <a href="https://whatsapp.com/channel/0029VbDaNuR3AzNUaSWqye0H" aria-label="WhatsApp" className="text-graphite hover:text-carbon transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/suryatejagadwalsaree?stkn=MTRkOHQxazRzd3Z4cA==" aria-label="Instagram" className="text-graphite hover:text-carbon transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
             <a href="https://youtube.com/@suryatejagadwalsarees?si=hmoOhwrAKJGLCWqC" aria-label="YouTube" className="text-graphite hover:text-carbon transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a> 
            <a href="https://pin.it/11sU7t8HE" aria-label="Pinterest" className="text-graphite hover:text-carbon transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.25 2.65 7.9 6.44 9.31-.09-.79-.17-2.01.04-2.89.19-.79 1.22-5.18 1.22-5.18s-.31-.62-.31-1.54c0-1.44.84-2.52 1.88-2.52.88 0 1.31.66 1.31 1.45 0 .89-.57 2.21-.86 3.44-.24 1.03.52 1.87 1.53 1.87 1.84 0 3.25-1.94 3.25-4.75 0-2.48-1.78-4.22-4.33-4.22-2.95 0-4.68 2.21-4.68 4.5 0 .89.34 1.85.77 2.37.08.1.1.18.07.29-.09.38-.3 1.23-.34 1.41-.05.21-.18.25-.39.15-1.45-.69-2.36-2.85-2.36-4.6 0-3.74 2.71-7.18 7.84-7.18 4.13 0 7.34 2.94 7.34 6.87 0 4.1-2.58 7.39-6.17 7.39-1.2 0-2.33-.62-2.72-1.36l-.74 2.83c-.27 1.03-1 2.33-1.49 3.12A10.01 10.01 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
              </svg>
            </a> 
          </div>
        </div>
      </div>
    </footer>
  );
}
