import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="bg-surface-bright font-inter-light text-on-surface overflow-hidden h-full">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-red-700" data-icon="menu">menu</span>
          <h1 className="font-gill-bold tracking-tight text-xl text-black">Senda URJC</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-zinc-200 overflow-hidden border border-zinc-200">
          <img 
            alt="User profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLfPU3ZVfdna2AlEppJnpOIHLmdr5jWavWc138cHgtDROCKeIEJtQjVSSb-j6UFGg82hByQFwnegLYgXCGl9Y7tkT_JkSbWUdI0uyQG9j90zMP1aVNIB09NmuCEVrp8_zrEtriprO0S4FI4mTLzgKbI_n1LGtMntHQ5kxHw8Z-fMy2j7xI5ySlKys66oLbYbyVYeoIwEpRycx1he251GURon7DAqsDD1qNUxvGRQK7W0FatikyvB23L6LH9qrAznZr0M9RF4yK7BA"
          />
        </div>
      </header>

      {/* Main Map Canvas */}
      <main className="relative h-screen w-full pt-16 pb-80">
        <div className="absolute inset-0 bg-zinc-100 z-0">
          <img 
            className="w-full h-full object-cover grayscale opacity-80" 
            alt="Map"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4y4P_sUfP8KLw1yZxpCp9hKawzP2JHL8rlpkhgjnU3-zaasgmfwVTXs7VgI2V8wTQm6lEXOE__yR5zCqCMSqjfsK0hUMvC2rqtQ4Wq_sLU8u86rtQU1GPmSH8x0v4YBTke17Fm3eG7H2P0CyxZeomYSUkuzp0jtdavuJ07lsQzoMXWHqjow_0KSIcvPd7NWM1ZZGtR3iOQaJ8qsmRtedOQRlakzVpdB0F0SnyA_m49Iw7r8Cqx5y6A91aPLcfq0seXEdZ7grA1js"
          />

          {/* Simulated POI Pins */}
          <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <span className="material-symbols-outlined text-secondary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
            <div className="bg-white px-2 py-1 rounded shadow-sm border border-zinc-200 mt-1">
              <p className="font-inter-light text-[12px] text-black">Biblioteca</p>
            </div>
          </div>
          <div className="absolute top-1/3 right-1/4 flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
            <div className="bg-white px-2 py-1 rounded shadow-sm border border-zinc-200 mt-1">
              <p className="font-inter-light text-[12px] text-black">Parking Norte</p>
            </div>
          </div>
        </div>

        {/* Floating Search & Category Bar */}
        <div className="absolute top-4 left-0 w-full px-5 z-10 space-y-4">
          <div className="flex items-center bg-white rounded-xl shadow-lg border border-zinc-200 px-4 h-14 w-full">
            <span className="material-symbols-outlined text-zinc-400 mr-3">search</span>
            <input className="flex-1 border-none focus:ring-0 bg-transparent font-inter-light text-on-surface outline-none" placeholder="¿A dónde vas?" type="text" />
            <div className="h-6 w-px bg-zinc-200 mx-2"></div>
            <span className="material-symbols-outlined text-zinc-600">mic</span>
          </div>

          {/* Categories Scroller */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm whitespace-nowrap active:bg-zinc-50 transition-colors">
              <span className="material-symbols-outlined text-red-700 text-sm">local_library</span>
              <span className="font-inter-light text-sm text-black">Aulas</span>
            </button>
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm whitespace-nowrap active:bg-zinc-50 transition-colors">
              <span className="material-symbols-outlined text-red-700 text-sm">restaurant</span>
              <span className="font-inter-light text-sm text-black">Comedor</span>
            </button>
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm whitespace-nowrap active:bg-zinc-50 transition-colors">
              <span className="material-symbols-outlined text-red-700 text-sm">local_parking</span>
              <span className="font-inter-light text-sm text-black">Parking</span>
            </button>
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-zinc-200 shadow-sm whitespace-nowrap active:bg-zinc-50 transition-colors">
              <span className="material-symbols-outlined text-red-700 text-sm">medical_services</span>
              <span className="font-inter-light text-sm text-black">Seguridad</span>
            </button>
          </div>
        </div>

        {/* Ergonomic Bottom Zone */}
        <div className="absolute left-0 w-full px-5 z-20 space-y-4 bottom-24">
          <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl border border-zinc-200 shadow-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-status-safe/10 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-status-safe">verified_user</span>
              </div>
              <div>
                <p className="font-gill-bold text-black text-sm">Campus Seguro</p>
                <p className="font-inter-light text-zinc-500 text-xs">Sin incidentes reportados hoy</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-zinc-300">chevron_right</span>
          </div>

          <div className="bg-black text-white p-4 rounded-xl shadow-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-red-600 animate-pulse">location_searching</span>
              <span className="font-inter-light text-sm">Activar Voy Contigo</span>
            </div>
            <div className="w-12 h-6 bg-zinc-700 rounded-full relative">
              <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
            </div>
          </div>

          <button className="w-full h-16 bg-secondary text-white font-gill-bold text-lg rounded-xl shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-transform">
            <span className="material-symbols-outlined">route</span>
            Trazar Ruta Segura
          </button>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-white border-t border-zinc-200">
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1">
          <span className="material-symbols-outlined">volunteer_activism</span>
          <span className="font-inter-light text-[11px]">Apoyo</span>
        </button>
        <button className="flex flex-col items-center justify-center text-red-700 bg-zinc-50 p-1 rounded-lg">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>route</span>
          <span className="font-inter-light text-[11px] font-bold">Rutas</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1">
          <span className="material-symbols-outlined">warning</span>
          <span className="font-inter-light text-[11px]">Reportes</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 p-1">
          <span className="material-symbols-outlined">account_circle</span>
          <span className="font-inter-light text-[11px]">Perfil</span>
        </button>
      </nav>
    </div>
  );
};

export default Home;
