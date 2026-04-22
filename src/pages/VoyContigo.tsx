import React from 'react';

const VoyContigo: React.FC = () => {
  return (
    <div className="bg-surface-bright text-on-surface min-h-screen flex flex-col font-body overflow-hidden">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-4">
          <button className="material-symbols-outlined text-zinc-500 hover:bg-zinc-50 transition-colors p-2 rounded-lg">menu</button>
          <h1 className="font-brand tracking-tight text-lg text-black uppercase">Senda URJC</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-brand text-secondary text-sm">RUTA ACTIVA</span>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center overflow-hidden border border-outline-variant">
            <img alt="User avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZrpDVMkyK1XeFEYQ8Qd4-4ZpzT1gWqa9gs5xVVkVd91jGre79DwvuGESkQ9qKTCAlliZ3gys4ZSRRrMBnWafa6tAOd30FCIHQ7buehTX0f99zPo0KWgMYBzqvZMH9T1ivubYGb-lTnJH4kRqyRqygJcyPMJDqXjnzOVqRHGEjBW2M0ni24WOMEQOrCN_g6rn3f4-SSiwRPqdC9Z0pC_oAWeSka-u0jUfTOl4HgWzVSTqwwSWQtfQ2mM2pnTdSDsCsMiAQBwIgZUs" />
          </div>
        </div>
      </header>

      {/* Main Canvas: Map Expanded */}
      <main className="flex-grow pt-16 pb-16 relative overflow-hidden h-full">
        {/* Map Visualization */}
        <div 
          className="absolute inset-0 grayscale-[0.5] opacity-90 bg-cover bg-center" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA28T8y7XWuag3cWX31r4K0G_NbLGl8ZcDbf0AY5VQWu95SGdAJARj7lrFj_HAgGsXTI_b0_E3sxhdImulCTtSGfsMhbQlKwiJ8MlN4J5oajfsl_StUIZY4-jzV0GWRjMGnN1F1u0wO4CPgl3pMNVWKdkGfGsby9QTukUUU9wxkb6qIIt6KoPudyHtXAd9GWWRAlcvriTC7eB3veoXG1da7zReAZY8dR-_bCdOst0zM5SrlALLJ3apE_bLRJCr1j-kNS8NS5oM12eE')" }}
        >
          {/* Simulated Route Path Overlay */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 800">
            <path d="M200 700 L200 400 L280 350 L280 100" fill="none" stroke="#bb0014" strokeDasharray="12 12" strokeLinecap="round" strokeWidth="6"></path>
            {/* Current Position */}
            <circle cx="200" cy="700" fill="#bb0014" r="10" stroke="white" strokeWidth="3"></circle>
            {/* Destination */}
            <circle cx="280" cy="100" fill="#000000" r="10" stroke="white" strokeWidth="3"></circle>
          </svg>
        </div>

        {/* Floating UI Elements on Map */}
        <div className="absolute top-20 left-5 right-5 flex flex-col gap-3">
          <div className="bg-white/95 backdrop-blur border border-zinc-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <span className="material-symbols-outlined text-secondary">light_mode</span>
              </div>
              <div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-body">Iluminación</p>
                <p className="font-brand text-on-surface">Excelente (85%)</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-body">Tiempo</p>
              <p className="font-brand text-on-surface">8 min</p>
            </div>
          </div>
        </div>
      </main>

      {/* Persistent Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-zinc-200 h-16 z-50 px-6 flex justify-between items-center">
        <div className="flex flex-col items-center gap-1 text-zinc-400">
          <span className="material-symbols-outlined text-[24px]">volunteer_activism</span>
          <span className="text-[10px] uppercase font-body">Apoyo</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-secondary font-bold">
          <span className="material-symbols-outlined text-[24px]" style={{fontVariationSettings: "'FILL' 1"}}>route</span>
          <span className="text-[10px] uppercase font-brand">Rutas</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-zinc-400">
          <span className="material-symbols-outlined text-[24px]">warning</span>
          <span className="text-[10px] uppercase font-body">Reportes</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-zinc-400">
          <span className="material-symbols-outlined text-[24px]">account_circle</span>
          <span className="text-[10px] uppercase font-body">Perfil</span>
        </div>
      </nav>
    </div>
  );
};

export default VoyContigo;
