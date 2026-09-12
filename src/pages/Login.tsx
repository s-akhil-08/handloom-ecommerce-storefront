import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate network delay
    setTimeout(() => {
      setStatus('success');
      login(email, email.split('@')[0]);
      
      // Delay before redirect
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }, 1200);
  };

  return (
    <PageTransition>
      <main className="w-full flex-grow flex items-center justify-center py-[72px] bg-stone/30">
        <div className="w-full max-w-[540px] px-[16px]">
          <div className="bg-paper p-[40px] md:p-[64px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke min-h-[440px] flex flex-col justify-center relative overflow-hidden">
            
            <AnimatePresence mode="wait">
              {status !== 'success' ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-[40px] gap-[16px]">
                    <h1 className="font-serif text-[32px] tracking-tight">Sign In</h1>
                    <button 
                      type="button"
                      onClick={() => navigate('/')}
                      className="flex items-center justify-start gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
                    >
                      <ArrowLeft className="w-[14px] h-[14px]" />
                      BACK TO HOME
                    </button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="you@example.com" 
                        required
                        disabled={status === 'loading'}
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow" 
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Password</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        required
                        disabled={status === 'loading'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow" 
                      />
                    </div>
                    
                    <button 
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn-primary mt-[16px] py-[14px] flex justify-center items-center gap-[8px]"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="w-[16px] h-[16px] animate-spin" />
                          <span>Signing in...</span>
                        </>
                      ) : (
                        'SIGN IN'
                      )}
                    </button>
                  </form>
                  
                  <div className="mt-[32px] text-center text-[13px] text-graphite">
                    Don't have an account? <Link to="/signup" className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4 ml-[4px]">Register</Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center text-center absolute inset-0"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                    className="w-[64px] h-[64px] bg-green-50 rounded-full flex items-center justify-center mb-[24px]"
                  >
                    <CheckCircle2 className="w-[32px] h-[32px] text-green-500" />
                  </motion.div>
                  <h2 className="text-[24px] font-bold mb-[8px]">Welcome Back</h2>
                  <p className="text-[14px] text-graphite">Successfully signed in.</p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </main>
    </PageTransition>
  );
}
