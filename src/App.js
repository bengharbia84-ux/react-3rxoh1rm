import React, { useState, useEffect, useRef, useCallback } from 'react';

// Static Assets
const BRANDS = {
  u: { 
    bg: 'bg-white', 
    icon: (
      <div className="relative flex items-center justify-center scale-75">
        <span className="absolute font-black text-cyan-400 -translate-x-[1px] opacity-70 mix-blend-multiply">U</span>
        <span className="absolute font-black text-pink-400 translate-x-[1px] opacity-70 mix-blend-multiply">U</span>
        <span className="relative z-10 font-black text-[#15141A]">U</span>
      </div>
    )
  },
  instagram: { bg: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-2/3 h-2/3"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> },
  spotify: { bg: 'bg-[#1DB954]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.5 17.3c-.2.3-.6.4-.9.2-2.3-1.4-5.3-1.8-8.8-1-.3.1-.6-.1-.7-.4s.1-.6.4-.7c3.8-.9 7.1-.4 9.7 1.1.3.2.4.6.3.8zm1.3-3.3c-.3.4-.8.5-1.2.3-2.7-1.6-6.8-2.2-10-1.2-.4.1-.9-.1-1.1-.6s.1-.9.6-1.1c3.6-1.1 8.2-.4 11.4 1.5.4.3.5.8.3 1.1zm.1-3.3c-.4.5-1 .6-1.5.3-3.2-1.9-8.6-2.1-11.7-1.2-.5.1-1-.1-1.2-.6s.1-1 .6-1.2c3.5-1.1 9.5-.9 13.3 1.4.5.2.6.8.5 1.3z"/></svg> },
  audible: { bg: 'bg-[#F5A623]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M19.4 13.1c-.3-1.2-1.2-2.1-2.4-2.4l-5-1.1-5 1.1c-1.2.3-2.1 1.2-2.4 2.4l-.4 1.9h15.6l-.4-1.9zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z"/></svg> },
  twitter: { bg: 'bg-black', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-1/2 h-1/2"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  youtube: { bg: 'bg-[#FF0000]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
  linkedin: { bg: 'bg-[#0A66C2]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg> },
  tiktok: { bg: 'bg-black', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01-.01 2.62.02 5.24-.02 7.86-.03 2.03-.64 4.07-1.98 5.61-1.42 1.63-3.55 2.53-5.68 2.53-2.13 0-4.26-.9-5.68-2.53-1.34-1.54-1.95-3.58-1.98-5.61-.04-2.62-.01-5.24-.02-7.86.01-2.13.9-4.26 2.53-5.68 1.54-1.34 3.58-1.95 5.61-1.98 1.31-.01 2.61-.01 3.91-.02v4.03c-1.31.01-2.61.01-3.91.02-.45.01-.9.08-1.31.25-.68.27-1.25.75-1.63 1.37-.38.62-.51 1.36-.45 2.08.01 1.31.01 2.61.02 3.91.01.45.08.9.25 1.31.27.68.75 1.25 1.37 1.63.62.38 1.36.51 2.08.45 1.31-.01 2.61-.01 3.91-.02.45-.01.9-.08 1.31-.25.68-.27 1.25-.75 1.63-1.37.38-.62.51-1.36.45-2.08V.02z"/></svg> },
  whatsapp: { bg: 'bg-[#25D366]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.1 1.5 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.6 0 12-5.4 12-12S18.6 0 12 0zm6.8 17.1c-.3.8-1.6 1.5-2.2 1.6-.6.1-1.4.2-4.3-1-3.7-1.5-6.1-5.3-6.3-5.5-.2-.2-1.5-2-1.5-3.8 0-1.8.9-2.7 1.3-3.1.4-.4.8-.5 1-.5h.7c.2 0 .5 0 .8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.3-.4.5-.2.2-.4.4-.6.6s-.4.4-.2.8c.2.4.9 1.5 1.9 2.4 1.3 1.1 2.4 1.5 2.7 1.7.3.2.5.2.7 0 .2-.2.9-1 1.1-1.4.2-.4.4-.3.7-.2.3.1 1.9.9 2.2 1.1.3.2.5.3.6.4.1.2.1 1.1-.2 1.9z"/></svg> },
  netflix: { bg: 'bg-black', icon: <svg viewBox="0 0 24 24" fill="#E50914" className="w-1/2 h-2/3"><path d="M4 0h4v18.7L16 0h4v24h-4V5.3L8 24H4V0z"/></svg> },
  chatgpt: { bg: 'bg-[#10A37F]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M22.28 12c0-1.43-.58-2.73-1.52-3.66.94-.94 1.52-2.24 1.52-3.67 0-2.85-2.31-5.17-5.17-5.17-1.42 0-2.72.58-3.66 1.52-.94-.94-2.24-1.52-3.67-1.52-2.85 0-5.17 2.31-5.17 5.17 0 1.42.58 2.72 1.52 3.66-.94.94-1.52 2.24-1.52 3.67 0 2.85 2.31 5.17 5.17 5.17 1.42 0 2.72-.58 3.66-1.52.94.94 2.24 1.52 3.67 1.52 2.85 0 5.17-2.31 5.17-5.17zm-12.72-4.17l4.17-2.4 4.17 2.4v4.8l-4.17 2.4-4.17-2.4v-4.8z"/></svg> },
  robinhood: { bg: 'bg-[#00C805]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M12 2L4.5 20.29h15L12 2zm0 4.84l4.24 10.45h-8.48L12 6.84z"/></svg> },
  messenger: { bg: 'bg-[#A334FA]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M12 0C5.3 0 0 4.9 0 11.1c0 3.3 1.5 6.3 4 8.2V24l4.4-2.4c1.1.3 2.3.5 3.6.5 6.7 0 12-4.9 12-11.1S18.7 0 12 0zm1.2 14.8l-3-3.2-5.9 3.2 6.5-6.9 3 3.2 5.9-3.2-6.5 6.9z"/></svg> },
  discord: { bg: 'bg-[#5865F2]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M20.3 4.4c-1.4-1.3-3.1-2.2-4.9-2.6-.2 0-.4.1-.5.3-.2.4-.4.8-.6 1.3-2-.3-4-.3-6 0-.2-.5-.4-.9-.6-1.3-.1-.2-.3-.3-.5-.3-1.8.4-3.5 1.3-4.9 2.6-.1.1-.1.2-.1.3 2.9 4.3 4.5 10.4 4.5 10.5 0 .1.1.2.2 1.9 1.4 3.8 2.2 5.6 2.8.2.1.4 0 .5-.2.4-.6.8-1.2 1.1-1.9.1-.2 0-.4-.2-.5-1.2-.4-2.3-1-3.4-1.7-.2-.1-.2-.4 0-.5.2-.2.5-.3.7-.5 3.6 1.7 7.5 1.7 11.2 0 .2.1.5.3.7.5.2.1.2.4 0 .5-1.1.7-2.2 1.3-3.4 1.7-.2.1-.3.3-.2.5.3.7.7 1.3 1.1 1.9.1.2.3.3.5.2 1.8-.6 3.7-1.4 5.6-2.8.1-.1.2-.2.2-.2 0-.1 1.6-6.2 4.5-10.5 0-.1 0-.2-.1-.3zM8.5 14.9c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2zm7 0c-1.1 0-2-1-2-2.2s.9-2.2 2-2.2 2 1 2 2.2-.9 2.2-2 2.2z"/></svg> },
  facebook: { bg: 'bg-[#1877F2]', icon: <svg viewBox="0 0 24 24" fill="currentColor" className="w-2/3 h-2/3"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.03 4.42 11.02 10.12 11.91v-8.43H7.08v-3.48h3.04V9.41c0-3 1.78-4.66 4.51-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87v2.24h3.32l-.53 3.48h-2.79v8.43C19.58 23.09 24 18.1 24 12.07z"/></svg> },
  apple: { bg: 'bg-black', icon: <svg viewBox="0 0 24 24" fill="white" className="w-2/3 h-2/3"><path d="M16.5 4.9c.8-1 1.3-2.4 1.2-3.8-1.2.1-2.7.8-3.6 1.8-.7.8-1.3 2.2-1.1 3.6 1.4.1 2.8-.6 3.5-1.6zM21.2 17.5c-1.1 3.2-2.5 6.5-5.6 6.5-1.5 0-2.3-1-4-1s-2.5 1-4 1c-3.1 0-5.3-4.3-6.5-7.5-1.5-4-.6-7.8 2-9.7 1.4-1 3.1-1.6 4.6-1.6 1.5 0 2.8.9 4 1 1.1.1 2.7-1 4.5-1 1.8 0 3.5.9 4.4 2.3-3.8 2.2-3.2 7.6.6 8.9-.3 1.1-.6 2.2-1 3.1z"/></svg> },
  gmail: { bg: 'bg-white', icon: <svg viewBox="0 0 24 24" fill="none" stroke="#EA4335" strokeWidth="2" className="w-2/3 h-2/3"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> },
  openai: { bg: 'bg-black', icon: <span className="text-white font-bold text-[8px]">AI</span> },
  disney: { bg: 'bg-[#113CCF]', icon: <span className="text-white font-bold text-[9px]">D+</span> },
  nyt: { bg: 'bg-black', icon: <span className="text-white font-serif font-black text-[12px]">T</span> },
  work: { bg: 'bg-indigo-600', icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-1/2 h-1/2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
  ubereats: { bg: 'bg-[#06C167]', icon: <span className="text-white font-black text-[9px] font-sans tracking-tighter">Eats</span> },
  uber: { bg: 'bg-black', icon: <span className="text-white font-bold text-[9px] font-sans tracking-tight">Uber</span> },
  ticketmaster: { bg: 'bg-[#026CDF]', icon: <span className="text-white font-black italic text-[14px]">t</span> },
  nike: { bg: 'bg-black', icon: <svg viewBox="0 0 24 24" fill="white" className="w-3/4 h-3/4"><path d="M24 8.11c-6.11 2.22-10.66 4.39-14.12 6.55-3.39 2.1-4.84 4.19-4.32 5.92.36 1.18 1.57 1.8 3.32 1.8 2.65 0 6.64-1.91 10.9-5.11-3.62 1.63-7.15 2.68-9.46 2.68-1.57 0-2.31-.65-1.99-1.89.57-2.15 4.31-5.15 9.02-7.39 3.01-1.43 5.48-2.28 6.65-2.56z"/></svg> },
  delta: { bg: 'bg-[#E51937]', icon: <svg viewBox="0 0 24 24" fill="white" className="w-2/3 h-2/3"><path d="M12 2L2 22h20L12 2zM12 8l5 9H7l5-9z"/></svg> },
  doordash: { bg: 'bg-[#FF3008]', icon: <svg viewBox="0 0 24 24" fill="white" className="w-2/3 h-2/3"><path d="M20.73 11A6.64 6.64 0 0 0 14.1 4.36h-8.5v4.11h8.5a2.53 2.53 0 1 1 0 5.06h-11v4.11h11.12a6.64 6.64 0 0 0 6.51-6.64z"/></svg> },
  lyft: { bg: 'bg-[#FF00BF]', icon: <span className="text-white font-black text-[9px] tracking-tighter">lyft</span> },
  airbnb: { bg: 'bg-[#FF5A5F]', icon: <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" className="w-3/5 h-3/5"><path d="M12 2C8.69 2 6 4.69 6 8c0 5.25 6 13 6 13s6-7.75 6-13c0-3.31-2.69-6-6-6zm0 8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg> },
  gucci: { bg: 'bg-[#3E3E3E]', icon: <span className="text-white font-serif font-black text-[10px]">GG</span> },
  starbucks: { bg: 'bg-[#00704A]', icon: <svg viewBox="0 0 24 24" fill="white" className="w-2/3 h-2/3"><circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="2"/><circle cx="12" cy="12" r="4"/></svg> },
  grubhub: { bg: 'bg-[#FF8000]', icon: <span className="text-white font-black text-[9px]">GH</span> },
  instacart: { bg: 'bg-[#0AAA20]', icon: <span className="text-white font-black text-[9px]">IC</span> },
  postmates: { bg: 'bg-black', icon: <span className="text-white font-black text-[9px]">PM</span> },
  lime: { bg: 'bg-[#00FF00]', icon: <span className="text-black font-black text-[9px]">LM</span> },
  bird: { bg: 'bg-black', icon: <span className="text-white font-black text-[9px]">BD</span> },
  waymo: { bg: 'bg-[#00A1E4]', icon: <span className="text-white font-black text-[9px]">WM</span> },
  zara: { bg: 'bg-black', icon: <span className="text-white font-serif font-black text-[9px]">ZARA</span> },
  adidas: { bg: 'bg-black', icon: <span className="text-white font-black text-[9px]">AD</span> },
  hm: { bg: 'bg-[#CC0000]', icon: <span className="text-white font-black text-[9px]">H&M</span> },
  lv: { bg: 'bg-[#593B1F]', icon: <span className="text-white font-serif font-black text-[9px]">LV</span> },
  american: { bg: 'bg-[#0078D2]', icon: <span className="text-white font-black text-[9px]">AA</span> },
  united: { bg: 'bg-[#005DAA]', icon: <span className="text-white font-black text-[9px]">UA</span> },
  southwest: { bg: 'bg-[#FFBF27]', icon: <span className="text-white font-black text-[9px]">SW</span> },
  jetblue: { bg: 'bg-[#003876]', icon: <span className="text-white font-black text-[9px]">JB</span> },
  booking: { bg: 'bg-[#003580]', icon: <span className="text-white font-black text-[9px]">BK</span> },
  expedia: { bg: 'bg-[#00355F]', icon: <span className="text-white font-black text-[9px]">EX</span> },
  marriott: { bg: 'bg-[#B9002D]', icon: <span className="text-white font-serif font-bold text-[9px]">M</span> },
  livenation: { bg: 'bg-[#ED1C24]', icon: <span className="text-white font-black text-[9px]">LN</span> },
  seatgeek: { bg: 'bg-[#1673E6]', icon: <span className="text-white font-black text-[9px]">SG</span> },
  stubhub: { bg: 'bg-[#513695]', icon: <span className="text-white font-black text-[9px]">SH</span> },
};

// Reusable UI Components
const ToggleSwitch = ({ initialActive = false, forcedActive = null }) => {
  const [active, setActive] = useState(initialActive);
  useEffect(() => { if (forcedActive !== null) setActive(forcedActive); }, [forcedActive]);
  return (
    <div onClick={() => setActive(!active)} className={`w-10 h-6 rounded-full flex items-center p-1 transition-colors cursor-pointer ${active ? 'bg-green-500' : 'bg-gray-200'}`}>
      <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-300 ${active ? 'translate-x-4' : 'translate-x-0'}`} />
    </div>
  );
};

const BrandIcon = ({ brand, className = "w-6 h-6" }) => {
  const safeBrand = brand && typeof brand === 'string' ? brand.toLowerCase() : 'u';
  const selectedBrand = BRANDS[safeBrand] || { bg: 'bg-gray-200', icon: <span className="text-[10px] text-gray-600 font-bold uppercase">{safeBrand.substring(0, 2)}</span> };
  return (
    <div className={`${selectedBrand.bg} ${className} rounded-full flex items-center justify-center text-white font-bold shadow-sm shrink-0 overflow-hidden`}>
      {selectedBrand.icon}
    </div>
  );
};

const AnimatedDashedRing = ({ children, className = "w-14 h-14", isTriggered = false }) => (
  <div className={`relative flex items-center justify-center z-10 shrink-0 transition-transform duration-200 ${className} ${isTriggered ? 'scale-90 opacity-80' : 'scale-100'}`}>
    <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-gray-400 bg-white shadow-sm animate-[spin_8s_linear_infinite]"></div>
    <div className="relative z-10 flex items-center justify-center">{children}</div>
  </div>
);

const PhoneHeader = ({ settingsId, settingsAnimTriggered, showChevron = true, statsId, stat1Id, stat2Id, stat3Id, chevronId, chevronAnimTriggered, appPillId, cartId, cartAnimTriggered, activeTab = 0 }) => (
  <div className="bg-white pt-5 pb-3 z-30 flex flex-col relative shrink-0 rounded-t-[2.5rem]">
    <div id={appPillId} className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-3 cursor-pointer hover:bg-gray-300 transition-colors"></div>
    <div className="flex items-center justify-between w-full px-4">
      <div id={settingsId} className="relative flex items-center justify-center shrink-0 w-9 h-9">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-gray-600 cursor-pointer relative z-10 border border-gray-100 transition-all duration-200 ${settingsAnimTriggered ? 'scale-90 bg-gray-200 shadow-inner' : 'bg-gray-50 hover:scale-105 shadow-sm'}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg>
        </div>
      </div>
      <div id={statsId} className="flex items-center justify-center gap-2.5 text-[9px] font-black text-[#15141A] flex-1 mx-1">
        <span className="flex items-center gap-1 font-bold tracking-tight">627.22M <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 22h20M2 2l5 5 5-5 5 5 5-5v20z" /></svg></span>
        <span className="flex items-center gap-1 font-bold tracking-tight">367.35M <svg width="10" height="10" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></span>
        <span className="flex items-center gap-1 font-bold tracking-tight text-[#15141A]">72.010B <svg width="8" height="8" viewBox="0 0 24 24" fill="#3b82f6" className="text-blue-500"><path d="M12 2l10 20H2L12 2z"/></svg></span>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <div id={cartId} className={`w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100 shadow-sm cursor-pointer transition-transform ${cartAnimTriggered ? 'scale-90 bg-gray-200' : 'hover:scale-110'}`}>
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </div>
        <div className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 relative border border-gray-100 shadow-sm">
           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
           <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
        </div>
      </div>
    </div>
    <div className="w-full px-4 mt-4 mb-2 relative z-10">
      <div className="bg-gray-100/80 p-[5px] rounded-full flex items-center gap-1.5 shadow-inner">
        <div id={stat1Id} className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 origin-center ${activeTab === 0 ? 'flex-[2] bg-[#15141A]' : 'flex-[1] bg-gray-300 hover:bg-gray-400 hover:scale-y-125'}`}></div>
        <div id={stat2Id} className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 origin-center ${activeTab === 1 ? 'flex-[2] bg-[#15141A]' : 'flex-[1] bg-gray-300 hover:bg-gray-400 hover:scale-y-125'}`}></div>
        <div id={stat3Id} className={`h-1.5 rounded-full cursor-pointer transition-all duration-500 origin-center ${activeTab === 2 ? 'flex-[2] bg-[#15141A]' : 'flex-[1] bg-gray-300 hover:bg-gray-400 hover:scale-y-125'}`}></div>
      </div>
    </div>
    {showChevron && (
      <div id={chevronId} className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-[24px] h-[24px] bg-[#15141A] rounded-full flex items-center justify-center border-[2px] border-white z-40 shadow-md transition-transform duration-200 cursor-pointer ${chevronAnimTriggered ? 'scale-75' : 'scale-100 hover:scale-110'}`}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
    )}
  </div>
);

const FeedCard = ({ bg, brand, subtitle, brandIcon, stats, text, hasAudio = true, audioId }) => (
  <div className="bg-white rounded-[1.5rem] shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col overflow-hidden mb-4">
    <div className={`w-full h-[140px] ${bg} relative p-3 flex flex-col justify-between text-white overflow-hidden`}>
      <div className="flex justify-between items-start relative z-10">
        <BrandIcon brand={brandIcon} className="w-7 h-7 shadow-sm" />
        <div className="w-6 h-6 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
      </div>
      <div className="relative z-10">
        <h3 className="font-black text-[13px] leading-tight tracking-tight">{brand}</h3>
        <p className="text-[7px] font-bold text-gray-200 tracking-[0.15em] uppercase mt-0.5">{subtitle}</p>
      </div>
    </div>
    <div className="p-3">
      <div className="flex gap-3 border-b border-gray-100 pb-2 mb-2">
        <span className="text-[10px] font-bold text-red-500 border-b-[1.5px] border-red-500 pb-2 -mb-[9px]">Overview</span>
        <span className="text-[10px] font-bold text-gray-400 pb-2">Reviews</span>
      </div>
      <div className="flex justify-between items-center mb-2 px-1">
        <div className="flex flex-col items-center gap-0.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span className="text-[8px] font-black text-gray-800">{stats?.likes || '1M'}</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span className="text-[8px] font-black text-gray-800">Reply</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/></svg>
          <span className="text-[8px] font-black text-gray-800">{stats?.shares || '1K'}</span>
        </div>
      </div>
      <div className="relative pr-4">
        <p className="text-[8px] text-gray-500 leading-relaxed font-medium line-clamp-3">{text}</p>
        {hasAudio && (
          <div id={audioId} className="absolute right-0 top-0 cursor-pointer hover:scale-110 transition-transform">
             <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="19" y1="5" x2="19" y2="19"/><line x1="15" y1="9" x2="15" y2="15"/></svg>
          </div>
        )}
      </div>
    </div>
  </div>
);

const CommerceCard = ({ bg, brand, status, price, desc, action="+ Add", brandIcon, isAdded, actionId }) => (
  <div className="bg-white rounded-2xl p-2 shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-50 flex flex-col gap-2 relative h-full">
    <div className={`w-full h-24 rounded-xl ${bg} relative overflow-hidden bg-cover bg-center`}>
       <div className="absolute inset-0 bg-black/10 mix-blend-overlay"></div>
       <div className="absolute top-2 right-2 w-5 h-5 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center z-10">
         <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z"/></svg>
       </div>
    </div>
    <div className="flex justify-between items-start mt-1 px-1">
      <div className="flex items-center gap-1.5 w-full">
        {brandIcon && <BrandIcon brand={brandIcon} className="w-5 h-5 -mt-4 shadow-md border-2 border-white relative z-10" />}
        <span className="text-[10px] font-black text-gray-800 leading-tight truncate">{brand}</span>
        <span className="text-[6px] font-bold text-gray-400 uppercase tracking-widest ml-auto">{status}</span>
      </div>
    </div>
    <div className="flex gap-2 text-[7px] text-gray-400 px-1 font-bold">
       <span className="flex items-center gap-0.5"><svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg> 45 K</span>
       <span className="flex items-center gap-0.5"><svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> 5.2 K</span>
    </div>
    <p className="text-[8px] text-gray-500 leading-tight px-1 h-6 overflow-hidden mt-1">{desc}</p>
    <div className="flex justify-between items-center px-1 mt-auto">
      <span className="text-xs font-black text-gray-800">{price}</span>
      <button id={actionId} className={`px-3 py-1.5 rounded-full text-[8px] font-bold transition-all duration-300 flex items-center justify-center ${isAdded ? 'bg-green-500 text-white scale-95 shadow-inner' : 'bg-[#15141A] text-white hover:bg-black hover:scale-105 shadow-md'}`}>
        {isAdded ? '✓ Added' : action}
      </button>
    </div>
  </div>
);

const CartItem = ({ imgBg, brand, desc, price, brandIcon }) => (
  <div className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0 gap-3">
    <div className="flex items-center gap-3 flex-1 overflow-hidden">
      <div className={`w-12 h-12 rounded-xl shrink-0 ${imgBg} bg-cover bg-center shadow-sm border border-gray-100 flex items-center justify-center overflow-hidden relative`}>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <span className="text-[11px] font-bold text-gray-800 truncate">{brand}</span>
        <span className="text-[9px] text-gray-400 truncate mt-0.5">{desc}</span>
        <span className="text-[11px] font-black text-gray-800 mt-1">{price}</span>
      </div>
    </div>
    <div className="w-5 h-5 bg-red-50 text-red-400 rounded-full flex items-center justify-center text-[10px] font-bold cursor-pointer hover:bg-red-100 transition-colors shrink-0">
      ×
    </div>
  </div>
);

const ProfileCategory = ({ title, apps, isOpen = false, type="grid" }) => (
  <div className="flex flex-col gap-3 w-full">
    <div className="flex justify-between items-center w-full">
      <div className="flex items-center gap-1.5 cursor-pointer">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={`text-gray-400 transform transition-transform ${isOpen ? 'rotate-0' : '-rotate-90'}`}><path d="M6 9l6 6 6-6"/></svg>
        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{title}</span>
      </div>
      <span className="text-[7px] text-gray-400 font-bold cursor-pointer hover:text-gray-600 uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-full">TURN OFF</span>
    </div>
    {isOpen && apps && (
      <div className={type === "row" ? "flex flex-wrap items-center gap-2 pl-4 pb-2" : "flex flex-wrap gap-2.5 pl-4 pb-2 relative z-10"}>
        {apps.map((app, idx) => (
          <div key={idx} className="relative cursor-pointer hover:scale-110 transition-transform">
            <BrandIcon brand={app.id || app} className={type === "row" ? "w-5 h-5 shadow-none" : "w-7 h-7 relative z-10"} />
          </div>
        ))}
      </div>
    )}
  </div>
);

const PendingReplyCard = ({ brand, name, app, time, title, message }) => (
  <div className="flex flex-col gap-2 p-4 bg-white rounded-3xl border border-gray-100 shadow-sm mb-3 transition-transform hover:shadow-md cursor-pointer group">
     <div className="flex items-center gap-3">
        <BrandIcon brand={brand} className={`w-8 h-8 ${brand === 'u' ? 'bg-black text-white' : ''}`} />
        <div className="flex flex-col">
           <span className="text-[11px] font-bold text-gray-800">{name}</span>
           <span className="text-[9px] text-gray-400 font-medium">{app} • <span className="text-gray-300">{time}</span></span>
        </div>
     </div>
     {title && <p className="text-[10px] font-bold text-gray-700 mt-1 leading-tight">{title}</p>}
     <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2 mt-0.5">{message}</p>
     <div className="flex items-center gap-2 mt-2">
        <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0 group-hover:text-blue-500 transition-colors"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></div>
        <div className="flex-1 bg-gray-50 rounded-full h-8 px-4 flex items-center text-[10px] text-gray-400 border border-gray-100 font-medium">Reply...</div>
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-sm hover:bg-blue-600 transition-colors shrink-0">
           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </div>
     </div>
  </div>
);

const AnimatedCursor = ({ state }) => (
  <div 
    className={`absolute top-0 left-0 z-[100] w-14 h-14 flex items-center justify-center pointer-events-none origin-center ${state.fast ? 'transition-all duration-300 ease-out' : 'transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]'}`}
    style={{
      transform: `translate(${state.x}px, ${state.y}px) scale(${state.scale})`,
      opacity: state.opacity,
      marginLeft: '-28px',
      marginTop: '-28px'
    }}
  >
    <div className="w-12 h-12 bg-white/50 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.15)] border border-white/80 rounded-full flex items-center justify-center">
       <div className={`w-4 h-4 bg-white/90 rounded-full shadow-inner border border-white/50 transition-all duration-200 ${state.scale < 1 ? 'scale-75 bg-blue-100' : 'scale-100'}`}></div>
    </div>
  </div>
);

const Phone = ({ children, className = "", h = "600px", scrollRef }) => (
  <div className={`relative w-[280px] border-[8px] border-[#15141A] rounded-[2.5rem] bg-gray-50 overflow-hidden shadow-2xl flex flex-col shrink-0 ${className}`} style={{height: h}}>
    <div ref={scrollRef} className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] relative z-10 flex flex-col bg-white w-full h-full scroll-smooth">
      {children}
    </div>
    <div className="w-24 h-1.5 bg-gray-300 rounded-full absolute bottom-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none"></div>
  </div>
);

const SlideWrapper = ({ children, bg = "bg-white", id }) => {
  const containerRef = useRef();
  const [scale, setScale] = useState(1);

  // Throttled resize listener for smoother scaling
  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        if (containerRef.current) {
          setScale(containerRef.current.offsetWidth / 1600);
        }
      }, 100);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="slide-section w-full h-screen flex items-center justify-center bg-[#F2F2F4] p-4 md:p-8 snap-center shrink-0">
      <div 
        ref={containerRef}
        className={`shadow-[0_20px_60px_rgba(0,0,0,0.08)] rounded-3xl overflow-hidden relative flex shrink-0 ${bg}`}
        style={{
          aspectRatio: '16/9',
          maxHeight: 'calc(100vw * 9 / 16)',
          maxWidth: 'calc(100vh * 16 / 9)',
          width: '100%',
          height: '100%'
        }}
      >
        <div 
          id={id}
          className="absolute top-0 left-0 w-[1600px] h-[900px] origin-top-left flex items-center justify-center"
          style={{ transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

// Fixed Navigation Elements
const FixedNavigation = ({ activeSection, scrollToSection, onReplay }) => (
  <>
    <div className="fixed right-6 top-1/2 -translate-y-1/2 bg-[#f4f4f5]/60 backdrop-blur-2xl rounded-full p-2.5 flex flex-col items-center gap-3 shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-white/50 z-50">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div 
          key={i} 
          onClick={() => scrollToSection(i)}
          className={`rounded-full transition-all duration-300 cursor-pointer ${activeSection === i ? 'w-3 h-3 bg-black' : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'}`} 
        />
      ))}
    </div>
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#f4f4f5]/80 backdrop-blur-2xl rounded-full pl-5 pr-3 py-2 flex items-center gap-4 shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-white/50 z-50">
      <button onClick={onReplay} className="text-gray-500 hover:text-black transition-colors group" title="Replay Animation">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:-rotate-180 transition-transform duration-500"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
      </button>
      <div className="w-px h-5 bg-gray-300"></div>
      <div className="flex items-center gap-4 text-gray-500">
        <button 
          onClick={() => scrollToSection(Math.max(0, activeSection - 1))}
          disabled={activeSection === 0}
          className={`transition-colors ${activeSection === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-black'}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button 
          onClick={() => scrollToSection(Math.min(7, activeSection + 1))}
          disabled={activeSection === 7}
          className={`transition-colors ${activeSection === 7 ? 'opacity-30 cursor-not-allowed' : 'hover:text-black'}`}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      <div className="w-px h-5 bg-gray-300"></div>
      <div 
        onClick={() => scrollToSection(0)}
        className="relative flex items-center justify-center w-8 h-8 bg-gray-100/50 rounded-full cursor-pointer hover:scale-105 transition-transform"
      >
        <BrandIcon brand="u" className="w-6 h-6 bg-transparent shadow-none" />
      </div>
    </div>
  </>
);

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [animStep1, setAnimStep1] = useState(-1);
  const [animStep, setAnimStep] = useState(-1);
  const [animStep4, setAnimStep4] = useState(-1);
  const [animStep5, setAnimStep5] = useState(-1);
  const [animStep6, setAnimStep6] = useState(-1);
  const [animStep7, setAnimStep7] = useState(-1);
  const [animStep8, setAnimStep8] = useState(-1);
  const [pressedApp, setPressedApp] = useState(null);
  const [replayKey, setReplayKey] = useState(0);
  const [cursorState, setCursorState] = useState({ x: -100, y: -100, opacity: 0, scale: 1, fast: false });
  
  const passportScrollRef = useRef(null);
  const slide3AppsScrollRef = useRef(null);
  const inboxScrollRef = useRef(null);
  const feedScrollRef = useRef(null);
  const marketplaceScrollRef = useRef(null);

  const scrollToSection = useCallback((index) => {
    const sections = document.querySelectorAll('.slide-section');
    if (sections[index]) {
      sections[index].scrollIntoView({ behavior: 'smooth' });
      setActiveSection(index);
    }
  }, []);

  const replayAnimation = useCallback(() => {
    setReplayKey(prev => prev + 1);
  }, []);

  // Highly performant scroll spy using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const index = Array.from(document.querySelectorAll('.slide-section')).indexOf(entry.target);
          if (index !== -1) setActiveSection(index);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.slide-section').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Precise Cursor Positioning engine based on target elements
  const moveCursorTo = useCallback((elementId, containerId = 'slide-2-container', scaleOverride = 1, fast = false) => {
    const container = document.getElementById(containerId);
    const target = document.getElementById(elementId);
    
    if (container && target) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const currentScale = containerRect.width / 1600;
      
      const relativeX = (targetRect.left - containerRect.left) / currentScale + (targetRect.width / currentScale) / 2;
      const relativeY = (targetRect.top - containerRect.top) / currentScale + (targetRect.height / currentScale) / 2;
      
      setCursorState({ x: relativeX, y: relativeY, opacity: 1, scale: scaleOverride, fast });
    }
  }, []);

  const hideCursor = useCallback(() => setCursorState(prev => ({ ...prev, opacity: 0, fast: false })), []);

  // Slide 1 Animation Sequence (Hero)
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 0) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep1(-1);
        hideCursor();
        await wait(300); 
        
        if(isCancelled) return; setAnimStep1(0); await wait(400); // 0. "U" fades in
        if(isCancelled) return; setAnimStep1(1); await wait(500); // 1. Colors buzz in
        if(isCancelled) return; setAnimStep1(2); await wait(300); // 2. "Universally" slides
        if(isCancelled) return; setAnimStep1(3); await wait(400); // 3. "You" slides
        if(isCancelled) return; setAnimStep1(4); await wait(600); // 4. Subtitle fades
        if(isCancelled) return; setAnimStep1(5); await wait(500); // 5. Phone drops in
        if(isCancelled) return; setAnimStep1(6); await wait(150); // 6. Log In pops
        if(isCancelled) return; setAnimStep1(7); await wait(600); // 7. Sign Up pops
        
        if(isCancelled) return; moveCursorTo('btn-login-hero', 'slide-1-container', 1, false); await wait(800);
        if(isCancelled) return; setAnimStep1(8); moveCursorTo('btn-login-hero', 'slide-1-container', 0.85); await wait(300); // Click
        if(isCancelled) return; setAnimStep1(9); moveCursorTo('btn-login-hero', 'slide-1-container', 1); await wait(500); // Release
        
        if(isCancelled) return; hideCursor();
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  // Sequential Animation Script for Slide 2
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 1) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        // Ensure hard reset
        setAnimStep(-1);
        hideCursor();
        if (passportScrollRef.current) {
          passportScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
        
        await wait(500); // Clean pause before starting sequence
        
        if(isCancelled) return; setAnimStep(0); await wait(1000); // Phone pops
        
        // Hover and click the hamburger settings menu
        if(isCancelled) return; moveCursorTo('btn-settings', 'slide-2-container', 1); await wait(800); 
        if(isCancelled) return; setAnimStep(2); moveCursorTo('btn-settings', 'slide-2-container', 0.85); await wait(300); // Click down
        if(isCancelled) return; setAnimStep(2.5); moveCursorTo('btn-settings', 'slide-2-container', 1); await wait(400); // Release
        
        if(isCancelled) return; setAnimStep(3); moveCursorTo('btn-share-target', 'slide-2-container', 1); await wait(1200); // Passport Modal pops out
        
        // Scroll Animation Sequence
        if(isCancelled) return; moveCursorTo('scroll-handle-start', 'slide-2-container', 1); await wait(600); // Move to edge
        if(isCancelled) return; moveCursorTo('scroll-handle-start', 'slide-2-container', 0.85); await wait(300); // Press down
        
        if (passportScrollRef.current && !isCancelled) {
          passportScrollRef.current.scrollTo({ top: passportScrollRef.current.scrollHeight, behavior: 'smooth' });
        }
        
        if(isCancelled) return; moveCursorTo('scroll-handle-end', 'slide-2-container', 0.85); await wait(800); // Drag up
        if(isCancelled) return; moveCursorTo('scroll-handle-end', 'slide-2-container', 1); await wait(300); // Release
        
        if(isCancelled) return; moveCursorTo('btn-share', 'slide-2-container', 1); await wait(300);
        if(isCancelled) return; setAnimStep(4); moveCursorTo('btn-share', 'slide-2-container', 0.85); await wait(500);
        if(isCancelled) return; setAnimStep(5); moveCursorTo('btn-spotify', 'slide-2-container', 1); await wait(1000);
        if(isCancelled) return; setAnimStep(6); moveCursorTo('btn-spotify', 'slide-2-container', 0.85); await wait(500);
        if(isCancelled) return; setAnimStep(7); moveCursorTo('btn-toggle', 'slide-2-container', 1); await wait(1000);
        if(isCancelled) return; setAnimStep(8); moveCursorTo('btn-toggle', 'slide-2-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep(8.5); moveCursorTo('btn-toggle', 'slide-2-container', 1); await wait(500);
        if(isCancelled) return; moveCursorTo('btn-create', 'slide-2-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(10); moveCursorTo('btn-create', 'slide-2-container', 0.85); await wait(500);
        if(isCancelled) return; moveCursorTo('btn-done', 'slide-2-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(12); moveCursorTo('btn-done', 'slide-2-container', 0.85); await wait(500);
        
        if(isCancelled) return; setAnimStep(13); hideCursor();
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]); 

  // Slide 3 Animation Sequence
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 2) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep(-1);
        hideCursor();
        if (slide3AppsScrollRef.current) slide3AppsScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
        
        await wait(500); 
        
        if(isCancelled) return; setAnimStep(1); await wait(1000); // 1. Phone shows
        
        if(isCancelled) return; moveCursorTo('btn-stats-pill', 'slide-3-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(2); moveCursorTo('btn-stats-pill', 'slide-3-container', 0.85); await wait(500); // 2. Click stats pill
        
        if(isCancelled) return; setAnimStep(3); moveCursorTo('btn-stats-pill', 'slide-3-container', 1); await wait(1200); // 3. Banner shows
        
        if(isCancelled) return; moveCursorTo('btn-phone-chevron', 'slide-3-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(4); moveCursorTo('btn-phone-chevron', 'slide-3-container', 0.85); await wait(500); // 4. Click black circle
        
        if(isCancelled) return; setAnimStep(5); moveCursorTo('btn-phone-chevron', 'slide-3-container', 1); await wait(600); // 5. Apps panel shows
        if(isCancelled) return; setAnimStep(5.5); await wait(1000); // text shows
        
        // NEW: Scroll Animation Sequence for Apps Panel
        if(isCancelled) return; moveCursorTo('slide-3-scroll-start', 'slide-3-container', 1); await wait(600); // Move to edge
        if(isCancelled) return; moveCursorTo('slide-3-scroll-start', 'slide-3-container', 0.85); await wait(300); // Press down

        if(isCancelled) return; setAnimStep(6); 
        if (slide3AppsScrollRef.current && !isCancelled) {
          slide3AppsScrollRef.current.scrollTo({ top: slide3AppsScrollRef.current.scrollHeight, behavior: 'smooth' });
        }
        
        if(isCancelled) return; moveCursorTo('slide-3-scroll-end', 'slide-3-container', 0.85); await wait(800); // Drag up
        if(isCancelled) return; moveCursorTo('slide-3-scroll-end', 'slide-3-container', 1); await wait(300); // Release
        
        if(isCancelled) return; setAnimStep(7); await wait(600); // 7. Feed card slides out
        
        if(isCancelled) return; moveCursorTo('btn-ai', 'slide-3-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(8); moveCursorTo('btn-ai', 'slide-3-container', 0.85); await wait(500); // 8. AI clicked
        
        if(isCancelled) return; setAnimStep(9); moveCursorTo('btn-ai', 'slide-3-container', 1); await wait(1200); // 9. AI banner shows
        
        if(isCancelled) return; moveCursorTo('btn-volume', 'slide-3-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep(10); moveCursorTo('btn-volume', 'slide-3-container', 0.85); await wait(500); // 10. Volume clicked
        
        if(isCancelled) return; setAnimStep(11); moveCursorTo('btn-volume', 'slide-3-container', 1); await wait(1000); // 11. Volume banner shows
        
        if(isCancelled) return; hideCursor();
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  // Slide 4 Animation Sequence
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 3) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        // Reusable Helper to swipe-scroll a specific phone
        const swipeScroll = async (ref, handlePrefix) => {
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-start`, 'slide-4-container', 1); await wait(400);
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-start`, 'slide-4-container', 0.85); await wait(200);
          if(ref.current) ref.current.scrollBy({ top: 240, behavior: 'smooth' });
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-end`, 'slide-4-container', 0.85); await wait(600);
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-end`, 'slide-4-container', 1); await wait(300);

          if(isCancelled) return; moveCursorTo(`${handlePrefix}-start`, 'slide-4-container', 1); await wait(400);
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-start`, 'slide-4-container', 0.85); await wait(200);
          if(ref.current) ref.current.scrollBy({ top: 240, behavior: 'smooth' });
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-end`, 'slide-4-container', 0.85); await wait(600);
          if(isCancelled) return; moveCursorTo(`${handlePrefix}-end`, 'slide-4-container', 1); await wait(300);
        };

        setAnimStep4(-1);
        hideCursor();
        
        // Reset phone scroll positions on load
        if(document.getElementById('grid-phone-scroll')) document.getElementById('grid-phone-scroll').scrollTo({top:0});
        if(document.getElementById('immersive-phone-scroll')) document.getElementById('immersive-phone-scroll').scrollTo({top:0});
        if(document.getElementById('classic-phone-scroll')) document.getElementById('classic-phone-scroll').scrollTo({top:0});

        await wait(500); 
        
        if(isCancelled) return; setAnimStep4(1); await wait(600); // 1. Main phone pops in
        
        // Grid View
        if(isCancelled) return; moveCursorTo('slide-4-stat-1', 'slide-4-container', 1); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-4-stat-1', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(2); moveCursorTo('slide-4-stat-1', 'slide-4-container', 1); await wait(600); 
        await swipeScroll({current: document.getElementById('grid-phone-scroll')}, 'grid-scroll');

        // Immersive View
        if(isCancelled) return; moveCursorTo('slide-4-stat-2', 'slide-4-container', 1); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-4-stat-2', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(3); moveCursorTo('slide-4-stat-2', 'slide-4-container', 1); await wait(600); 
        await swipeScroll({current: document.getElementById('immersive-phone-scroll')}, 'immersive-scroll');

        // Classic View
        if(isCancelled) return; moveCursorTo('slide-4-stat-3', 'slide-4-container', 1); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-4-stat-3', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(4); moveCursorTo('slide-4-stat-3', 'slide-4-container', 1); await wait(600); 
        await swipeScroll({current: document.getElementById('classic-phone-scroll')}, 'classic-scroll');
        
        // Profiles
        if(isCancelled) return; moveCursorTo('slide-4-app-pill', 'slide-4-container', 1); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-4-app-pill', 'slide-4-container', 0.85); await wait(300); 
        if(isCancelled) return; setAnimStep4(5); moveCursorTo('slide-4-app-pill', 'slide-4-container', 1); await wait(600); 
        
        if(isCancelled) return; moveCursorTo('slide-4-profile-music', 'slide-4-container', 1); await wait(600);
        if(isCancelled) return; moveCursorTo('slide-4-profile-music', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(6); moveCursorTo('slide-4-profile-music', 'slide-4-container', 1); await wait(600); 
        
        if(isCancelled) return; moveCursorTo('slide-4-profile-streaming', 'slide-4-container', 1); await wait(600);
        if(isCancelled) return; moveCursorTo('slide-4-profile-streaming', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(7); moveCursorTo('slide-4-profile-streaming', 'slide-4-container', 1); await wait(600); 
        
        if(isCancelled) return; moveCursorTo('slide-4-profile-productivity', 'slide-4-container', 1); await wait(600);
        if(isCancelled) return; moveCursorTo('slide-4-profile-productivity', 'slide-4-container', 0.85); await wait(300);
        if(isCancelled) return; setAnimStep4(8); moveCursorTo('slide-4-profile-productivity', 'slide-4-container', 1); await wait(800); 
        
        if(isCancelled) return; hideCursor(); await wait(400);
        if(isCancelled) return; setAnimStep4(9); // Text fades in
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 4) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep5(-1);
        setPressedApp(null);
        hideCursor();
        if (inboxScrollRef.current) inboxScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
        
        await wait(500); 
        
        if(isCancelled) return; setAnimStep5(1); await wait(800); // 1. Phone pops in
        if(isCancelled) return; setAnimStep5(2); await wait(1000); // 2. Playback pill & nav bar extract
        
        if(isCancelled) return; setAnimStep5(2.5); await wait(300); // Auto-click down the pill
        if(isCancelled) return; setAnimStep5(2.6); await wait(500); // Auto-click release
        
        if(isCancelled) return; moveCursorTo('btn-slide5-plus', 'slide-5-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep5(3); moveCursorTo('btn-slide5-plus', 'slide-5-container', 0.85); await wait(400); // 3. Click +
        
        if(isCancelled) return; setAnimStep5(4); moveCursorTo('btn-slide5-plus', 'slide-5-container', 1); await wait(1000); // 4. New Post modal slides up
        
        // CLICK APPS IN GRID (Accelerated Speed + Press Animation)
        const appsToClick = [
          { name: 'instagram', step: 4.1 },
          { name: 'tiktok', step: 4.2 },
          { name: 'twitter', step: 4.3 },
          { name: 'youtube', step: 4.4 }
        ];
        
        for (const app of appsToClick) {
          if(isCancelled) return; moveCursorTo(`btn-share-${app.name}`, 'slide-5-container', 1, true); await wait(300);
          if(isCancelled) return; setPressedApp(app.name); moveCursorTo(`btn-share-${app.name}`, 'slide-5-container', 0.85, true); await wait(150);
          if(isCancelled) return; setPressedApp(null); setAnimStep5(app.step); moveCursorTo(`btn-share-${app.name}`, 'slide-5-container', 1, true); await wait(150);
        }
        
        // Return to normal speed for Share Post
        if(isCancelled) return; moveCursorTo('btn-share-post-main', 'slide-5-container', 1, false); await wait(800);
        if(isCancelled) return; setAnimStep5(4.5); moveCursorTo('btn-share-post-main', 'slide-5-container', 0.85); await wait(500); // Click Share
        if(isCancelled) return; setAnimStep5(4.6); moveCursorTo('btn-share-post-main', 'slide-5-container', 1); await wait(800); // Done Shared
        
        if(isCancelled) return; moveCursorTo('btn-slide5-msg', 'slide-5-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep5(5); moveCursorTo('btn-slide5-msg', 'slide-5-container', 0.85); await wait(400); // 5. Click message icon
        
        if(isCancelled) return; setAnimStep5(6); moveCursorTo('btn-slide5-msg', 'slide-5-container', 1); await wait(800); // 6. Inbox panel slides in
        
        // Add finger scroll animation for Inbox
        if(isCancelled) return; moveCursorTo('inbox-scroll-start', 'slide-5-container', 1); await wait(600); // Move to inbox
        if(isCancelled) return; moveCursorTo('inbox-scroll-start', 'slide-5-container', 0.85); await wait(300); // Press down
        
        if (inboxScrollRef.current && !isCancelled) {
          inboxScrollRef.current.scrollTo({ top: inboxScrollRef.current.scrollHeight, behavior: 'smooth' });
        }
        
        if(isCancelled) return; moveCursorTo('inbox-scroll-end', 'slide-5-container', 0.85); await wait(800); // Drag up
        if(isCancelled) return; moveCursorTo('inbox-scroll-end', 'slide-5-container', 1); await wait(300); // Release
        
        await wait(600);
        
        if(isCancelled) return; hideCursor();
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  // Slide 6 Animation Sequence (Unified Commerce)
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 5) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep6(-1);
        hideCursor();
        if (feedScrollRef.current) feedScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
        if (marketplaceScrollRef.current) marketplaceScrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
        
        await wait(500); 
        
        if(isCancelled) return; setAnimStep6(1); await wait(800); // 1. Phone pops in
        
        if(isCancelled) return; moveCursorTo('btn-slide6-chevron', 'slide-6-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep6(2); moveCursorTo('btn-slide6-chevron', 'slide-6-container', 0.85); await wait(400); // 2. Click Chevron
        
        if(isCancelled) return; setAnimStep6(3); moveCursorTo('btn-slide6-chevron', 'slide-6-container', 1); await wait(800); // 3. Marketplace slides out
        
        // Scroll Marketplace down
        if(isCancelled) return; moveCursorTo('slide-6-marketplace-start', 'slide-6-container', 1); await wait(600);
        if(isCancelled) return; moveCursorTo('slide-6-marketplace-start', 'slide-6-container', 0.85); await wait(300);
        if (marketplaceScrollRef.current && !isCancelled) {
          marketplaceScrollRef.current.scrollTo({ top: marketplaceScrollRef.current.scrollHeight, behavior: 'smooth' });
        }
        if(isCancelled) return; moveCursorTo('slide-6-marketplace-end', 'slide-6-container', 0.85); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-6-marketplace-end', 'slide-6-container', 1); await wait(300);
        
        const firstBatch = [
          { id: 'btn-add-ubereats', step: 3.2 },
          { id: 'btn-add-ticketmaster', step: 3.4 }
        ];

        for (const item of firstBatch) {
          if(isCancelled) return; moveCursorTo(item.id, 'slide-6-container', 1, true); await wait(300);
          if(isCancelled) return; moveCursorTo(item.id, 'slide-6-container', 0.85, true); await wait(150);
          if(isCancelled) return; setAnimStep6(item.step); moveCursorTo(item.id, 'slide-6-container', 1, true); await wait(150);
        }
        
        // Scroll Feed down
        if(isCancelled) return; moveCursorTo('slide-6-feed-start', 'slide-6-container', 1); await wait(600);
        if(isCancelled) return; moveCursorTo('slide-6-feed-start', 'slide-6-container', 0.85); await wait(300);
        if (feedScrollRef.current && !isCancelled) {
          feedScrollRef.current.scrollBy({ top: 240, behavior: 'smooth' });
        }
        if(isCancelled) return; moveCursorTo('slide-6-feed-end', 'slide-6-container', 0.85); await wait(800);
        if(isCancelled) return; moveCursorTo('slide-6-feed-end', 'slide-6-container', 1); await wait(300);

        const secondBatch = [
          { id: 'btn-add-nike', step: 3.6 },
          { id: 'btn-add-delta', step: 3.8 }
        ];

        for (const item of secondBatch) {
          if(isCancelled) return; moveCursorTo(item.id, 'slide-6-container', 1, true); await wait(300);
          if(isCancelled) return; moveCursorTo(item.id, 'slide-6-container', 0.85, true); await wait(150);
          if(isCancelled) return; setAnimStep6(item.step); moveCursorTo(item.id, 'slide-6-container', 1, true); await wait(150);
        }
        
        if(isCancelled) return; moveCursorTo('btn-slide6-cart', 'slide-6-container', 1, false); await wait(800);
        if(isCancelled) return; setAnimStep6(6); moveCursorTo('btn-slide6-cart', 'slide-6-container', 0.85); await wait(400); // 6. Click Cart icon
        
        if(isCancelled) return; setAnimStep6(7); moveCursorTo('btn-slide6-cart', 'slide-6-container', 1); await wait(1000); // 7. Cart panel slides out

        if(isCancelled) return; moveCursorTo('btn-checkout-main', 'slide-6-container', 1); await wait(800);
        if(isCancelled) return; setAnimStep6(7.5); moveCursorTo('btn-checkout-main', 'slide-6-container', 0.85); await wait(400); // Click checkout
        if(isCancelled) return; setAnimStep6(8); moveCursorTo('btn-checkout-main', 'slide-6-container', 1); await wait(800); // Show confirmation
        
        if(isCancelled) return; hideCursor();
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  // Slide 7 Animation Sequence (Grand Finale - Native Ecosystem)
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 6) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep7(-1);
        hideCursor();
        await wait(500); 
        
        if(isCancelled) return; setAnimStep7(1); await wait(1000); // 1. Left column & Boot sequence fades in
        if(isCancelled) return; setAnimStep7(2); await wait(1200); // 2. Timeline draws & nodes pop
        
        // Node 1
        if(isCancelled) return; moveCursorTo('node-home', 'slide-7-container', 1, true); await wait(600);
        if(isCancelled) return; setAnimStep7(3); moveCursorTo('node-home', 'slide-7-container', 0.85, true); await wait(600); 
        if(isCancelled) return; moveCursorTo('s7-feed-like', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(3.1); moveCursorTo('s7-feed-like', 'slide-7-container', 0.85, true); await wait(300);
        if(isCancelled) return; moveCursorTo('s7-feed-reply', 'slide-7-container', 1, true); await wait(300);
        if(isCancelled) return; setAnimStep7(3.2); moveCursorTo('s7-feed-reply', 'slide-7-container', 0.85, true); await wait(300);
        if(isCancelled) return; moveCursorTo('s7-feed-repost', 'slide-7-container', 1, true); await wait(300);
        if(isCancelled) return; setAnimStep7(3.3); moveCursorTo('s7-feed-repost', 'slide-7-container', 0.85, true); await wait(500);
        
        // Node 2
        if(isCancelled) return; moveCursorTo('node-shop', 'slide-7-container', 1, true); await wait(600);
        if(isCancelled) return; setAnimStep7(4); moveCursorTo('node-shop', 'slide-7-container', 0.85, true); await wait(600); 
        if(isCancelled) return; moveCursorTo('s7-shop-add', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(4.1); moveCursorTo('s7-shop-add', 'slide-7-container', 0.85, true); await wait(300);
        if(isCancelled) return; setAnimStep7(4.2); moveCursorTo('s7-shop-add', 'slide-7-container', 1, true); await wait(400);

        // Node 3
        if(isCancelled) return; moveCursorTo('node-plus', 'slide-7-container', 1, true); await wait(600);
        if(isCancelled) return; setAnimStep7(5); moveCursorTo('node-plus', 'slide-7-container', 0.85, true); await wait(600); 
        if(isCancelled) return; moveCursorTo('s7-post-input', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(5.1); moveCursorTo('s7-post-input', 'slide-7-container', 0.85, true); await wait(600);
        if(isCancelled) return; moveCursorTo('s7-post-u', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(5.2); moveCursorTo('s7-post-u', 'slide-7-container', 0.85, true); await wait(400);
        if(isCancelled) return; moveCursorTo('s7-post-share', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(5.3); moveCursorTo('s7-post-share', 'slide-7-container', 0.85, true); await wait(500);
        
        // Node 4
        if(isCancelled) return; moveCursorTo('node-msg', 'slide-7-container', 1, true); await wait(600);
        if(isCancelled) return; setAnimStep7(6); moveCursorTo('node-msg', 'slide-7-container', 0.85, true); await wait(600); 
        if(isCancelled) return; moveCursorTo('s7-msg-input', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(6.1); moveCursorTo('s7-msg-input', 'slide-7-container', 0.85, true); await wait(600);
        if(isCancelled) return; moveCursorTo('s7-msg-send', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(6.2); moveCursorTo('s7-msg-send', 'slide-7-container', 0.85, true); await wait(500);
        
        // Node 5
        if(isCancelled) return; moveCursorTo('node-ai', 'slide-7-container', 1, true); await wait(600);
        if(isCancelled) return; setAnimStep7(7); moveCursorTo('node-ai', 'slide-7-container', 0.85, true); await wait(600); 
        if(isCancelled) return; moveCursorTo('s7-ai-icon', 'slide-7-container', 1, true); await wait(400);
        if(isCancelled) return; setAnimStep7(7.1); moveCursorTo('s7-ai-icon', 'slide-7-container', 0.85, true); await wait(300);
        if(isCancelled) return; setAnimStep7(7.2); moveCursorTo('s7-ai-icon', 'slide-7-container', 1, true); await wait(400);
        
        if(isCancelled) return; hideCursor(); setAnimStep7(8);
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor, moveCursorTo]);

  // Slide 8 Animation Sequence (Finale)
  useEffect(() => {
    let isCancelled = false;

    if (activeSection === 7) {
      const runSequence = async () => {
        const wait = (ms) => new Promise(r => setTimeout(r, ms));
        
        setAnimStep8(-1);
        hideCursor();
        await wait(300); 
        
        if(isCancelled) return; setAnimStep8(0); await wait(400); // 0. "U" fades in
        if(isCancelled) return; setAnimStep8(1); await wait(500); // 1. Colors buzz in
        if(isCancelled) return; setAnimStep8(2); await wait(300); // 2. "Universally" slides
        if(isCancelled) return; setAnimStep8(3); await wait(400); // 3. "You" slides
        if(isCancelled) return; setAnimStep8(4); await wait(600); // 4. Subtitle fades
      };
      runSequence();
    }

    return () => { isCancelled = true; };
  }, [activeSection, replayKey, hideCursor]);

  // Add keyboard navigation support (Left/Right Arrows)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        scrollToSection(Math.min(7, activeSection + 1));
      } else if (e.key === 'ArrowLeft') {
        scrollToSection(Math.max(0, activeSection - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, scrollToSection]);

  return (
    <div id="deck-container" className="w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-[#F2F2F4] font-sans text-[#15141A] relative scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <FixedNavigation activeSection={activeSection} scrollToSection={scrollToSection} onReplay={replayAnimation} />
      
      {/* SLIDE 1: HERO */}
      <SlideWrapper id="slide-1-container">
        {activeSection === 0 && <AnimatedCursor state={cursorState} />}
        <div className="flex flex-row items-center justify-center w-full h-full gap-40">
          <div className="flex items-center gap-6 select-none">
            <div className="relative flex items-center justify-center">
              <div className={`absolute inset-0 bg-fuchsia-500/20 blur-3xl rounded-full transform -translate-x-4 transition-all duration-700 ease-out ${animStep1 >= 1 ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`}></div>
              <div className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep1 >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                <span className="absolute text-[15rem] font-black text-cyan-400 translate-x-4 translate-y-1 leading-none tracking-tighter opacity-80 mix-blend-multiply">U</span>
                <span className="absolute text-[15rem] font-black text-pink-400 -translate-x-3 -translate-y-1 leading-none tracking-tighter opacity-80 mix-blend-multiply">U</span>
                <span className="absolute text-[15rem] font-black text-emerald-300 translate-x-2 translate-y-2 leading-none tracking-tighter opacity-70 mix-blend-multiply">U</span>
              </div>
              <span className={`relative z-10 text-[15rem] font-black text-[#15141A] leading-none tracking-tighter transition-opacity duration-1000 ${animStep1 >= 0 ? 'opacity-100' : 'opacity-0'}`}>U</span>
            </div>
            <div className="flex flex-col text-[3.5rem] font-black uppercase tracking-[-0.05em] leading-[1.05]">
              <span className={`transition-all duration-500 ease-out transform ${animStep1 >= 2 ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>Universally</span>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r from-[#15141A] to-gray-500 transition-all duration-500 ease-out transform ${animStep1 >= 3 ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>You</span>
              <span className={`text-sm font-medium tracking-widest text-gray-400 mt-4 normal-case transition-opacity duration-700 ${animStep1 >= 4 ? 'opacity-100' : 'opacity-0'}`}>THE OPERATING SYSTEM FOR YOUR DIGITAL LIFE</span>
            </div>
          </div>
          <div className={`relative w-[340px] h-[520px] border-x-[8px] border-b-[8px] border-[#15141A] rounded-b-[3.5rem] bg-white overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.15)] flex flex-col justify-end p-6 shrink-0 mt-0 lg:-mt-20 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep1 >= 5 ? 'translate-y-0 opacity-100' : '-translate-y-16 opacity-0'}`}>
            <div className="flex flex-col gap-4 w-full mb-8 relative z-10">
              <button id="btn-login-hero" className={`w-full text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 ${animStep1 >= 6 ? 'scale-100 opacity-100' : 'scale-[0.8] opacity-0'} ${animStep1 === 8 ? 'bg-black scale-95 shadow-inner' : 'bg-[#1c1c1e] hover:bg-black'}`}>Log In</button>
              <button className={`w-full bg-white border border-gray-200 hover:bg-gray-50 text-[#1c1c1e] py-4 rounded-xl font-bold text-lg shadow-sm transition-all duration-300 ${animStep1 >= 7 ? 'scale-100 opacity-100' : 'scale-[0.8] opacity-0'}`}>Sign Up</button>
            </div>
            <div className={`flex flex-col items-center justify-center mb-2 transition-opacity duration-1000 delay-500 ${animStep1 >= 5 ? 'opacity-100' : 'opacity-0'}`}>
              <span className="text-[9px] font-bold text-gray-300 uppercase tracking-widest mb-1.5">powered by</span>
              <div className="flex items-center gap-1.5 h-4 text-gray-200">
                <div className="w-[3px] h-full bg-current rounded-sm"></div>
                <div className="w-5 h-full border-[3px] border-current rounded-sm border-l-0"></div>
                <div className="w-5 h-full border-[3px] border-current rounded-sm border-b-0"></div>
                <div className="w-[3px] h-full bg-current rounded-sm"></div>
              </div>
            </div>
            <div className="w-32 h-1.5 bg-gray-300 rounded-full absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20"></div>
          </div>
        </div>
      </SlideWrapper>

      {/* SLIDE 2: FEATURES & UI PANELS */}
      <SlideWrapper id="slide-2-container">
        
        <AnimatedCursor state={cursorState} />

        <div className="flex flex-row items-center justify-center px-12 gap-10 xl:gap-14 min-w-max w-full h-full relative">
          
          <div className="hidden xl:block absolute top-[180px] left-[350px] w-[140px] h-px border-t-[1.5px] border-dashed border-gray-300 z-0 pointer-events-none opacity-40"></div>
          <div className="hidden xl:block absolute top-[150px] left-[840px] w-[260px] h-px border-t-[1.5px] border-dashed border-gray-300 z-0 pointer-events-none opacity-40"></div>

          {/* Column 1: One Click & Manage */}
          <div className="flex flex-col items-end gap-6 relative z-10 w-[380px] shrink-0">
            {/* 5. One click account section pops */}
            <div className={`bg-white rounded-3xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col gap-3 w-full transition-all duration-700 ease-out ${animStep >= 5 ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
              <div className="flex justify-between items-center px-2">
                <span className="text-[9px] text-gray-400 font-bold tracking-wider uppercase">ONE CLICK ACCOUNT</span>
                <span className="text-[10px] text-blue-500 font-semibold cursor-pointer">Global Sync</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1.5 mx-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <span className="text-[10px] text-gray-400">Search all installed apps...</span>
              </div>
              <div className="flex gap-4 items-center overflow-visible px-2 relative mt-2 mb-1">
                <BrandIcon brand="u" className="w-8 h-8" />
                <div id="btn-spotify" className={`cursor-pointer transition-transform duration-200 ${animStep === 6 ? 'scale-90 opacity-80' : 'scale-100 hover:scale-110'}`}>
                  <BrandIcon brand="spotify" className="w-9 h-9" />
                </div>
                <BrandIcon brand="audible" className="w-8 h-8" />
                <BrandIcon brand="twitter" className="w-8 h-8" />
                <BrandIcon brand="youtube" className="w-8 h-8" />
              </div>
            </div>

            {/* 7. Manage connection section pops */}
            <div className={`bg-[#fafafa] rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center relative w-[280px] transition-all duration-700 ease-out ${animStep >= 7 ? 'scale-100 opacity-100' : 'scale-75 opacity-0 translate-x-10'}`}>
              <BrandIcon brand="spotify" className="w-14 h-14 mb-4 shadow-sm" />
              <h3 className="font-bold text-xl text-gray-800">Spotify</h3>
              <p className="text-[10px] text-gray-400 mb-8 font-medium uppercase tracking-widest">Manage Connection</p>

              <div className="w-full flex flex-col gap-6">
                <div className="flex justify-between items-center relative">
                  <span className="text-xs font-bold text-gray-800">Show in Feed</span>
                  {/* 8. Show in feed toggle turns off and back on */}
                  <div id="btn-toggle" className="absolute right-0">
                    <ToggleSwitch forcedActive={animStep === 8 ? false : true} />
                  </div>
                </div>
                <div className="h-px w-full bg-gray-200"></div>
                {/* 10. Create new account clicked */}
                <div id="btn-create">
                  <button className={`w-full text-[11px] font-bold text-left flex justify-between items-center transition-all duration-300 p-2 rounded-lg border border-transparent ${animStep === 10 ? 'bg-green-50 text-green-600 border-green-200 scale-95' : animStep >= 11 ? 'text-green-600 border-transparent scale-100' : 'text-blue-500 border-transparent scale-100'}`}>
                    {animStep >= 11 ? 'Account Created Successfully' : 'Create New Account'}
                    <span className="text-lg leading-none font-normal">{animStep >= 11 ? '✓' : '+'}</span>
                  </button>
                </div>
                <button className="text-[11px] font-bold text-purple-600 text-left hover:text-purple-700 flex justify-between items-center px-2">
                  Subscribe to Premium <span className="text-lg leading-none font-normal">›</span>
                </button>
                {/* 12. Done button triggered */}
                <button id="btn-done" className={`w-full text-white rounded-2xl py-3.5 text-sm font-bold mt-4 transition-all duration-200 ${animStep === 12 ? 'bg-black scale-95 shadow-inner' : animStep > 12 ? 'bg-black shadow-lg scale-100' : 'bg-[#15141A] scale-100 shadow-lg'}`}>
                  Done
                </button>
              </div>
            </div>

            {/* 10b. bottom gray text fades in */}
            <div className={`w-[320px] text-[15px] xl:text-[16px] text-gray-600 font-medium leading-relaxed text-left mt-4 transition-opacity duration-1000 ${animStep >= 12 ? 'opacity-100' : 'opacity-0'}`}>
              Instant Onboarding, Skip the forms and the passwords. U OS uses your unified profile to create an account and log you in simultaneously.<br/><br/>One tap, and you're in no friction, just flow.
            </div>
          </div>

          {/* Column 2 & Text Container */}
          <div className="flex flex-row gap-10 xl:gap-14 items-start shrink-0 h-[780px] relative z-10">
            {/* Passport Modal */}
            <div className={`bg-[#fafafa] rounded-[3rem] flex flex-col w-[320px] h-full shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden pb-24 relative shrink-0 transition-all duration-700 ease-out ${animStep >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-40 opacity-0'}`}>
              
              {/* Invisible anchor targets for scroll animation */}
              <div id="scroll-handle-start" className="absolute right-4 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
              <div id="scroll-handle-end" className="absolute right-4 top-[20%] w-4 h-4 pointer-events-none z-50"></div>

              <div className="flex items-center justify-between p-8 border-b border-gray-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                    <img src={`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23999"><circle cx="50" cy="40" r="20"/><path d="M20 90 Q 50 60 80 90 Z"/></svg>`} alt="User" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-800">Steve Jo.</span>
                    <span className="text-[9px] text-gray-400 font-medium">steve@identity.me</span>
                  </div>
                </div>
                <div className="w-[56px] h-[56px] flex items-center justify-center">
                  <div className={`w-9 h-9 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 shadow-sm transition-transform duration-200 active:scale-90 ${animStep === 4 ? 'scale-90 opacity-80' : 'scale-100'}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
                  </div>
                </div>
              </div>

              <div ref={passportScrollRef} className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] px-8 py-6 flex flex-col gap-8 scroll-smooth">
                <div className="flex flex-col items-center">
                  <div className="w-full flex justify-between items-center mb-6">
                    <h2 className="text-lg font-black text-gray-800">Share Passport</h2>
                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xs">×</div>
                  </div>
                  <div className="w-36 h-36 border border-gray-200 bg-white rounded-3xl p-3 flex items-center justify-center relative shadow-sm">
                    <div className="w-full h-full grid grid-cols-4 grid-rows-4 gap-1 opacity-90">
                      <div className="col-span-2 row-span-2 bg-[#15141A] rounded-tl-xl rounded-br-md"></div>
                      <div className="bg-[#15141A] rounded-sm"></div><div className="bg-[#15141A] rounded-sm"></div>
                      <div className="bg-[#15141A] rounded-sm"></div><div className="bg-[#15141A] rounded-sm"></div>
                      <div className="col-span-2 row-span-2 bg-[#15141A] rounded-bl-xl rounded-tr-md"></div>
                      <div className="col-span-2 row-span-2 bg-[#15141A] rounded-br-xl rounded-tl-md"></div>
                    </div>
                    <div className="absolute bg-white p-1.5 rounded-full shadow-md border border-gray-50 overflow-hidden">
                      <img src={`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23999"><circle cx="50" cy="40" r="20"/><path d="M20 90 Q 50 60 80 90 Z"/></svg>`} alt="User" className="w-6 h-6" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm">
                  <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">Personal Info</span>
                  <div className="flex justify-between items-center"><div className="flex flex-col"><span className="text-xs font-bold text-gray-800">Phone Number</span><span className="text-[10px] text-gray-400 mt-0.5">+1 (555) 123-4567</span></div><ToggleSwitch initialActive={true} /></div>
                  <div className="flex justify-between items-center"><div className="flex flex-col"><span className="text-xs font-bold text-gray-800">Email Address</span><span className="text-[10px] text-gray-400 mt-0.5">steve@identity.me</span></div><ToggleSwitch initialActive={true} /></div>
                  <div className="flex justify-between items-center"><div className="flex flex-col"><span className="text-xs font-bold text-gray-400">Home Address</span><span className="text-[10px] text-gray-400 mt-0.5">123 Innovation Drive</span></div><ToggleSwitch initialActive={false} /></div>
                </div>

                <div className="flex flex-col gap-5 bg-white p-5 rounded-3xl border border-gray-100 shadow-sm mb-12">
                  <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase mb-1">Apps & Profiles</span>
                  <div className="bg-gray-50 rounded-2xl p-2.5 flex items-center gap-2 mb-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input type="text" placeholder="Search apps..." className="bg-transparent border-none text-xs outline-none w-full text-gray-600 font-medium" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <ProfileCategory title="Social & Comms" isOpen={true} apps={['instagram', 'tiktok', 'twitter', 'youtube', 'whatsapp', 'linkedin', 'facebook', 'pinterest', 'reddit', 'discord', 'telegram', 'messenger']} />
                    <ProfileCategory title="News & Info" />
                    <ProfileCategory title="Audio & Podcasts" isOpen={true} apps={['spotify', 'audible']} />
                    <ProfileCategory title="Streaming" isOpen={true} apps={['netflix', 'max']} />
                    <ProfileCategory title="Productivity & AI" isOpen={true} apps={['chatgpt', 'notion', 'slack']} />
                  </div>
                </div>
              </div>

              <div id="btn-share-target" className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#fafafa] via-[#fafafa] to-transparent pt-12">
                {/* 4. Share button click animation */}
                <button id="btn-share" className={`w-full text-white rounded-2xl py-4 text-xs font-bold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${animStep === 4 ? 'bg-green-600 scale-95' : animStep >= 5 ? 'bg-green-500 scale-100' : 'bg-blue-500 scale-100 hover:bg-blue-600'}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
                  {animStep >= 5 ? 'Shared Successfully ✓' : 'Share Passport Link'}
                </button>
              </div>
            </div>

            {/* 4b. side gray text fades in */}
            <div className={`w-[260px] text-[15px] xl:text-[16px] text-gray-600 font-medium leading-relaxed mt-24 transition-opacity duration-1000 ${animStep >= 5 ? 'opacity-100' : 'opacity-0'}`}>
              * The Universal Passport is designed for ultimate real-world networking convenience.<br/><br/>
              When you meet someone, one scan instantly shares your selected contact info and connects you across multiple platforms in one go.<br/><br/>
              It also serves as a secure local profile for one tap onboarding across the web, eliminating traditional sign-up friction.
            </div>
          </div>

          {/* --- RIGHT COLUMN: Feed --- */}
          {/* 0. Phone pops */}
          <div className={`relative w-[340px] h-[780px] border-[8px] border-[#15141A] rounded-[3.5rem] bg-gray-50 overflow-hidden shadow-2xl flex flex-col shrink-0 z-20 transition-all duration-700 transform ${animStep >= 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
            
            <PhoneHeader settingsId="btn-settings" settingsAnimTriggered={false} />

            <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] p-3 relative bg-gray-50">
              <div className="flex gap-3 pb-40">
                <div className="flex flex-col flex-1 mt-6">
                  <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Spotify" subtitle="MADE FOR YOU" brandIcon="spotify" stats={{likes: "2.5 M", replies: "18 K", shares: "2.1 K"}} text="Top 50 Global: The tracks everyone is listening to right now." />
                  <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Robinhood" subtitle="DAILY MOVERS" brandIcon="robinhood" stats={{likes: "1.2 M", replies: "8 K", shares: "1.1 K"}} text="Check your portfolio to see how your assets are performing." hasAudio={false} />
                </div>
                <div className="flex flex-col flex-1">
                  <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Data Analysis" subtitle="TRENDS" brandIcon="chatgpt" stats={{likes: "2.8 M", replies: "62 K", shares: "4.5 K"}} text="Advanced data visualization is now available directly in your dashboard." />
                  <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Max" subtitle="SEASON PREMIERE" brandIcon="max" stats={{likes: "5.6 M", replies: "89 K", shares: "12 K"}} text="Endure and survive. The journey continues this Sunday." />
                  <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="@dancecrew" subtitle="VIRAL" brandIcon="tiktok" stats={{likes: "14.2 M", replies: "120 K", shares: "50 K"}} text="Trying out the latest moves! Who did it better?" hasAudio={false} />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-0 right-0 px-4 flex flex-col items-center gap-4 pointer-events-none">
              <div className="w-full flex justify-between items-end gap-2 px-1 relative z-40 pointer-events-auto">
                <div className="bg-[#f8f9fa]/95 backdrop-blur-md rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white p-2.5 flex items-center gap-3 flex-1 h-14">
                   <BrandIcon brand="spotify" className="w-9 h-9 relative shrink-0" />
                   <div className="flex flex-col flex-1 min-w-0">
                      <span className="text-[10px] font-black text-gray-800 truncate">The Daily</span>
                      <span className="text-[8px] text-gray-500 font-medium truncate">The New York Times • Podcast</span>
                   </div>
                   <div className="flex flex-col items-center gap-1 shrink-0 ml-1">
                      <div className="flex items-center gap-2 text-blue-500">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4l10 8-10 8V4z"/><rect x="17" y="4" width="2" height="16"/></svg>
                      </div>
                      <span className="text-[7px] font-black text-blue-500">1:24 / 4:05</span>
                   </div>
                </div>

                <div className="w-14 h-14 bg-white rounded-full shadow-lg border-2 border-blue-50 flex items-center justify-center text-blue-500 shrink-0 relative cursor-pointer hover:scale-105 transition-transform">
                   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                   <div className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-[2px] border-white"></div>
                </div>
              </div>

              <div className="w-full bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-2xl h-[60px] flex items-center justify-between px-4 relative z-40 border border-white/60 pointer-events-auto">
                 <div className="w-10 h-10 flex items-center justify-center text-[#15141A] cursor-pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
                 <div className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-800 transition-colors cursor-pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
                 
                 <div className="w-[60px] h-[60px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-3xl font-light shadow-xl z-50 relative -mt-4 cursor-pointer hover:scale-105 transition-transform">+</div>
                 
                 <div className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-800 transition-colors cursor-pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                 <div className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-gray-800 transition-colors cursor-pointer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
              </div>
            </div>

            <div className="w-32 h-1.5 bg-gray-300 rounded-full absolute bottom-2.5 left-1/2 -translate-x-1/2 z-50"></div>
          </div>
        </div>
      </SlideWrapper>

      {/* SLIDE 3: UNIVERSAL OS ECOSYSTEM MAP (NEW PART 1) */}
      <SlideWrapper id="slide-3-container">
        <AnimatedCursor state={cursorState} />
        <div className="flex flex-row items-center justify-start pl-16 pr-12 gap-8 xl:gap-14 min-w-max w-full h-full relative">
          
          {/* Left: Live Audience Sync */}
          <div className={`flex flex-col gap-2 relative z-10 shrink-0 transition-all duration-700 ${animStep >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex flex-col gap-5 w-[220px]">
              <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase border-b border-gray-50 pb-3">Live Audience Sync</span>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><BrandIcon brand="instagram" className="w-5 h-5" /><span className="text-xs font-bold text-gray-700">Instagram</span></div><span className="text-[10px] text-gray-400 font-mono">241,261,308</span></div>
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><BrandIcon brand="tiktok" className="w-5 h-5" /><span className="text-xs font-bold text-gray-700">TikTok</span></div><span className="text-[10px] text-gray-400 font-mono">188,789,563</span></div>
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><BrandIcon brand="twitter" className="w-5 h-5" /><span className="text-xs font-bold text-gray-700">X</span></div><span className="text-[10px] text-gray-400 font-mono">112,273,024</span></div>
                <div className="flex justify-between items-center"><div className="flex items-center gap-2"><BrandIcon brand="youtube" className="w-5 h-5" /><span className="text-xs font-bold text-gray-700">YouTube</span></div><span className="text-[10px] text-gray-400 font-mono">85,458,904</span></div>
              </div>
            </div>
            <span className="text-[13px] xl:text-[14px] text-gray-500 font-medium pl-2 mt-2">Live audience sync</span>
          </div>

          {/* Left-Center: Infinite Feed Column */}
          <div className="relative flex flex-col items-center justify-center shrink-0 w-[340px] h-[780px]">
            <Phone h="780px" className={`shadow-2xl border-[#15141A] z-10 w-full relative transition-all duration-700 transform ${animStep >= 1 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
              
              <PhoneHeader statsId="btn-stats-pill" chevronId="btn-phone-chevron" chevronAnimTriggered={animStep === 4} />

              <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] p-3 relative bg-gray-50">
                <div className="flex gap-3 pb-40">
                  <div className="flex flex-col flex-1 mt-6 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Spotify" subtitle="MADE FOR YOU" brandIcon="spotify" stats={{likes: "2.5 M", shares: "18 K"}} text="Top 50 Global: The tracks everyone is listening to right now." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Robinhood" subtitle="DAILY MOVERS" brandIcon="robinhood" stats={{likes: "1.2 M", shares: "8 K"}} text="Check your portfolio to see how your assets are performing." hasAudio={false} />
                  </div>
                  <div className="flex flex-col flex-1 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Data Analysis" subtitle="TRENDS" brandIcon="chatgpt" stats={{likes: "2.8 M", shares: "4.5 K"}} text="Advanced data visualization is now available directly in your dashboard." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Max" subtitle="SEASON PREMIERE" brandIcon="max" stats={{likes: "5.6 M", shares: "12 K"}} text="Endure and survive. The journey continues this Sunday." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="@dancecrew" subtitle="VIRAL" brandIcon="tiktok" stats={{likes: "14.2 M", shares: "50 K"}} text="Trying out the latest moves! Who did it better?" hasAudio={false} />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-xl h-[60px] flex items-center justify-between px-4 z-40 border border-white/60">
                 <div className="w-8 h-8 flex items-center justify-center text-[#15141A] relative z-10"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
                 <div id="btn-expand-apps" className={`w-[50px] h-[50px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-2xl font-light shadow-xl z-50 relative -mt-4 cursor-pointer transition-transform duration-200 ${animStep === 4 ? 'scale-90 bg-black' : 'hover:scale-105'}`}>+</div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
              </div>
            </Phone>
          </div>

          {/* Center: Apps & Profiles Expanded Panel */}
          <div className="flex flex-col gap-8 w-[280px] shrink-0 relative z-20 mt-12">
            <div className={`bg-white rounded-[2.5rem] p-6 shadow-xl border border-gray-100 flex flex-col gap-6 relative transition-all duration-700 ${animStep >= 5 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
              
              {/* Invisible anchor targets for scroll animation */}
              <div id="slide-3-scroll-start" className="absolute right-3 top-[75%] w-4 h-4 pointer-events-none z-50"></div>
              <div id="slide-3-scroll-end" className="absolute right-3 top-[25%] w-4 h-4 pointer-events-none z-50"></div>

              <div className="absolute -top-[11px] left-1/2 -translate-x-1/2 w-[22px] h-[22px] bg-[#15141A] rounded-full flex items-center justify-center border-[2px] border-white shadow-md z-30">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#facc15" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-100"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg><span className="text-[10px] text-gray-400 font-medium">Search across home apps...</span></div>
              
              <div ref={slide3AppsScrollRef} className="flex flex-col gap-5 px-2 max-h-[500px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth">
                 <ProfileCategory title="Social & Comms" isOpen={true} apps={['instagram', 'tiktok', 'twitter', 'youtube', 'whatsapp', 'linkedin', 'facebook', 'pinterest', 'reddit', 'discord', 'telegram', 'messenger']} />
                 <ProfileCategory title="News & Info" isOpen={true} apps={['apple', 'nyt', 'reddit', 'twitter']} />
                 <ProfileCategory title="Audio & Podcasts" isOpen={true} apps={['spotify', 'audible', 'soundcloud', 'apple']} />
                 <ProfileCategory title="Streaming" isOpen={true} apps={['netflix', 'max', 'disney', 'youtube', 'hulu']} />
                 <ProfileCategory title="Finance & Wallet" isOpen={true} apps={['robinhood', 'apple', 'whatsapp']} />
                 <ProfileCategory title="Productivity & AI" isOpen={true} apps={['chatgpt', 'notion', 'slack', 'excel', 'docs']} />
                 
                 <div className="flex flex-col gap-3 w-full border-t border-gray-50 pt-4">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Active Services</span>
                    <span className="text-[7px] text-gray-400 font-bold uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-full">TURN OFF</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="bg-gray-100 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm border border-gray-200">
                      <BrandIcon brand="u" className="w-4 h-4 bg-gray-300" /><span className="text-[8px] font-bold text-gray-600">10M<br/><span className="text-[6px] opacity-70">UBER</span></span>
                    </div>
                    <div className="bg-orange-50 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm border border-orange-100">
                      <BrandIcon brand="u" className="w-4 h-4 bg-orange-500 text-white" /><span className="text-[8px] font-bold text-orange-600">READY<br/><span className="text-[6px] opacity-70">DOORDASH</span></span>
                    </div>
                    <div className="bg-blue-50 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-sm border border-blue-100 relative z-10">
                      <BrandIcon brand="u" className="w-4 h-4 bg-blue-500 text-white" /><span className="text-[8px] font-bold text-blue-600">SHIPPED<br/><span className="text-[6px] opacity-70">AMAZON</span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`flex flex-col gap-4 pl-4 pr-12 transition-opacity duration-1000 ${animStep >= 5.5 ? 'opacity-100' : 'opacity-0'}`}>
              <p className="text-[13px] xl:text-[14px] text-gray-600 font-medium leading-relaxed">one single place to centralize everything socially, professionally, and commercially.</p>
              <p className="text-[13px] xl:text-[14px] text-gray-600 font-medium leading-relaxed mt-4">Universal turns the fragmented web into a seamless, elegant feed.<br/><br/>It is an operating system designed to aggregate your entire digital life into one unified environment, giving you ultimate control over your digital self.</p>
            </div>
          </div>

          {/* Far Right: Extracted Feed Card */}
          <div className="relative shrink-0 flex items-center pl-8">
            <div className={`w-[144px] relative z-20 shadow-[0_10px_40px_rgba(0,0,0,0.1)] rounded-[1.5rem] transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${animStep >= 7 ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : 'opacity-0 -translate-x-[46rem] -translate-y-[12rem] scale-[0.95]'}`}>
               <FeedCard audioId="btn-volume" bg="bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Spotify" subtitle="MADE FOR YOU" brandIcon="spotify" stats={{likes: "2.5 M", shares: "18 K"}} text="Top 50 Global: The tracks everyone is listening to right now." />
               
               {/* Inner Card Floating Icons */}
               <div id="btn-ai" className={`absolute top-3 right-3 w-6 h-6 bg-[#15141A]/80 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-sm border border-white/20 cursor-pointer transition-transform duration-200 ${animStep === 8 ? 'scale-90 bg-black' : 'hover:scale-110'}`}>
                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg>
               </div>
            </div>

            {/* AI Annotations */}
            <div className={`absolute left-full ml-6 top-[20px] flex flex-col gap-2 z-10 w-max transition-all duration-700 ${animStep >= 9 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8 pointer-events-none'}`}>
               <div className="flex items-center bg-white px-2.5 py-1.5 rounded-full shadow-lg border border-gray-100 w-max">
                  <BrandIcon brand="chatgpt" className="w-5 h-5 mr-1" />
                  <div className="flex items-center gap-[4px] ml-1 opacity-80">
                     <div className="w-2 h-2 rounded-full border-[1.5px] border-teal-400"></div>
                     <div className="w-2 h-2 text-blue-500 font-bold leading-none text-[10px] flex items-center justify-center">+</div>
                     <div className="w-2 h-2 rounded-[3px] bg-orange-400"></div>
                     <div className="w-2 h-2 rounded-[3px] bg-gray-300"></div>
                     <div className="w-2 h-2 rounded-full bg-green-500"></div>
                     <div className="w-3.5 h-2 rounded-full bg-blue-500 flex items-center justify-center gap-[1px]"><div className="w-[1.5px] h-[1.5px] bg-white rounded-full"></div><div className="w-[1.5px] h-[1.5px] bg-white rounded-full"></div><div className="w-[1.5px] h-[1.5px] bg-white rounded-full"></div></div>
                     <div className="w-2 h-2 rounded-[3px] bg-gray-300"></div>
                     <div className="w-2 h-2 rounded-[3px] bg-black"></div>
                     <div className="w-2 h-2 rounded-[3px] bg-orange-500"></div>
                  </div>
               </div>
               <span className="text-[13px] text-gray-500 font-medium leading-tight ml-2">Add many<br/>Multi-Model<br/>AI Assistance</span>
            </div>

            <div className={`absolute left-full ml-6 bottom-[30px] flex items-center gap-3 z-10 w-max transition-all duration-700 ${animStep >= 11 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8 pointer-events-none'}`}>
               <div className="flex items-center gap-2.5 bg-white px-3 py-2 rounded-full shadow-lg border border-gray-100">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2.5"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                  <div className="w-5 h-5 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>
               </div>
               <span className="text-[13px] text-gray-500 font-medium leading-tight">Audio/Read-Aloud<br/>for all text<br/>and emails</span>
            </div>
          </div>

        </div>
      </SlideWrapper>

      {/* SLIDE 4: ECOSYSTEM PART 2 (VIEWS & PROFILES) */}
      <SlideWrapper id="slide-4-container">
        <AnimatedCursor state={cursorState} />
        <div className="flex flex-row items-center justify-start pl-12 pr-8 gap-6 min-w-max w-full h-full relative">
          
          {/* Decorative Dotted Line originating from phone */}
          <div className={`absolute top-[280px] left-[300px] w-[900px] h-px border-t-[2px] border-dotted border-gray-400 z-0 transition-opacity duration-1000 ${animStep4 >= 2 ? 'opacity-40' : 'opacity-0'}`}></div>

          {/* 1. Main Phone (Shifted 1/3 left) */}
          <div className={`relative flex flex-col items-center justify-center shrink-0 w-[340px] h-[780px] -ml-[110px] transition-all duration-700 transform ${animStep4 >= 1 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <Phone h="780px" className="shadow-2xl border-[#15141A] z-10 w-full relative">
              <PhoneHeader stat1Id="slide-4-stat-1" stat2Id="slide-4-stat-2" stat3Id="slide-4-stat-3" appPillId="slide-4-app-pill" activeTab={animStep4 < 3 ? 0 : animStep4 < 4 ? 1 : 2} />
              <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] p-3 relative bg-gray-50">
                <div className="flex gap-3 pb-40">
                  <div className="flex flex-col flex-1 mt-6 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Spotify" subtitle="MADE FOR YOU" brandIcon="spotify" stats={{likes: "2.5 M", shares: "18 K"}} text="Top 50 Global: The tracks everyone is listening to right now." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Robinhood" subtitle="DAILY MOVERS" brandIcon="robinhood" stats={{likes: "1.2 M", shares: "8 K"}} text="Check your portfolio to see how your assets are performing." hasAudio={false} />
                  </div>
                  <div className="flex flex-col flex-1 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Data Analysis" subtitle="TRENDS" brandIcon="chatgpt" stats={{likes: "2.8 M", shares: "4.5 K"}} text="Advanced data visualization is now available directly in your dashboard." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Max" subtitle="SEASON PREMIERE" brandIcon="max" stats={{likes: "5.6 M", shares: "12 K"}} text="Endure and survive. The journey continues this Sunday." />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-xl h-[60px] flex items-center justify-between px-4 z-40 border border-white/60">
                 <div className="w-8 h-8 flex items-center justify-center text-[#15141A] relative z-10"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
                 <div className="w-[50px] h-[50px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-2xl font-light shadow-xl z-50 relative -mt-4">+</div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                 <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
              </div>
            </Phone>
          </div>

          {/* 2. View Phones Container */}
          <div className="flex flex-col items-center justify-between shrink-0 z-10 w-[740px] h-[720px] pt-12">
            <div className="flex w-full justify-center">
                {/* Grid View */}
                <div className={`relative flex flex-col items-center gap-4 transition-all duration-700 transform z-10 -mr-8 ${animStep4 >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                  <div id="grid-scroll-start" className="absolute right-4 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
                  <div id="grid-scroll-end" className="absolute right-4 top-[30%] w-4 h-4 pointer-events-none z-50"></div>

                  <div className={`text-[10px] font-bold py-1.5 rounded-full tracking-widest uppercase shadow-lg flex items-center justify-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep4 >= 2 && animStep4 < 3 ? 'bg-[#15141A] text-white w-[140px] scale-105' : 'bg-white text-gray-500 border border-gray-200 w-[110px]'}`}>
                    <div className={`w-2.5 h-2.5 rounded-[2px] ${animStep4 >= 2 && animStep4 < 3 ? 'bg-[#facc15] border-[1.5px] border-white shadow-[0_0_8px_rgba(250,204,21,0.4)]' : 'bg-transparent border-[1.5px] border-gray-400'}`}></div>
                    Grid View
                  </div>
                  <div id="grid-phone-scroll" className="relative w-[280px] h-[540px] border-4 border-[#15141A] rounded-[2.5rem] bg-gray-50 overflow-y-auto [&::-webkit-scrollbar]:hidden scale-[0.8] origin-top shadow-2xl">
                    <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 pb-12">
                        {/* Batch 1 */}
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="instagram" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div><div className="w-1/2 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="twitter" className="w-6 h-6 mb-auto" /><div className="w-full h-2 bg-gray-200 rounded mt-2"></div><div className="w-2/3 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="netflix" className="w-6 h-6 mb-auto" /><div className="w-full h-16 bg-gray-100 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="whatsapp" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div><div className="w-1/2 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="spotify" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-green-50 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="robinhood" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-gray-900 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="apple" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="chatgpt" className="w-6 h-6 mb-auto" /><div className="w-full h-2 bg-gray-200 rounded mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="airbnb" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-rose-50 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="uber" className="w-6 h-6 mb-auto" /><div className="w-full h-2 bg-gray-200 rounded mt-2"></div></div>
                        
                        {/* Batch 2 */}
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="youtube" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-red-50 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="linkedin" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div><div className="w-1/2 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="tiktok" className="w-6 h-6 mb-auto" /><div className="w-full h-16 bg-gray-900 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="gmail" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div><div className="w-1/2 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="discord" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-indigo-50 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="messenger" className="w-6 h-6 mb-auto" /><div className="w-full h-2 bg-gray-200 rounded mt-2"></div><div className="w-2/3 h-2 bg-gray-100 rounded mt-1"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="nike" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-gray-100 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="ticketmaster" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-blue-50 rounded-lg mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="starbucks" className="w-6 h-6 mb-auto" /><div className="w-3/4 h-2 bg-gray-200 rounded mt-2"></div></div>
                        <div className="bg-white shadow-sm border border-gray-100 rounded-2xl aspect-square flex flex-col p-3"><BrandIcon brand="doordash" className="w-6 h-6 mb-auto" /><div className="w-full h-12 bg-orange-50 rounded-lg mt-2"></div></div>
                    </div>
                  </div>
                </div>

                {/* Immersive View */}
                <div className={`relative flex flex-col items-center gap-4 transition-all duration-700 transform z-20 ${animStep4 >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                  <div id="immersive-scroll-start" className="absolute right-4 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
                  <div id="immersive-scroll-end" className="absolute right-4 top-[30%] w-4 h-4 pointer-events-none z-50"></div>

                  <div className={`text-[10px] font-bold py-1.5 rounded-full tracking-widest uppercase shadow-lg flex items-center justify-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep4 >= 3 && animStep4 < 4 ? 'bg-[#15141A] text-white w-[160px] scale-105' : 'bg-white text-gray-500 border border-gray-200 w-[140px]'}`}>
                    <div className={`w-2.5 h-2.5 rounded-[2px] ${animStep4 >= 3 && animStep4 < 4 ? 'bg-[#facc15] border-[1.5px] border-white shadow-[0_0_8px_rgba(250,204,21,0.4)]' : 'bg-transparent border-[1.5px] border-gray-400'}`}></div>
                    Immersive View
                  </div>
                  <div id="immersive-phone-scroll" className="relative w-[280px] h-[540px] border-[6px] border-gray-800 rounded-[2.5rem] bg-gray-900 overflow-y-auto [&::-webkit-scrollbar]:hidden scale-[0.8] origin-top shadow-2xl snap-y snap-mandatory">
                    {/* Immersive Card 1 */}
                    <div className="w-full h-[528px] bg-gradient-to-br from-purple-900 via-black to-blue-900 p-4 flex flex-col justify-between shrink-0 snap-center relative">
                        <div className="flex justify-between items-start mt-8">
                          <BrandIcon brand="u" className="w-8 h-8 bg-white/20 backdrop-blur-md" />
                          <div className="flex gap-2">
                            <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">⌕</div>
                            <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white">⚙</div>
                          </div>
                        </div>
                        <div className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 text-white border border-white/20 shadow-2xl mb-12">
                          <h3 className="font-black text-2xl tracking-tighter mb-2">Immersive Focus</h3>
                          <p className="text-[11px] opacity-80 leading-relaxed font-medium">Edge to edge content delivery. The interface melts away.</p>
                          <div className="mt-4 flex gap-2">
                            <div className="flex-1 bg-white text-black text-center py-2.5 rounded-xl text-[10px] font-bold">Engage</div>
                            <div className="w-10 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold">+</div>
                          </div>
                        </div>
                    </div>
                    {/* Immersive Card 2 */}
                    <div className="w-full h-[528px] bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center p-4 flex flex-col justify-end shrink-0 snap-center relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30"></div>
                        <div className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 text-white border border-white/20 shadow-2xl mb-12 relative z-10">
                          <h3 className="font-black text-2xl tracking-tighter mb-2">Visual Priority</h3>
                          <p className="text-[11px] opacity-80 leading-relaxed font-medium">Stunning fullscreen media takes center stage.</p>
                          <div className="mt-4 flex gap-2">
                            <div className="flex-1 bg-white text-black text-center py-2.5 rounded-xl text-[10px] font-bold">View More</div>
                            <div className="w-10 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold">+</div>
                          </div>
                        </div>
                    </div>
                    {/* Immersive Card 3 */}
                    <div className="w-full h-[528px] bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center p-4 flex flex-col justify-end shrink-0 snap-center relative">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30"></div>
                        <div className="w-full bg-white/10 backdrop-blur-md rounded-3xl p-5 text-white border border-white/20 shadow-2xl mb-12 relative z-10">
                          <h3 className="font-black text-2xl tracking-tighter mb-2">Cinematic Discovery</h3>
                          <p className="text-[11px] opacity-80 leading-relaxed font-medium">Immerse yourself in rich, distraction-free content.</p>
                          <div className="mt-4 flex gap-2">
                            <div className="flex-1 bg-white text-black text-center py-2.5 rounded-xl text-[10px] font-bold">Explore</div>
                            <div className="w-10 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold">+</div>
                          </div>
                        </div>
                    </div>
                  </div>
                </div>

                {/* Classic View */}
                <div className={`relative flex flex-col items-center gap-4 transition-all duration-700 transform z-10 -ml-8 ${animStep4 >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
                  <div id="classic-scroll-start" className="absolute right-4 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
                  <div id="classic-scroll-end" className="absolute right-4 top-[30%] w-4 h-4 pointer-events-none z-50"></div>

                  <div className={`text-[10px] font-bold py-1.5 rounded-full tracking-widest uppercase shadow-lg flex items-center justify-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep4 >= 4 ? 'bg-[#15141A] text-white w-[140px] scale-105' : 'bg-white text-gray-500 border border-gray-200 w-[110px]'}`}>
                    <div className={`w-2.5 h-2.5 rounded-[2px] ${animStep4 >= 4 ? 'bg-[#facc15] border-[1.5px] border-white shadow-[0_0_8px_rgba(250,204,21,0.4)]' : 'bg-transparent border-[1.5px] border-gray-400'}`}></div>
                    Classic View
                  </div>
                  <div id="classic-phone-scroll" className="relative w-[280px] h-[540px] border-4 border-[#15141A] rounded-[2.5rem] bg-gray-50 overflow-y-auto [&::-webkit-scrollbar]:hidden scale-[0.8] origin-top shadow-2xl">
                    <div className="p-5 flex flex-col gap-6 bg-white pb-12 mt-6">
                        {/* Post 1 */}
                        <div className="border-b border-gray-100 pb-6">
                          <div className="flex items-center justify-between pb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User"/></div>
                              <div className="flex flex-col"><div className="text-xs font-bold">John Doe</div><div className="text-[9px] text-gray-400">2 hrs ago</div></div>
                            </div>
                            <BrandIcon brand="twitter" className="w-5 h-5" />
                          </div>
                          <p className="text-[11px] text-gray-700 leading-relaxed mb-4">Just wrapped up an incredible week at the conference! So many great insights and connections made. 🚀</p>
                          <div className="w-full h-48 bg-gray-100 rounded-2xl bg-[url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center mb-4"></div>
                          <div className="flex justify-between text-gray-400">
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span className="text-[10px] font-bold">2.4k</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span className="text-[10px] font-bold">482</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg></div>
                          </div>
                        </div>

                        {/* Post 2 */}
                        <div className="border-b border-gray-100 pb-6">
                          <div className="flex items-center justify-between pb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User"/></div>
                              <div className="flex flex-col"><div className="text-xs font-bold">Sarah Sings</div><div className="text-[9px] text-gray-400">4 hrs ago</div></div>
                            </div>
                            <BrandIcon brand="instagram" className="w-5 h-5" />
                          </div>
                          <p className="text-[11px] text-gray-700 leading-relaxed mb-4">Tour starts tomorrow!! Who is coming to the opening night? 🎤✨</p>
                          <div className="flex justify-between text-gray-400">
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span className="text-[10px] font-bold">14.2k</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span className="text-[10px] font-bold">1.2k</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg></div>
                          </div>
                        </div>

                        {/* Post 3 */}
                        <div className="border-b border-gray-100 pb-6">
                          <div className="flex items-center justify-between pb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User"/></div>
                              <div className="flex flex-col"><div className="text-xs font-bold">Alex Chen</div><div className="text-[9px] text-gray-400">5 hrs ago</div></div>
                            </div>
                            <BrandIcon brand="linkedin" className="w-5 h-5" />
                          </div>
                          <p className="text-[11px] text-gray-700 leading-relaxed mb-4">Thrilled to announce my new role as Senior Product Designer! Thanks to everyone who supported me along the way.</p>
                          <div className="flex justify-between text-gray-400">
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span className="text-[10px] font-bold">8.9k</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span className="text-[10px] font-bold">342</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg></div>
                          </div>
                        </div>

                        {/* Post 4 */}
                        <div className="pb-4">
                          <div className="flex items-center justify-between pb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User"/></div>
                              <div className="flex flex-col"><div className="text-xs font-bold">Emma Watson</div><div className="text-[9px] text-gray-400">8 hrs ago</div></div>
                            </div>
                            <BrandIcon brand="instagram" className="w-5 h-5" />
                          </div>
                          <p className="text-[11px] text-gray-700 leading-relaxed mb-4">Weekend getaway to the mountains! 🏔️ Nothing beats this fresh air.</p>
                          <div className="w-full h-48 bg-gray-100 rounded-2xl bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center mb-4"></div>
                          <div className="flex justify-between text-gray-400">
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span className="text-[10px] font-bold">12.1k</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span className="text-[10px] font-bold">892</span></div>
                            <div className="flex items-center gap-1.5"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg></div>
                          </div>
                        </div>
                    </div>
                  </div>
                </div>
            </div>

            {/* Bottom Descriptive Text */}
            <div className={`text-center pb-4 transition-opacity duration-1000 delay-300 ${animStep4 >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
               <p className="text-[13px] xl:text-[14px] text-gray-600 font-medium leading-relaxed">Same feed. different viewing experiences.</p>
            </div>
          </div>

          {/* 3. Right side: Profiles & Environments */}
          <div className="flex flex-col justify-between items-start shrink-0 ml-2 z-10 h-[720px] pt-12 w-[300px]">
            <div className="flex flex-col gap-10 w-full">
              {/* Custom Profiles Panel */}
              <div id="slide-4-custom-profiles" className={`bg-white rounded-[2rem] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col gap-4 transition-all duration-700 transform ${animStep4 >= 5 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
                <div className="flex justify-between items-center px-1">
                   <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">CUSTOM PROFILES</span>
                   <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xs">×</div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="w-full aspect-square rounded-[1.2rem] bg-[#333333] text-white flex flex-col items-center justify-center gap-1.5 shadow-sm transition-transform cursor-pointer hover:scale-105"><div className="grid grid-cols-2 gap-[2px]"><div className="w-2.5 h-2.5 bg-white/90 rounded-[2px]"></div><div className="w-2.5 h-2.5 bg-white/90 rounded-[2px]"></div><div className="w-2.5 h-2.5 bg-white/90 rounded-[2px]"></div><div className="w-2.5 h-2.5 bg-white/90 rounded-[2px]"></div></div><span className="text-[8px] font-bold uppercase tracking-wider">All Apps</span></div>
                  <div id="slide-4-profile-music" className="w-full aspect-square rounded-[1.2rem] bg-emerald-400 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-transform cursor-pointer hover:scale-105"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12a8 8 0 0 1 16 0"></path><path d="M8 12a4 4 0 0 1 8 0"></path><circle cx="12" cy="12" r="1"></circle></svg><span className="text-[8px] font-bold uppercase tracking-wider">Music</span></div>
                  <div className="w-full aspect-square rounded-[1.2rem] bg-blue-400 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-transform cursor-pointer hover:scale-105"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span className="text-[8px] font-bold uppercase tracking-wider">Texting</span></div>
                  <div id="slide-4-profile-streaming" className="w-full aspect-square rounded-[1.2rem] bg-rose-500 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-transform cursor-pointer hover:scale-105"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg><span className="text-[8px] font-bold uppercase tracking-wider mt-0.5">Streaming</span></div>
                  <div id="slide-4-profile-productivity" className="w-full aspect-square rounded-[1.2rem] bg-indigo-400 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-transform cursor-pointer hover:scale-105"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><path d="M3 9h18M9 21V9"></path></svg><span className="text-[8px] font-bold uppercase tracking-wider">Productivity</span></div>
                  <div className="w-full aspect-square rounded-[1.2rem] bg-fuchsia-500 text-white flex flex-col items-center justify-center gap-1 shadow-sm transition-transform cursor-pointer hover:scale-105"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path></svg><span className="text-[8px] font-bold uppercase tracking-wider">Creative</span></div>
                </div>
              </div>

              {/* Environments & Text Block */}
              <div className="flex flex-col items-center gap-6 pl-1 mt-2 self-start">
                 <div className="flex gap-4">
                   
                   {/* Env 1 (Green) */}
                   <div className={`w-[90px] h-[190px] bg-white rounded-[1.2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col shrink-0 transition-all duration-500 transform ${animStep4 >= 6 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-8'}`}>
                      <div className="w-full h-8 bg-emerald-400 flex items-center justify-between px-2">
                         <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-white"><span className="text-[6px]">U</span></div>
                         <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-50 p-1.5 flex flex-col gap-1.5 overflow-hidden">
                         <div className="w-full h-16 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col p-1.5"><div className="w-4 h-4 rounded-full bg-emerald-100 mb-auto"></div><div className="w-full h-1 bg-gray-200 rounded mt-1"></div></div>
                         <div className="w-full h-16 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col p-1.5"><div className="w-4 h-4 rounded-full bg-gray-200 mb-auto"></div><div className="w-2/3 h-1 bg-gray-200 rounded mt-1"></div></div>
                      </div>
                      <div className="h-7 bg-white border-t border-gray-100 flex items-center justify-between px-2.5 pb-0.5">
                         <div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-3 h-3 rounded-full bg-[#15141A]"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div>
                      </div>
                   </div>

                   {/* Env 2 (Red) */}
                   <div className={`w-[90px] h-[190px] bg-white rounded-[1.2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col shrink-0 transition-all duration-500 delay-100 transform ${animStep4 >= 7 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-8'}`}>
                      <div className="w-full h-8 bg-rose-500 flex items-center justify-between px-2">
                         <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-white"><span className="text-[6px]">U</span></div>
                         <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-50 p-1.5 flex flex-col gap-1.5 overflow-hidden">
                         <div className="w-full h-16 bg-black rounded-lg shadow-sm flex flex-col items-center justify-center"><div className="w-5 h-2 bg-red-600 rounded-sm"></div></div>
                         <div className="w-full h-16 bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col p-1.5"><div className="w-full h-10 bg-gray-200 rounded mb-auto"></div></div>
                      </div>
                      <div className="h-7 bg-white border-t border-gray-100 flex items-center justify-between px-2.5 pb-0.5">
                         <div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-3 h-3 rounded-full bg-[#15141A]"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div>
                      </div>
                   </div>

                   {/* Env 3 (Blue) */}
                   <div className={`w-[90px] h-[190px] bg-white rounded-[1.2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col shrink-0 transition-all duration-500 delay-200 transform ${animStep4 >= 8 ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-8'}`}>
                      <div className="w-full h-8 bg-indigo-400 flex items-center justify-between px-2">
                         <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-white"><span className="text-[6px]">U</span></div>
                         <div className="w-8 h-1 bg-white/40 rounded-full"></div>
                      </div>
                      <div className="flex-1 bg-gray-50 p-1.5 flex flex-col gap-1.5 overflow-hidden">
                         <div className="w-full h-20 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=200')] bg-cover bg-center rounded-lg shadow-sm"></div>
                         <div className="grid grid-cols-2 gap-1.5">
                           <div className="h-10 bg-white rounded shadow-sm border border-gray-100"></div>
                           <div className="h-10 bg-white rounded shadow-sm border border-gray-100"></div>
                         </div>
                      </div>
                      <div className="h-7 bg-white border-t border-gray-100 flex items-center justify-between px-2.5 pb-0.5">
                         <div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-3 h-3 rounded-full bg-[#15141A]"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div><div className="w-[3px] h-[3px] rounded-full bg-gray-300"></div>
                      </div>
                   </div>
                   
                 </div>
              </div>
            </div>
            
            <p className={`text-center pb-4 transition-opacity duration-1000 ${animStep4 >= 9 ? 'opacity-100' : 'opacity-0'}`}>
               <span className="w-[300px] inline-block text-[13px] xl:text-[14px] text-gray-600 font-medium leading-relaxed">distinct accounts and custom feed environments simultaneously</span>
            </p>
          </div>

        </div>
      </SlideWrapper>

      {/* SLIDE 5: OMNI-POST & UNIFIED INBOX */}
      <SlideWrapper id="slide-5-container">
        <AnimatedCursor state={cursorState} />
        <div className="relative w-full h-full min-w-max overflow-hidden">
          
          {/* 1. Main Phone (Matches Slide 2, 3, 4 Exactly) */}
          <div className={`absolute top-[60px] left-[120px] w-[340px] h-[780px] transition-all duration-1000 transform ${animStep5 >= 1 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <Phone h="780px" className="shadow-2xl border-[#15141A] z-10 w-full relative">
              <PhoneHeader appPillId="btn-slide5-app-pill" />
              <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] p-3 relative bg-gray-50">
                <div className="flex gap-3 pb-40">
                  <div className="flex flex-col flex-1 mt-6 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Spotify" subtitle="MADE FOR YOU" brandIcon="spotify" stats={{likes: "2.5 M", shares: "18 K"}} text="Top 50 Global: The tracks everyone is listening to right now." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Robinhood" subtitle="DAILY MOVERS" brandIcon="robinhood" stats={{likes: "1.2 M", shares: "8 K"}} text="Check your portfolio to see how your assets are performing." hasAudio={false} />
                  </div>
                  <div className="flex flex-col flex-1 gap-3">
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Data Analysis" subtitle="TRENDS" brandIcon="chatgpt" stats={{likes: "2.8 M", shares: "4.5 K"}} text="Advanced data visualization is now available directly in your dashboard." />
                    <FeedCard bg="bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center" brand="Max" subtitle="SEASON PREMIERE" brandIcon="max" stats={{likes: "5.6 M", shares: "12 K"}} text="Endure and survive. The journey continues this Sunday." />
                  </div>
                </div>
              </div>
              
              {/* Base Nav on phone (Always visible) */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] pointer-events-none">
                <div className="bg-[#f8f9fa]/95 backdrop-blur-md rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white p-2.5 flex items-center gap-3 w-full h-14 mb-2 pointer-events-none">
                  <BrandIcon brand="spotify" className="w-9 h-9 shrink-0" />
                  <div className="flex flex-col flex-1 min-w-0"><span className="text-[10px] font-black text-gray-800">The Daily</span><span className="text-[8px] text-gray-500 font-medium">The New York Times</span></div>
                </div>
                <div className="w-full bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-2xl h-[60px] flex items-center justify-between px-4 border border-white/60 pointer-events-none">
                  <div className="w-10 h-10 flex items-center justify-center text-[#15141A]"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
                  <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
                  <div className="w-[50px] h-[50px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-2xl font-light shadow-xl relative -mt-4">+</div>
                  <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                  <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
                </div>
              </div>
            </Phone>
          </div>

          {/* 2. Extracted Nav & Pill (Center Position) */}
          <div className={`absolute z-30 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col items-center gap-4 ${animStep5 >= 2 ? 'top-[80px] left-[610px] scale-110 opacity-100' : 'top-[680px] left-[135px] scale-100 opacity-0 pointer-events-none'}`}>
            <div className="bg-[#f8f9fa]/95 backdrop-blur-md rounded-2xl shadow-xl border border-white p-2.5 flex items-center justify-between gap-3 w-[300px] h-14">
              <div className="flex items-center gap-3">
                <BrandIcon brand="spotify" className="w-9 h-9 shrink-0" />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-[10px] font-black text-gray-800 truncate">The Daily</span>
                  <span className="text-[8px] text-gray-500 font-medium truncate">The New York Times • Podcast</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-blue-500 shrink-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4l10 8-10 8V4z"/><rect x="17" y="4" width="2" height="16"/></svg>
              </div>
            </div>

            <div className={`w-[340px] bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-2xl h-[60px] flex items-center justify-between px-4 border border-white/60 relative transition-all duration-300 ${animStep5 === 2.5 ? 'scale-95 brightness-90 shadow-inner' : ''}`}>
               <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
               <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
               
               <div id="btn-slide5-plus" className={`w-[50px] h-[50px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-2xl font-light shadow-xl relative -mt-4 cursor-pointer transition-transform duration-200 z-50 ${animStep5 === 3 ? 'scale-90 bg-black shadow-inner' : 'hover:scale-105'}`}>+</div>
               
               <div id="btn-slide5-msg" className={`w-10 h-10 flex items-center justify-center text-blue-500 relative cursor-pointer transition-transform duration-200 z-50 ${animStep5 === 5 ? 'scale-75 brightness-90' : 'hover:scale-110'}`}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-[2px] border-white shadow-sm"></div>
               </div>
               <div className="w-8 h-8 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
            </div>
          </div>

          {/* Dotted Connections */}
          <div className={`absolute top-[160px] left-[780px] h-[120px] w-px border-l-[2px] border-dotted border-gray-400 transition-opacity duration-700 z-10 ${animStep5 >= 4 ? 'opacity-100' : 'opacity-0'}`}></div>
          <div className={`absolute top-[186px] left-[966px] w-[104px] h-px border-t-[2px] border-dotted border-gray-400 transition-opacity duration-700 z-10 ${animStep5 >= 6 ? 'opacity-100' : 'opacity-0'}`}></div>

          {/* 3. New Post Modal (Center Bottom) */}
          <div className={`absolute top-[280px] left-[610px] w-[340px] z-20 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${animStep5 >= 4 ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'}`}>
             <div className="w-full bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col p-6">
                <div className="flex justify-between items-center mb-6">
                   <span className="text-xs font-bold text-gray-400 cursor-pointer">Cancel</span>
                   <h3 className="text-sm font-black text-gray-800">New Post</h3>
                   <div className="w-8"></div>
                </div>
                <div className="flex gap-3 items-start mb-6">
                   <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User" /></div>
                   <textarea placeholder="What do you want to share?" className="w-full bg-transparent border-none outline-none text-sm text-gray-700 resize-none h-16 pt-1 font-medium" defaultValue="Sharing this universally... 🚀" />
                </div>
                
                <div className="flex justify-between items-center mb-3">
                   <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">SHARE TO</span>
                   <span className="text-[9px] font-bold text-blue-500 uppercase tracking-widest cursor-pointer">TURN ALL ON</span>
                </div>
                
                <div className="grid grid-cols-4 gap-y-4 gap-x-2 mb-6">
                   {['instagram', 'tiktok', 'twitter', 'youtube', 'whatsapp', 'linkedin', 'facebook', 'pinterest', 'reddit', 'discord', 'telegram', 'messenger'].map(brand => (
                      <div id={`btn-share-${brand}`} key={brand} className={`flex flex-col items-center gap-1.5 cursor-pointer transition-transform duration-150 ${pressedApp === brand ? 'scale-90 opacity-80' : 'scale-100 hover:scale-105'}`}>
                         <div className="relative">
                            <BrandIcon brand={brand} className="w-10 h-10" />
                            {['instagram', 'tiktok', 'twitter', 'youtube'].includes(brand) && (
                               <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-500 rounded-full border-[1.5px] border-white flex items-center justify-center shadow-sm z-10 transition-transform duration-300 ${
                                 (brand === 'instagram' && animStep5 >= 4.1) ||
                                 (brand === 'tiktok' && animStep5 >= 4.2) ||
                                 (brand === 'twitter' && animStep5 >= 4.3) ||
                                 (brand === 'youtube' && animStep5 >= 4.4) ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                               }`}>
                                  <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                               </div>
                            )}
                         </div>
                         <span className="text-[8px] font-bold text-gray-500 capitalize">{brand}</span>
                      </div>
                   ))}
                </div>

                <div className="flex gap-2 mb-6">
                   <button className="flex-1 bg-white border border-gray-200 rounded-full py-2 flex items-center justify-center gap-1.5 text-[10px] font-bold text-gray-600 hover:bg-gray-50 transition-colors"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>Upload</button>
                   <button className="flex-1 bg-white border border-gray-200 rounded-full py-2 flex items-center justify-center gap-1.5 text-[10px] font-bold text-red-500 hover:bg-red-50 transition-colors"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>Live</button>
                   <button className="flex-1 bg-white border border-gray-200 rounded-full py-2 flex items-center justify-center gap-1.5 text-[10px] font-bold text-purple-600 hover:bg-purple-50 transition-colors"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>Camera</button>
                </div>

                <button id="btn-share-post-main" className={`w-full text-white rounded-full py-3.5 font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${animStep5 === 4.5 ? 'scale-95 bg-black shadow-inner' : animStep5 >= 4.6 ? 'bg-green-500 scale-100' : 'bg-blue-500 scale-100 hover:bg-blue-600'}`}>
                   {animStep5 >= 4.6 ? '✓ Shared Successfully' : (
                     <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>Share Post</>
                   )}
                </button>
             </div>
             
             <p className={`mt-6 text-[13px] text-gray-500 font-medium leading-relaxed px-4 text-center transition-opacity duration-700 ${animStep5 >= 4 ? 'opacity-100' : 'opacity-0'}`}>
               You can post across multiple platforms simultaneously.<br/><br/>
               You can prompt ChatGPT, Claude, and Gemini all at once.
             </p>
          </div>

          {/* 4. Unified Inbox Modal (Right) */}
          <div className={`absolute top-[120px] left-[1070px] w-[320px] z-20 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${animStep5 >= 6 ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-12 opacity-0 scale-95'}`}>
             
             {/* Invisible anchor targets for scroll animation */}
             <div id="inbox-scroll-start" className="absolute right-6 top-[65%] w-4 h-4 pointer-events-none z-50"></div>
             <div id="inbox-scroll-end" className="absolute right-6 top-[35%] w-4 h-4 pointer-events-none z-50"></div>

             <div className="w-full bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col p-5 pb-2">
                <div className="flex justify-between items-center mb-4 px-2">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full shadow-sm"></div>
                      <span className="text-[10px] font-black text-gray-800 uppercase tracking-widest">PENDING REPLIES</span>
                   </div>
                   <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 text-xs cursor-pointer hover:bg-gray-100">×</div>
                </div>

                <div ref={inboxScrollRef} className="flex flex-col gap-0 max-h-[580px] overflow-y-auto [&::-webkit-scrollbar]:hidden scroll-smooth">
                   <PendingReplyCard brand="u" name="Amazon Delivery" app="Amazon" time="Just now" title="Available now! you can track your package online." message="Ready for pickup inside." />
                   <PendingReplyCard brand="instagram" name="Sarah Jenkins" app="Instagram" time="2m ago" message="Hey! Did you see that new post?" />
                   <PendingReplyCard brand="whatsapp" name="Family Group" app="WhatsApp" time="14m ago" message="Look at how big the puppy has gotten! Are you coming over later?" />
                   <PendingReplyCard brand="linkedin" name="Jane Doe" app="LinkedIn" time="1h ago" message="Hi! Thanks for reaching out. Let's schedule a call for next week." />
                   <PendingReplyCard brand="gmail" name="Airbnb" app="Gmail" time="5m ago" title="Reservation Confirmed" message="Pack your bags! You are going to San Francisco. Check your itinerary." />
                </div>
             </div>
             
             <p className="mt-6 text-[13px] text-gray-500 font-medium leading-relaxed px-4">
               It unifies all text, email, and direct messages into a single, fast, and accessible inbox.
             </p>
          </div>

        </div>
      </SlideWrapper>

      {/* SLIDE 6: UNIFIED COMMERCE */}
      <SlideWrapper id="slide-6-container">
        <AnimatedCursor state={cursorState} />
        <div className="relative w-full h-full min-w-max flex flex-row items-center justify-center gap-14">
          
          {/* Left Side: Text + Marketplace */}
          <div className={`flex flex-row items-center gap-8 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${animStep6 >= 3 ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0 pointer-events-none'}`}>
            <p className="w-32 text-[10px] xl:text-[11px] text-gray-500 font-medium leading-relaxed text-right">
              one single place to centralize everything, socially, professionally, and commercially.
            </p>
            
            <div className="relative w-[280px] bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col p-6 h-[580px]">
              
              {/* Invisible anchor targets for scroll animation */}
              <div id="slide-6-marketplace-start" className="absolute right-4 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
              <div id="slide-6-marketplace-end" className="absolute right-4 top-[20%] w-4 h-4 pointer-events-none z-50"></div>

              <div ref={marketplaceScrollRef} className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-col gap-6 pt-2 scroll-smooth">
                 <ProfileCategory title="Food & Grocery" isOpen={true} type="row" apps={['starbucks', 'ubereats', 'doordash', 'grubhub', 'instacart', 'postmates']} />
                 <ProfileCategory title="Ride Share" isOpen={true} type="row" apps={['uber', 'lyft', 'lime', 'bird', 'waymo']} />
                 <ProfileCategory title="Fashion & Clothes" isOpen={true} type="row" apps={['zara', 'nike', 'adidas', 'hm', 'gucci', 'lv']} />
                 <ProfileCategory title="Travel Tickets" isOpen={true} type="row" apps={['delta', 'american', 'united', 'southwest', 'jetblue']} />
                 <ProfileCategory title="Hotels & Stays" isOpen={true} type="row" apps={['airbnb', 'booking', 'expedia', 'marriott']} />
                 <ProfileCategory title="Event Tickets" isOpen={true} type="row" apps={['ticketmaster', 'livenation', 'seatgeek', 'stubhub']} />
                 
                 <div className="flex flex-col gap-3 w-full border-t border-gray-50 pt-4 mt-auto">
                    <div className="flex justify-between items-center w-full">
                      <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Active Services</span>
                      <span className="text-[7px] text-gray-400 font-bold uppercase tracking-wider bg-gray-50 px-2 py-1 rounded-full">TURN OFF</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gray-100 rounded-full px-2 py-1.5 flex items-center gap-1.5 shadow-sm border border-gray-200">
                        <BrandIcon brand="uber" className="w-4 h-4 bg-black" /><span className="text-[8px] font-bold text-gray-600">10M<br/><span className="text-[6px] opacity-70">UBER</span></span>
                      </div>
                      <div className="bg-orange-50 rounded-full px-2 py-1.5 flex items-center gap-1.5 shadow-sm border border-orange-100">
                        <BrandIcon brand="doordash" className="w-4 h-4 bg-orange-500 text-white" /><span className="text-[8px] font-bold text-orange-600">READY<br/><span className="text-[6px] opacity-70">DOORDASH</span></span>
                      </div>
                      <div className="bg-blue-50 rounded-full px-2 py-1.5 flex items-center gap-1.5 shadow-sm border border-blue-100 relative z-10">
                        <BrandIcon brand="u" className="w-4 h-4 bg-blue-500 text-white" /><span className="text-[8px] font-bold text-blue-600">SHIPPED<br/><span className="text-[6px] opacity-70">AMAZON</span></span>
                      </div>
                      <div className="bg-pink-50 rounded-full px-2 py-1.5 flex items-center gap-1.5 shadow-sm border border-pink-100 relative z-10">
                        <BrandIcon brand="lyft" className="w-4 h-4 bg-pink-500 text-white" /><span className="text-[8px] font-bold text-pink-600">5 MIN<br/><span className="text-[6px] opacity-70">LYFT</span></span>
                      </div>
                    </div>
                 </div>
              </div>
              
              <div className="mt-4 bg-gray-50 rounded-2xl p-2.5 flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" placeholder="Search across market apps..." className="bg-transparent border-none text-xs outline-none w-full text-gray-600 font-medium" />
              </div>
            </div>
          </div>

          {/* Center: Main Phone */}
          <div className="flex flex-col items-center shrink-0">
             <div className={`flex gap-3 mb-4 w-[300px] z-0 transition-opacity duration-1000 ${animStep6 >= 1 ? 'opacity-50' : 'opacity-0'}`}>
                <div className="h-40 w-full"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=200')]" brand="Ticketmaster" status="ON SALE NOW" price="$89.99" desc="Taylor Swift is coming to your city." brandIcon="ticketmaster" /></div>
                <div className="h-40 w-full"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=200')]" brand="Gucci" status="NEW" price="$850.00" desc="Aria collection" brandIcon="gucci" /></div>
             </div>
             
             <div className={`relative w-[340px] h-[780px] shrink-0 transition-all duration-1000 transform z-10 ${animStep6 >= 1 ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
               <Phone h="780px" className="shadow-2xl border-[#15141A] z-10 w-full relative">
                 <PhoneHeader cartId="btn-slide6-cart" cartAnimTriggered={animStep6 === 6} chevronId="btn-slide6-chevron" chevronAnimTriggered={animStep6 === 2} />
                 
                 {/* Invisible anchor targets for scroll animation */}
                 <div id="slide-6-feed-start" className="absolute right-6 top-[70%] w-4 h-4 pointer-events-none z-50"></div>
                 <div id="slide-6-feed-end" className="absolute right-6 top-[30%] w-4 h-4 pointer-events-none z-50"></div>

                 <div ref={feedScrollRef} className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden p-3 relative bg-gray-50 flex flex-col items-center scroll-smooth">
                   
                   {/* Feed Grid */}
                   <div className="grid grid-cols-2 gap-3 w-full pb-40">
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=200')]" brand="Uber Eats" status="PROMO" price="$25.50" desc="Hungry? Get 50% off your next 3 orders." brandIcon="ubereats" actionId="btn-add-ubereats" isAdded={animStep6 >= 3.2} /></div>
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=200')]" brand="Ticketmaster" status="ON SALE NOW" price="$89.99" desc="Taylor Swift is coming to your city." brandIcon="ticketmaster" actionId="btn-add-ticketmaster" isAdded={animStep6 >= 3.4} /></div>

                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200')]" brand="Nike" status="DROPPING SOON" price="$160.00" desc="The highly anticipated colorway drops today." brandIcon="nike" actionId="btn-add-nike" isAdded={animStep6 >= 3.6} /></div>
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=200')]" brand="Delta Airlines" status="FLIGHTS" price="$250.00" desc="Escape to Miami this weekend." brandIcon="delta" actionId="btn-add-delta" isAdded={animStep6 >= 3.8} /></div>
                      
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=200')]" brand="Uber" status="RIDE STATUS" price="$18.40" desc="Your driver is waiting at the pickup location." brandIcon="uber" /></div>
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=200')]" brand="Starbucks" status="NEARBY" price="$5.50" desc="Your usual order is 1 click away." brandIcon="starbucks" /></div>
                      
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=200')]" brand="Airbnb" status="STAYS" price="$120.00" desc="Cozy cabin in the woods." brandIcon="airbnb" /></div>
                      <div className="h-[220px]"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=200')]" brand="Apple" status="NEW" price="$999.00" desc="The new iPhone is here." brandIcon="apple" /></div>
                   </div>
                 </div>
                 
                 {/* Base Nav on phone (Always visible) */}
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] pointer-events-none">
                   <div className="w-full bg-[#f0f0f0]/90 backdrop-blur-xl rounded-[2rem] shadow-2xl h-[60px] flex items-center justify-between px-4 border border-white/60 pointer-events-none">
                     <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>
                     <div id="btn-slide6-bag" className={`w-10 h-10 flex items-center justify-center transition-colors ${animStep6 >= 3.1 ? 'text-[#15141A]' : 'text-gray-400'}`}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
                     <div className="w-[50px] h-[50px] bg-[#15141A] rounded-full flex items-center justify-center text-white text-2xl font-light shadow-xl relative -mt-4">+</div>
                     <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                     <div className="w-10 h-10 flex items-center justify-center text-gray-400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>
                   </div>
                 </div>
               </Phone>
             </div>
             
             {/* Bottom Overflow */}
             <div className={`flex gap-3 mt-4 w-[300px] z-0 transition-opacity duration-1000 ${animStep6 >= 1 ? 'opacity-50' : 'opacity-0'}`}>
                <div className="h-40 w-full"><CommerceCard bg="bg-gray-100" brand="Sponsor" status="AD" price="$85.00" desc="Check out today's special." brandIcon="u" /></div>
                <div className="h-40 w-full"><CommerceCard bg="bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=200')]" brand="DoorDash" status="FAST DELIVERY" price="$22.00" desc="Craving pizza?" brandIcon="doordash" /></div>
             </div>
          </div>

          {/* Right Side: Cart + Text */}
          <div className={`flex flex-row items-center gap-8 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${animStep6 >= 7 ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0 pointer-events-none'}`}>
            <div className="relative w-[300px] bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col p-6 h-[580px]">
               {/* Floating Top Pull-tab */}
               <div className="absolute -top-[12px] left-1/2 -translate-x-1/2 w-[36px] h-[24px] bg-white rounded-full flex items-center justify-center shadow-md z-40 border border-gray-100">
                  <div className="w-4 h-1 bg-gray-300 rounded-full"></div>
               </div>

               <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-black text-gray-800">Your Cart</h2>
                  <div className="w-6 h-6 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 text-xs">×</div>
               </div>

               <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-col border-t border-gray-50 pt-2">
                  <CartItem imgBg="bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=200')]" brand="Uber Eats" desc="Hungry? Get 50% off..." price="$25.50" brandIcon="ubereats" />
                  <CartItem imgBg="bg-[url('https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=200')]" brand="Ticketmaster" desc="Taylor Swift is coming..." price="$89.99" brandIcon="ticketmaster" />
                  <CartItem imgBg="bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200')]" brand="Nike" desc="The highly anticipated..." price="$160.00" brandIcon="nike" />
                  <CartItem imgBg="bg-[url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=200')]" brand="Delta Airlines" desc="Escape to Miami..." price="$250.00" brandIcon="delta" />
               </div>

               <div className="border-t border-gray-100 pt-4 mt-4 flex flex-col gap-4">
                  <div className="flex justify-between items-end">
                     <span className="text-sm font-bold text-gray-500">Total</span>
                     <span className="text-2xl font-black text-gray-800 leading-none">$525.49</span>
                  </div>
                  <button id="btn-checkout-main" className={`w-full transition-colors text-white py-4 rounded-2xl font-bold text-xs shadow-lg transition-all duration-300 ${animStep6 >= 8 ? 'bg-green-500 scale-100' : animStep6 === 7.5 ? 'bg-black scale-95 shadow-inner' : 'bg-[#15141A] hover:bg-black scale-100'}`}>
                     {animStep6 >= 8 ? '✓ Order Confirmed' : 'Checkout'}
                  </button>
               </div>
            </div>

            <p className="w-[280px] text-[10px] xl:text-[11px] text-gray-500 font-medium leading-relaxed">
              This enables a unified checkout and marketplace portal that consolidates your purchasing power into one frictionless environment.<br/><br/>
              Users can hail a Waymo, order DoorDash, buy from Nike, and instantly list items to sell all at once, driving unprecedented transaction convenience without ever leaving the interface.
            </p>
          </div>
        </div>
      </SlideWrapper>

      {/* SLIDE 7: THE FULLY NATIVE ECOSYSTEM (GRAND FINALE) */}
      <SlideWrapper id="slide-7-container">
        <AnimatedCursor state={cursorState} />
        <div className="flex flex-row items-center justify-center px-6 xl:px-12 gap-8 xl:gap-14 min-w-max w-full h-full relative">
          
          {/* Left Column: Origin & Onboarding Evolution */}
          <div className={`flex flex-col gap-6 w-[340px] xl:w-[380px] shrink-0 transition-opacity duration-1000 ${animStep7 >= 1 ? 'opacity-100' : 'opacity-0'}`}>
             
             {/* The Origin Graphic */}
             <div className="flex items-center gap-2 relative mb-6 w-max">
                <div className="flex flex-col gap-2.5 justify-center z-10 relative bg-transparent">
                   {[
                     'text-[#f8b8d0]', // Pink
                     'text-[#424242]', // Dark Gray
                     'text-[#b2ccb9]', // Sage Green
                     'text-[#bacce2]'  // Light Blue
                   ].map((colorClass, idx) => (
                     <div key={idx} className={`flex items-center gap-2 h-8 xl:h-10 ${colorClass}`}>
                        <div className="w-[5px] xl:w-[6px] h-full bg-current rounded-sm"></div>
                        <div className="w-10 xl:w-12 h-full border-[5px] xl:border-[6px] border-current rounded-[0.4rem] border-l-0"></div>
                        <div className="w-10 xl:w-12 h-full border-[5px] xl:border-[6px] border-current rounded-[0.4rem] border-b-0"></div>
                        <div className="w-[5px] xl:w-[6px] h-full bg-current rounded-sm"></div>
                     </div>
                   ))}
                </div>
                <div className="relative flex items-end ml-4 z-0">
                   <div className="relative flex">
                      <div className="absolute inset-0 bg-white/60 blur-xl rounded-full scale-125 z-0"></div>
                      <span className="absolute text-[13rem] xl:text-[15rem] font-black text-[#f8b8d0] translate-x-3 -translate-y-2 leading-none tracking-tighter mix-blend-multiply z-0">U</span>
                      <span className="absolute text-[13rem] xl:text-[15rem] font-black text-[#b2ccb9] translate-x-5 translate-y-2 leading-none tracking-tighter mix-blend-multiply z-0">U</span>
                      <span className="absolute text-[13rem] xl:text-[15rem] font-black text-[#bacce2] translate-x-7 translate-y-6 leading-none tracking-tighter mix-blend-multiply z-0">U</span>
                      <span className="relative z-10 text-[13rem] xl:text-[15rem] font-black text-[#15141A] leading-none tracking-tighter">U</span>
                   </div>
                   <div className="w-12 h-12 bg-[#15141A] rounded-full flex items-center justify-center text-white text-3xl font-light border-[3px] border-[#F2F2F4] shadow-sm -ml-8 mb-8 z-20 relative">+</div>
                </div>
             </div>

             <p className="text-[12px] xl:text-[13px] text-gray-500 font-medium leading-relaxed max-w-[340px]">
               Connect your favorite apps, or stay fully native. U features its own built-in ecosystem for images, videos, live streams, marketplace, messaging, and AI assistance.
             </p>

             {/* Boot Sequence Phones */}
             <div className="flex items-center gap-2 relative mt-4 w-full max-w-[380px]">
                {/* Phone 1: Dark Splash */}
                <div className={`w-[90px] xl:w-[100px] h-[200px] xl:h-[220px] bg-[#1c1c1e] rounded-[1.5rem] shadow-xl border-[4px] border-[#1c1c1e] flex items-center justify-center text-white text-[7px] xl:text-[8px] font-black uppercase tracking-tight text-center transition-all duration-700 delay-100 shrink-0 ${animStep7 >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                   Universally<br/>You
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`transition-opacity duration-500 delay-200 shrink-0 ${animStep7 >= 1 ? 'opacity-100' : 'opacity-0'}`}><polyline points="9 18 15 12 9 6"></polyline></svg>
                {/* Phone 2: Boot Transition */}
                <div className={`w-[90px] xl:w-[100px] h-[200px] xl:h-[220px] bg-[#1c1c1e] rounded-[1.5rem] shadow-xl border-[4px] border-[#1c1c1e] flex items-center justify-center relative overflow-hidden transition-all duration-700 delay-300 shrink-0 ${animStep7 >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-[120px] h-[120px] bg-white rounded-full blur-[14px] opacity-90"></div>
                   </div>
                   <div className="relative z-10 flex items-center justify-center">
                     <span className="text-5xl font-black text-[#15141A] tracking-tighter">U</span>
                   </div>
                </div>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`transition-opacity duration-500 delay-400 shrink-0 ${animStep7 >= 1 ? 'opacity-100' : 'opacity-0'}`}><polyline points="9 18 15 12 9 6"></polyline></svg>
                {/* Phone 3: Clean Login */}
                <div className={`w-[90px] xl:w-[100px] h-[200px] xl:h-[220px] bg-white rounded-[1.5rem] shadow-xl border-[4px] border-[#15141A] flex flex-col items-center justify-between p-3 relative transition-all duration-700 delay-500 shrink-0 ${animStep7 >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                   <div className="mt-8 flex items-center justify-center relative">
                      <span className="relative z-10 font-black text-[#15141A] text-5xl tracking-tighter">U</span>
                   </div>
                   <div className="w-full flex flex-col gap-1.5 mb-1">
                     <div className="w-full bg-[#1c1c1e] text-white text-[6px] xl:text-[7px] font-bold py-1.5 rounded flex justify-center">Log In</div>
                     <div className="w-full bg-white border border-gray-200 text-[#1c1c1e] text-[6px] xl:text-[7px] font-bold py-1.5 rounded flex justify-center">Sign Up</div>
                   </div>
                </div>
             </div>
          </div>

          {/* Right Canvas: The Connected Timeline */}
          {/* Widened container spacing for nodes */}
          <div className="flex w-[1050px] justify-between relative pt-[65px] px-2 z-10 h-[680px]">
             
             {/* Horizontal Timeline Connector */}
             <div className="absolute top-[87px] left-[20px] right-[20px] flex items-center z-0">
                <div className={`w-full h-0 border-t-[2px] border-dashed border-gray-300 transition-all duration-[1.5s] ease-[cubic-bezier(0.25,1,0.5,1)] origin-left ${animStep7 >= 2 ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}></div>
             </div>

             {/* Col 1: Home/Feed */}
             <div className="flex flex-col items-center w-[180px] relative z-10 shrink-0">
                <div id="node-home" className={`w-11 h-11 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-all duration-500 bg-[#15141A] text-white ${animStep7 >= 3 ? 'scale-110 ring-4 ring-gray-200/50' : ''} ${animStep7 >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: animStep7 === 2 ? '0ms' : '0ms' }}>
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                </div>
                <div className={`w-full mt-6 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep7 >= 3 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
                   <div className="bg-white rounded-[1.4rem] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden w-full flex flex-col relative pb-3">
                      <div className="w-full h-[180px] bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center relative p-3 flex flex-col justify-between text-white">
                         <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
                         <div className="flex justify-between items-start relative z-10">
                            <BrandIcon brand="u" className="w-6 h-6 shadow-sm bg-black text-white border border-white/20" />
                            <div className="w-6 h-6 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                            </div>
                         </div>
                         <div className="relative z-10 flex justify-between items-end">
                            <div>
                               <h3 className="font-black text-[12px] leading-tight text-white drop-shadow-md">@sarahsings</h3>
                               <p className="text-[7px] font-bold tracking-widest uppercase mt-0.5 text-white/90 drop-shadow-md">CONCERT</p>
                            </div>
                            <div className="bg-red-500/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[8px] font-bold text-white mb-0.5 flex items-center gap-1">
                               <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>LIVE
                            </div>
                         </div>
                      </div>
                      <div className="px-3 pt-3">
                         <div className="flex gap-3 border-b border-gray-100 pb-2 mb-2">
                            <span className="text-[8px] font-bold text-red-500 border-b-[1.5px] border-red-500 pb-2 -mb-[9px]">Overview</span>
                            <span className="text-[8px] font-bold text-gray-400 pb-2">Setlist</span>
                         </div>
                         <div className="flex justify-between items-center mb-2 px-1">
                            <div id="s7-feed-like" className={`flex flex-col items-center gap-0.5 transition-all duration-300 ${animStep7 >= 3.1 ? 'text-red-500 scale-110' : 'text-gray-400 scale-100'}`}>
                               <svg width="10" height="10" viewBox="0 0 24 24" fill={animStep7 >= 3.1 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                               <span className="text-[7px] font-black text-gray-800">14.2 M</span>
                            </div>
                            <div id="s7-feed-reply" className={`flex flex-col items-center gap-0.5 transition-all duration-300 ${animStep7 >= 3.2 ? 'text-blue-500 scale-110' : 'text-gray-400 scale-100'}`}>
                               <svg width="10" height="10" viewBox="0 0 24 24" fill={animStep7 >= 3.2 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                               <span className="text-[7px] font-black text-gray-800">Reply</span>
                            </div>
                            <div id="s7-feed-repost" className={`flex flex-col items-center gap-0.5 transition-all duration-300 ${animStep7 >= 3.3 ? 'text-green-500 scale-110' : 'text-gray-400 scale-100'}`}>
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/></svg>
                               <span className="text-[7px] font-black text-gray-800">120 K</span>
                            </div>
                         </div>
                         <div className="relative pr-4">
                             <p className="text-[7px] text-gray-500 leading-relaxed font-medium">Opening night of the world tour! Let's go! 🎤✨</p>
                             <div className="absolute right-0 top-0 text-gray-400">
                                 <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="19" y1="5" x2="19" y2="19"/><line x1="15" y1="9" x2="15" y2="15"/></svg>
                             </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Col 2: Shop/Commerce */}
             <div className="flex flex-col items-center w-[180px] relative z-10 shrink-0">
                <div id="node-shop" className={`w-11 h-11 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-all duration-500 bg-[#15141A] text-white ${animStep7 >= 4 ? 'scale-110 ring-4 ring-gray-200/50' : ''} ${animStep7 >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: animStep7 === 2 ? '200ms' : '0ms' }}>
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                </div>
                <div className={`w-[170px] mt-10 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep7 >= 4 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
                   <div className="bg-white rounded-[1.4rem] shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden w-full flex flex-col relative pb-3">
                      <div className="w-full h-[150px] bg-[url('https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=300')] bg-cover bg-center relative p-3 flex flex-col justify-between">
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>
                         <div className="flex justify-between items-start relative z-10">
                            <BrandIcon brand="u" className="w-6 h-6 shadow-sm bg-black text-white border border-white/20" />
                            <div className="w-6 h-6 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                            </div>
                         </div>
                         <div className="relative z-10 flex justify-between items-end">
                            <h3 className="font-black text-[9px] leading-tight text-white drop-shadow-md tracking-widest uppercase">RUNWAY</h3>
                            <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[8px] font-bold text-white mb-0.5">1:00</div>
                         </div>
                      </div>
                      <div className="px-3 pt-3">
                         <div className="flex justify-between items-center mb-2 px-1 text-gray-400">
                            <div className="flex flex-col items-center gap-0.5">
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                               <span className="text-[7px] font-black text-gray-800">2.8 M</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                               <span className="text-[7px] font-black text-gray-800">Reply</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                               <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/></svg>
                               <span className="text-[7px] font-black text-gray-800">110 K</span>
                            </div>
                         </div>
                         <div className="relative pr-4 mb-3">
                             <p className="text-[7px] text-gray-500 leading-relaxed font-medium line-clamp-3">The new Aria collection pushes the boundaries of luxury fashion.</p>
                             <div className="absolute right-0 top-0 text-gray-400">
                                 <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="19" y1="5" x2="19" y2="19"/><line x1="15" y1="9" x2="15" y2="15"/></svg>
                             </div>
                         </div>
                         <div className="flex justify-between items-center border-t border-gray-100 pt-2 px-1">
                             <span className="text-[11px] font-black text-gray-800">$850.00</span>
                             <button id="s7-shop-add" className={`px-4 py-1.5 rounded-full text-[8px] font-bold transition-all duration-300 flex items-center justify-center ${animStep7 === 4.1 ? 'bg-black text-white scale-95 shadow-inner' : animStep7 >= 4.2 ? 'bg-green-500 text-white scale-100 shadow-md' : 'bg-[#15141A] text-white hover:scale-105 shadow-md'}`}>
                                {animStep7 >= 4.2 ? '✓ Added' : '+ Add'}
                             </button>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Col 3: Plus/Post */}
             <div className="flex flex-col items-center w-[250px] relative z-10 shrink-0">
                <div id="node-plus" className={`w-11 h-11 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-all duration-500 bg-[#15141A] text-white ${animStep7 >= 5 ? 'scale-110 ring-4 ring-gray-200/50' : ''} ${animStep7 >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: animStep7 === 2 ? '400ms' : '0ms' }}>
                   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </div>
                <div className={`w-full mt-4 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep7 >= 5 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
                   <div className="w-full bg-white rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col p-5">
                      <div className="flex justify-between items-center mb-4">
                         <span className="text-[10px] font-bold text-gray-400">Cancel</span>
                         <h3 className="text-sm font-black text-gray-800">New Post</h3>
                         <div className="w-6"></div>
                      </div>
                      <div className="flex gap-3 items-start mb-4 border-b border-gray-50 pb-4">
                         <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden shrink-0"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User" /></div>
                         <textarea id="s7-post-input" className="w-full bg-transparent border-none outline-none text-xs text-gray-700 resize-none h-10 pt-1 font-medium" placeholder="What do you want to share?" value={animStep7 >= 5.1 ? "Hi, I'm using Universal" : ""} readOnly />
                      </div>
                      
                      <div className="flex justify-between items-center mb-3">
                         <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">SHARE TO</span>
                         <span className="text-[8px] font-bold text-blue-500 uppercase tracking-widest cursor-pointer">TURN ALL ON</span>
                      </div>
                      
                      <div className="flex justify-between items-center mb-5 px-1">
                         {['u', 'tiktok', 'twitter', 'youtube'].map(brand => (
                            <div key={brand} className={`flex flex-col items-center gap-1.5 ${brand === 'u' ? 'opacity-100' : 'opacity-30 grayscale saturate-0'}`}>
                               <div className="relative">
                                  {brand === 'u' ? (
                                    <>
                                      <BrandIcon brand={brand} className={`w-9 h-9 ${animStep7 >= 5.2 ? 'bg-blue-500 text-white scale-110 border-none' : 'bg-white border-[2px] border-[#15141A] text-black'} shadow-md transition-all duration-300`} />
                                      <div id="s7-post-u" className="absolute inset-0"></div>
                                    </>
                                  ) : (
                                    <BrandIcon brand={brand} className="w-9 h-9" />
                                  )}
                                  
                                  {brand === 'u' && animStep7 >= 5.2 && (
                                     <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-blue-500 rounded-full border-[1.5px] border-white flex items-center justify-center shadow-sm z-10 transition-transform duration-300 scale-100 opacity-100">
                                        <svg width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                     </div>
                                  )}
                               </div>
                               <span className="text-[7px] font-bold text-gray-500 capitalize tracking-tight">{brand === 'u' ? 'U Network' : brand === 'twitter' ? 'X' : brand}</span>
                            </div>
                         ))}
                      </div>

                      <div className="flex gap-2 mb-5">
                         <button className="flex-1 bg-white border border-gray-200 rounded-full py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-gray-600"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>Upload</button>
                         <button className="flex-1 bg-white border border-gray-200 rounded-full py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-red-500"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>Live</button>
                         <button className="flex-1 bg-white border border-gray-200 rounded-full py-1.5 flex items-center justify-center gap-1 text-[9px] font-bold text-purple-600"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>Camera</button>
                      </div>

                      <button id="s7-post-share" className={`w-full text-white rounded-full py-3 font-bold text-[10px] flex items-center justify-center gap-2 shadow-md transition-all duration-300 ${animStep7 >= 5.3 ? 'bg-green-500 scale-95' : 'bg-blue-500 scale-100'}`}>
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>Share Post
                      </button>
                   </div>
                </div>
             </div>

             {/* Col 4: Messages */}
             <div className="flex flex-col items-center w-[200px] relative z-10 shrink-0">
                <div id="node-msg" className={`w-11 h-11 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-all duration-500 bg-[#15141A] text-white ${animStep7 >= 6 ? 'scale-110 ring-4 ring-gray-200/50' : ''} ${animStep7 >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: animStep7 === 2 ? '600ms' : '0ms' }}>
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div className={`w-[200px] mt-8 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep7 >= 6 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
                   <div className="flex flex-col gap-2 p-4 bg-white rounded-3xl border border-gray-100 shadow-sm mb-3">
                      <div className="flex items-center gap-3">
                         <BrandIcon brand="u" className="w-8 h-8 bg-black text-white" />
                         <div className="flex flex-col">
                            <span className="text-[11px] font-bold text-gray-800">Family Group</span>
                            <span className="text-[9px] text-gray-400 font-medium">U • <span className="text-gray-300">14m ago</span></span>
                         </div>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2 mt-0.5">Look at how big the puppy has gotten! Are you coming over later?</p>
                      
                      {/* Animated Message Input & Send */}
                      <div className="flex items-center gap-2 mt-2">
                         <div className="flex-1 bg-gray-50 rounded-full h-8 px-3 flex items-center text-[10px] text-gray-700 border border-gray-100 font-medium overflow-hidden">
                            <span id="s7-msg-input" className="w-full truncate">{animStep7 >= 6.1 ? "Hi, I'm using Universal" : <span className="text-gray-400">Reply...</span>}</span>
                         </div>
                         <div id="s7-msg-send" className={`w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-all duration-300 shrink-0 ${animStep7 >= 6.2 ? 'bg-green-500 scale-90' : 'bg-blue-500'}`}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Col 5: AI Pill */}
             <div className="flex flex-col items-center w-[160px] relative z-10 shrink-0">
                <div id="node-ai" className={`w-11 h-11 rounded-full flex items-center justify-center border-2 border-white shadow-sm transition-all duration-500 bg-[#15141A] text-white font-bold ${animStep7 >= 7 ? 'scale-110 ring-4 ring-gray-200/50' : ''} ${animStep7 >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} style={{ transitionDelay: animStep7 === 2 ? '800ms' : '0ms' }}>
                   <span className="text-[12px]">AI</span>
                </div>
                <div className={`mt-5 transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep7 >= 7 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-90'}`}>
                   <div id="s7-ai-u" className={`flex items-center px-3 py-2 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border w-max transition-all duration-300 ${animStep7 >= 7.1 ? 'bg-gray-100 border-gray-300 scale-105' : 'bg-white border-gray-100 scale-100'}`}>
                      <div id="s7-ai-icon" className="relative shrink-0 mr-2">
                        <BrandIcon brand="u" className={`w-6 h-6 transition-all duration-300 ${animStep7 >= 7.1 ? 'bg-white text-black border-none shadow-md scale-110' : 'bg-transparent border-[1.5px] border-[#15141A] scale-100'}`} />
                      </div>
                      <div className={`flex items-center gap-[4px] pr-2 transition-all duration-500 ${animStep7 >= 7.2 ? 'grayscale opacity-40' : 'opacity-90'}`}>
                         <div className="w-2.5 h-2.5 rounded-full border-[2px] border-teal-400"></div>
                         <div className="w-2.5 h-2.5 rounded-[4px] bg-orange-400"></div>
                         <div className="w-2.5 h-2.5 rounded-[4px] bg-gray-300"></div>
                         <div className="w-2.5 h-2.5 rounded-[4px] bg-black"></div>
                         <div className="w-4 h-2.5 rounded-full bg-blue-500 flex items-center justify-center gap-[1.5px]"><div className="w-[2px] h-[2px] bg-white rounded-full"></div><div className="w-[2px] h-[2px] bg-white rounded-full"></div><div className="w-[2px] h-[2px] bg-white rounded-full"></div></div>
                         <div className="w-2 h-2 rounded-[3px] bg-gray-300"></div>
                         <div className="w-2 h-2 rounded-[3px] bg-black"></div>
                         <div className="w-2 h-2 rounded-[3px] bg-orange-500"></div>
                      </div>
                   </div>
                </div>
             </div>

          </div>
        </div>
      </SlideWrapper>

      {/* SLIDE 8: FINALE */}
      <SlideWrapper id="slide-8-container" bg="bg-[#15141A]">
        {activeSection === 7 && <AnimatedCursor state={cursorState} />}
        <div className="flex flex-row items-center justify-center w-full h-full gap-40">
          <div className="flex items-center gap-6 select-none">
            <div className="relative flex items-center justify-center">
              <div className={`absolute inset-0 bg-fuchsia-500/20 blur-3xl rounded-full transform -translate-x-4 transition-all duration-700 ease-out ${animStep8 >= 1 ? 'scale-150 opacity-100' : 'scale-50 opacity-0'}`}></div>
              <div className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${animStep8 >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
                <span className="absolute text-[15rem] font-black text-cyan-400 translate-x-4 translate-y-1 leading-none tracking-tighter opacity-80 mix-blend-screen">U</span>
                <span className="absolute text-[15rem] font-black text-pink-400 -translate-x-3 -translate-y-1 leading-none tracking-tighter opacity-80 mix-blend-screen">U</span>
                <span className="absolute text-[15rem] font-black text-emerald-300 translate-x-2 translate-y-2 leading-none tracking-tighter opacity-70 mix-blend-screen">U</span>
              </div>
              <span className={`relative z-10 text-[15rem] font-black text-white leading-none tracking-tighter transition-opacity duration-1000 ${animStep8 >= 0 ? 'opacity-100' : 'opacity-0'}`}>U</span>
            </div>
            <div className="flex flex-col text-[3.5rem] font-black uppercase tracking-[-0.05em] leading-[1.05]">
              <span className={`transition-all duration-500 ease-out transform text-white ${animStep8 >= 2 ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>Universally</span>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 transition-all duration-500 ease-out transform ${animStep8 >= 3 ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}>You</span>
              <div className={`flex flex-col gap-2 mt-4 transition-opacity duration-700 ${animStep8 >= 4 ? 'opacity-100' : 'opacity-0'}`}>
                <span className="text-sm font-medium tracking-widest text-gray-400 normal-case">THE OPERATING SYSTEM FOR YOUR DIGITAL LIFE</span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">powered by <span className="text-white font-black text-sm ml-1">IDAI</span></span>
              </div>
            </div>
          </div>
        </div>
      </SlideWrapper>

    </div>
  );
}

