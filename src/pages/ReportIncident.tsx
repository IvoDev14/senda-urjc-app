import React from 'react';

const ReportIncident: React.FC = () => {
  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-light">
      {/* TopAppBar Shell */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-4">
          <button className="hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors p-2 rounded-full">
            <span className="material-symbols-outlined text-red-700 dark:text-red-600">menu</span>
          </button>
          <h1 className="font-brand tracking-tight text-lg text-black dark:text-white">Senda URJC</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkRi--RUq04jj_1lFrdtfrGD-xor8QiwMU8UlarDXtUdrekyx6spLn-mBaDA6nwypZcKsM7nUya3I65yzASao3xcfTRKjNWo-SxP6fVpFQAspvOuRH_CWsvU4idtbLaDg94dMoLIbNiiokBdxL-CFQRGyJskJQzROEXf8RJ25kp8zmqIhMHGwwcEVzbKUVJsTBUaQQNj_1FguVrPwpqpsKDWRU-D-7if6xDa8K5RPVYjOkFJb1DCVDlJKjkjWf9JUDzG-JuzKJO-o" />
        </div>
      </header>

      {/* Content Canvas */}
      <main className="flex-1 mt-16 mb-32 px-safe-margin pt-8 max-w-md mx-auto w-full">
        <header className="mb-8">
          <h2 className="font-display-lg text-[30px] font-bold text-primary mb-2">Nueva Incidencia</h2>
          <p className="font-body-md text-[16px] text-on-surface-variant">Informa sobre cualquier problema de seguridad o movilidad en el campus.</p>
        </header>

        {/* Incident Reporting Form Section */}
        <section className="space-y-8">
          {/* Category Chips */}
          <div>
            <label className="font-label-xl text-[14px] font-bold text-primary block mb-4 uppercase tracking-wider">Categoría de la incidencia</label>
            <div className="grid grid-cols-1 gap-3">
              <button className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors text-left group active:border-secondary">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-active:bg-secondary group-active:text-white transition-colors">
                  <span className="material-symbols-outlined">lightbulb</span>
                </div>
                <span className="font-label-xl text-[14px] font-bold">Farola fundida</span>
              </button>
              
              <button className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors text-left group active:border-secondary">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-active:bg-secondary group-active:text-white transition-colors">
                  <span className="material-symbols-outlined">visibility_off</span>
                </div>
                <span className="font-label-xl text-[14px] font-bold">Zona solitaria</span>
              </button>
              
              <button className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors text-left group active:border-secondary">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-active:bg-secondary group-active:text-white transition-colors">
                  <span className="material-symbols-outlined">warning</span>
                </div>
                <span className="font-label-xl text-[14px] font-bold">Obstáculo</span>
              </button>
            </div>
          </div>

          {/* Description Input */}
          <div className="space-y-2">
            <label className="font-label-xl text-[14px] font-bold text-primary block uppercase tracking-wider" htmlFor="description">Descripción breve</label>
            <textarea 
              className="w-full rounded-lg border border-outline-variant bg-white p-4 font-body-md focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all placeholder:text-zinc-400" 
              id="description" 
              placeholder="Describe los detalles de la incidencia..." 
              rows={4}
            />
            <p className="font-label-md text-[12px] text-on-surface-variant">Este reporte se enviará de forma anónima a los servicios de seguridad.</p>
          </div>
        </section>

        {/* Location Context (Visual Only) */}
        <section className="mt-8 rounded-xl overflow-hidden border border-outline-variant h-32 relative bg-surface-container">
          <img alt="Campus map" className="w-full h-full object-cover opacity-50 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgvamicAEgZ1OPcdEOFGsJxWQceJLMiAQUs94UrBGqB8_0foflSAdyK3sXh3LFp_huSLwEe5Ppgnu7Avh242UROUlOocFiEUyI-q7UBxOZnaPCIEmr8tI22-JzUyIQQwqm4inOH10KokXeQk37js4bc-SWorDU_UiBs-SK7vjTfLbJnHOgQrQlmpzid54IdmDs-7WadjqFY5KsgaKCjT2TVCwxUMJjKljMOVqxYs51yavF6NsV50tmVXw5PJryRkF59ze-TsRizf8" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white/90 px-3 py-1.5 rounded-full border border-outline-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
              <span className="font-label-md text-[12px]">Ubicación detectada: Campus Móstoles</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action Zone (Ergonomic Zone) */}
      <footer className="fixed bottom-20 left-0 w-full px-safe-margin pb-6 pt-4 bg-gradient-to-t from-surface via-surface to-transparent pointer-events-none">
        <div className="max-w-md mx-auto w-full pointer-events-auto">
          <button className="w-full h-[64px] bg-secondary text-white rounded-xl font-headline-md text-[22px] font-bold flex items-center justify-center shadow-lg active:scale-95 transition-transform uppercase tracking-wider">
            Enviar Reporte
          </button>
        </div>
      </footer>

      {/* BottomNavBar Shell */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-safe bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
        <button className="flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400 p-1 hover:text-black dark:hover:text-white transition-colors active:scale-95">
          <span className="material-symbols-outlined">volunteer_activism</span>
          <span className="text-[11px] font-light mt-1">Apoyo</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400 p-1 hover:text-black dark:hover:text-white transition-colors active:scale-95">
          <span className="material-symbols-outlined">route</span>
          <span className="text-[11px] font-light mt-1">Rutas</span>
        </button>
        <button className="flex flex-col items-center justify-center text-red-700 dark:text-red-500 bg-zinc-50 dark:bg-zinc-900 p-1 rounded-lg active:scale-95 transition-transform duration-150">
          <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
          <span className="text-[11px] font-bold mt-1">Reportes</span>
        </button>
        <button className="flex flex-col items-center justify-center text-zinc-500 dark:text-zinc-400 p-1 hover:text-black dark:hover:text-white transition-colors active:scale-95">
          <span className="material-symbols-outlined">account_circle</span>
          <span className="text-[11px] font-light mt-1">Perfil</span>
        </button>
      </nav>
    </div>
  );
};

export default ReportIncident;
