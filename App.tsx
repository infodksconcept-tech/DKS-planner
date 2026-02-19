
import React, { useState, useEffect, useRef } from 'react';
import { calculateScaffold } from './utils/scaffoldLogic';
import { Dimensions, CalculationResult } from './types';
import Scaffold3D from './components/Scaffold3D';
import BOMList from './components/BOMList';
import { 
  Ruler, MapPin, Camera, Box, 
  ListChecks, Compass, ChevronRight, 
  ArrowLeft, User, Hammer, Phone, Loader2
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | '3d' | 'bom'>('dashboard');
  
  const [addressInput, setAddressInput] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSearchingAddress, setIsSearchingAddress] = useState(false);
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const suggestionRef = useRef<HTMLDivElement>(null);

  const [dimensions, setDimensions] = useState<Dimensions>(() => {
    const saved = localStorage.getItem('dks_dimensions');
    return saved ? JSON.parse(saved) : { length: 6, height: 4, width: 1 };
  });

  const [clientInfo, setClientInfo] = useState(() => {
    const saved = localStorage.getItem('dks_client_v2');
    return saved ? JSON.parse(saved) : {
      name: '',
      address: '',
      gsm: '',
      email: '',
      date: new Date().toISOString().split('T')[0]
    };
  });

  useEffect(() => {
    if (clientInfo.address) setAddressInput(clientInfo.address);
  }, []);

  const [calculation, setCalculation] = useState<CalculationResult>(
    calculateScaffold(dimensions)
  );

  useEffect(() => {
    localStorage.setItem('dks_dimensions', JSON.stringify(dimensions));
    setCalculation(calculateScaffold(dimensions));
  }, [dimensions]);

  useEffect(() => {
    localStorage.setItem('dks_client_v2', JSON.stringify(clientInfo));
  }, [clientInfo]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updateDimension = (name: keyof Dimensions, value: number) => {
    setDimensions(prev => ({ ...prev, [name]: Math.max(0, value) }));
  };

  const handleClientChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setClientInfo(prev => ({ ...prev, [name]: value }));
  };

  const searchAddress = async (query: string) => {
    if (query.length < 3) return;
    setIsSearchingAddress(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`);
      const data = await response.json();
      setSuggestions(data);
      setShowSuggestions(true);
    } catch (e) { 
      console.error(e); 
    } finally { 
      setIsSearchingAddress(false); 
    }
  };

  const handleAddressInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAddressInput(val);
    setClientInfo(prev => ({ ...prev, address: val }));
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => searchAddress(val), 600);
  };

  const selectSuggestion = (s: any) => {
    const fullAddress = s.display_name;
    setAddressInput(fullAddress);
    setClientInfo(prev => ({ ...prev, address: fullAddress }));
    setShowSuggestions(false);
  };

  const openInGPS = () => {
    if (!clientInfo.address) return;
    const encodedAddress = encodeURIComponent(clientInfo.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <div className="flex flex-col h-screen bg-[#F8FAFC] overflow-hidden relative font-sans text-slate-900">
      <div className="absolute top-0 right-0 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-red-600/[0.03] blur-[80px] md:blur-[150px] rounded-full -z-10"></div>
      
      {currentView !== '3d' && (
        <header className="bg-white h-16 md:h-24 flex items-center justify-between px-4 md:px-10 lg:px-16 border-b border-slate-200 shrink-0 z-50 no-print shadow-sm">
          <div className="flex items-center gap-3 md:gap-10">
            {currentView !== 'dashboard' && (
              <button 
                onClick={() => setCurrentView('dashboard')}
                className="p-2 md:p-3 hover:bg-slate-100 rounded-lg md:rounded-2xl transition-all text-slate-800 hover:text-red-600 border border-slate-200"
              >
                <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
              </button>
            )}
            <div className="flex flex-col">
              <h1 className="text-base sm:text-xl md:text-3xl font-[900] tracking-tighter uppercase leading-none">
                <span className="text-[#E11D48]">DKS</span> <span className="text-black">ECHAFAUDAGE</span>
              </h1>
              <div className="flex items-center gap-2 md:gap-3 mt-1 md:mt-2">
                <div className="h-[2px] md:h-[3px] w-4 md:w-10 bg-red-600 rounded-full"></div>
                <span className="text-[6px] sm:text-[8px] md:text-[10px] font-black text-slate-800 uppercase tracking-widest md:tracking-[0.4em]">Planner Pro Edition</span>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-6">
             <div className="flex items-center gap-3 group">
               <div className="w-8 h-8 md:w-10 md:h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600">
                 <Phone className="w-4 h-4 md:w-5 md:h-5" />
               </div>
               <div className="flex flex-col">
                 <span className="text-[7px] md:text-[9px] font-black text-slate-700 uppercase tracking-widest">Support</span>
                 <span className="text-[10px] md:text-md font-black text-slate-900 tracking-tight">+32 472 59 10 50</span>
               </div>
             </div>
          </div>
        </header>
      )}

      <main className="flex-1 overflow-hidden relative flex flex-col">
        {currentView === 'dashboard' && (
          <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 max-w-7xl mx-auto w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-10 items-stretch">
              
              <div className="lg:col-span-5 space-y-12 md:space-y-10 flex flex-col">
                <div className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[3rem] border border-slate-200 shadow-xl flex-1 relative z-20">
                  <h3 className="text-[8px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.5em] flex items-center gap-2 md:gap-4 mb-6 md:mb-12">
                    <User className="w-4 h-4 md:w-5 md:h-5 text-red-600" /> Chantier
                  </h3>
                  <div className="space-y-4 md:space-y-7">
                    <div className="space-y-1 md:space-y-2">
                      <label className="text-[7px] md:text-[10px] font-black text-slate-900 uppercase ml-1 tracking-widest">Client</label>
                      <input type="text" name="name" value={clientInfo.name} onChange={handleClientChange} placeholder="Nom du client..." className="w-full px-4 py-2.5 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-lg md:rounded-xl text-sm font-bold text-slate-900 focus:border-red-600 outline-none transition-all placeholder:text-slate-500" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                      <div className="space-y-1 md:space-y-2">
                        <label className="text-[7px] md:text-[10px] font-black text-slate-900 uppercase ml-1 tracking-widest">GSM</label>
                        <input type="text" name="gsm" value={clientInfo.gsm} onChange={handleClientChange} placeholder="+32..." className="w-full px-4 py-2.5 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-lg md:rounded-xl text-sm font-bold text-slate-900 focus:border-red-600 outline-none transition-all placeholder:text-slate-500" />
                      </div>
                      <div className="space-y-1 md:space-y-2">
                        <label className="text-[7px] md:text-[10px] font-black text-slate-900 uppercase ml-1 tracking-widest">Email</label>
                        <input type="email" name="email" value={clientInfo.email} onChange={handleClientChange} placeholder="Email..." className="w-full px-4 py-2.5 md:px-6 md:py-4 bg-slate-50 border border-slate-200 rounded-lg md:rounded-xl text-sm font-bold text-slate-900 focus:border-red-600 outline-none transition-all placeholder:text-slate-500" />
                      </div>
                    </div>
                    <div className="space-y-1 md:space-y-2 relative" ref={suggestionRef}>
                      <label className="text-[7px] md:text-[10px] font-black text-slate-900 uppercase ml-1 tracking-widest">Localisation</label>
                      <div className="flex gap-2 md:gap-3">
                        <div className="relative flex-1">
                          <MapPin className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-red-600" />
                          <input 
                            type="text" 
                            value={addressInput} 
                            onChange={handleAddressInputChange} 
                            onFocus={() => setShowSuggestions(suggestions.length > 0)}
                            placeholder="Saisir l'adresse..." 
                            className="w-full pl-9 md:pl-14 pr-3 md:pr-6 py-2.5 md:py-4 bg-slate-50 border border-slate-200 rounded-lg md:rounded-xl text-sm font-bold text-slate-900 focus:border-red-600 outline-none transition-all placeholder:text-slate-500" 
                          />
                          {isSearchingAddress && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-600 animate-spin" />}
                        </div>
                        <button onClick={openInGPS} className="w-10 h-10 md:w-14 md:h-14 bg-white border border-slate-200 text-slate-900 rounded-lg md:rounded-xl flex items-center justify-center hover:bg-slate-900 hover:text-white transition-all shadow-md active:scale-95">
                          <Compass className="w-4 h-4 md:w-6 md:h-6" />
                        </button>
                      </div>

                      {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute z-[100] left-0 right-0 top-full mt-2 bg-white border-2 border-slate-200 rounded-xl shadow-2xl overflow-hidden max-h-64 overflow-y-auto animate-in fade-in slide-in-from-top-2">
                          {suggestions.map((s, idx) => (
                            <button
                              key={idx}
                              onClick={() => selectSuggestion(s)}
                              className="w-full text-left px-4 py-3.5 text-[11px] font-black text-slate-900 hover:bg-red-50 hover:text-red-600 border-b border-slate-100 last:border-none transition-colors leading-tight"
                            >
                              {s.display_name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 md:p-10 rounded-2xl md:rounded-[3rem] shadow-2xl text-white relative overflow-hidden z-10">
                  <h3 className="text-[8px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.5em] mb-6 md:mb-12 flex items-center gap-2 md:gap-4">
                    <Ruler className="w-4 h-4 md:w-5 md:h-5 text-red-600" /> Dimensions
                  </h3>
                  <div className="space-y-3 md:space-y-6">
                    {[
                      { label: 'Longueur', name: 'length', step: 1 },
                      { label: 'Hauteur', name: 'height', step: 1 },
                      { label: 'Profondeur', name: 'width', step: 1 }
                    ].map(field => (
                      <div key={field.name} className="flex items-center justify-between p-3 md:p-5 bg-white/[0.04] rounded-xl md:rounded-[2rem] border border-white/5">
                        <span className="text-[8px] md:text-[12px] font-black text-slate-300 uppercase tracking-widest">{field.label} (m)</span>
                        <div className="flex items-center gap-3 md:gap-6">
                          <button onClick={() => updateDimension(field.name as keyof Dimensions, dimensions[field.name as keyof Dimensions] - field.step)} className="w-7 h-7 md:w-12 md:h-12 bg-white/5 hover:bg-red-600 text-white rounded-md md:rounded-2xl flex items-center justify-center transition-all text-sm md:text-xl font-black">-</button>
                          <span className="text-lg md:text-3xl font-black text-white tabular-nums min-w-[30px] md:min-w-[55px] text-center">{dimensions[field.name as keyof Dimensions]}</span>
                          <button onClick={() => updateDimension(field.name as keyof Dimensions, dimensions[field.name as keyof Dimensions] + field.step)} className="w-7 h-7 md:w-12 md:h-12 bg-white text-slate-900 hover:bg-slate-100 rounded-md md:rounded-2xl flex items-center justify-center transition-all text-sm md:text-xl font-black">+</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5 md:gap-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-10">
                  <button onClick={() => setCurrentView('3d')} className="group relative bg-white rounded-2xl md:rounded-[4rem] p-5 md:p-12 border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between items-start text-left overflow-hidden min-h-[160px] md:min-h-0">
                    <div className="absolute top-0 right-0 p-6 md:p-12 opacity-[0.03] group-hover:scale-110 transition-all">
                      <Box className="w-24 md:w-72 h-24 md:h-72 text-red-600" />
                    </div>
                    <div className="relative z-10 w-full h-full flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 md:w-20 md:h-20 bg-slate-900 rounded-lg md:rounded-[2.2rem] flex items-center justify-center text-white mb-3 md:mb-10 group-hover:bg-red-600 transition-all shadow-lg">
                          <Box className="w-5 h-5 md:w-10 md:h-10" />
                        </div>
                        <h4 className="text-lg sm:text-xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                          Rendu<br/><span className="text-red-600 group-hover:text-black transition-colors">3D Studio</span>
                        </h4>
                      </div>
                      <div className="mt-4 md:mt-12 flex items-center gap-2 text-slate-900 font-black text-[8px] md:text-[12px] uppercase tracking-widest">
                         Explorer <ChevronRight className="w-3 h-3 md:w-5 md:h-5 text-red-600" />
                      </div>
                    </div>
                  </button>

                  <button onClick={() => setCurrentView('bom')} className="group relative bg-white rounded-2xl md:rounded-[4rem] p-5 md:p-12 border border-slate-200 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between items-start text-left overflow-hidden min-h-[160px] md:min-h-0">
                    <div className="absolute top-0 right-0 p-6 md:p-12 opacity-[0.03] group-hover:scale-110 transition-all">
                      <ListChecks className="w-24 md:w-72 h-24 md:h-72 text-slate-900" />
                    </div>
                    <div className="relative z-10 w-full h-full flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 md:w-20 md:h-20 bg-white border border-slate-900 rounded-lg md:rounded-[2.2rem] flex items-center justify-center text-slate-900 mb-3 md:mb-10 group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
                          <ListChecks className="w-5 h-5 md:w-10 md:h-10" />
                        </div>
                        <h4 className="text-lg sm:text-xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-[0.9]">
                          Liste<br/><span className="text-slate-900 group-hover:text-red-600 transition-colors">Matériel</span>
                        </h4>
                      </div>
                      <div className="mt-4 md:mt-12 flex items-center gap-2 text-slate-900 font-black text-[8px] md:text-[12px] uppercase tracking-widest">
                         Inventaire <ChevronRight className="w-3 h-3 md:w-5 md:h-5 text-red-600" />
                      </div>
                    </div>
                  </button>
                </div>

                <div className="bg-white p-5 md:p-10 rounded-xl md:rounded-[3rem] border border-slate-200 shadow-md flex items-center justify-between">
                   <div className="flex items-center gap-4 md:gap-8">
                      <div className="w-10 h-10 md:w-16 md:h-16 bg-red-600 rounded-lg md:rounded-[1.5rem] flex items-center justify-center text-white shadow-lg shrink-0">
                        <Hammer className="w-5 h-5 md:w-8 md:h-8" />
                      </div>
                      <div>
                        <p className="text-xs md:text-lg font-black text-slate-900 uppercase tracking-tight">Résumé estimation</p>
                        <p className="text-[8px] md:text-[11px] font-black text-slate-900 uppercase tracking-widest mt-1">
                          <span className="text-red-600">{(calculation.totalWeight/1000).toFixed(2)}T</span> / {calculation.parts.reduce((a,b)=>a+b.count,0)} PCS
                        </p>
                      </div>
                   </div>
                </div>
              </div>
            </div>

            <footer className="mt-16 md:mt-24 text-center pb-6 md:pb-20">
               <p className="text-[8px] md:text-[12px] font-black text-slate-800 uppercase tracking-[0.3em] md:tracking-[1em] mb-4">DKS ECHAFAUDAGE SOLUTIONS</p>
               <div className="flex items-center justify-center gap-4 md:gap-8">
                  <div className="h-[1px] md:h-[2px] w-6 md:w-20 bg-slate-300"></div>
                  <p className="text-[9px] md:text-[14px] font-black text-slate-900 uppercase tracking-widest">
                    Développement <span className="text-red-600 underline underline-offset-4 decoration-red-600/30">MoDal Creative</span>
                  </p>
                  <div className="h-[1px] md:h-[2px] w-6 md:w-20 bg-slate-300"></div>
               </div>
            </footer>
          </div>
        )}

        {currentView === '3d' && (
          <div className="flex-1 relative bg-slate-50 flex flex-col">
            {/* Custom Top Navigation for 3D View - Mobile Optimized with White BG for contrast */}
            <div className="absolute top-0 left-0 right-0 z-[100] px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4 bg-gradient-to-b from-white/60 to-transparent flex items-center justify-between pointer-events-none no-print">
               <button 
                 onClick={() => setCurrentView('dashboard')} 
                 className="pointer-events-auto bg-white border-2 border-slate-200 text-slate-900 px-5 py-3 md:px-10 md:py-5 rounded-xl md:rounded-[2rem] shadow-2xl font-black text-[10px] md:text-[12px] uppercase tracking-widest flex items-center gap-3 hover:bg-slate-900 hover:text-white transition-all active:scale-95"
               >
                 <ArrowLeft className="w-5 h-5 text-red-600" /> <span className="hidden xs:inline">Retour</span>
               </button>
               
               <div className="flex items-center gap-3">
                 <button 
                   onClick={() => window.dispatchEvent(new CustomEvent('dks-capture-3d'))} 
                   className="pointer-events-auto bg-slate-900 text-white px-5 py-3 md:px-10 md:py-5 rounded-xl md:rounded-[2rem] shadow-2xl font-black text-[10px] md:text-[12px] uppercase tracking-widest flex items-center gap-3 hover:bg-red-600 transition-all active:scale-95"
                 >
                   <Camera className="w-5 h-5 text-red-600" /> <span className="hidden xs:inline">Capture</span>
                 </button>
               </div>
            </div>

            <div className="flex-1">
              <Scaffold3D calculation={calculation} />
            </div>
          </div>
        )}

        {currentView === 'bom' && (
          <div className="flex-1 overflow-auto bg-slate-100">
             <BOMList calculation={calculation} clientInfo={clientInfo} onBack={() => setCurrentView('dashboard')} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
