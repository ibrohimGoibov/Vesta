import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Shield, Zap, ChevronRight, Star, BarChart3, Globe, Lock } from 'lucide-react';

const Home = () => {
  return (
    <div className="text-white">
      
      {/* ================= HERO СЕКЦИЯ (Первое впечатление) ================= */}
      <section className="relative pt-24 pb-32 px-4 overflow-hidden flex flex-col items-center text-center">
        {/* Фоновые размытые пятна (Glow) для красоты */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
        
        <div className="inline-flex items-center gap-2 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 px-5 py-2 rounded-full text-sm font-medium mb-8 shadow-2xl">
          <Star className="text-yellow-400 fill-yellow-400" size={16} />
          <span className="text-slate-300">Выбор топовых компаний 2026 года</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-tight max-w-5xl">
          Управляй бизнесом <br />
          <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
            на скорости мысли.
          </span>
        </h1>
        
        <p className="text-slate-400 text-xl max-w-2xl mb-12 leading-relaxed">
          Project Vesta объединяет все ваши данные в едином, потрясающе красивом интерфейсе. Забудьте о хаосе — добро пожаловать в абсолютный контроль.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 relative z-10 w-full justify-center max-w-md sm:max-w-none">
          <Link to="/order" className="group relative flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all active:scale-95 overflow-hidden shadow-[0_0_40px_rgba(37,99,235,0.4)]">
            <span className="relative z-10 flex items-center gap-2">
              Начать работу <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
            {/* Эффект блика на кнопке */}
            <div className="absolute inset-0 h-full w-full scale-0 rounded-2xl transition-all duration-300 group-hover:scale-100 group-hover:bg-white/10"></div>
          </Link>
          <Link to="/contact" className="flex items-center justify-center gap-2 bg-slate-800/80 backdrop-blur-md hover:bg-slate-700 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all border border-slate-700/50 active:scale-95">
            Запросить демо
          </Link>
        </div>
      </section>

      {/* ================= SOCIAL PROOF (Доверие) ================= */}
      <section className="border-y border-slate-800/50 bg-slate-900/30 backdrop-blur-sm py-10">
        <div className="max-w-[1200px] m-auto px-4 text-center">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-widest mb-6">Нам доверяют лидеры рынка</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Заглушки для логотипов клиентов */}
            <h3 className="text-2xl font-black font-serif">Acme Corp</h3>
            <h3 className="text-2xl font-black tracking-tighter">GLOBAL</h3>
            <h3 className="text-2xl font-black italic">TechWave</h3>
            <h3 className="text-2xl font-bold uppercase tracking-widest">Nexus</h3>
          </div>
        </div>
      </section>

      {/* ================= BENTO GRID СЕКЦИЯ (Трендовый блок фичей) ================= */}
      <section className="max-w-[1200px] m-auto px-4 py-32">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Всё, что нужно.<br /><span className="text-blue-500">И ничего лишнего.</span></h2>
          <p className="text-slate-400 text-lg max-w-xl">Идеальный баланс между мощностью и простотой. Интерфейс, который влюбляет в себя с первого клика.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {/* Большая карточка (Занимает 2 колонки) */}
          <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between group hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-700">
              <BarChart3 size={150} />
            </div>
            <div>
              <div className="bg-blue-500/20 text-blue-400 w-12 h-12 rounded-xl flex items-center justify-center mb-6 backdrop-blur-md">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-2 relative z-10">Глубокая аналитика</h3>
              <p className="text-slate-400 max-w-md relative z-10">Превращайте сухие цифры в понятные графики. Следите за ключевыми метриками в реальном времени.</p>
            </div>
          </div>

          {/* Высокая карточка (Занимает 2 строки) */}
          <div className="md:row-span-2 bg-gradient-to-b from-blue-900/20 to-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col group hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1 shadow-2xl relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-30 group-hover:-rotate-12 transition-all duration-700 text-blue-500">
              <Shield size={200} />
            </div>
            <div className="bg-green-500/20 text-green-400 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
              <Lock size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Абсолютная защита</h3>
            <p className="text-slate-400 mb-8">Многоуровневое шифрование и защита от любых угроз. Ваши коммерческие тайны под замком.</p>
            
            {/* Имитация UI элемента */}
            <div className="mt-auto bg-slate-950/50 border border-slate-800/50 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-medium text-slate-300">Система активна</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-full"></div>
              </div>
            </div>
          </div>

          {/* Маленькая карточка 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center group hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1 shadow-2xl">
             <div className="flex items-center gap-4 mb-4">
               <div className="bg-purple-500/20 text-purple-400 p-3 rounded-xl"><Zap size={24} /></div>
               <h3 className="text-xl font-bold">Скорость</h3>
             </div>
             <p className="text-slate-400 text-sm">Оптимизировано для мгновенной загрузки на любых устройствах.</p>
          </div>

          {/* Маленькая карточка 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 flex flex-col justify-center group hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-1 shadow-2xl">
             <div className="flex items-center gap-4 mb-4">
               <div className="bg-orange-500/20 text-orange-400 p-3 rounded-xl"><Globe size={24} /></div>
               <h3 className="text-xl font-bold">Глобальность</h3>
             </div>
             <p className="text-slate-400 text-sm">Доступ из любой точки мира без задержек и ограничений.</p>
          </div>
        </div>
      </section>

      {/* ================= ФИНАЛЬНЫЙ СТАУС-БЛОК (Цифры продают) ================= */}
      <section className="max-w-[1200px] m-auto px-4 mb-32">
        <div className="bg-blue-600 rounded-[40px] p-10 md:p-20 relative overflow-hidden shadow-[0_20px_60px_-15px_rgba(37,99,235,0.5)]">
          {/* Декор */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Готовы изменить правила игры?
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                Присоединяйтесь к тысячам успешных проектов, которые уже выбрали Vesta для своего роста.
              </p>
              <Link to="/pricing" className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all active:scale-95 shadow-xl">
                Посмотреть тарифы <ChevronRight size={20} />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-8 text-center md:text-left">
              <div>
                <div className="text-5xl font-black text-white mb-2">10k+</div>
                <div className="text-blue-200 font-medium">Активных юзеров</div>
              </div>
              <div>
                <div className="text-5xl font-black text-white mb-2">99%</div>
                <div className="text-blue-200 font-medium">Удовлетворенность</div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;