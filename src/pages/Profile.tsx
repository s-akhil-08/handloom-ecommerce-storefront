import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, MapPin, User, LogOut, Check, Plus, Trash2, ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition';

type Tab = 'profile' | 'orders' | 'addresses';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>(location.state?.activeTab || 'profile');

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  // Address State
  const [addresses, setAddresses] = useState([
    { 
      id: '1', 
      type: 'Home', 
      name: 'Jane Doe',
      mobile: '9876543210',
      houseNo: 'Suite 400',
      street: '123 Fashion Ave', 
      landmark: 'Near Central Mall',
      city: 'Mumbai', 
      state: 'MH', 
      pincode: '400001', 
      isDefault: true 
    },
    { 
      id: '2', 
      type: 'Office', 
      name: 'Jane Doe',
      mobile: '9876543210',
      houseNo: 'Block B, Level 2',
      street: '456 Tech Park', 
      landmark: 'Opposite Metro Station',
      city: 'Bengaluru', 
      state: 'KA', 
      pincode: '560001', 
      isDefault: false 
    }
  ]);

  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddrForm, setNewAddrForm] = useState({ 
    type: 'Home', 
    name: '',
    mobile: '',
    houseNo: '',
    street: '', 
    landmark: '',
    pincode: '',
    city: '', 
    state: ''
  });

  // Mock Orders
  const mockOrders = [
    { id: 'ORD-987123', date: 'Oct 12, 2026', total: 4900, status: 'Delivered', items: 2 },
    { id: 'ORD-456890', date: 'Sep 28, 2026', total: 1250, status: 'In Transit', items: 1 }
  ];

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const setDefaultAddress = (id: string) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
  };

  const removeAddress = (id: string) => {
    setAddresses(prev => {
      const filtered = prev.filter(a => a.id !== id);
      if (filtered.length > 0 && !filtered.some(a => a.isDefault)) {
        filtered[0].isDefault = true;
      }
      return filtered;
    });
  };

  const handleSaveAddress = (e: FormEvent) => {
    e.preventDefault();
    if (!newAddrForm.name || !newAddrForm.mobile || !newAddrForm.houseNo || !newAddrForm.street || !newAddrForm.city || !newAddrForm.state || !newAddrForm.pincode) return;

    const newId = Date.now().toString();
    setAddresses(prev => [
      ...prev,
      { 
        id: newId, 
        ...newAddrForm,
        isDefault: prev.length === 0 
      }
    ]);
    setIsAddingAddress(false);
    addToast('Address saved successfully', 'success');
    setNewAddrForm({ type: 'Home', name: '', mobile: '', houseNo: '', street: '', landmark: '', pincode: '', city: '', state: '' }); // reset form
  };

  return (
    <PageTransition>
      <main className="w-full bg-stone/30 min-h-[calc(100vh-100px)] py-[48px] md:py-[64px]">
        <div className="container-custom">
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-[32px] md:mb-[48px] gap-[16px]">
            <h1 className="font-serif text-[36px] tracking-tight">My Account</h1>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
            >
              <ArrowLeft className="w-[14px] h-[14px]" />
              BACK TO HOME
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row gap-[32px] items-start">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-[280px] shrink-0">
              <div className="bg-paper p-[24px] md:p-[32px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke flex flex-col gap-[8px]">
                <button 
                  onClick={() => { setActiveTab('profile'); setIsAddingAddress(false);
    addToast('Address saved successfully', 'success'); }}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'profile' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
                >
                  <User className="w-[16px] h-[16px]" />
                  Profile Details
                </button>
                <button 
                  onClick={() => { setActiveTab('orders'); setIsAddingAddress(false);
    addToast('Address saved successfully', 'success'); }}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'orders' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
                >
                  <Package className="w-[16px] h-[16px]" />
                  Order History
                </button>
                <button 
                  onClick={() => setActiveTab('addresses')}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'addresses' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
                >
                  <MapPin className="w-[16px] h-[16px]" />
                  Addresses
                </button>
                
                <div className="h-[1px] bg-smoke my-[8px]" />
                
                <button 
                  onClick={handleLogout} 
                  className="flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold text-graphite hover:text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-[16px] h-[16px]" />
                  Sign Out
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-grow w-full min-w-0">
              <div className="bg-paper p-[32px] md:p-[48px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke min-h-[400px]">
                <AnimatePresence mode="wait">
                  
                  {activeTab === 'profile' && (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h2 className="font-serif text-[24px] mb-[32px] tracking-tight border-b border-smoke pb-[16px]">Personal Details</h2>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px] max-w-[600px]">
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">User Name</span>
                          <span className="block text-[15px] text-carbon font-medium">{user.name}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</span>
                          <span className="block text-[15px] text-carbon font-medium">+91 98765 43210</span>
                        </div>
                        <div className="md:col-span-2">
                          <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Email Address</span>
                          <span className="block text-[15px] text-carbon font-medium">{user.email}</span>
                        </div>
                      </div>
                      
                      <div className="mt-[48px] pt-[32px] border-t border-smoke">
                        <button className="btn-primary w-auto inline-block py-[12px] px-[24px]">Edit Details</button>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'orders' && (
                    <motion.div
                      key="orders"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h2 className="font-serif text-[24px] mb-[32px] tracking-tight border-b border-smoke pb-[16px]">Order History</h2>
                      
                      <div className="flex flex-col gap-[16px]">
                        {mockOrders.map((order, i) => (
                          <motion.div 
                            key={order.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-[24px] rounded-xl border border-smoke hover:border-carbon/30 transition-colors bg-stone/10"
                          >
                            <div className="flex flex-col gap-[8px] mb-[16px] sm:mb-0">
                              <div className="flex items-center gap-[12px]">
                                <span className="text-[14px] font-bold text-carbon">{order.id}</span>
                                <span className={`text-[11px] font-bold uppercase tracking-wider px-[8px] py-[2px] rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                  {order.status}
                                </span>
                              </div>
                              <span className="text-[13px] text-graphite">Placed on {order.date} • {order.items} item(s)</span>
                            </div>
                            
                            <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-[16px] sm:gap-[8px]">
                              <span className="text-[16px] font-medium text-carbon">${order.total.toLocaleString()}</span>
                              <button className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">View Details</button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'addresses' && (
                    <motion.div
                      key="addresses"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex justify-between items-center mb-[32px] border-b border-smoke pb-[16px]">
                        <h2 className="font-serif text-[24px] tracking-tight">{isAddingAddress ? 'Add New Address' : 'Saved Addresses'}</h2>
                        {!isAddingAddress && (
                          <button 
                            onClick={() => setIsAddingAddress(true)}
                            className="flex items-center gap-[6px] text-[12px] font-bold text-carbon hover:underline underline-offset-4"
                          >
                            <Plus className="w-[14px] h-[14px]" />
                            ADD NEW
                          </button>
                        )}
                        {isAddingAddress && (
                          <button 
                            onClick={() => setIsAddingAddress(false)}
                            className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
                          >
                            CANCEL
                          </button>
                        )}
                      </div>
                      
                      <AnimatePresence mode="wait">
                        {isAddingAddress ? (
                          <motion.form 
                            key="address-form"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            onSubmit={handleSaveAddress}
                            className="flex flex-col gap-[20px] max-w-[500px]"
                          >
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Address Type</label>
                              <div className="flex gap-[12px]">
                                {['Home', 'Office', 'Other'].map(type => (
                                  <button
                                    key={type}
                                    type="button"
                                    onClick={() => setNewAddrForm({...newAddrForm, type})}
                                    className={`px-[16px] py-[8px] rounded-lg text-[13px] font-medium border transition-colors ${newAddrForm.type === type ? 'border-carbon bg-stone/30 text-carbon' : 'border-smoke text-graphite hover:border-carbon/30'}`}
                                  >
                                    {type}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                              <div>
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Name</label>
                                <input 
                                  type="text" 
                                  required
                                  value={newAddrForm.name}
                                  onChange={e => setNewAddrForm({...newAddrForm, name: e.target.value})}
                                  placeholder="Jane Doe" 
                                  className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</label>
                                <input 
                                  type="tel" 
                                  required
                                  maxLength={10}
                                  value={newAddrForm.mobile}
                                  onChange={e => setNewAddrForm({...newAddrForm, mobile: e.target.value.replace(/\D/g, '')})}
                                  placeholder="9876543210" 
                                  className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">House number or Flat number</label>
                              <input 
                                type="text" 
                                required
                                value={newAddrForm.houseNo}
                                onChange={e => setNewAddrForm({...newAddrForm, houseNo: e.target.value})}
                                placeholder="Apt 4B" 
                                className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                              />
                            </div>
                            
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Street or Area</label>
                              <input 
                                type="text" 
                                required
                                value={newAddrForm.street}
                                onChange={e => setNewAddrForm({...newAddrForm, street: e.target.value})}
                                placeholder="123 Main St" 
                                className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                              />
                            </div>
                            
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Landmark (Optional)</label>
                              <input 
                                type="text" 
                                value={newAddrForm.landmark}
                                onChange={e => setNewAddrForm({...newAddrForm, landmark: e.target.value})}
                                placeholder="Near Central Park" 
                                className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                              />
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
                              <div>
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">6 Digit Pin Code</label>
                                <input 
                                  type="text" 
                                  required
                                  maxLength={6}
                                  value={newAddrForm.pincode}
                                  onChange={e => setNewAddrForm({...newAddrForm, pincode: e.target.value.replace(/\D/g, '')})}
                                  placeholder="400001" 
                                  className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                                />
                              </div>
                              <div>
                                <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Town/City</label>
                                <input 
                                  type="text" 
                                  required
                                  value={newAddrForm.city}
                                  onChange={e => setNewAddrForm({...newAddrForm, city: e.target.value})}
                                  placeholder="Mumbai" 
                                  className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                                />
                              </div>
                            </div>
                            
                            <div>
                              <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">State</label>
                              <input 
                                type="text" 
                                required
                                value={newAddrForm.state}
                                onChange={e => setNewAddrForm({...newAddrForm, state: e.target.value})}
                                placeholder="MH" 
                                className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
                              />
                            </div>
                            
                            <button type="submit" className="btn-primary mt-[16px] py-[14px] w-full">
                              SAVE ADDRESS
                            </button>
                          </motion.form>
                        ) : (
                          <motion.div 
                            key="address-list"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 gap-[24px]"
                          >
                            <AnimatePresence mode="popLayout">
                              {addresses.map((addr) => (
                                <motion.div 
                                  layout
                                  initial={{ opacity: 0, scale: 0.98 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.95 }}
                                  transition={{ duration: 0.3 }}
                                  key={addr.id}
                                  className={`relative p-[24px] rounded-xl border transition-colors ${addr.isDefault ? 'border-carbon bg-stone/20' : 'border-smoke bg-paper hover:border-carbon/30'}`}
                                >
                                  {addr.isDefault && (
                                    <div className="absolute top-[24px] right-[24px] flex items-center gap-[4px] text-[11px] font-bold text-green-600 bg-green-50 px-[8px] py-[4px] rounded-full">
                                      <Check className="w-[12px] h-[12px]" />
                                      DEFAULT
                                    </div>
                                  )}
                                  
                                  <div className="flex items-start gap-[16px]">
                                    <div className="mt-[2px] text-carbon">
                                      <MapPin className="w-[20px] h-[20px]" />
                                    </div>
                                    <div className="flex flex-col gap-[4px] pr-[80px]">
                                      <span className="text-[14px] font-bold text-carbon">{addr.name} <span className="text-graphite font-normal ml-[8px]">({addr.type})</span></span>
                                      <span className="text-[13px] text-graphite leading-relaxed">{addr.houseNo}, {addr.street}</span>
                                      {addr.landmark && <span className="text-[13px] text-graphite leading-relaxed">Landmark: {addr.landmark}</span>}
                                      <span className="text-[13px] text-graphite leading-relaxed">{addr.city}, {addr.state} {addr.pincode}</span>
                                      <span className="text-[13px] text-graphite leading-relaxed mt-[4px]">Phone: +91 {addr.mobile}</span>
                                    </div>
                                  </div>

                                  <div className="mt-[24px] flex items-center gap-[16px] pt-[16px] border-t border-smoke/60">
                                    {!addr.isDefault && (
                                      <button 
                                        onClick={() => setDefaultAddress(addr.id)}
                                        className="text-[12px] font-semibold text-carbon hover:underline underline-offset-4"
                                      >
                                        Set as Default
                                      </button>
                                    )}
                                    <button 
                                      onClick={() => removeAddress(addr.id)}
                                      className={`text-[12px] font-semibold flex items-center gap-[4px] ${addr.isDefault ? 'text-red-500 hover:text-red-600' : 'text-graphite hover:text-red-500'} transition-colors ml-auto`}
                                    >
                                      <Trash2 className="w-[14px] h-[14px]" />
                                      Remove
                                    </button>
                                  </div>
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </motion.div>
                        )}
                      </AnimatePresence>

                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
