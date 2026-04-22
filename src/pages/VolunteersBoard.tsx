import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const VolunteersBoard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface-bright text-on-surface h-full">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#CB0017]">menu</span>
          <h1 className="font-brand tracking-tight text-lg text-black font-bold">Senda URJC</h1>
        </div>
        <button onClick={() => navigate('/profile')} className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden border border-zinc-300">
          <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMkpZjjVekB_Ax0HIQM3VKIlK2GLtSbMQ9cR-q4z-EN5doFeFcHFg-QodGkyYqy4O_ZLCW-3tPGeusny7hKUpxU1ChQMHjhXnLX4Ff6ELCP0029YlztTCsDJlHn1hwro_qg86fp107UfTK1qatKhfmwTUHuJCBixK526wAjrwmVHp-loTUt2oBgv-sm01ZqUYnD_JI-IS3XmOo3JKt-Zg7Lt_C1RnKCn2kioMaCZWglH7qXnxMQx93NaI3dhH8J7Ctbz_XQUYhoBI" />
        </button>
      </header>

      <main className="pt-20 pb-24 px-5">
        <section className="mb-8">
          <div className="flex items-end justify-between mb-2">
            <h2 className="text-[30px] font-bold text-black font-brand">Tablón de Apoyo</h2>
            <span className="text-[12px] font-bold text-secondary bg-red-50 px-2 py-1 rounded">12 Activas</span>
          </div>
          <p className="text-[16px] text-zinc-500">Solicitudes de acompañamiento anónimas en tiempo real.</p>
        </section>

        {/* Filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
          {['Urgencia', 'Proximidad', 'Recientes'].map((label, i) => (
            <button key={label} className={`whitespace-nowrap px-4 py-2 rounded-full text-[14px] font-bold flex items-center gap-2 ${i === 0 ? 'bg-black text-white' : 'bg-surface-container-highest text-black'}`}>
              <span className="material-symbols-outlined text-[18px]">{i === 0 ? 'priority_high' : i === 1 ? 'near_me' : 'history'}</span>
              {label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4">
          {/* Card 1: Critical */}
          <div className="bg-white border border-[#CB0017]/20 rounded-xl p-5 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 p-3">
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-[#CB0017] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CB0017]"></span>
              </span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-[#CB0017]">bolt</span>
              </div>
              <div>
                <p className="text-[14px] font-bold text-black">Urgente: Salida Biblioteca</p>
                <p className="text-[12px] text-zinc-500">Cerca de Edificio Departamental I</p>
              </div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-4">
                <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">distance</span>150m</span>
                <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">schedule</span>2 min est.</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/voy-contigo')}
              className="w-full bg-[#CB0017] text-white h-12 rounded-lg font-bold text-[14px] flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined">handshake</span>
              Prestar Apoyo
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-zinc-600">directions_walk</span>
              </div>
              <div>
                <p className="text-[14px] font-bold text-black">Acompañamiento a Parking</p>
                <p className="text-[12px] text-zinc-500">Acceso Principal Oeste</p>
              </div>
            </div>
            <div className="flex gap-4 mb-6">
              <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">distance</span>400m</span>
              <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">schedule</span>5 min est.</span>
            </div>
            <button onClick={() => navigate('/voy-contigo')} className="w-full bg-black text-white h-12 rounded-lg font-bold text-[14px] flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <span className="material-symbols-outlined">visibility</span>
              Ver Detalles
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-zinc-200 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-zinc-600">school</span>
              </div>
              <div>
                <p className="text-[14px] font-bold text-black">Ruta: Cafetería a Aulario</p>
                <p className="text-[12px] text-zinc-500">Campus Móstoles</p>
              </div>
            </div>
            <div className="flex gap-4 mb-6">
              <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">distance</span>850m</span>
              <span className="flex items-center gap-1 text-[12px]"><span className="material-symbols-outlined text-[16px] text-zinc-400">schedule</span>8 min est.</span>
            </div>
            <button onClick={() => navigate('/comparator')} className="w-full border border-zinc-300 text-black h-12 rounded-lg font-bold text-[14px] flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <span className="material-symbols-outlined">chevron_right</span>
              Revisar
            </button>
          </div>
        </div>

        {/* Map Snippet */}
        <div className="mt-8 rounded-xl overflow-hidden border border-zinc-200 h-40 relative">
          <img alt="Map" className="w-full h-full object-cover grayscale opacity-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1RcdVFosBzvRRwN97b-mUZspKruCcfTlDBr3iVfao_BCEVUmhrjoOzfivhmsD07vpZ6nChaY5ClrQl_Vlwuoz3jOyYytA23Ddx1l5uGJ1BHZEacD3I0DGsF_jB_MnOPkZXHRYPofBmWf5Oej0YKsnpcPfGyno5aSsVodFGRWtL0mONk5RSKG8NBPgcVplYHHxn2roRrfmW3fc2AlyaPcjSx7PbUPYIzzVDoXYXT2Mn7382xQ9QnYu3aVDi4RYgEduWkroqMa4V6Q" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-[12px] flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-status-safe"></span>
            Tu ubicación: Campus Móstoles
          </div>
        </div>
      </main>

      <BottomNav />

      {/* FAB */}
      <button
        onClick={() => navigate('/report')}
        className="fixed bottom-24 right-5 w-14 h-14 bg-[#CB0017] text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform z-40"
      >
        <span className="material-symbols-outlined">add</span>
      </button>
    </div>
  );
};

export default VolunteersBoard;
