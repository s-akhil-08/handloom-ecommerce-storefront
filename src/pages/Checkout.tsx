import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, CreditCard, Wallet, ShieldCheck, AlertCircle, X, Loader2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import type { CartItem } from '../context/CartContext';

type CheckoutStep = 'shipping' | 'payment' | 'success';

export default function Checkout() {
  const { items, total: cartTotal, clearCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'razorpay'>('card');
  const [orderId, setOrderId] = useState<string>('');
  
  // Razorpay Mock State
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [razorpayStatus, setRazorpayStatus] = useState<'loading' | 'payment' | 'processing'>('loading');

  // Handle single item buy now
  const singleProduct = location.state?.singleProduct;
  const checkoutItems: CartItem[] = singleProduct 
    ? [{ ...singleProduct, quantity: singleProduct.selectedSize ? 1 : 1 }] 
    : items;
  
  const total = singleProduct ? singleProduct.price : cartTotal;

  // Prevent accessing checkout with empty cart
  useEffect(() => {
    if (checkoutItems.length === 0 && step !== 'success') {
      navigate('/cart');
    }
  }, [checkoutItems, step, navigate]);

  const handleShippingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === 'razorpay') {
      setIsRazorpayOpen(true);
      setRazorpayStatus('loading');
      setTimeout(() => setRazorpayStatus('payment'), 1200);
      return;
    }

    // Default mock processing for Card / PayPal
    processMockOrder();
  };

  const processMockOrder = () => {
    const generatedOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedOrderId);
    if (!singleProduct) {
      clearCart();
    }
    setStep('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRazorpaySuccess = () => {
    setRazorpayStatus('processing');
    setTimeout(() => {
      setIsRazorpayOpen(false);
      processMockOrder();
    }, 1500);
  };

  if (checkoutItems.length === 0 && step !== 'success') {
    return null; // Will redirect
  }

  return (
    <PageTransition>
      <main className="w-full bg-stone min-h-screen pb-[48px]">
        {/* Mock Data Banner */}
        <div className="bg-carbon text-paper py-[10px] flex items-center justify-center gap-[8px] text-[10px] font-bold tracking-widest uppercase shadow-sm relative z-10">
          <AlertCircle className="w-[14px] h-[14px]" />
          This is a mock checkout flow. No real payments are processed.
        </div>

        <div className="container-custom py-[32px] md:py-[48px] max-w-[1000px]">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SHIPPING */}
            {step === 'shipping' && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] lg:gap-[40px]"
              >
                <div className="lg:col-span-7 xl:col-span-8">
                  <h1 className="text-[24px] font-bold mb-[24px]">Shipping Details</h1>
                  <form onSubmit={handleShippingSubmit} className="bg-paper p-[24px] md:p-[32px] rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-smoke flex flex-col gap-[24px]">
                    
                    <div>
                      <h2 className="font-sans font-bold text-[12px] mb-[12px] uppercase tracking-wider text-graphite">Customer Details</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                        <input required type="email" placeholder="Email Address" className="col-span-1 md:col-span-2 input-field !bg-transparent text-[14px] py-[10px]" />
                        <input required type="text" placeholder="First Name" className="col-span-1 input-field !bg-transparent text-[14px] py-[10px]" />
                        <input required type="text" placeholder="Last Name" className="col-span-1 input-field !bg-transparent text-[14px] py-[10px]" />
                        <input required type="tel" placeholder="Phone Number" className="col-span-1 md:col-span-2 input-field !bg-transparent text-[14px] py-[10px]" />
                      </div>
                    </div>

                    <div className="pt-[24px] border-t border-smoke">
                      <h2 className="font-sans font-bold text-[12px] mb-[12px] uppercase tracking-wider text-graphite">Delivery Information</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
                        <input required type="text" placeholder="Street Address" className="col-span-1 md:col-span-2 input-field !bg-transparent text-[14px] py-[10px]" />
                        <input type="text" placeholder="Apt, Suite, etc. (Optional)" className="col-span-1 md:col-span-2 input-field !bg-transparent text-[14px] py-[10px]" />
                        <input required type="text" placeholder="City" className="col-span-1 input-field !bg-transparent text-[14px] py-[10px]" />
                        <div className="grid grid-cols-2 gap-[12px] col-span-1">
                          <input required type="text" placeholder="State" className="input-field !bg-transparent text-[14px] py-[10px]" />
                          <input required type="text" placeholder="Zip Code" className="input-field !bg-transparent text-[14px] py-[10px]" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-[24px] border-t border-smoke flex justify-end">
                      <button type="submit" className="btn-primary w-full md:w-auto md:px-[40px] py-[14px]">
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </div>

                <div className="lg:col-span-5 xl:col-span-4">
                  <div className="bg-paper p-[24px] md:p-[32px] rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-smoke sticky top-[32px]">
                    <h2 className="font-sans font-bold text-[16px] mb-[20px]">Order Summary</h2>
                    <div className="flex flex-col gap-[16px] mb-[24px] max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      {checkoutItems.map((item, i) => (
                        <div key={`${item.id}-${i}`} className="flex gap-[12px]">
                          <div className="w-[56px] aspect-[3/4] bg-stone rounded overflow-hidden shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 flex flex-col justify-center">
                            <span className="text-[11px] font-bold uppercase tracking-wide">{item.brand}</span>
                            <span className="text-[12px] text-graphite line-clamp-1">{item.name}</span>
                            <span className="text-[12px] mt-[4px]">Qty: {item.quantity}</span>
                          </div>
                          <div className="flex flex-col justify-center items-end">
                            <span className="text-[13px] font-bold">${item.price * item.quantity}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-smoke pt-[16px] flex justify-between text-[13px] mb-[12px]">
                      <span className="text-graphite">Subtotal</span>
                      <span>${total}</span>
                    </div>
                    <div className="flex justify-between text-[13px] mb-[16px]">
                      <span className="text-graphite">Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="flex justify-between text-[16px] font-bold border-t border-smoke pt-[16px]">
                      <span>Total</span>
                      <span>${total}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PAYMENT */}
            {step === 'payment' && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] lg:gap-[40px]"
              >
                <div className="lg:col-span-7 xl:col-span-8">
                  <div className="flex items-center gap-[12px] mb-[24px]">
                    <button onClick={() => setStep('shipping')} className="text-graphite hover:text-carbon text-[12px] font-medium">← Back</button>
                    <h1 className="text-[24px] font-bold">Payment Method</h1>
                  </div>
                  
                  <form onSubmit={handlePaymentSubmit} className="bg-paper p-[24px] md:p-[32px] rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-smoke flex flex-col gap-[24px]">
                    
                    {/* Payment Selector */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px]">
                      <label className={`cursor-pointer border rounded-lg p-[12px] flex flex-col items-center justify-center gap-[8px] transition-all duration-300 ${paymentMethod === 'card' ? 'border-carbon bg-stone ring-1 ring-carbon' : 'border-smoke hover:border-carbon/50'}`}>
                        <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="sr-only" />
                        <CreditCard className={`w-[20px] h-[20px] ${paymentMethod === 'card' ? 'text-carbon' : 'text-graphite'}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${paymentMethod === 'card' ? 'text-carbon' : 'text-graphite'}`}>Card</span>
                      </label>
                      <label className={`cursor-pointer border rounded-lg p-[12px] flex flex-col items-center justify-center gap-[8px] transition-all duration-300 ${paymentMethod === 'razorpay' ? 'border-carbon bg-stone ring-1 ring-carbon' : 'border-smoke hover:border-carbon/50'}`}>
                        <input type="radio" name="payment" value="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} className="sr-only" />
                        <svg className={`w-[20px] h-[20px] ${paymentMethod === 'razorpay' ? 'text-[var(--color-blue)]' : 'text-graphite'}`} viewBox="0 0 24 24" fill="currentColor">
                          <path d="M22.436 0l-21.96 16.046 6.36 1.834 1.15-4.52 11.236-13.36zM7.986 13.36l1.24 8.64 3.73-4.88-4.97-3.76z" />
                        </svg>
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${paymentMethod === 'razorpay' ? 'text-carbon' : 'text-graphite'}`}>Razorpay</span>
                      </label>
                      <label className={`cursor-pointer border rounded-lg p-[12px] flex flex-col items-center justify-center gap-[8px] transition-all duration-300 ${paymentMethod === 'paypal' ? 'border-carbon bg-stone ring-1 ring-carbon' : 'border-smoke hover:border-carbon/50'}`}>
                        <input type="radio" name="payment" value="paypal" checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')} className="sr-only" />
                        <Wallet className={`w-[20px] h-[20px] ${paymentMethod === 'paypal' ? 'text-carbon' : 'text-graphite'}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${paymentMethod === 'paypal' ? 'text-carbon' : 'text-graphite'}`}>PayPal</span>
                      </label>
                    </div>

                    {/* Card Form */}
                    <AnimatePresence mode="popLayout">
                      {paymentMethod === 'card' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex flex-col gap-[12px] overflow-hidden">
                          <input required type="text" placeholder="Name on Card" defaultValue="Mock User" className="input-field !bg-transparent text-[14px] py-[10px]" />
                          <input required type="text" placeholder="Card Number" defaultValue="4242 4242 4242 4242" className="input-field !bg-transparent text-[14px] py-[10px]" />
                          <div className="grid grid-cols-2 gap-[12px]">
                            <input required type="text" placeholder="MM/YY" defaultValue="12/26" className="input-field !bg-transparent text-[14px] py-[10px]" />
                            <input required type="text" placeholder="CVC" defaultValue="123" className="input-field !bg-transparent text-[14px] py-[10px]" />
                          </div>
                        </motion.div>
                      )}

                      {paymentMethod === 'razorpay' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="py-[32px] text-center border border-dashed border-smoke rounded-lg overflow-hidden bg-stone/30">
                          <p className="text-[13px] text-graphite mb-[8px]">You will securely pay via Razorpay.</p>
                          <p className="text-[11px] text-graphite/60 uppercase tracking-wider">UPI, Cards, NetBanking supported</p>
                        </motion.div>
                      )}

                      {paymentMethod === 'paypal' && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="py-[32px] text-center border border-dashed border-smoke rounded-lg overflow-hidden bg-stone/30">
                          <p className="text-[13px] text-graphite">You will be redirected to PayPal to complete your purchase.</p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-[8px] text-[11px] text-graphite justify-center border-t border-smoke pt-[24px]">
                      <ShieldCheck className="w-[14px] h-[14px]" />
                      Payments are secure and encrypted (Mock Mode)
                    </div>

                    <button type="submit" className={`btn-primary w-full py-[14px] text-[13px] ${paymentMethod === 'razorpay' ? '!bg-[var(--color-blue)] !border-[var(--color-blue)]' : ''}`}>
                      Pay ${total}
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-5 xl:col-span-4">
                   <div className="bg-paper p-[24px] md:p-[32px] rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-smoke sticky top-[32px]">
                    <h2 className="font-sans font-bold text-[16px] mb-[20px]">Order Summary</h2>
                    <div className="text-[13px] text-graphite mb-[16px]">
                      {checkoutItems.length} item{checkoutItems.length !== 1 && 's'} in order
                    </div>
                    <div className="flex justify-between text-[16px] font-bold border-t border-smoke pt-[16px]">
                      <span>Total</span>
                      <span>${total}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: SUCCESS */}
            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="max-w-[600px] mx-auto text-center"
              >
                <div className="bg-paper p-[40px] md:p-[64px] rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-smoke">
                  <div className="w-[64px] h-[64px] bg-green-50 rounded-full flex items-center justify-center mx-auto mb-[24px]">
                    <CheckCircle2 className="w-[32px] h-[32px] text-green-500" />
                  </div>
                  <h1 className="text-[28px] font-bold mb-[12px]">Order Confirmed</h1>
                  <p className="text-[14px] text-graphite mb-[32px]">
                    Thank you for your purchase! We've received your mock order and it is currently being processed.
                  </p>
                  
                  <div className="bg-stone p-[24px] rounded-lg mb-[40px] text-left">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-graphite mb-[16px]">Order Details</h3>
                    <div className="flex justify-between items-center border-b border-smoke pb-[12px] mb-[12px]">
                      <span className="text-[12px] text-carbon font-semibold">Order Number</span>
                      <span className="text-[13px] font-mono font-bold">{orderId}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-smoke pb-[12px] mb-[12px]">
                      <span className="text-[12px] text-carbon font-semibold">Status</span>
                      <span className="text-[10px] px-[6px] py-[3px] bg-green-100 text-green-700 rounded font-bold uppercase tracking-wider">Processing</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[12px] text-carbon font-semibold">Date</span>
                      <span className="text-[12px]">{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>

                  <Link to="/" className="btn-primary px-[40px] py-[12px]">
                    Continue Shopping
                  </Link>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Razorpay Mock Modal */}
        <AnimatePresence>
          {isRazorpayOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-carbon/60 backdrop-blur-sm p-[16px]"
            >
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-paper w-full max-w-[400px] rounded-xl overflow-hidden shadow-2xl relative"
              >
                {/* Close Button */}
                {razorpayStatus !== 'processing' && (
                  <button onClick={() => setIsRazorpayOpen(false)} className="absolute top-[16px] right-[16px] text-ash-gray hover:text-gray-800 transition-colors z-10">
                    <X className="w-[20px] h-[20px]" />
                  </button>
                )}

                {/* Header */}
                <div className="bg-[var(--color-blue)] p-[24px] text-white flex flex-col items-center">
                  <svg className="w-[32px] h-[32px] mb-[12px]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.436 0l-21.96 16.046 6.36 1.834 1.15-4.52 11.236-13.36zM7.986 13.36l1.24 8.64 3.73-4.88-4.97-3.76z" />
                  </svg>
                  <h3 className="font-bold text-[16px]">Razorpay Checkout</h3>
                  <p className="text-[13px] opacity-90 mt-[4px]">Mock Integration</p>
                </div>

                {/* Body */}
                <div className="p-[24px] min-h-[240px] flex flex-col items-center justify-center text-center">
                  {razorpayStatus === 'loading' && (
                    <div className="flex flex-col items-center gap-[16px] text-graphite">
                      <Loader2 className="w-[32px] h-[32px] animate-spin text-[var(--color-blue)]" />
                      <p className="text-[14px]">Initializing secure payment...</p>
                    </div>
                  )}

                  {razorpayStatus === 'payment' && (
                    <div className="w-full animate-in fade-in zoom-in duration-300">
                      <p className="text-[24px] font-bold text-gray-800 mb-[4px]">${total}</p>
                      <p className="text-[12px] text-graphite mb-[24px]">Surya Teja Handlooms</p>
                      
                      <button 
                        onClick={handleRazorpaySuccess}
                        className="w-full bg-[var(--color-blue)] hover:bg-[color-mix(in srgb, var(--color-blue) 85%, black)] text-white py-[12px] rounded-lg font-bold text-[14px] transition-colors"
                      >
                        Simulate Success
                      </button>
                      <button 
                        onClick={() => setIsRazorpayOpen(false)}
                        className="w-full mt-[12px] bg-gray-100 hover:bg-gray-200 text-gray-700 py-[12px] rounded-lg font-bold text-[14px] transition-colors"
                      >
                        Cancel Payment
                      </button>
                    </div>
                  )}

                  {razorpayStatus === 'processing' && (
                    <div className="flex flex-col items-center gap-[16px] text-green-600 animate-in fade-in zoom-in duration-300">
                      <div className="w-[48px] h-[48px] bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-[24px] h-[24px]" />
                      </div>
                      <p className="text-[14px] font-bold">Payment Successful</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </PageTransition>
  );
}
