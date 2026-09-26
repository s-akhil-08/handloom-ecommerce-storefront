import { motion } from 'framer-motion';
import { Truck, CreditCard, RefreshCw, Phone, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import SmoothImage from '../components/SmoothImage';

export default function AboutUs() {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <main className="w-full">
        {/* Hero Section */}
        <section className="container-custom py-[48px] md:py-[72px]">
          <div className="mb-[48px]">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
            >
              <ArrowLeft className="w-[14px] h-[14px]" />
              BACK TO HOME
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px] items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-[32px] max-w-[540px]"
            >
              <div className="flex flex-col gap-[16px]">
                <span className="text-[11px] font-bold uppercase tracking-widest text-graphite">Our Heritage</span>
                <h1 className="font-serif text-[48px] md:text-[64px] leading-[1.1] tracking-tight text-carbon">
                  Rooted In Heritage, Styled For Today.
                </h1>
              </div>
              <p className="text-[15px] text-graphite leading-relaxed">
                Founded with a vision to celebrate timeless beauty, what began as a small dream has grown into a trusted destination for those who value authenticity and elegance. We believe style is not just what you wear - it is tradition, culture, and craftsmanship woven together. Our collections bring you the finest materials and contemporary designs that perfectly blend heritage with modern aesthetics.
              </p>
              <div>
                <Link to="/products" className="btn-primary inline-block py-[16px] px-[32px]">
                  Explore Collections
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full aspect-[4/5] bg-stone rounded-2xl overflow-hidden relative"
            >
              <SmoothImage 
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
                alt="Heritage style clothing" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </section>

        {/* Story & Offer Cards */}
        <section className="container-custom pb-[120px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-stone/30 p-[48px] md:p-[64px] rounded-2xl border border-smoke"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest text-graphite mb-[24px] block">Our Story</span>
              <h2 className="font-serif text-[32px] md:text-[40px] leading-tight text-carbon mb-[24px]">
                From A Passionate Dream To A Trusted Destination
              </h2>
              <p className="text-[14px] text-graphite leading-relaxed">
                We began with a simple vision: to bring timeless elegance closer to everyone who values culture and authenticity. From rich history to everyday staples, every collection is thoughtfully curated to blend heritage with modern style, ensuring that every piece you choose has a story to tell.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-carbon text-paper p-[48px] md:p-[64px] rounded-2xl border border-carbon"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest text-stone mb-[24px] block">What We Offer</span>
              <h2 className="font-serif text-[32px] md:text-[40px] leading-tight text-paper mb-[24px]">
                Premium Quality, Honest Service & A Seamless Experience
              </h2>
              <p className="text-[14px] text-stone leading-relaxed">
                With exclusive selections, free shipping, secure payments, and dedicated support, we make online shopping graceful, reliable, and personal. We carefully select every item so that you can shop with absolute confidence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* The Promise */}
        <section className="bg-stone/30 py-[96px] border-y border-smoke">
          <div className="container-custom">
            <div className="text-center mb-[64px]">
              <span className="text-[11px] font-bold uppercase tracking-widest text-graphite mb-[16px] block">Our Core Values</span>
              <h2 className="font-serif text-[40px] text-carbon tracking-tight">The Promise</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[32px]">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0 }}
                className="bg-paper p-[40px] rounded-2xl border border-smoke flex flex-col items-center text-center hover:border-carbon/20 transition-colors shadow-[0_8px_24px_-12px_rgba(0,0,0,0.04)]"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-stone/50 flex items-center justify-center mb-[24px]">
                  <Truck className="w-[24px] h-[24px] text-carbon stroke-[1.5px]" />
                </div>
                <h3 className="font-bold text-[15px] text-carbon mb-[12px]">Free Shipping</h3>
                <p className="text-[13px] text-graphite leading-relaxed">Enjoy free shipping globally for a smooth and convenient shopping experience.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-paper p-[40px] rounded-2xl border border-smoke flex flex-col items-center text-center hover:border-carbon/20 transition-colors shadow-[0_8px_24px_-12px_rgba(0,0,0,0.04)]"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-stone/50 flex items-center justify-center mb-[24px]">
                  <CreditCard className="w-[24px] h-[24px] text-carbon stroke-[1.5px]" />
                </div>
                <h3 className="font-bold text-[15px] text-carbon mb-[12px]">Secure Payments</h3>
                <p className="text-[13px] text-graphite leading-relaxed">Shop confidently with safe, quick, and reliable payment options.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-paper p-[40px] rounded-2xl border border-smoke flex flex-col items-center text-center hover:border-carbon/20 transition-colors shadow-[0_8px_24px_-12px_rgba(0,0,0,0.04)]"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-stone/50 flex items-center justify-center mb-[24px]">
                  <RefreshCw className="w-[24px] h-[24px] text-carbon stroke-[1.5px]" />
                </div>
                <h3 className="font-bold text-[15px] text-carbon mb-[12px]">Exchange Policy</h3>
                <p className="text-[13px] text-graphite leading-relaxed">Exchanges available within 14 working days for all unused products.</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-paper p-[40px] rounded-2xl border border-smoke flex flex-col items-center text-center hover:border-carbon/20 transition-colors shadow-[0_8px_24px_-12px_rgba(0,0,0,0.04)]"
              >
                <div className="w-[48px] h-[48px] rounded-full bg-stone/50 flex items-center justify-center mb-[24px]">
                  <Phone className="w-[24px] h-[24px] text-carbon stroke-[1.5px]" />
                </div>
                <h3 className="font-bold text-[15px] text-carbon mb-[12px]">Customer Support</h3>
                <p className="text-[13px] text-graphite leading-relaxed">Our dedicated team is available Monday to Saturday, 10 am to 7 pm.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottom Section */}
        <section className="container-custom py-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[64px] items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full aspect-square md:aspect-[4/3] lg:aspect-square bg-stone rounded-2xl overflow-hidden order-2 lg:order-1"
            >
              <SmoothImage 
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop" 
                alt="Elegance and story" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-[24px] max-w-[500px] order-1 lg:order-2"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest text-graphite">Craftsmanship & Aura</span>
              <h2 className="font-serif text-[40px] md:text-[48px] leading-[1.1] tracking-tight text-carbon">
                Every Item Tells A Story
              </h2>
              <p className="text-[15px] text-graphite leading-relaxed">
                We believe that true style is more than just clothing - it is memories, traditions, celebrations, and emotions woven into every thread. At our core, every single piece is selected with care so you receive not just a product, but a timeless piece of culture.
              </p>
              <p className="font-serif text-[24px] text-carbon italic mt-[16px]">
                Surya Teja Handlooms
              </p>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
