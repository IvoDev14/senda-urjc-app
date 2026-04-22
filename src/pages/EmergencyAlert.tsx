import React from 'react';

const EmergencyAlert: React.FC = () => {
  return (
    <div className="bg-[#CB0017] h-screen font-inter-light text-white overflow-hidden w-full flex flex-col">
      {/* TopAppBar Section */}
      <header className="fixed top-0 w-full z-50 flex items-center px-4 h-16 bg-[#CB0017] text-white">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center">
            <button className="p-2 mr-2 rounded-full hover:bg-white/10 tap-highlight-transparent">
              <span className="material-symbols-outlined text-white">arrow_back</span>
            </button>
          </div>
          <h1 className="font-gill-bold uppercase tracking-widest text-lg text-center absolute left-1/2 -translate-x-1/2">EMERGENCIA</h1>
          <div className="w-10"></div> {/* Spacer for center alignment */}
        </div>
      </header>

      {/* Main Content: The Alert Pulse Canvas */}
      <main className="relative flex-grow flex flex-col items-center justify-center px-4 pt-16 pb-32">
        {/* Emergency Pulse Background Effect */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[300px] h-[300px] rounded-full border-[10px] border-white/10 scale-110 opacity-50"></div>
          <div className="absolute w-[400px] h-[400px] rounded-full border border-white/5 scale-125 opacity-20"></div>
        </div>

        {/* Timer Section */}
        <div className="relative z-10 text-center flex flex-col items-center">
          <div className="mb-4">
            <span className="material-symbols-outlined text-7xl text-white" style={{fontVariationSettings: "'FILL' 1"}}>emergency_home</span>
          </div>
          <div className="font-gill-bold text-white text-[84px] leading-none tracking-tight mb-8">
            00:24
          </div>
          <p className="font-gill-bold text-white text-2xl px-8 mb-4 max-w-xs leading-tight">
            Se enviará una alerta de auxilio automáticamente
          </p>
          <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 max-w-[280px]">
            <p className="font-inter-light text-[14px] leading-[20px] text-white/90">
              Confirma que estás seguro antes de que se agote el tiempo
            </p>
          </div>
        </div>
      </main>

      {/* One-Hand Ergonomic Action Zone */}
      <section className="fixed bottom-0 left-0 w-full p-5 z-50">
        <div className="max-w-md mx-auto flex flex-col gap-4">
          {/* THE "I'M OKAY" PRIMARY ACTION */}
          <button className="w-full h-[72px] bg-white text-[#CB0017] rounded-xl flex items-center justify-center gap-3 shadow-2xl active:scale-[0.98] transition-transform tap-highlight-transparent">
            <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
            <span className="font-gill-bold text-2xl uppercase tracking-normal">ESTOY BIEN</span>
          </button>
          
          {/* Secondary High-Urgency Action */}
          <button className="w-full h-[48px] bg-black/40 text-white rounded-lg flex items-center justify-center gap-2 border border-white/20 backdrop-blur-md tap-highlight-transparent">
            <span className="material-symbols-outlined text-xl">call</span>
            <span className="font-inter-light text-[14px] uppercase tracking-widest">Llamar a Seguridad URJC</span>
          </button>
          
          {/* Extra Safe Space for Mobile Bars */}
          <div className="h-4"></div>
        </div>
      </section>

      {/* Subtle Texture Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none mix-blend-overlay opacity-30 bg-repeat bg-center" 
        style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')"}}
      ></div>
    </div>
  );
};

export default EmergencyAlert;
