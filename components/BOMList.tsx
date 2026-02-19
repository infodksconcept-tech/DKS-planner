
import React from 'react';
import { CalculationResult } from '../types';
import { Mail, MapPin, User, ArrowLeft, Printer, Smartphone, Globe, Box, CheckCircle2 } from 'lucide-react';

interface BOMListProps {
  calculation: CalculationResult;
  clientInfo: { name: string; address: string; gsm: string; email: string; date: string };
  onBack?: () => void;
}

const BOMList: React.FC<BOMListProps> = ({ calculation, clientInfo, onBack }) => {
  const handlePrint = () => window.print();

  return (
    <div className="bg-slate-100 min-h-full print-container">
      {/* Header Navigation - Mobile Optimized with iPhone Safe Area Support */}
      <div className="no-print sticky top-0 bg-white border-b border-slate-200 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4 md:p-6 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 z-[100] shadow-md">
        <button 
          onClick={onBack} 
          className="flex items-center gap-3 text-slate-900 font-black text-[11px] md:text-[12px] uppercase tracking-widest hover:text-red-600 transition-colors py-2 px-4 bg-slate-50 md:bg-transparent rounded-lg border border-slate-200 md:border-none"
        >
           <ArrowLeft className="w-5 h-5 md:w-6 md:h-6 text-red-600" /> Retour
        </button>
        <button 
          onClick={handlePrint} 
          className="w-full sm:w-auto bg-slate-900 text-white px-6 md:px-12 py-3.5 md:py-5 rounded-xl md:rounded-[2rem] font-black text-[11px] md:text-[12px] uppercase tracking-widest flex items-center justify-center gap-3 md:gap-4 shadow-xl hover:bg-red-600 transition-all active:scale-95"
        >
           <Printer className="w-4 h-4 md:w-6 md:h-6 text-red-600" /> Imprimer
        </button>
      </div>

      <div className="max-w-5xl mx-auto p-4 sm:p-10 md:p-20 print:p-0 print:m-0 bg-white min-h-screen shadow-2xl flex flex-col">
        
        {/* Branding Header */}
        <header className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-20 border-b-[6px] md:border-b-[12px] border-slate-900 pb-8 md:pb-12 gap-6">
          <div className="flex flex-col">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-[900] tracking-tighter uppercase leading-none mb-2 md:mb-4">
              <span className="text-[#E11D48]">DKS</span> <span className="text-black">ECHAFAUDAGE</span>
            </h1>
            <div className="flex items-center gap-3 md:gap-5">
               <div className="w-4 md:w-5 h-[2px] md:h-[3px] bg-red-600"></div>
               <p className="text-[9px] md:text-[12px] font-black text-slate-700 uppercase tracking-[0.3em] md:tracking-[0.6em]">Systèmes Industriels Pro</p>
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end text-left md:text-right">
             <div className="bg-slate-900 text-white px-4 md:px-8 py-1.5 md:py-2.5 rounded-lg md:rounded-xl mb-2 md:mb-4 font-black text-[9px] md:text-[12px] tracking-[0.1em] md:tracking-[0.2em] shadow-lg uppercase">#DKS-{Math.floor(Math.random()*9000)+1000}</div>
             <p className="text-[9px] md:text-[12px] font-black text-slate-900 uppercase tracking-widest">Le {new Date(clientInfo.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
          </div>
        </header>

        {/* Client & Project Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 mb-10 md:mb-20">
           <div className="space-y-4 md:space-y-10">
              <div className="flex items-center gap-3 border-b-2 border-red-600 pb-2 md:pb-4">
                 <User className="w-4 h-4 md:w-6 md:h-6 text-red-600" />
                 <span className="text-[10px] md:text-[13px] font-black text-slate-900 uppercase tracking-[0.1em] md:tracking-[0.2em]">Client</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-slate-900 uppercase mb-4 leading-[0.9] tracking-tighter">{clientInfo.name || 'CLIENT NON DÉFINI'}</h2>
                <div className="space-y-3 md:space-y-5">
                   {clientInfo.gsm && (
                     <div className="flex items-center gap-3 md:gap-5 text-slate-800">
                        <Smartphone className="w-4 h-4 md:w-5 md:h-5 text-red-600" />
                        <span className="text-xs md:text-md font-black">{clientInfo.gsm}</span>
                     </div>
                   )}
                   {clientInfo.email && (
                     <div className="flex items-center gap-3 md:gap-5 text-slate-800">
                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-red-600" />
                        <span className="text-xs md:text-md font-black uppercase tracking-tight">{clientInfo.email}</span>
                     </div>
                   )}
                </div>
              </div>
           </div>
           
           <div className="space-y-4 md:space-y-10">
              <div className="flex items-center gap-3 border-b-2 border-slate-300 pb-2 md:pb-4">
                 <MapPin className="w-4 h-4 md:w-6 md:h-6 text-slate-700" />
                 <span className="text-[10px] md:text-[13px] font-black text-slate-700 uppercase tracking-[0.1em] md:tracking-[0.2em]">Chantier</span>
              </div>
              <div className="p-5 md:p-10 bg-slate-50 rounded-2xl md:rounded-[3rem] border border-slate-200 border-l-[6px] md:border-l-[12px] border-l-slate-900 shadow-inner">
                <p className="text-xs md:text-md font-black text-slate-800 uppercase leading-relaxed tracking-tight">
                   {clientInfo.address || 'ADRESSE NON SPÉCIFIÉE'}
                </p>
              </div>
           </div>
        </div>

        {/* Summary Boxes */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-10 mb-10 md:mb-20">
           <div className="bg-white p-6 md:p-12 rounded-2xl md:rounded-[3.5rem] border-2 border-slate-200 shadow-xl">
              <span className="text-[8px] md:text-[11px] font-black text-slate-700 uppercase tracking-widest block mb-2 md:mb-4">Masse</span>
              <p className="text-2xl md:text-5xl font-black text-slate-900 tracking-tighter">{(calculation.totalWeight / 1000).toFixed(2)}<span className="text-sm md:text-2xl font-bold text-red-600 uppercase ml-1">T</span></p>
           </div>
           <div className="bg-slate-900 p-6 md:p-12 rounded-2xl md:rounded-[3.5rem] text-white shadow-2xl">
              <span className="text-[8px] md:text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-2 md:mb-4">Pièces</span>
              <p className="text-2xl md:text-5xl font-black tracking-tighter">{calculation.parts.reduce((a,b)=>a+b.count,0)}<span className="text-sm md:text-2xl font-bold text-red-600 ml-1">PCS</span></p>
           </div>
           <div className="hidden md:block bg-white p-6 md:p-12 rounded-2xl md:rounded-[3.5rem] border-2 border-slate-200 shadow-xl">
              <span className="text-[8px] md:text-[11px] font-black text-slate-700 uppercase tracking-widest block mb-2 md:mb-4">Volume</span>
              <p className="text-2xl md:text-5xl font-black text-slate-900 tracking-tighter">12.5<span className="text-sm md:text-2xl font-bold text-slate-600 ml-1">M³</span></p>
           </div>
        </div>

        {/* Material Listing */}
        <div className="space-y-6 md:space-y-12 mb-auto">
          <div className="flex items-center justify-between border-l-[8px] md:border-l-[16px] border-red-600 pl-4 md:pl-10">
             <h3 className="text-xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">Inventaire</h3>
             <div className="h-[1px] md:h-[3px] flex-1 mx-4 md:mx-16 bg-slate-200 rounded-full"></div>
             <Box className="w-5 h-5 md:w-8 md:h-8 text-slate-700" />
          </div>

          <div className="space-y-2 md:space-y-0">
            <div className="hidden md:grid grid-cols-12 gap-4 border-b-[5px] border-slate-900 pb-6 mb-4 px-4">
               <div className="col-span-1 text-center font-black text-[11px] uppercase text-slate-700">OK</div>
               <div className="col-span-7 font-black text-[11px] uppercase text-slate-900">Composant</div>
               <div className="col-span-2 text-right font-black text-[11px] uppercase text-slate-700">Poids (Kg)</div>
               <div className="col-span-2 text-right font-black text-[11px] uppercase text-red-600">Quantité</div>
            </div>

            {calculation.parts.map((part, idx) => (
              <div key={idx} className="group border-b border-slate-200 md:border-none hover:bg-slate-50 transition-all p-3 md:px-4 md:py-6 rounded-xl">
                <div className="hidden md:grid grid-cols-12 items-center gap-4">
                   <div className="col-span-1 flex justify-center">
                      <div className="w-8 h-8 border-4 border-slate-300 rounded-lg group-hover:border-red-600 transition-all"></div>
                   </div>
                   <div className="col-span-7">
                      <p className="text-[10px] font-black text-slate-600 uppercase mb-0.5 tracking-widest">{part.category}</p>
                      <p className="text-lg font-black text-slate-900 uppercase tracking-tight">{part.name}</p>
                   </div>
                   <div className="col-span-2 text-right font-mono font-bold text-slate-700">{part.weightKg.toFixed(1)}</div>
                   <div className="col-span-2 text-right">
                      <span className="bg-slate-900 text-white px-8 py-3 rounded-xl text-2xl font-black group-hover:bg-red-600 transition-colors inline-block min-w-[80px] text-center">{part.count}</span>
                   </div>
                </div>

                <div className="md:hidden flex items-start gap-3">
                   <div className="mt-1">
                      <div className="w-5 h-5 border-2 border-slate-300 rounded-md group-hover:border-red-600"></div>
                   </div>
                   <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                         <p className="text-[13px] font-black text-slate-900 uppercase tracking-tight leading-tight flex-1 pr-2">{part.name}</p>
                         <span className="bg-slate-900 text-white px-3 py-1 rounded-md text-sm font-black text-center min-w-[40px]">{part.count}</span>
                      </div>
                      <div className="flex items-center justify-between">
                         <p className="text-[9px] font-black text-slate-600 uppercase tracking-wider">{part.category}</p>
                         <p className="text-[10px] font-bold text-slate-700 font-mono">Total: {(part.weightKg * part.count).toFixed(0)} Kg</p>
                      </div>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-16 md:mt-32 pt-10 md:pt-20 border-t-[6px] md:border-t-[12px] border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-16 pb-10 shrink-0">
           <div className="text-center md:text-left">
              <p className="text-sm md:text-lg font-black text-slate-900 uppercase tracking-tight">DKS ECHAFAUDAGE</p>
              <p className="text-[9px] md:text-[11px] font-bold text-slate-700 uppercase tracking-wide mt-1">info@dksechafaudage.com</p>
           </div>
           <div className="flex flex-col items-center md:items-end gap-3 md:gap-4">
              <div className="flex items-center gap-3">
                 <span className="text-[9px] md:text-[11px] font-black text-slate-600 uppercase tracking-[0.3em]">By</span>
                 <span className="text-lg md:text-2xl font-black text-slate-900 uppercase tracking-tighter border-b-4 md:border-b-8 border-red-600">MoDal Creative</span>
              </div>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default BOMList;
