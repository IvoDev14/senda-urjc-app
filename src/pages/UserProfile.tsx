import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const UserProfile: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f9f9f9] text-[#1a1c1c] font-body min-h-screen pb-24" style={{background: 'linear-gradient(180deg, #F9F9F9 0%, #FFFFFF 100%)'}}>
      {/* TopAppBar */}
      <header className="bg-white border-b border-black/10 flex justify-between items-center w-full px-4 h-16 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-black p-2 hover:bg-zinc-100 rounded-full transition-colors duration-200">arrow_back</button>
          <h1 className="text-xl font-brand font-bold text-black uppercase tracking-tight">Senda URJC</h1>
        </div>
        <button className="material-symbols-outlined text-black p-2 hover:bg-zinc-100 rounded-full transition-colors duration-200">notifications</button>
      </header>

      <main className="max-w-screen-md mx-auto">
        {/* Profile Header */}
        <section className="px-4 pt-8 pb-12 flex flex-col items-center text-center">
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-full border-2 border-[#bb0014] overflow-hidden bg-[#eeeeee] shadow-sm">
              <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgndRc-fHIU-rBZu2FZe5yLgtUTYt0PXsl2AKek3GO-bqRbtoD9uPhI9Igt95WWtKBLuKPWQqwKBB-tHIIkKc9RoRyaKbt-5HDh3ueWciCn0nCMH3V-TUCnHsRBwQ7qmqk9vXR3l5uwvV5JtFJMXNs7QmEN1G3AWW7ATgz98A-P0cf-3w_N6zMHGKhPn1LDsNIxYSGwnHk9W7xFPl9HuceeoLw8j9F8s8oOVw-huJnC6ttElhioPbpqQQ-Eeex4-RtEQjClHB1tM4" />
            </div>
            <button className="absolute bottom-0 right-0 bg-black text-white w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-md">
              <span className="material-symbols-outlined text-[14px]">edit</span>
            </button>
          </div>
          <h2 className="font-brand text-[24px] font-bold text-black mb-1">Alejandro García Martín</h2>
          <p className="text-[16px] text-zinc-500 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#bb0014] scale-75" style={{fontVariationSettings: "'FILL' 1"}}>school</span>
            Estudiante de Grado
          </p>
        </section>

        <div className="px-4 space-y-6">
          {/* Ajustes de Cuenta */}
          <div>
            <h3 className="font-brand text-[24px] font-bold text-black mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#bb0014]">manage_accounts</span>
              Ajustes de Cuenta
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: 'person_outline', title: 'Editar Perfil', sub: 'Nombre, foto y contacto' },
                { icon: 'shield_lock', title: 'Seguridad', sub: 'Contraseña y acceso' },
              ].map(({ icon, title, sub }) => (
                <a key={title} className="bg-white border border-black/10 p-5 rounded-xl flex items-center justify-between group hover:border-[#bb0014] transition-colors duration-200 cursor-pointer" href="#">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#eeeeee] p-3 rounded-lg text-black"><span className="material-symbols-outlined">{icon}</span></div>
                    <div>
                      <p className="font-bold text-[14px] text-black mb-0.5">{title}</p>
                      <p className="text-[14px] text-zinc-500">{sub}</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-zinc-500 group-hover:text-[#bb0014] transition-colors">chevron_right</span>
                </a>
              ))}
            </div>
          </div>

          {/* Preferencias */}
          <div>
            <h3 className="font-brand text-[24px] font-bold text-black mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#bb0014]">tune</span>
              Preferencias
            </h3>
            <div className="bg-white border border-black/10 rounded-xl overflow-hidden divide-y divide-black/5">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-[#eeeeee] p-3 rounded-lg"><span className="material-symbols-outlined">language</span></div>
                  <div>
                    <p className="font-bold text-[14px] text-black mb-0.5">Idioma de la aplicación</p>
                    <p className="text-[14px] text-zinc-500">Cambiar entre Español / Inglés</p>
                  </div>
                </div>
                <div className="flex bg-[#eeeeee] p-1 rounded-lg">
                  <button className="px-4 py-1.5 rounded-md font-bold text-[12px] bg-white shadow-sm text-[#bb0014]">ESP</button>
                  <button className="px-4 py-1.5 rounded-md font-bold text-[12px] text-zinc-500 hover:text-black transition-colors">ENG</button>
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-[#eeeeee] p-3 rounded-lg"><span className="material-symbols-outlined">notifications_active</span></div>
                  <div>
                    <p className="font-bold text-[14px] text-black mb-0.5">Notificaciones Push</p>
                    <p className="text-[14px] text-zinc-500">Alertas sobre mis rutas</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox" />
                  <div className="w-11 h-6 bg-[#e2e2e2] rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#bb0014]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Información URJC */}
          <div>
            <h3 className="font-brand text-[24px] font-bold text-black mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#bb0014]">info</span>
              Información URJC
            </h3>
            <div className="space-y-3">
              {['Normativa de Accesibilidad', 'Centro de Ayuda y Soporte', 'Términos y Privacidad'].map((item, i) => (
                <a key={item} className="bg-[#f3f3f3] p-4 rounded-lg flex items-center gap-4 hover:bg-[#eeeeee] transition-colors" href="#">
                  <span className="material-symbols-outlined text-black">{['accessibility_new', 'help_center', 'description'][i]}</span>
                  <span className="text-[16px] flex-1">{item}</span>
                  <span className="material-symbols-outlined text-zinc-500 scale-75">open_in_new</span>
                </a>
              ))}
            </div>
          </div>

          {/* Danger Zone */}
          <div className="pt-8 pb-12">
            <button
              onClick={() => navigate('/')}
              className="w-full bg-[#bb0014] text-white font-bold text-[18px] py-4 rounded-xl shadow-md active:scale-95 transition-transform duration-150 flex items-center justify-center gap-3"
            >
              <span className="material-symbols-outlined">logout</span>
              Cerrar Sesión
            </button>
            <p className="text-center mt-6 text-[14px] text-zinc-500">Senda URJC v2.4.0 • 2024</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default UserProfile;
