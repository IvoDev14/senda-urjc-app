import React from 'react';

const RouteComparator: React.FC = () => {
  return (
    <div className="bg-surface-bright text-on-surface antialiased font-body h-full">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-red-700">menu</span>
          <h1 className="font-brand tracking-tight text-lg text-black font-bold">Senda URJC</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-zinc-200">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4nO-p-sXQ1DzblfdisGsO4onY0l1t1YoLymMuClsvlGvPWINW6fSoxdDdksj-05lcKj8wxTVSQcBW5drDDo3i_qRcemGO8MHbVZoQq0i7mKe9cz4uGBW04xkZJ1xGj4qVUR2zMpTPlnwBa1_ic40zwDY-NPEKERR5O4Sl0pSUDIc6WHgoZFd1lsn4gsGr6VUZgqT7Az50mI1NfVPVizSCx7_AWes1pjMDLd0tWgyor3vsWYIqBX6q_vu-LUpmfqLkrdhpFcerTIA" />
        </div>
      </header>

      <main className="pt-20 pb-40 px-5 max-w-lg mx-auto">
        {/* Map Visualization Section */}
        <div className="relative w-full h-56 rounded-xl overflow-hidden mb-6 border border-zinc-200 shadow-sm">
          <img className="w-full h-full object-cover" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwxJhrlfKbggiahZdPlJpyZbd9afx3EfAv3BWvt6KcUwk-yPgu_vKn77A0ABPWpvLbbxD3c6FMb-9lWDQ9K6X9ahjGRxYB7UHn9Ig1Fe-_aTVIVCZB-K5Oy9-ywUxlIkVG2j53hyiEt1xmp0VsRKCmbKCu0ULSIaese_CKCyqhmOqtcF52e4JeAjuVzNya6r09yW6TFU9ajhU-ERoWXfzwCpFSr99w1Gx6zgDf6aOfLrPpDbYa_MvQ6wL0SLTpgfWr50fYgyGI2wA" />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200 flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-red-700 text-[18px]">location_on</span>
            <span className="font-body text-[14px] text-black">Campus Móstoles</span>
          </div>
        </div>

        <header className="mb-6">
          <h2 className="font-brand text-[30px] font-bold text-black mb-1">Comparador de rutas</h2>
          <p className="font-body text-[16px] text-zinc-500">Selecciona la ruta más segura para tu trayecto actual.</p>
        </header>

        {/* Route Cards Comparison */}
        <div className="flex flex-col gap-4">
          {/* Route 1: Top Rated */}
          <button className="w-full text-left p-4 bg-[#f3f3f3] border-2 border-[#bb0014] rounded-xl transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block font-body">RECOMENDADA</div>
                <h3 className="font-brand text-[22px] font-bold text-black">Senda Campus Norte</h3>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-brand text-[30px] font-bold text-red-700">9.8</span>
                <span className="font-body text-[12px] text-zinc-500">Puntuación</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-200 mb-3">
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">lightbulb</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Iluminación</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">groups</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-300"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Afluencia</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">verified_user</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                  <div className="w-1.5 h-3 rounded-full bg-red-700"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Estado</span>
              </div>
            </div>

            <div className="flex items-center gap-4 font-body text-[14px] text-zinc-500">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 12 min</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">distance</span> 850m</span>
            </div>
          </button>

          {/* Route 2: Alternative */}
          <button className="w-full text-left p-4 bg-white border border-zinc-200 rounded-xl transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-brand text-[22px] font-bold text-black">Vía Central</h3>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-brand text-[30px] font-bold text-zinc-500">7.4</span>
                <span className="font-body text-[12px] text-zinc-500">Puntuación</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 mb-3">
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">lightbulb</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Iluminación</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">groups</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Afluencia</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">verified_user</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Estado</span>
              </div>
            </div>

            <div className="flex items-center gap-4 font-body text-[14px] text-zinc-500">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 10 min</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">distance</span> 720m</span>
            </div>
          </button>

          {/* Route 3: Quickest but lower score */}
          <button className="w-full text-left p-4 bg-white border border-zinc-200 rounded-xl transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-brand text-[22px] font-bold text-black">Acceso Parking S.</h3>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-brand text-[30px] font-bold text-zinc-500">5.1</span>
                <span className="font-body text-[12px] text-zinc-500">Puntuación</span>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 mb-3">
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">lightbulb</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Iluminación</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">groups</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Afluencia</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="material-symbols-outlined text-zinc-500 text-[20px]">verified_user</span>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-black"></div>
                  <div className="w-1.5 h-3 rounded-full bg-zinc-200"></div>
                </div>
                <span className="font-body text-[12px] text-zinc-500">Estado</span>
              </div>
            </div>

            <div className="flex items-center gap-4 font-body text-[14px] text-zinc-500">
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span> 8 min</span>
              <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">distance</span> 610m</span>
            </div>
          </button>
        </div>
      </main>

      {/* Fixed Bottom Actions Area */}
      <div className="fixed bottom-20 left-0 w-full px-5 pb-6 bg-gradient-to-t from-surface-bright via-surface-bright to-transparent pt-10 flex flex-col gap-3">
        <button className="w-full h-16 bg-red-700 text-white font-body text-[14px] font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
          <span className="material-symbols-outlined">near_me</span>
          INICIAR RUTA SEGURA
        </button>
        <button className="w-full h-14 bg-black text-white font-body text-[14px] font-bold rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
          <span className="material-symbols-outlined">visibility</span>
          ACTIVAR VOY CONTIGO
        </button>
      </div>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-white border-t border-zinc-200">
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1 hover:text-black transition-colors">
          <span className="material-symbols-outlined">volunteer_activism</span>
          <span className="font-body text-[11px] font-semibold">Apoyo</span>
        </button>
        <button className="flex flex-col items-center justify-center text-red-700 bg-zinc-50 p-1 rounded-lg transition-transform duration-150 active:scale-95">
          <span className="material-symbols-outlined">route</span>
          <span className="font-body text-[11px] font-semibold">Rutas</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1 hover:text-black transition-colors">
          <span className="material-symbols-outlined">warning</span>
          <span className="font-body text-[11px] font-semibold">Reportes</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1 hover:text-black transition-colors">
          <span className="material-symbols-outlined">account_circle</span>
          <span className="font-body text-[11px] font-semibold">Perfil</span>
        </button>
      </nav>
    </div>
  );
};

export default RouteComparator;
