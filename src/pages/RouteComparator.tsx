import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const RouteComparator: React.FC = () => {
  const navigate = useNavigate();

  const routes = [
    { name: 'Senda Campus Norte', score: '9.8', time: '12 min', dist: '850m', recommended: true, bars: [5, 4, 5] },
    { name: 'Vía Central', score: '7.4', time: '10 min', dist: '720m', recommended: false, bars: [3, 5, 3] },
    { name: 'Acceso Parking S.', score: '5.1', time: '8 min', dist: '610m', recommended: false, bars: [2, 1, 4] },
  ];

  return (
    <div className="bg-surface-bright text-on-surface antialiased font-body h-full">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-zinc-100">
            <span className="material-symbols-outlined text-red-700">arrow_back</span>
          </button>
          <h1 className="font-brand tracking-tight text-lg text-black font-bold">Senda URJC</h1>
        </div>
        <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-zinc-200">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4nO-p-sXQ1DzblfdisGsO4onY0l1t1YoLymMuClsvlGvPWINW6fSoxdDdksj-05lcKj8wxTVSQcBW5drDDo3i_qRcemGO8MHbVZoQq0i7mKe9cz4uGBW04xkZJ1xGj4qVUR2zMpTPlnwBa1_ic40zwDY-NPEKERR5O4Sl0pSUDIc6WHgoZFd1lsn4gsGr6VUZgqT7Az50mI1NfVPVizSCx7_AWes1pjMDLd0tWgyor3vsWYIqBX6q_vu-LUpmfqLkrdhpFcerTIA" />
        </button>
      </header>

      <main className="pt-20 pb-40 px-5 max-w-lg mx-auto">
        {/* Map */}
        <div className="relative w-full h-56 rounded-xl overflow-hidden mb-6 border border-zinc-200 shadow-sm">
          <img className="w-full h-full object-cover" alt="Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwxJhrlfKbggiahZdPlJpyZbd9afx3EfAv3BWvt6KcUwk-yPgu_vKn77A0ABPWpvLbbxD3c6FMb-9lWDQ9K6X9ahjGRxYB7UHn9Ig1Fe-_aTVIVCZB-K5Oy9-ywUxlIkVG2j53hyiEt1xmp0VsRKCmbKCu0ULSIaese_CKCyqhmOqtcF52e4JeAjuVzNya6r09yW6TFU9ajhU-ERoWXfzwCpFSr99w1Gx6zgDf6aOfLrPpDbYa_MvQ6wL0SLTpgfWr50fYgyGI2wA" />
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-zinc-200 flex items-center gap-2 shadow-sm">
            <span className="material-symbols-outlined text-red-700 text-[18px]">location_on</span>
            <span className="text-[14px] text-black">Campus Móstoles</span>
          </div>
        </div>

        <header className="mb-6">
          <h2 className="font-brand text-[30px] font-bold text-black mb-1">Comparador de rutas</h2>
          <p className="text-[16px] text-zinc-500">Selecciona la ruta más segura para tu trayecto actual.</p>
        </header>

        {/* Route Cards */}
        <div className="flex flex-col gap-4">
          {routes.map((route, i) => (
            <button
              key={route.name}
              className={`w-full text-left p-4 bg-white rounded-xl transition-all active:scale-[0.98] ${
                route.recommended ? 'border-2 border-[#bb0014] bg-[#f3f3f3]' : 'border border-zinc-200'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  {route.recommended && (
                    <div className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2 inline-block">RECOMENDADA</div>
                  )}
                  <h3 className="font-brand text-[22px] font-bold text-black">{route.name}</h3>
                </div>
                <div className="flex flex-col items-end">
                  <span className={`font-brand text-[30px] font-bold ${route.recommended ? 'text-red-700' : 'text-zinc-500'}`}>{route.score}</span>
                  <span className="text-[12px] text-zinc-500">Puntuación</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-3 border-y border-zinc-100 mb-3">
                {[
                  { icon: 'lightbulb', label: 'Iluminación' },
                  { icon: 'groups', label: 'Afluencia' },
                  { icon: 'verified_user', label: 'Estado' },
                ].map(({ icon, label }, j) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <span className="material-symbols-outlined text-zinc-500 text-[20px]">{icon}</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <div key={n} className={`w-1.5 h-3 rounded-full ${n <= route.bars[j] ? (route.recommended ? 'bg-red-700' : 'bg-black') : 'bg-zinc-200'}`}></div>
                      ))}
                    </div>
                    <span className="text-[12px] text-zinc-500">{label}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-4 text-[14px] text-zinc-500">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">schedule</span>{route.time}</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[18px]">distance</span>{route.dist}</span>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Fixed Bottom Actions */}
      <div className="fixed bottom-20 left-0 w-full px-5 pb-6 bg-gradient-to-t from-surface-bright via-surface-bright to-transparent pt-10 flex flex-col gap-3">
        <button
          onClick={() => navigate('/voy-contigo')}
          className="w-full h-16 bg-red-700 text-white font-bold text-[14px] rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">near_me</span>
          INICIAR RUTA SEGURA
        </button>
        <button
          onClick={() => navigate('/voy-contigo')}
          className="w-full h-14 bg-black text-white font-bold text-[14px] rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">visibility</span>
          ACTIVAR VOY CONTIGO
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default RouteComparator;
