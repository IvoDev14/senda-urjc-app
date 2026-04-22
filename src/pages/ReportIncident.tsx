import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const ReportIncident: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-light">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 h-16 bg-white border-b border-zinc-200">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="hover:bg-zinc-50 transition-colors p-2 rounded-full">
            <span className="material-symbols-outlined text-red-700">arrow_back</span>
          </button>
          <h1 className="font-brand tracking-tight text-lg text-black font-bold">Senda URJC</h1>
        </div>
        <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkRi--RUq04jj_1lFrdtfrGD-xor8QiwMU8UlarDXtUdrekyx6spLn-mBaDA6nwypZcKsM7nUya3I65yzASao3xcfTRKjNWo-SxP6fVpFQAspvOuRH_CWsvU4idtbLaDg94dMoLIbNiiokBdxL-CFQRGyJskJQzROEXf8RJ25kp8zmqIhMHGwwcEVzbKUVJsTBUaQQNj_1FguVrPwpqpsKDWRU-D-7if6xDa8K5RPVYjOkFJb1DCVDlJKjkjWf9JUDzG-JuzKJO-o" />
        </button>
      </header>

      <main className="flex-1 mt-16 mb-32 px-5 pt-8 max-w-md mx-auto w-full">
        <header className="mb-8">
          <h2 className="text-[30px] font-bold text-black mb-2">Nueva Incidencia</h2>
          <p className="text-[16px] text-zinc-500">Informa sobre cualquier problema de seguridad o movilidad en el campus.</p>
        </header>

        <section className="space-y-8">
          <div>
            <label className="text-[14px] font-bold text-black block mb-4 uppercase tracking-wider">Categoría de la incidencia</label>
            <div className="grid grid-cols-1 gap-3">
              {[
                { icon: 'lightbulb', label: 'Farola fundida' },
                { icon: 'visibility_off', label: 'Zona solitaria' },
                { icon: 'warning', label: 'Obstáculo' },
              ].map(({ icon, label }) => (
                <button key={label} className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant bg-white hover:bg-surface-container-low transition-colors text-left group active:border-secondary">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">{icon}</span>
                  </div>
                  <span className="text-[14px] font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[14px] font-bold text-black block uppercase tracking-wider" htmlFor="description">Descripción breve</label>
            <textarea
              className="w-full rounded-lg border border-outline-variant bg-white p-4 focus:ring-2 focus:ring-secondary focus:border-secondary outline-none transition-all placeholder:text-zinc-400"
              id="description"
              placeholder="Describe los detalles de la incidencia..."
              rows={4}
            />
            <p className="text-[12px] text-zinc-500">Este reporte se enviará de forma anónima a los servicios de seguridad.</p>
          </div>
        </section>

        <section className="mt-8 rounded-xl overflow-hidden border border-outline-variant h-32 relative bg-surface-container">
          <img alt="Campus map" className="w-full h-full object-cover opacity-50 grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgvamicAEgZ1OPcdEOFGsJxWQceJLMiAQUs94UrBGqB8_0foflSAdyK3sXh3LFp_huSLwEe5Ppgnu7Avh242UROUlOocFiEUyI-q7UBxOZnaPCIEmr8tI22-JzUyIQQwqm4inOH10KokXeQk37js4bc-SWorDU_UiBs-SK7vjTfLbJnHOgQrQlmpzid54IdmDs-7WadjqFY5KsgaKCjT2TVCwxUMJjKljMOVqxYs51yavF6NsV50tmVXw5PJryRkF59ze-TsRizf8" />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-white/90 px-3 py-1.5 rounded-full border border-outline-variant flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[18px]" style={{fontVariationSettings: "'FILL' 1"}}>location_on</span>
              <span className="text-[12px]">Ubicación detectada: Campus Móstoles</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action */}
      <footer className="fixed bottom-20 left-0 w-full px-5 pb-6 pt-4 bg-gradient-to-t from-surface via-surface to-transparent pointer-events-none">
        <div className="max-w-md mx-auto w-full pointer-events-auto">
          <button
            onClick={() => navigate('/')}
            className="w-full h-[64px] bg-secondary text-white rounded-xl text-[22px] font-bold flex items-center justify-center shadow-lg active:scale-95 transition-transform uppercase tracking-wider"
          >
            Enviar Reporte
          </button>
        </div>
      </footer>

      <BottomNav />
    </div>
  );
};

export default ReportIncident;
