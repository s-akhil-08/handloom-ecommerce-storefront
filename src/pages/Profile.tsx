// // import { useState, useEffect, useRef } from 'react';
// // import type { FormEvent } from 'react';
// // import { useAuth } from '../context/AuthContext';
// // import { useToast } from '../context/ToastContext';
// // import { useNavigate, useLocation } from 'react-router-dom';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import { MapPin, User, LogOut, Check, Plus, Trash2, ArrowLeft, Video, Calendar, Clock } from 'lucide-react';
// // import PageTransition from '../components/PageTransition';
// // import { ProfileSkeleton, ConsultationListSkeleton } from '../components/Skeletons';
// // import { fetchApi } from '../api';
// // import { OrbitOtp } from '../components/OrbitOtp';

// // type Tab = 'profile' | 'addresses' | 'consultations';

// // export default function Profile() {
// //   const { user, isLoading, logout, updateUser } = useAuth();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const { addToast } = useToast();
// //   const [activeTab, setActiveTab] = useState<Tab>(location.state?.activeTab || 'profile');

// //   useEffect(() => {
// //     if (location.state?.activeTab) {
// //       setActiveTab(location.state.activeTab);
// //     }
// //   }, [location.state]);
// //   // Profile Edit State
// //   const [editingField, setEditingField] = useState<'name' | 'mobile' | 'email' | null>(null);
// //   const [editName, setEditName] = useState(user?.name || '');
// //   const [editMobile, setEditMobile] = useState('9876543210');
// //   const [editEmail, setEditEmail] = useState(user?.email || '');
// //   const [editError, setEditError] = useState<string | null>(null);
// //   const [isEditLoading, setIsEditLoading] = useState(false);
// //   const [showEmailOtp, setShowEmailOtp] = useState(false);
// //   const [isOtpSuccess, setIsOtpSuccess] = useState(false);
// //   const [emailOtp, setEmailOtp] = useState(['', '', '', '']);
// //   const [resendTimer, setResendTimer] = useState(120);
// //   const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

// //   useEffect(() => {
// //     let interval: ReturnType<typeof setInterval>;
// //     if (showEmailOtp && resendTimer > 0 && !isOtpSuccess) {
// //       interval = setInterval(() => {
// //         setResendTimer(prev => prev - 1);
// //       }, 1000);
// //     }
// //     return () => clearInterval(interval);
// //   }, [showEmailOtp, resendTimer, isOtpSuccess]);

// //   useEffect(() => {
// //     if (showEmailOtp) {
// //       setResendTimer(120);
// //     }
// //   }, [showEmailOtp]);

// //   const handleResendProfileOtp = async () => {
// //     if (resendTimer > 0 || isEditLoading) return;
// //     setIsEditLoading(true);
// //     setEditError(null);

// //     try {
// //       if (editingField === 'mobile') {
// //         await fetchApi('/api/auth/change-mobile/', {
// //           method: 'POST',
// //           body: JSON.stringify({ mobile: editMobile })
// //         });
// //       } else {
// //         await fetchApi('/api/auth/change-email/', {
// //           method: 'POST',
// //           body: JSON.stringify({ new_email: editEmail })
// //         });
// //       }

// //       setResendTimer(120);
// //       addToast('OTP resent successfully', 'success');
// //     } catch (error: any) {
// //       const msg = error.message || 'Error resending OTP';
// //       setEditError(msg);
// //       addToast(msg, 'error');
// //     } finally {
// //       setIsEditLoading(false);
// //     }
// //   };

// //   const handleEditSubmit = async (field: 'name' | 'mobile' | 'email') => {
// //     setEditError(null);
// //     setIsEditLoading(true);

// //     if (field === 'name') {
// //       if (editName.trim() === user?.name?.trim()) {
// //         setEditError('Name is identical to current data.');
// //         setIsEditLoading(false);
// //         return;
// //       }
// //       try {
// //         const [firstName, ...rest] = editName.split(' ');
// //         const lastName = rest.join(' ') || '';
// //         await fetchApi('/api/auth/change-name/', {
// //           method: 'POST',
// //           body: JSON.stringify({ first_name: firstName, last_name: lastName })
// //         });
        
// //         await new Promise(r => setTimeout(r, 600));
// //         addToast('Name updated successfully', 'success');
// //         updateUser({ name: editName });
// //         setEditingField(null);
// //         setIsEditLoading(false);
// //       } catch (err: any) {
// //         setEditError(err.message || 'Failed to update name');
// //         setIsEditLoading(false);
// //       }
// //     } 
// //     else if (field === 'mobile') {
// //       if (editMobile.trim() === user?.mobile?.trim()) {
// //         setEditError('Mobile number is identical to current data.');
// //         setIsEditLoading(false);
// //         return;
// //       }
// //       try {
// //         await fetchApi('/api/auth/change-mobile/', {
// //           method: 'POST',
// //           body: JSON.stringify({ mobile: editMobile })
// //         });
        
// //         await new Promise(r => setTimeout(r, 600));
// //         addToast(`OTP sent to your current email to verify mobile change`, 'success');
// //         setShowEmailOtp(true); // We can reuse the OTP UI state
// //         setIsEditLoading(false);
// //       } catch (err: any) {
// //         const errMsg = err.message || 'Failed to initiate mobile change';
// //         setEditError(errMsg);
// //         addToast(errMsg, 'error');
// //         setIsEditLoading(false);
// //       }
// //     } 
// //     else if (field === 'email') {
// //       if (editEmail.trim().toLowerCase() === user?.email?.trim().toLowerCase()) {
// //         setEditError('Email is identical to current data.');
// //         setIsEditLoading(false);
// //         return;
// //       }
// //       if (!editEmail.toLowerCase().endsWith('@gmail.com')) {
// //         setEditError('Only @gmail.com emails are accepted');
// //         setIsEditLoading(false);
// //         return;
// //       }
// //       try {
// //         await fetchApi('/api/auth/change-email/', {
// //           method: 'POST',
// //           body: JSON.stringify({ new_email: editEmail })
// //         });
        
// //         await new Promise(r => setTimeout(r, 600));
// //         setShowEmailOtp(true);
// //         addToast(`OTP sent to ${editEmail}`, 'success');
// //         setIsEditLoading(false);
// //       } catch (err: any) {
// //         setEditError(err.message || 'Failed to initiate email change');
// //         setIsEditLoading(false);
// //       }
// //     }
// //   };

// //   const handleVerifyOtp = async (code: string) => {
// //     setEditError(null);
// //     setIsEditLoading(true);
    
// //     try {
// //       let purpose = editingField === 'mobile' ? 'change_mobile' : 'change_email';
// //       let emailForVerify = editingField === 'mobile' ? user?.email : editEmail;
      
// //       await fetchApi('/api/auth/confirm-change/', {
// //         method: 'POST',
// //         body: JSON.stringify({ email: emailForVerify, purpose, otp: code })
// //       });

// //       await new Promise(r => setTimeout(r, 800));
// //       setIsEditLoading(false);
// //       setIsOtpSuccess(true);
// //       addToast(`${editingField === 'mobile' ? 'Mobile Number' : 'Email'} updated successfully!`, 'success');
      
// //       if (editingField === 'mobile') {
// //         updateUser({ mobile: editMobile });
// //       } else {
// //         updateUser({ email: editEmail });
// //       }

// //       setTimeout(() => {
// //         setShowEmailOtp(false);
// //         setEditingField(null);
// //         setEmailOtp(['', '', '', '']);
// //         setIsOtpSuccess(false);
// //       }, 2000);
// //     } catch (err: any) {
// //       setEditError(err.message || 'Invalid OTP. Please try again.');
// //       setEmailOtp(['', '', '', '']);
// //       otpInputRefs.current[0]?.focus();
// //       setIsEditLoading(false);
// //     }
// //   };

// //   const handleOtpChange = (index: number, value: string) => {
// //     if (isEditLoading) return;
// //     if (value && !/^\d+$/.test(value)) return;
// //     if (editError) setEditError(null);
    
// //     const newOtp = [...emailOtp];
// //     newOtp[index] = value;
// //     setEmailOtp(newOtp);
// //     if (value && index < 3) {
// //       otpInputRefs.current[index + 1]?.focus();
// //     }
// //       if (index === 3 && value && newOtp.every(d => d !== '')) {
// //       handleVerifyOtp(newOtp.join(''));
// //     }
// //   };
// //   const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
// //     if (e.key === 'Backspace' && !emailOtp[index] && index > 0) {
// //       otpInputRefs.current[index - 1]?.focus();
// //     }
// //   };
// //   const handleOtpPaste = (e: React.ClipboardEvent) => {
// //     const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
// //     if (pasted) {
// //       const newOtp = [...emailOtp];
// //       pasted.split('').forEach((char, i) => { if(i<4) newOtp[i] = char; });
// //       setEmailOtp(newOtp);
// //       if (pasted.length >= 4) {
// //         handleVerifyOtp(pasted.slice(0,4));
// //       } else {
// //         otpInputRefs.current[pasted.length]?.focus();
// //       }
// //     }
// //   };

// //   // Address State
// //   const [addresses, setAddresses] = useState<any[]>([]);
// //   const [consultations, setConsultations] = useState<any[]>([]);
// //   const [isConsultationsLoading, setIsConsultationsLoading] = useState(false);

// //   const [isAddingAddress, setIsAddingAddress] = useState(false);
// //   const [newAddrForm, setNewAddrForm] = useState({ 
// //     type: 'Home', 
// //     name: '',
// //     mobile: '',
// //     houseNo: '',
// //     street: '', 
// //     landmark: '',
// //     pincode: '',
// //     city: '', 
// //     state: ''
// //   });

// //   useEffect(() => {
// //     if (!isLoading && !user) {
// //       navigate('/login');
// //     }
// //   }, [isLoading, user, navigate]);

// //   useEffect(() => {
// //     if (!isLoading && user && activeTab === 'consultations') {
// //       setIsConsultationsLoading(true);
// //       fetchApi('/api/consultations/list/')
// //         .then(data => setConsultations(data))
// //         .catch(err => console.error(err))
// //         .finally(() => setIsConsultationsLoading(false));
// //     }
// //   }, [user, activeTab, isLoading]);

// //   if (isLoading) {
// //     return (
// //       <PageTransition>
// //         <ProfileSkeleton />
// //       </PageTransition>
// //     );
// //   }

// //   if (!user) return null;

// //   const handleLogout = async () => {
// //     await logout();
// //     navigate('/');
// //   };

// //   const setDefaultAddress = (id: string) => {
// //     setAddresses(prev => prev.map(addr => ({
// //       ...addr,
// //       isDefault: addr.id === id
// //     })));
// //   };

// //   const removeAddress = (id: string) => {
// //     setAddresses(prev => {
// //       const filtered = prev.filter(a => a.id !== id);
// //       if (filtered.length > 0 && !filtered.some(a => a.isDefault)) {
// //         filtered[0].isDefault = true;
// //       }
// //       return filtered;
// //     });
// //   };

// //   const handleSaveAddress = (e: FormEvent) => {
// //     e.preventDefault();
// //     if (!newAddrForm.name || !newAddrForm.mobile || !newAddrForm.houseNo || !newAddrForm.street || !newAddrForm.city || !newAddrForm.state || !newAddrForm.pincode) return;

// //     const newId = Date.now().toString();
// //     setAddresses(prev => [
// //       ...prev,
// //       { 
// //         id: newId, 
// //         ...newAddrForm,
// //         isDefault: prev.length === 0 
// //       }
// //     ]);
// //     setIsAddingAddress(false);
// //     addToast('Address saved successfully', 'success');
// //     setNewAddrForm({ type: 'Home', name: '', mobile: '', houseNo: '', street: '', landmark: '', pincode: '', city: '', state: '' }); // reset form
// //   };

// //   return (
// //     <PageTransition>
// //       <main className="w-full bg-stone/30 min-h-[calc(100vh-100px)] py-[48px] md:py-[64px]">
// //         <div className="container-custom">
          
// //           <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-[32px] md:mb-[48px] gap-[16px]">
// //             <h1 className="font-serif text-[36px] tracking-tight">My Account</h1>
// //             <button 
// //               onClick={() => navigate('/')}
// //               className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
// //             >
// //               <ArrowLeft className="w-[14px] h-[14px]" />
// //               BACK TO HOME
// //             </button>
// //           </div>
          
// //           <div className="flex flex-col md:flex-row gap-[32px] items-start">
            
// //             {/* Sidebar Navigation */}
// //             <div className="w-full md:w-[280px] shrink-0">
// //               <div className="bg-paper p-[24px] md:p-[32px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke flex flex-col gap-[8px]">
// //                 <button 
// //                   onClick={() => { setActiveTab('profile'); setIsAddingAddress(false);
// //     addToast('Address saved successfully', 'success'); }}
// //                   className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'profile' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
// //                 >
// //                   <User className="w-[16px] h-[16px]" />
// //                   Profile Details
// //                 </button>
// //                 {/* <button 
// //                   onClick={() => setActiveTab('addresses')}
// //                   className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'addresses' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
// //                 >
// //                   <MapPin className="w-[16px] h-[16px]" />
// //                   Addresses
// //                 </button> */}
// //                 <button 
// //                   onClick={() => setActiveTab('consultations')}
// //                   className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'consultations' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
// //                 >
// //                   <Video className="w-[16px] h-[16px]" />
// //                   Consultations
// //                 </button>
                
// //                 <div className="h-[1px] bg-smoke my-[8px]" />
                
// //                 <button 
// //                   onClick={handleLogout} 
// //                   className="flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold text-graphite hover:text-red-500 hover:bg-red-50 transition-colors"
// //                 >
// //                   <LogOut className="w-[16px] h-[16px]" />
// //                   Sign Out
// //                 </button>
// //               </div>
// //             </div>

// //             {/* Main Content Area */}
// //             <div className="flex-grow w-full min-w-0">
// //               <div className="bg-paper p-[32px] md:p-[48px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke min-h-[400px]">
// //                 <AnimatePresence mode="wait">
                  
// //                                       {activeTab === 'profile' && (
// //                       <motion.div
// //                         key="profile"
// //                         initial={{ opacity: 0, y: 10 }}
// //                         animate={{ opacity: 1, y: 0 }}
// //                         exit={{ opacity: 0, y: -10 }}
// //                         transition={{ duration: 0.3 }}
// //                       >
// //                         <h2 className="font-serif text-[24px] mb-[32px] tracking-tight border-b border-smoke pb-[16px]">Personal Details</h2>
                        
// //                         <div className="grid grid-cols-1 gap-[24px] max-w-[600px]">
// //                           {/* NAME FIELD */}
// //                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
// //                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">User Name</span>
// //                             {editingField === 'name' ? (
// //                               <div className="flex flex-col gap-[12px] mt-[12px]">
// //                                 <div className="grid grid-cols-2 gap-[16px]">
// //                                   <div>
// //                                     <label className="text-[11px] font-semibold text-graphite">Old Name</label>
// //                                     <input type="text" disabled value={user?.name || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
// //                                   </div>
// //                                   <div>
// //                                     <label className="text-[11px] font-semibold text-graphite">New Name</label>
// //                                     <input type="text" value={editName} onChange={e => {setEditName(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
// //                                   </div>
// //                                 </div>
// //                                 {editError && editingField === 'name' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
// //                                 <div className="flex gap-[12px] mt-[8px]">
// //                                   <button onClick={() => handleEditSubmit('name')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE NAME'}</button>
// //                                   <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
// //                                 </div>
// //                               </div>
// //                             ) : (
// //                               <div className="flex justify-between items-center mt-[4px]">
// //                                 <span className="block text-[15px] text-carbon font-medium">{user?.name}</span>
// //                                 <button onClick={() => {setEditingField('name'); setEditName(user?.name || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
// //                               </div>
// //                             )}
// //                           </div>

// //                           {/* MOBILE FIELD */}
// //                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
// //                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</span>
// //                             {editingField === 'mobile' ? (
// //                               <div className="flex flex-col gap-[12px] mt-[12px]">
// //                                 {showEmailOtp ? (
// //                                   <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
// //                                     <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify Mobile Change</h3>
// //                                     <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to your email to authorize changing your mobile to<br/><strong className="text-carbon">{editMobile}</strong></p>
                                    
// //                                     <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
// //                                     {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
// //                                     <div className="mt-[20px] text-[13px] text-graphite text-center">
// //                                       Didn't receive the code?{' '}
// //                                       {resendTimer > 0 ? (
// //                                         <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
// //                                       ) : (
// //                                         <button 
// //                                           type="button" 
// //                                           onClick={handleResendProfileOtp}
// //                                           disabled={isEditLoading}
// //                                           className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
// //                                         >
// //                                           Resend OTP
// //                                         </button>
// //                                       )}
// //                                     </div>
                                    
// //                                     <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE MOBILE AGAIN</button>
// //                                   </div>
// //                                 ) : (
// //                                   <>
// //                                     <div className="grid grid-cols-2 gap-[16px]">
// //                                       <div>
// //                                         <label className="text-[11px] font-semibold text-graphite">Old Mobile</label>
// //                                         <input type="text" disabled value={user?.mobile || 'N/A'} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
// //                                       </div>
// //                                       <div>
// //                                         <label className="text-[11px] font-semibold text-graphite">New Mobile</label>
// //                                         <input type="text" value={editMobile} onChange={e => {setEditMobile(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
// //                                       </div>
// //                                     </div>
// //                                     {editError && editingField === 'mobile' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
// //                                     <div className="flex gap-[12px] mt-[8px]">
// //                                       <button onClick={() => handleEditSubmit('mobile')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE MOBILE'}</button>
// //                                       <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
// //                                     </div>
// //                                   </>
// //                                 )}
// //                               </div>
// //                             ) : (
// //                               <div className="flex justify-between items-center mt-[4px]">
// //                                 <span className="block text-[15px] text-carbon font-medium">{user?.mobile || 'Not set'}</span>
// //                                 <button onClick={() => {setEditingField('mobile'); setEditMobile(user?.mobile || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
// //                               </div>
// //                             )}
// //                           </div>

// //                           {/* EMAIL FIELD */}
// //                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
// //                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Email Address</span>
// //                             {editingField === 'email' ? (
// //                               <div className="flex flex-col gap-[12px] mt-[12px]">
// //                                 {showEmailOtp ? (
// //                                   <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
// //                                     <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify New Email</h3>
// //                                     <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to<br/><strong className="text-carbon">{editEmail}</strong></p>
                                    
// //                                     <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
// //                                     {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
// //                                     <div className="mt-[20px] text-[13px] text-graphite text-center">
// //                                       Didn't receive the code?{' '}
// //                                       {resendTimer > 0 ? (
// //                                         <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
// //                                       ) : (
// //                                         <button 
// //                                           type="button" 
// //                                           onClick={handleResendProfileOtp}
// //                                           disabled={isEditLoading}
// //                                           className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
// //                                         >
// //                                           Resend OTP
// //                                         </button>
// //                                       )}
// //                                     </div>
                                    
// //                                     <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE EMAIL</button>
// //                                   </div>
// //                                 ) : (
// //                                   <>
// //                                     <div className="grid grid-cols-2 gap-[16px]">
// //                                       <div>
// //                                         <label className="text-[11px] font-semibold text-graphite">Old Email</label>
// //                                         <input type="text" disabled value={user?.email || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
// //                                       </div>
// //                                       <div>
// //                                         <label className="text-[11px] font-semibold text-graphite">New Email</label>
// //                                         <input type="email" placeholder="you@gmail.com" value={editEmail} onChange={e => {setEditEmail(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
// //                                       </div>
// //                                     </div>
// //                                     {editError && editingField === 'email' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
// //                                     <div className="flex gap-[12px] mt-[8px]">
// //                                       <button onClick={() => handleEditSubmit('email')} disabled={isEditLoading || !editEmail} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SENDING OTP...' : 'UPDATE & VERIFY'}</button>
// //                                       <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
// //                                     </div>
// //                                   </>
// //                                 )}
// //                               </div>
// //                             ) : (
// //                               <div className="flex justify-between items-center mt-[4px]">
// //                                 <span className="block text-[15px] text-carbon font-medium">{user?.email}</span>
// //                                 <button onClick={() => {setEditingField('email'); setEditEmail(user?.email || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
// //                               </div>
// //                             )}
// //                           </div>
// //                         </div>
// //                       </motion.div>
// //                     )}

// //                   {activeTab === 'addresses' && (
// //                     <motion.div
// //                       key="addresses"
// //                       initial={{ opacity: 0, y: 10 }}
// //                       animate={{ opacity: 1, y: 0 }}
// //                       exit={{ opacity: 0, y: -10 }}
// //                       transition={{ duration: 0.3 }}
// //                     >
// //                       <div className="flex justify-between items-center mb-[32px] border-b border-smoke pb-[16px]">
// //                         <h2 className="font-serif text-[24px] tracking-tight">{isAddingAddress ? 'Add New Address' : 'Saved Addresses'}</h2>
// //                         {!isAddingAddress && (
// //                           <button 
// //                             onClick={() => setIsAddingAddress(true)}
// //                             className="flex items-center gap-[6px] text-[12px] font-bold text-carbon hover:underline underline-offset-4"
// //                           >
// //                             <Plus className="w-[14px] h-[14px]" />
// //                             ADD NEW
// //                           </button>
// //                         )}
// //                         {isAddingAddress && (
// //                           <button 
// //                             onClick={() => setIsAddingAddress(false)}
// //                             className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
// //                           >
// //                             CANCEL
// //                           </button>
// //                         )}
// //                       </div>
                      
// //                       <AnimatePresence mode="wait">
// //                         {isAddingAddress ? (
// //                           <motion.form 
// //                             key="address-form"
// //                             initial={{ opacity: 0, y: 10 }}
// //                             animate={{ opacity: 1, y: 0 }}
// //                             exit={{ opacity: 0, y: -10 }}
// //                             transition={{ duration: 0.3 }}
// //                             onSubmit={handleSaveAddress}
// //                             className="flex flex-col gap-[20px] max-w-[500px]"
// //                           >
// //                             <div>
// //                               <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Address Type</label>
// //                               <div className="flex gap-[12px]">
// //                                 {['Home', 'Office', 'Other'].map(type => (
// //                                   <button
// //                                     key={type}
// //                                     type="button"
// //                                     onClick={() => setNewAddrForm({...newAddrForm, type})}
// //                                     className={`px-[16px] py-[8px] rounded-lg text-[13px] font-medium border transition-colors ${newAddrForm.type === type ? 'border-carbon bg-stone/30 text-carbon' : 'border-smoke text-graphite hover:border-carbon/30'}`}
// //                                   >
// //                                     {type}
// //                                   </button>
// //                                 ))}
// //                               </div>
// //                             </div>

// //                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
// //                               <div>
// //                                 <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Name</label>
// //                                 <input 
// //                                   type="text" 
// //                                   required
// //                                   value={newAddrForm.name}
// //                                   onChange={e => setNewAddrForm({...newAddrForm, name: e.target.value})}
// //                                   placeholder="Jane Doe" 
// //                                   className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                                 />
// //                               </div>
// //                               <div>
// //                                 <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</label>
// //                                 <input 
// //                                   type="tel" 
// //                                   required
// //                                   maxLength={10}
// //                                   value={newAddrForm.mobile}
// //                                   onChange={e => setNewAddrForm({...newAddrForm, mobile: e.target.value.replace(/\D/g, '')})}
// //                                   placeholder="9876543210" 
// //                                   className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                                 />
// //                               </div>
// //                             </div>

// //                             <div>
// //                               <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">House number or Flat number</label>
// //                               <input 
// //                                 type="text" 
// //                                 required
// //                                 value={newAddrForm.houseNo}
// //                                 onChange={e => setNewAddrForm({...newAddrForm, houseNo: e.target.value})}
// //                                 placeholder="Apt 4B" 
// //                                 className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                               />
// //                             </div>
                            
// //                             <div>
// //                               <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Street or Area</label>
// //                               <input 
// //                                 type="text" 
// //                                 required
// //                                 value={newAddrForm.street}
// //                                 onChange={e => setNewAddrForm({...newAddrForm, street: e.target.value})}
// //                                 placeholder="123 Main St" 
// //                                 className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                               />
// //                             </div>
                            
// //                             <div>
// //                               <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Landmark (Optional)</label>
// //                               <input 
// //                                 type="text" 
// //                                 value={newAddrForm.landmark}
// //                                 onChange={e => setNewAddrForm({...newAddrForm, landmark: e.target.value})}
// //                                 placeholder="Near Central Park" 
// //                                 className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                               />
// //                             </div>
                            
// //                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
// //                               <div>
// //                                 <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">6 Digit Pin Code</label>
// //                                 <input 
// //                                   type="text" 
// //                                   required
// //                                   maxLength={6}
// //                                   value={newAddrForm.pincode}
// //                                   onChange={e => setNewAddrForm({...newAddrForm, pincode: e.target.value.replace(/\D/g, '')})}
// //                                   placeholder="400001" 
// //                                   className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                                 />
// //                               </div>
// //                               <div>
// //                                 <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Town/City</label>
// //                                 <input 
// //                                   type="text" 
// //                                   required
// //                                   value={newAddrForm.city}
// //                                   onChange={e => setNewAddrForm({...newAddrForm, city: e.target.value})}
// //                                   placeholder="Mumbai" 
// //                                   className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                                 />
// //                               </div>
// //                             </div>
                            
// //                             <div>
// //                               <label className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">State</label>
// //                               <input 
// //                                 type="text" 
// //                                 required
// //                                 value={newAddrForm.state}
// //                                 onChange={e => setNewAddrForm({...newAddrForm, state: e.target.value})}
// //                                 placeholder="MH" 
// //                                 className="input-field !bg-transparent text-[14px] py-[12px] focus:ring-1 focus:ring-carbon outline-none transition-shadow w-full" 
// //                               />
// //                             </div>
                            
// //                             <button type="submit" className="btn-primary mt-[16px] py-[14px] w-full">
// //                               SAVE ADDRESS
// //                             </button>
// //                           </motion.form>
// //                         ) : (
// //                           <motion.div 
// //                             key="address-list"
// //                             initial={{ opacity: 0 }}
// //                             animate={{ opacity: 1 }}
// //                             exit={{ opacity: 0 }}
// //                             className="grid grid-cols-1 gap-[24px]"
// //                           >
// //                             <AnimatePresence mode="popLayout">
// //                               {addresses.map((addr) => (
// //                                 <motion.div 
// //                                   layout
// //                                   initial={{ opacity: 0, scale: 0.98 }}
// //                                   animate={{ opacity: 1, scale: 1 }}
// //                                   exit={{ opacity: 0, scale: 0.95 }}
// //                                   transition={{ duration: 0.3 }}
// //                                   key={addr.id}
// //                                   className={`relative p-[24px] rounded-xl border transition-colors ${addr.isDefault ? 'border-carbon bg-stone/20' : 'border-smoke bg-paper hover:border-carbon/30'}`}
// //                                 >
// //                                   {addr.isDefault && (
// //                                     <div className="absolute top-[24px] right-[24px] flex items-center gap-[4px] text-[11px] font-bold text-green-600 bg-green-50 px-[8px] py-[4px] rounded-full">
// //                                       <Check className="w-[12px] h-[12px]" />
// //                                       DEFAULT
// //                                     </div>
// //                                   )}
                                  
// //                                   <div className="flex items-start gap-[16px]">
// //                                     <div className="mt-[2px] text-carbon">
// //                                       <MapPin className="w-[20px] h-[20px]" />
// //                                     </div>
// //                                     <div className="flex flex-col gap-[4px] pr-[80px]">
// //                                       <span className="text-[14px] font-bold text-carbon">{addr.name} <span className="text-graphite font-normal ml-[8px]">({addr.type})</span></span>
// //                                       <span className="text-[13px] text-graphite leading-relaxed">{addr.houseNo}, {addr.street}</span>
// //                                       {addr.landmark && <span className="text-[13px] text-graphite leading-relaxed">Landmark: {addr.landmark}</span>}
// //                                       <span className="text-[13px] text-graphite leading-relaxed">{addr.city}, {addr.state} {addr.pincode}</span>
// //                                       <span className="text-[13px] text-graphite leading-relaxed mt-[4px]">Phone: +91 {addr.mobile}</span>
// //                                     </div>
// //                                   </div>

// //                                   <div className="mt-[24px] flex items-center gap-[16px] pt-[16px] border-t border-smoke/60">
// //                                     {!addr.isDefault && (
// //                                       <button 
// //                                         onClick={() => setDefaultAddress(addr.id)}
// //                                         className="text-[12px] font-semibold text-carbon hover:underline underline-offset-4"
// //                                       >
// //                                         Set as Default
// //                                       </button>
// //                                     )}
// //                                     <button 
// //                                       onClick={() => removeAddress(addr.id)}
// //                                       className={`text-[12px] font-semibold flex items-center gap-[4px] ${addr.isDefault ? 'text-red-500 hover:text-red-600' : 'text-graphite hover:text-red-500'} transition-colors ml-auto`}
// //                                     >
// //                                       <Trash2 className="w-[14px] h-[14px]" />
// //                                       Remove
// //                                     </button>
// //                                   </div>
// //                                 </motion.div>
// //                               ))}
// //                             </AnimatePresence>
// //                           </motion.div>
// //                         )}
// //                       </AnimatePresence>

// //                     </motion.div>
// //                   )}

// //                   {activeTab === 'consultations' && (
// //                     <motion.div
// //                       key="consultations"
// //                       initial={{ opacity: 0, y: 10 }}
// //                       animate={{ opacity: 1, y: 0 }}
// //                       exit={{ opacity: 0, y: -10 }}
// //                       transition={{ duration: 0.3 }}
// //                     >
// //                       <div className="flex justify-between items-center mb-[32px] border-b border-smoke pb-[16px]">
// //                         <h2 className="font-serif text-[24px] tracking-tight">Video Consultations</h2>
// //                         <button 
// //                           onClick={() => window.dispatchEvent(new CustomEvent('open-consultation'))}
// //                           className="flex items-center gap-[6px] text-[12px] font-bold text-carbon hover:underline underline-offset-4"
// //                         >
// //                           <Plus className="w-[14px] h-[14px]" />
// //                           BOOK NEW
// //                         </button>
// //                       </div>

// //                       <div className="grid grid-cols-1 gap-[24px]">
// //                         {isConsultationsLoading ? (
// //                           <ConsultationListSkeleton />
// //                         ) : consultations.length === 0 ? (
// //                           <div className="text-center py-[48px] text-graphite text-[14px]">
// //                             You have no video consultations booked.
// //                           </div>
// //                         ) : (
// //                           consultations.map((consult) => (
// //                             <div key={consult.id} className="border border-smoke rounded-xl p-[24px] bg-stone/20 hover:border-carbon/30 transition-colors relative">
// //                               <div className="absolute top-[24px] right-[24px]">
// //                                 <span className={`px-[12px] py-[4px] rounded-full text-[10px] font-bold uppercase tracking-wider ${
// //                                   consult.status === 'Completed' ? 'bg-green-100 text-green-700' :
// //                                   consult.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
// //                                   consult.status === 'Rejected' ? 'bg-orange-100 text-orange-700' :
// //                                   'bg-blue-100 text-blue-700'
// //                                 }`}>
// //                                   {consult.status}
// //                                 </span>
// //                               </div>
                              
// //                               <h3 className="text-[16px] font-bold text-carbon mb-[16px] pr-[100px]">{consult.service || 'Video Consultation'}</h3>
                              
// //                               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-[16px] gap-x-[24px]">
// //                                 <div>
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Appointment Date</span>
// //                                   <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
// //                                     <Calendar className="w-[14px] h-[14px] text-graphite" />
// //                                     {consult.date}
// //                                   </div>
// //                                 </div>
// //                                 <div>
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Time Slot</span>
// //                                   <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
// //                                     <Clock className="w-[14px] h-[14px] text-graphite" />
// //                                     {consult.time_slot || consult.time}
// //                                   </div>
// //                                 </div>
// //                                 <div>
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Topic</span>
// //                                   <span className="block text-[13px] text-carbon font-medium">{consult.topic || 'Not specified'}</span>
// //                                 </div>
// //                                 <div>
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Name</span>
// //                                   <span className="block text-[13px] text-carbon font-medium">{consult.full_name || consult.name}</span>
// //                                 </div>
// //                                 <div>
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Mobile</span>
// //                                   <span className="block text-[13px] text-carbon font-medium">+91 {consult.mobile}</span>
// //                                 </div>
// //                                 <div className="sm:col-span-2 lg:col-span-1">
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Email</span>
// //                                   <span className="block text-[13px] text-carbon font-medium">{consult.email}</span>
// //                                 </div>
// //                               </div>
                              
// //                               {consult.notes && (
// //                                 <div className="mt-[16px] pt-[16px] border-t border-smoke">
// //                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Notes</span>
// //                                   <span className="block text-[13px] text-graphite leading-relaxed">{consult.notes}</span>
// //                                 </div>
// //                               )}
// //                             </div>
// //                           ))
// //                         )}
// //                       </div>
// //                     </motion.div>
// //                   )}

// //                 </AnimatePresence>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </main>
// //     </PageTransition>
// //   );
// // }




// import { useState, useEffect, useRef } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { useToast } from '../context/ToastContext';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { User, LogOut, Plus, ArrowLeft, Video, Calendar, Clock } from 'lucide-react';
// import PageTransition from '../components/PageTransition';
// import { ProfileSkeleton, ConsultationListSkeleton } from '../components/Skeletons';
// import { fetchApi } from '../api';
// import { OrbitOtp } from '../components/OrbitOtp';

// type Tab = 'profile' | 'consultations';

// export default function Profile() {
//   const { user, isLoading, logout, updateUser } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { addToast } = useToast();
//   const [activeTab, setActiveTab] = useState<Tab>(location.state?.activeTab || 'profile');

//   useEffect(() => {
//     if (location.state?.activeTab) {
//       setActiveTab(location.state.activeTab);
//     }
//   }, [location.state]);
//   // Profile Edit State
//   const [editingField, setEditingField] = useState<'name' | 'mobile' | 'email' | null>(null);
//   const [editName, setEditName] = useState(user?.name || '');
//   const [editMobile, setEditMobile] = useState('9876543210');
//   const [editEmail, setEditEmail] = useState(user?.email || '');
//   const [editError, setEditError] = useState<string | null>(null);
//   const [isEditLoading, setIsEditLoading] = useState(false);
//   const [showEmailOtp, setShowEmailOtp] = useState(false);
//   const [isOtpSuccess, setIsOtpSuccess] = useState(false);
//   const [emailOtp, setEmailOtp] = useState(['', '', '', '']);
//   const [resendTimer, setResendTimer] = useState(120);
//   const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

//   useEffect(() => {
//     let interval: ReturnType<typeof setInterval>;
//     if (showEmailOtp && resendTimer > 0 && !isOtpSuccess) {
//       interval = setInterval(() => {
//         setResendTimer(prev => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [showEmailOtp, resendTimer, isOtpSuccess]);

//   useEffect(() => {
//     if (showEmailOtp) {
//       setResendTimer(120);
//     }
//   }, [showEmailOtp]);

//   const handleResendProfileOtp = async () => {
//     if (resendTimer > 0 || isEditLoading) return;
//     setIsEditLoading(true);
//     setEditError(null);

//     try {
//       if (editingField === 'mobile') {
//         await fetchApi('/api/auth/change-mobile/', {
//           method: 'POST',
//           body: JSON.stringify({ mobile: editMobile })
//         });
//       } else {
//         await fetchApi('/api/auth/change-email/', {
//           method: 'POST',
//           body: JSON.stringify({ new_email: editEmail })
//         });
//       }

//       setResendTimer(120);
//       addToast('OTP resent successfully', 'success');
//     } catch (error: any) {
//       const msg = error.message || 'Error resending OTP';
//       setEditError(msg);
//       addToast(msg, 'error');
//     } finally {
//       setIsEditLoading(false);
//     }
//   };

//   const handleEditSubmit = async (field: 'name' | 'mobile' | 'email') => {
//     setEditError(null);
//     setIsEditLoading(true);

//     if (field === 'name') {
//       if (editName.trim() === user?.name?.trim()) {
//         setEditError('Name is identical to current data.');
//         setIsEditLoading(false);
//         return;
//       }
//       try {
//         const [firstName, ...rest] = editName.split(' ');
//         const lastName = rest.join(' ') || '';
//         await fetchApi('/api/auth/change-name/', {
//           method: 'POST',
//           body: JSON.stringify({ first_name: firstName, last_name: lastName })
//         });
        
//         await new Promise(r => setTimeout(r, 600));
//         addToast('Name updated successfully', 'success');
//         updateUser({ name: editName });
//         setEditingField(null);
//         setIsEditLoading(false);
//       } catch (err: any) {
//         setEditError(err.message || 'Failed to update name');
//         setIsEditLoading(false);
//       }
//     } 
//     else if (field === 'mobile') {
//       if (editMobile.trim() === user?.mobile?.trim()) {
//         setEditError('Mobile number is identical to current data.');
//         setIsEditLoading(false);
//         return;
//       }
//       try {
//         await fetchApi('/api/auth/change-mobile/', {
//           method: 'POST',
//           body: JSON.stringify({ mobile: editMobile })
//         });
        
//         await new Promise(r => setTimeout(r, 600));
//         addToast(`OTP sent to your current email to verify mobile change`, 'success');
//         setShowEmailOtp(true); // We can reuse the OTP UI state
//         setIsEditLoading(false);
//       } catch (err: any) {
//         const errMsg = err.message || 'Failed to initiate mobile change';
//         setEditError(errMsg);
//         addToast(errMsg, 'error');
//         setIsEditLoading(false);
//       }
//     } 
//     else if (field === 'email') {
//       if (editEmail.trim().toLowerCase() === user?.email?.trim().toLowerCase()) {
//         setEditError('Email is identical to current data.');
//         setIsEditLoading(false);
//         return;
//       }
//       if (!editEmail.toLowerCase().endsWith('@gmail.com')) {
//         setEditError('Only @gmail.com emails are accepted');
//         setIsEditLoading(false);
//         return;
//       }
//       try {
//         await fetchApi('/api/auth/change-email/', {
//           method: 'POST',
//           body: JSON.stringify({ new_email: editEmail })
//         });
        
//         await new Promise(r => setTimeout(r, 600));
//         setShowEmailOtp(true);
//         addToast(`OTP sent to ${editEmail}`, 'success');
//         setIsEditLoading(false);
//       } catch (err: any) {
//         setEditError(err.message || 'Failed to initiate email change');
//         setIsEditLoading(false);
//       }
//     }
//   };

//   const handleVerifyOtp = async (code: string) => {
//     setEditError(null);
//     setIsEditLoading(true);
    
//     try {
//       let purpose = editingField === 'mobile' ? 'change_mobile' : 'change_email';
//       let emailForVerify = editingField === 'mobile' ? user?.email : editEmail;
      
//       await fetchApi('/api/auth/confirm-change/', {
//         method: 'POST',
//         body: JSON.stringify({ email: emailForVerify, purpose, otp: code })
//       });

//       await new Promise(r => setTimeout(r, 800));
//       setIsEditLoading(false);
//       setIsOtpSuccess(true);
//       addToast(`${editingField === 'mobile' ? 'Mobile Number' : 'Email'} updated successfully!`, 'success');
      
//       if (editingField === 'mobile') {
//         updateUser({ mobile: editMobile });
//       } else {
//         updateUser({ email: editEmail });
//       }

//       setTimeout(() => {
//         setShowEmailOtp(false);
//         setEditingField(null);
//         setEmailOtp(['', '', '', '']);
//         setIsOtpSuccess(false);
//       }, 2000);
//     } catch (err: any) {
//       setEditError(err.message || 'Invalid OTP. Please try again.');
//       setEmailOtp(['', '', '', '']);
//       otpInputRefs.current[0]?.focus();
//       setIsEditLoading(false);
//     }
//   };

//   const handleOtpChange = (index: number, value: string) => {
//     if (isEditLoading) return;
//     if (value && !/^\d+$/.test(value)) return;
//     if (editError) setEditError(null);
    
//     const newOtp = [...emailOtp];
//     newOtp[index] = value;
//     setEmailOtp(newOtp);
//     if (value && index < 3) {
//       otpInputRefs.current[index + 1]?.focus();
//     }
//       if (index === 3 && value && newOtp.every(d => d !== '')) {
//       handleVerifyOtp(newOtp.join(''));
//     }
//   };
//   const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === 'Backspace' && !emailOtp[index] && index > 0) {
//       otpInputRefs.current[index - 1]?.focus();
//     }
//   };
//   const handleOtpPaste = (e: React.ClipboardEvent) => {
//     const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
//     if (pasted) {
//       const newOtp = [...emailOtp];
//       pasted.split('').forEach((char, i) => { if(i<4) newOtp[i] = char; });
//       setEmailOtp(newOtp);
//       if (pasted.length >= 4) {
//         handleVerifyOtp(pasted.slice(0,4));
//       } else {
//         otpInputRefs.current[pasted.length]?.focus();
//       }
//     }
//   };

//   const [consultations, setConsultations] = useState<any[]>([]);
//   const [isConsultationsLoading, setIsConsultationsLoading] = useState(false);

//   useEffect(() => {
//     if (!isLoading && !user) {
//       navigate('/login');
//     }
//   }, [isLoading, user, navigate]);

//   useEffect(() => {
//     if (!isLoading && user && activeTab === 'consultations') {
//       setIsConsultationsLoading(true);
//       fetchApi('/api/consultations/list/')
//         .then(data => setConsultations(data))
//         .catch(err => console.error(err))
//         .finally(() => setIsConsultationsLoading(false));
//     }
//   }, [user, activeTab, isLoading]);

//   if (isLoading) {
//     return (
//       <PageTransition>
//         <ProfileSkeleton />
//       </PageTransition>
//     );
//   }

//   if (!user) return null;

//   const handleLogout = async () => {
//     await logout();
//     navigate('/');
//   };

//   return (
//     <PageTransition>
//       <main className="w-full bg-stone/30 min-h-[calc(100vh-100px)] py-[48px] md:py-[64px]">
//         <div className="container-custom">
          
//           <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-[32px] md:mb-[48px] gap-[16px]">
//             <h1 className="font-serif text-[36px] tracking-tight">My Account</h1>
//             <button 
//               onClick={() => navigate('/')}
//               className="flex items-center gap-[6px] text-[12px] font-bold text-graphite hover:text-carbon transition-colors"
//             >
//               <ArrowLeft className="w-[14px] h-[14px]" />
//               BACK TO HOME
//             </button>
//           </div>
          
//           <div className="flex flex-col md:flex-row gap-[32px] items-start">
            
//             {/* Sidebar Navigation */}
//             <div className="w-full md:w-[280px] shrink-0">
//               <div className="bg-paper p-[24px] md:p-[32px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke flex flex-col gap-[8px]">
//                 <button 
//                   onClick={() => setActiveTab('profile')}
//                   className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'profile' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
//                 >
//                   <User className="w-[16px] h-[16px]" />
//                   Profile Details
//                 </button>
//                 <button 
//                   onClick={() => setActiveTab('consultations')}
//                   className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'consultations' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
//                 >
//                   <Video className="w-[16px] h-[16px]" />
//                   Consultations
//                 </button>
                
//                 <div className="h-[1px] bg-smoke my-[8px]" />
                
//                 <button 
//                   onClick={handleLogout} 
//                   className="flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold text-graphite hover:text-red-500 hover:bg-red-50 transition-colors"
//                 >
//                   <LogOut className="w-[16px] h-[16px]" />
//                   Sign Out
//                 </button>
//               </div>
//             </div>

//             {/* Main Content Area */}
//             <div className="flex-grow w-full min-w-0">
//               <div className="bg-paper p-[32px] md:p-[48px] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-smoke min-h-[400px]">
//                 <AnimatePresence mode="wait">
                  
//                                       {activeTab === 'profile' && (
//                       <motion.div
//                         key="profile"
//                         initial={{ opacity: 0, y: 10 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0, y: -10 }}
//                         transition={{ duration: 0.3 }}
//                       >
//                         <h2 className="font-serif text-[24px] mb-[32px] tracking-tight border-b border-smoke pb-[16px]">Personal Details</h2>
                        
//                         <div className="grid grid-cols-1 gap-[24px] max-w-[600px]">
//                           {/* NAME FIELD */}
//                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
//                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">User Name</span>
//                             {editingField === 'name' ? (
//                               <div className="flex flex-col gap-[12px] mt-[12px]">
//                                 <div className="grid grid-cols-2 gap-[16px]">
//                                   <div>
//                                     <label className="text-[11px] font-semibold text-graphite">Old Name</label>
//                                     <input type="text" disabled value={user?.name || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
//                                   </div>
//                                   <div>
//                                     <label className="text-[11px] font-semibold text-graphite">New Name</label>
//                                     <input type="text" value={editName} onChange={e => {setEditName(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
//                                   </div>
//                                 </div>
//                                 {editError && editingField === 'name' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
//                                 <div className="flex gap-[12px] mt-[8px]">
//                                   <button onClick={() => handleEditSubmit('name')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE NAME'}</button>
//                                   <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
//                                 </div>
//                               </div>
//                             ) : (
//                               <div className="flex justify-between items-center mt-[4px]">
//                                 <span className="block text-[15px] text-carbon font-medium">{user?.name}</span>
//                                 <button onClick={() => {setEditingField('name'); setEditName(user?.name || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
//                               </div>
//                             )}
//                           </div>

//                           {/* MOBILE FIELD */}
//                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
//                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</span>
//                             {editingField === 'mobile' ? (
//                               <div className="flex flex-col gap-[12px] mt-[12px]">
//                                 {showEmailOtp ? (
//                                   <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
//                                     <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify Mobile Change</h3>
//                                     <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to your email to authorize changing your mobile to<br/><strong className="text-carbon">{editMobile}</strong></p>
                                    
//                                     <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
//                                     {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
//                                     <div className="mt-[20px] text-[13px] text-graphite text-center">
//                                       Didn't receive the code?{' '}
//                                       {resendTimer > 0 ? (
//                                         <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
//                                       ) : (
//                                         <button 
//                                           type="button" 
//                                           onClick={handleResendProfileOtp}
//                                           disabled={isEditLoading}
//                                           className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
//                                         >
//                                           Resend OTP
//                                         </button>
//                                       )}
//                                     </div>
                                    
//                                     <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE MOBILE AGAIN</button>
//                                   </div>
//                                 ) : (
//                                   <>
//                                     <div className="grid grid-cols-2 gap-[16px]">
//                                       <div>
//                                         <label className="text-[11px] font-semibold text-graphite">Old Mobile</label>
//                                         <input type="text" disabled value={user?.mobile || 'N/A'} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
//                                       </div>
//                                       <div>
//                                         <label className="text-[11px] font-semibold text-graphite">New Mobile</label>
//                                         <input type="text" value={editMobile} onChange={e => {setEditMobile(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
//                                       </div>
//                                     </div>
//                                     {editError && editingField === 'mobile' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
//                                     <div className="flex gap-[12px] mt-[8px]">
//                                       <button onClick={() => handleEditSubmit('mobile')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE MOBILE'}</button>
//                                       <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
//                                     </div>
//                                   </>
//                                 )}
//                               </div>
//                             ) : (
//                               <div className="flex justify-between items-center mt-[4px]">
//                                 <span className="block text-[15px] text-carbon font-medium">{user?.mobile || 'Not set'}</span>
//                                 <button onClick={() => {setEditingField('mobile'); setEditMobile(user?.mobile || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
//                               </div>
//                             )}
//                           </div>

//                           {/* EMAIL FIELD */}
//                           <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
//                             <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Email Address</span>
//                             {editingField === 'email' ? (
//                               <div className="flex flex-col gap-[12px] mt-[12px]">
//                                 {showEmailOtp ? (
//                                   <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
//                                     <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify New Email</h3>
//                                     <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to<br/><strong className="text-carbon">{editEmail}</strong></p>
                                    
//                                     <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
//                                     {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
//                                     <div className="mt-[20px] text-[13px] text-graphite text-center">
//                                       Didn't receive the code?{' '}
//                                       {resendTimer > 0 ? (
//                                         <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
//                                       ) : (
//                                         <button 
//                                           type="button" 
//                                           onClick={handleResendProfileOtp}
//                                           disabled={isEditLoading}
//                                           className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
//                                         >
//                                           Resend OTP
//                                         </button>
//                                       )}
//                                     </div>
                                    
//                                     <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE EMAIL</button>
//                                   </div>
//                                 ) : (
//                                   <>
//                                     <div className="grid grid-cols-2 gap-[16px]">
//                                       <div>
//                                         <label className="text-[11px] font-semibold text-graphite">Old Email</label>
//                                         <input type="text" disabled value={user?.email || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
//                                       </div>
//                                       <div>
//                                         <label className="text-[11px] font-semibold text-graphite">New Email</label>
//                                         <input type="email" placeholder="you@gmail.com" value={editEmail} onChange={e => {setEditEmail(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
//                                       </div>
//                                     </div>
//                                     {editError && editingField === 'email' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
//                                     <div className="flex gap-[12px] mt-[8px]">
//                                       <button onClick={() => handleEditSubmit('email')} disabled={isEditLoading || !editEmail} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SENDING OTP...' : 'UPDATE & VERIFY'}</button>
//                                       <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
//                                     </div>
//                                   </>
//                                 )}
//                               </div>
//                             ) : (
//                               <div className="flex justify-between items-center mt-[4px]">
//                                 <span className="block text-[15px] text-carbon font-medium">{user?.email}</span>
//                                 <button onClick={() => {setEditingField('email'); setEditEmail(user?.email || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       </motion.div>
//                     )}

//                   {activeTab === 'consultations' && (
//                     <motion.div
//                       key="consultations"
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <div className="flex justify-between items-center mb-[32px] border-b border-smoke pb-[16px]">
//                         <h2 className="font-serif text-[24px] tracking-tight">Video Consultations</h2>
//                         <button 
//                           onClick={() => window.dispatchEvent(new CustomEvent('open-consultation'))}
//                           className="flex items-center gap-[6px] text-[12px] font-bold text-carbon hover:underline underline-offset-4"
//                         >
//                           <Plus className="w-[14px] h-[14px]" />
//                           BOOK NEW
//                         </button>
//                       </div>

//                       <div className="grid grid-cols-1 gap-[24px]">
//                         {isConsultationsLoading ? (
//                           <ConsultationListSkeleton />
//                         ) : consultations.length === 0 ? (
//                           <div className="text-center py-[48px] text-graphite text-[14px]">
//                             You have no video consultations booked.
//                           </div>
//                         ) : (
//                           consultations.map((consult) => (
//                             <div key={consult.id} className="border border-smoke rounded-xl p-[24px] bg-stone/20 hover:border-carbon/30 transition-colors relative">
//                               <div className="absolute top-[24px] right-[24px]">
//                                 <span className={`px-[12px] py-[4px] rounded-full text-[10px] font-bold uppercase tracking-wider ${
//                                   consult.status === 'Completed' ? 'bg-green-100 text-green-700' :
//                                   consult.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
//                                   consult.status === 'Rejected' ? 'bg-orange-100 text-orange-700' :
//                                   'bg-blue-100 text-blue-700'
//                                 }`}>
//                                   {consult.status}
//                                 </span>
//                               </div>
                              
//                               <h3 className="text-[16px] font-bold text-carbon mb-[16px] pr-[100px]">{consult.service || 'Video Consultation'}</h3>
                              
//                               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-[16px] gap-x-[24px]">
//                                 <div>
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Appointment Date</span>
//                                   <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
//                                     <Calendar className="w-[14px] h-[14px] text-graphite" />
//                                     {consult.date}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Time Slot</span>
//                                   <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
//                                     <Clock className="w-[14px] h-[14px] text-graphite" />
//                                     {consult.time_slot || consult.time}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Topic</span>
//                                   <span className="block text-[13px] text-carbon font-medium">{consult.topic || 'Not specified'}</span>
//                                 </div>
//                                 <div>
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Name</span>
//                                   <span className="block text-[13px] text-carbon font-medium">{consult.full_name || consult.name}</span>
//                                 </div>
//                                 <div>
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Mobile</span>
//                                   <span className="block text-[13px] text-carbon font-medium">+91 {consult.mobile}</span>
//                                 </div>
//                                 <div className="sm:col-span-2 lg:col-span-1">
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Email</span>
//                                   <span className="block text-[13px] text-carbon font-medium">{consult.email}</span>
//                                 </div>
//                               </div>
                              
//                               {consult.notes && (
//                                 <div className="mt-[16px] pt-[16px] border-t border-smoke">
//                                   <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Notes</span>
//                                   <span className="block text-[13px] text-graphite leading-relaxed">{consult.notes}</span>
//                                 </div>
//                               )}
//                             </div>
//                           ))
//                         )}
//                       </div>
//                     </motion.div>
//                   )}

//                 </AnimatePresence>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </PageTransition>
//   );
// }






import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, Plus, ArrowLeft, Video, Calendar, Clock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { ProfileSkeleton, ConsultationListSkeleton } from '../components/Skeletons';
import { fetchApi } from '../api';
import { OrbitOtp } from '../components/OrbitOtp';

type Tab = 'profile' | 'consultations';

export default function Profile() {
  const { user, isLoading, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState<Tab>(location.state?.activeTab || 'profile');

  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);
  // Profile Edit State
  const [editingField, setEditingField] = useState<'name' | 'mobile' | 'email' | null>(null);
  const [editName, setEditName] = useState(user?.name || '');
  const [editMobile, setEditMobile] = useState(user?.mobile || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditMobile(user.mobile || '');
      setEditEmail(user.email || '');
    }
  }, [user]);
  const [editError, setEditError] = useState<string | null>(null);
  const [isEditLoading, setIsEditLoading] = useState(false);
  const [showEmailOtp, setShowEmailOtp] = useState(false);
  const [isOtpSuccess, setIsOtpSuccess] = useState(false);
  const [emailOtp, setEmailOtp] = useState(['', '', '', '']);
  const [resendTimer, setResendTimer] = useState(120);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (showEmailOtp && resendTimer > 0 && !isOtpSuccess) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [showEmailOtp, resendTimer, isOtpSuccess]);

  useEffect(() => {
    if (showEmailOtp) {
      setResendTimer(120);
    }
  }, [showEmailOtp]);

  const handleResendProfileOtp = async () => {
    if (resendTimer > 0 || isEditLoading) return;
    setIsEditLoading(true);
    setEditError(null);

    try {
      if (editingField === 'mobile') {
        await fetchApi('/api/auth/change-mobile/', {
          method: 'POST',
          body: JSON.stringify({ mobile: editMobile })
        });
      } else {
        await fetchApi('/api/auth/change-email/', {
          method: 'POST',
          body: JSON.stringify({ new_email: editEmail })
        });
      }

      setResendTimer(120);
      addToast('OTP resent successfully', 'success');
    } catch (error: any) {
      const msg = error.message || 'Error resending OTP';
      setEditError(msg);
      addToast(msg, 'error');
    } finally {
      setIsEditLoading(false);
    }
  };

  const handleEditSubmit = async (field: 'name' | 'mobile' | 'email') => {
    setEditError(null);
    setIsEditLoading(true);

    if (field === 'name') {
      if (editName.trim() === user?.name?.trim()) {
        setEditError('Name is identical to current data.');
        setIsEditLoading(false);
        return;
      }
      try {
        const [firstName, ...rest] = editName.split(' ');
        const lastName = rest.join(' ') || '';
        await fetchApi('/api/auth/change-name/', {
          method: 'POST',
          body: JSON.stringify({ first_name: firstName, last_name: lastName })
        });
        
        await new Promise(r => setTimeout(r, 600));
        addToast('Name updated successfully', 'success');
        updateUser({ name: editName });
        setEditingField(null);
        setIsEditLoading(false);
      } catch (err: any) {
        setEditError(err.message || 'Failed to update name');
        setIsEditLoading(false);
      }
    } 
    else if (field === 'mobile') {
      if (editMobile.trim() === user?.mobile?.trim()) {
        setEditError('Mobile number is identical to current data.');
        setIsEditLoading(false);
        return;
      }
      try {
        await fetchApi('/api/auth/change-mobile/', {
          method: 'POST',
          body: JSON.stringify({ mobile: editMobile })
        });
        
        await new Promise(r => setTimeout(r, 600));
        addToast(`OTP sent to your current email to verify mobile change`, 'success');
        setShowEmailOtp(true); // We can reuse the OTP UI state
        setIsEditLoading(false);
      } catch (err: any) {
        const errMsg = err.message || 'Failed to initiate mobile change';
        setEditError(errMsg);
        addToast(errMsg, 'error');
        setIsEditLoading(false);
      }
    } 
    else if (field === 'email') {
      if (editEmail.trim().toLowerCase() === user?.email?.trim().toLowerCase()) {
        setEditError('Email is identical to current data.');
        setIsEditLoading(false);
        return;
      }
      if (!editEmail.toLowerCase().endsWith('@gmail.com')) {
        setEditError('Only @gmail.com emails are accepted');
        setIsEditLoading(false);
        return;
      }
      try {
        await fetchApi('/api/auth/change-email/', {
          method: 'POST',
          body: JSON.stringify({ new_email: editEmail })
        });
        
        await new Promise(r => setTimeout(r, 600));
        setShowEmailOtp(true);
        addToast(`OTP sent to ${editEmail}`, 'success');
        setIsEditLoading(false);
      } catch (err: any) {
        setEditError(err.message || 'Failed to initiate email change');
        setIsEditLoading(false);
      }
    }
  };

  const handleVerifyOtp = async (code: string) => {
    setEditError(null);
    setIsEditLoading(true);
    
    try {
      let purpose = editingField === 'mobile' ? 'change_mobile' : 'change_email';
      let emailForVerify = editingField === 'mobile' ? user?.email : editEmail;
      
      await fetchApi('/api/auth/confirm-change/', {
        method: 'POST',
        body: JSON.stringify({ email: emailForVerify, purpose, otp: code })
      });

      await new Promise(r => setTimeout(r, 800));
      setIsEditLoading(false);
      setIsOtpSuccess(true);
      addToast(`${editingField === 'mobile' ? 'Mobile Number' : 'Email'} updated successfully!`, 'success');
      
      if (editingField === 'mobile') {
        updateUser({ mobile: editMobile });
      } else {
        updateUser({ email: editEmail });
      }

      setTimeout(() => {
        setShowEmailOtp(false);
        setEditingField(null);
        setEmailOtp(['', '', '', '']);
        setIsOtpSuccess(false);
      }, 2000);
    } catch (err: any) {
      setEditError(err.message || 'Invalid OTP. Please try again.');
      setEmailOtp(['', '', '', '']);
      otpInputRefs.current[0]?.focus();
      setIsEditLoading(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isEditLoading) return;
    if (value && !/^\d+$/.test(value)) return;
    if (editError) setEditError(null);
    
    const newOtp = [...emailOtp];
    newOtp[index] = value;
    setEmailOtp(newOtp);
    if (value && index < 3) {
      otpInputRefs.current[index + 1]?.focus();
    }
      if (index === 3 && value && newOtp.every(d => d !== '')) {
      handleVerifyOtp(newOtp.join(''));
    }
  };
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !emailOtp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };
  const handleOtpPaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '');
    if (pasted) {
      const newOtp = [...emailOtp];
      pasted.split('').forEach((char, i) => { if(i<4) newOtp[i] = char; });
      setEmailOtp(newOtp);
      if (pasted.length >= 4) {
        handleVerifyOtp(pasted.slice(0,4));
      } else {
        otpInputRefs.current[pasted.length]?.focus();
      }
    }
  };

  const [consultations, setConsultations] = useState<any[]>([]);
  const [isConsultationsLoading, setIsConsultationsLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/login');
    }
  }, [isLoading, user, navigate]);

  useEffect(() => {
    if (!isLoading && user && activeTab === 'consultations') {
      setIsConsultationsLoading(true);
      fetchApi('/api/consultations/list/')
        .then(data => setConsultations(data))
        .catch(err => console.error(err))
        .finally(() => setIsConsultationsLoading(false));
    }
  }, [user, activeTab, isLoading]);

  if (isLoading) {
    return (
      <PageTransition>
        <ProfileSkeleton />
      </PageTransition>
    );
  }

  if (!user) return null;

  const handleLogout = async () => {
    await logout();
    navigate('/');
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
                  onClick={() => setActiveTab('profile')}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'profile' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
                >
                  <User className="w-[16px] h-[16px]" />
                  Profile Details
                </button>
                <button 
                  onClick={() => setActiveTab('consultations')}
                  className={`flex items-center gap-[12px] px-[16px] py-[12px] rounded-lg text-[13px] font-semibold transition-colors ${activeTab === 'consultations' ? 'bg-stone/50 text-carbon' : 'text-graphite hover:text-carbon hover:bg-stone/30'}`}
                >
                  <Video className="w-[16px] h-[16px]" />
                  Consultations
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
                        
                        <div className="grid grid-cols-1 gap-[24px] max-w-[600px]">
                          {/* NAME FIELD */}
                          <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
                            <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">User Name</span>
                            {editingField === 'name' ? (
                              <div className="flex flex-col gap-[12px] mt-[12px]">
                                <div className="grid grid-cols-2 gap-[16px]">
                                  <div>
                                    <label className="text-[11px] font-semibold text-graphite">Old Name</label>
                                    <input type="text" disabled value={user?.name || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
                                  </div>
                                  <div>
                                    <label className="text-[11px] font-semibold text-graphite">New Name</label>
                                    <input type="text" value={editName} onChange={e => {setEditName(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
                                  </div>
                                </div>
                                {editError && editingField === 'name' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
                                <div className="flex gap-[12px] mt-[8px]">
                                  <button onClick={() => handleEditSubmit('name')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE NAME'}</button>
                                  <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
                                </div>
                              </div>
                            ) : (
                              <div className="flex justify-between items-center mt-[4px]">
                                <span className="block text-[15px] text-carbon font-medium">{user?.name}</span>
                                <button onClick={() => {setEditingField('name'); setEditName(user?.name || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
                              </div>
                            )}
                          </div>

                          {/* MOBILE FIELD */}
                          <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
                            <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Mobile Number</span>
                            {editingField === 'mobile' ? (
                              <div className="flex flex-col gap-[12px] mt-[12px]">
                                {showEmailOtp ? (
                                  <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
                                    <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify Mobile Change</h3>
                                    <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to your email to authorize changing your mobile to<br/><strong className="text-carbon">{editMobile}</strong></p>
                                    
                                    <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
                                    {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
                                    <div className="mt-[20px] text-[13px] text-graphite text-center">
                                      Didn't receive the code?{' '}
                                      {resendTimer > 0 ? (
                                        <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
                                      ) : (
                                        <button 
                                          type="button" 
                                          onClick={handleResendProfileOtp}
                                          disabled={isEditLoading}
                                          className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
                                        >
                                          Resend OTP
                                        </button>
                                      )}
                                    </div>
                                    
                                    <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE MOBILE AGAIN</button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="grid grid-cols-2 gap-[16px]">
                                      <div>
                                        <label className="text-[11px] font-semibold text-graphite">Old Mobile</label>
                                        <input type="text" disabled value={user?.mobile || 'N/A'} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
                                      </div>
                                      <div>
                                        <label className="text-[11px] font-semibold text-graphite">New Mobile</label>
                                        <input type="text" value={editMobile} onChange={e => {setEditMobile(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
                                      </div>
                                    </div>
                                    {editError && editingField === 'mobile' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
                                    <div className="flex gap-[12px] mt-[8px]">
                                      <button onClick={() => handleEditSubmit('mobile')} disabled={isEditLoading} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SAVING...' : 'SAVE MOBILE'}</button>
                                      <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
                                    </div>
                                  </>
                                )}
                              </div>
                            ) : (
                              <div className="flex justify-between items-center mt-[4px]">
                                <span className="block text-[15px] text-carbon font-medium">{user?.mobile || 'Not set'}</span>
                                <button onClick={() => {setEditingField('mobile'); setEditMobile(user?.mobile || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
                              </div>
                            )}
                          </div>

                          {/* EMAIL FIELD */}
                          <div className="border border-smoke rounded-xl p-[24px] bg-stone/20 relative">
                            <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[8px]">Email Address</span>
                            {editingField === 'email' ? (
                              <div className="flex flex-col gap-[12px] mt-[12px]">
                                {showEmailOtp ? (
                                  <div className="bg-stone/30 backdrop-blur-sm p-[24px] rounded-xl border border-smoke shadow-sm flex flex-col items-center mt-[8px]">
                                    <h3 className="text-[18px] font-serif font-semibold mb-[8px]">Verify New Email</h3>
                                    <p className="text-[13px] text-graphite mb-[24px] text-center">We sent a verification code to<br/><strong className="text-carbon">{editEmail}</strong></p>
                                    
                                    <OrbitOtp otp={emailOtp} onChange={handleOtpChange} onKeyDown={handleOtpKeyDown} onPaste={handleOtpPaste} isLoading={isEditLoading} isSuccess={isOtpSuccess} errorMsg={editError} otpInputRefs={otpInputRefs} />
                                    
                                    {editError && <p className="text-[12px] text-red-500 font-medium mt-[16px]">{editError}</p>}
                                    
                                    <div className="mt-[20px] text-[13px] text-graphite text-center">
                                      Didn't receive the code?{' '}
                                      {resendTimer > 0 ? (
                                        <span className="text-carbon font-semibold">Resend in {resendTimer}s</span>
                                      ) : (
                                        <button 
                                          type="button" 
                                          onClick={handleResendProfileOtp}
                                          disabled={isEditLoading}
                                          className="text-carbon font-semibold hover:underline decoration-1 underline-offset-4"
                                        >
                                          Resend OTP
                                        </button>
                                      )}
                                    </div>
                                    
                                    <button onClick={() => {setShowEmailOtp(false); setEditError(null); setEmailOtp(['','','','']);}} className="text-[12px] font-bold text-graphite hover:text-carbon mt-[24px]">CHANGE EMAIL</button>
                                  </div>
                                ) : (
                                  <>
                                    <div className="grid grid-cols-2 gap-[16px]">
                                      <div>
                                        <label className="text-[11px] font-semibold text-graphite">Old Email</label>
                                        <input type="text" disabled value={user?.email || ''} className="input-field !bg-stone/50 text-[14px] py-[10px] outline-none mt-[4px] opacity-70" />
                                      </div>
                                      <div>
                                        <label className="text-[11px] font-semibold text-graphite">New Email</label>
                                        <input type="email" placeholder="you@gmail.com" value={editEmail} onChange={e => {setEditEmail(e.target.value); setEditError(null);}} className="input-field !bg-transparent text-[14px] py-[10px] focus:ring-1 focus:ring-carbon outline-none mt-[4px]" />
                                      </div>
                                    </div>
                                    {editError && editingField === 'email' && <p className="text-[12px] text-red-500 font-medium">{editError}</p>}
                                    <div className="flex gap-[12px] mt-[8px]">
                                      <button onClick={() => handleEditSubmit('email')} disabled={isEditLoading || !editEmail} className="btn-primary py-[8px] px-[16px] text-[12px] w-auto">{isEditLoading ? 'SENDING OTP...' : 'UPDATE & VERIFY'}</button>
                                      <button onClick={() => {setEditingField(null); setEditError(null);}} className="text-[12px] font-bold text-graphite hover:text-carbon px-[12px]">CANCEL</button>
                                    </div>
                                  </>
                                )}
                              </div>
                            ) : (
                              <div className="flex justify-between items-center mt-[4px]">
                                <span className="block text-[15px] text-carbon font-medium">{user?.email}</span>
                                <button onClick={() => {setEditingField('email'); setEditEmail(user?.email || ''); setEditError(null); setShowEmailOtp(false);}} className="text-[12px] font-bold text-carbon hover:underline underline-offset-4">EDIT</button>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}

                  {activeTab === 'consultations' && (
                    <motion.div
                      key="consultations"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex justify-between items-center mb-[32px] border-b border-smoke pb-[16px]">
                        <h2 className="font-serif text-[24px] tracking-tight">Video Consultations</h2>
                        <button 
                          onClick={() => window.dispatchEvent(new CustomEvent('open-consultation'))}
                          className="flex items-center gap-[6px] text-[12px] font-bold text-carbon hover:underline underline-offset-4"
                        >
                          <Plus className="w-[14px] h-[14px]" />
                          BOOK NEW
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-[24px]">
                        {isConsultationsLoading ? (
                          <ConsultationListSkeleton />
                        ) : consultations.length === 0 ? (
                          <div className="text-center py-[48px] text-graphite text-[14px]">
                            You have no video consultations booked.
                          </div>
                        ) : (
                          consultations.map((consult) => (
                            <div key={consult.id} className="border border-smoke rounded-xl p-[24px] bg-stone/20 hover:border-carbon/30 transition-colors relative">
                              <div className="absolute top-[24px] right-[24px]">
                                <span className={`px-[12px] py-[4px] rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  consult.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                  consult.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                  consult.status === 'Rejected' ? 'bg-orange-100 text-orange-700' :
                                  'bg-blue-100 text-blue-700'
                                }`}>
                                  {consult.status}
                                </span>
                              </div>
                              
                              <h3 className="text-[16px] font-bold text-carbon mb-[16px] pr-[100px]">{consult.service || 'Video Consultation'}</h3>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-[16px] gap-x-[24px]">
                                <div>
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Appointment Date</span>
                                  <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
                                    <Calendar className="w-[14px] h-[14px] text-graphite" />
                                    {consult.date}
                                  </div>
                                </div>
                                <div>
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Time Slot</span>
                                  <div className="flex items-center gap-[6px] text-[13px] text-carbon font-medium">
                                    <Clock className="w-[14px] h-[14px] text-graphite" />
                                    {consult.time_slot || consult.time}
                                  </div>
                                </div>
                                <div>
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Topic</span>
                                  <span className="block text-[13px] text-carbon font-medium">{consult.topic || 'Not specified'}</span>
                                </div>
                                <div>
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Name</span>
                                  <span className="block text-[13px] text-carbon font-medium">{consult.full_name || consult.name}</span>
                                </div>
                                <div>
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Mobile</span>
                                  <span className="block text-[13px] text-carbon font-medium">+91 {consult.mobile}</span>
                                </div>
                                <div className="sm:col-span-2 lg:col-span-1">
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Email</span>
                                  <span className="block text-[13px] text-carbon font-medium">{consult.email}</span>
                                </div>
                              </div>
                              
                              {consult.notes && (
                                <div className="mt-[16px] pt-[16px] border-t border-smoke">
                                  <span className="block text-[11px] font-bold uppercase tracking-widest text-graphite mb-[4px]">Notes</span>
                                  <span className="block text-[13px] text-graphite leading-relaxed">{consult.notes}</span>
                                </div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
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



