import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, total } = useCart();
  const { user, showAuthPrompt } = useAuth();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <PageTransition>
        <main className="w-full flex-grow flex items-center justify-center">
          <div className="container-custom py-[72px] text-center">
            <h1 className="text-display !my-[24px]">Your bag is empty</h1>
            <p className="text-body text-graphite mb-[48px]">Add items to your bag to continue.</p>
            <div className="w-[240px] mx-auto">
              <Link to="/" className="btn-primary block text-center">
                Discover new arrivals
              </Link>
            </div>
          </div>
        </main>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="w-full">
        <div className="container-custom py-[48px]">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-[48px] gap-[16px]">
            <h1 className="text-display !my-0 text-left">Bag</h1>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
            >
              <ArrowLeft className="w-[14px] h-[14px]" />
              BACK TO HOME
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[32px] lg:gap-[48px]">
            <div className="lg:col-span-2 flex flex-col gap-[16px]">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-[16px] py-[16px] border-b border-smoke"
                  >
                    <div className="w-[128px] aspect-[3/4] bg-stone shrink-0 rounded-md overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="font-sans font-bold text-caption uppercase">{item.brand}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-graphite hover:text-carbon transition-colors mt-[-2px]">
                            <Trash2 className="w-[18px] h-[18px]" />
                          </button>
                        </div>
                        <p className="font-sans text-caption text-graphite mt-[4px]">{item.name}</p>
                      </div>
                      <div className="flex justify-between items-end mt-[24px]">
                        <div className="flex items-center gap-[16px]">
                          <span className="text-caption text-graphite">Qty.</span>
                          <select 
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            className="input-field !py-[8px] !px-[12px] w-[72px] cursor-pointer"
                          >
                            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                        </div>
                        <p className="font-sans text-caption font-bold">${item.price * item.quantity}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-paper p-[32px] rounded-xl shadow-[0_4px_24px_-8px_rgba(0,0,0,0.08)] border border-smoke"
              >
                <h2 className="font-sans font-bold text-base mb-[32px]">Order Summary</h2>
                <div className="flex justify-between text-caption mb-[20px]">
                  <span className="text-graphite">Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-caption mb-[28px]">
                  <span className="text-graphite">Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-smoke pt-[24px] mb-[40px]">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
                <button 
                  onClick={() => {
                    if (!user) {
                      showAuthPrompt('Please log in or sign up to place an order.');
                      return;
                    }
                    navigate('/checkout');
                  }}
                  className="btn-primary w-full"
                  style={{ padding: '16px 24px' }}
                >
                  Order Now
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
