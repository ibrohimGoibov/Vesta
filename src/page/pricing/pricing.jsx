import React, { useState } from 'react';
import { CheckCircle2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  // Состояние для переключателя (Ежемесячно / Ежегодно)
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="bg-slate-950 min-h-screen text-white pt-16 pb-24 px-4 font-sans selection:bg-blue-600/30">
      <div className="max-w-[1200px] m-auto">
        
        {/* ================= HEADER ================= */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 uppercase">
            Инвестируй в масштаб
          </h1>
          <p className="text-slate-400 text-lg md:text-xl">
            Прозрачные тарифы для бизнеса любого размера.
          </p>
        </div>

        {/* ================= ПЕРЕКЛЮЧАТЕЛЬ ================= */}
        <div className="flex justify-center mb-16">
          <div className="bg-slate-900/80 backdrop-blur-sm p-1.5 rounded-full inline-flex border border-slate-800 shadow-inner">
            <button 
              onClick={() => setIsAnnual(false)} 
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${!isAnnual ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Ежемесячно
            </button>
            <button 
              onClick={() => setIsAnnual(true)} 
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${isAnnual ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Ежегодно
              <span className={`text-xs px-2 py-0.5 rounded-full ${isAnnual ? 'bg-white/20 text-white' : 'bg-green-500/20 text-green-400'}`}>
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* ================= КАРТОЧКИ ТАРИФОВ ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-24">
          
          {/* ТАРИФ: СТАРТ */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-slate-200 uppercase tracking-wider">Старт</h3>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold">${isAnnual ? '39' : '49'}</span>
              <span className="text-slate-500 font-medium">/ мес</span>
            </div>
            <Link to="/order?plan=start" className="block w-full text-center bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-xl font-bold transition-all mb-8 border border-slate-700">
              Выбрать Старт
            </Link>
            <ul className="space-y-4">
              {['Базовый мониторинг', '1 Рабочее место', '10 ГБ Хранилища'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-slate-500" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ТАРИФ: ПРОФИ (ХИТ) - Выделенная карточка */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-blue-600 rounded-3xl p-10 relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(37,99,235,0.15)] z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase shadow-lg flex items-center gap-1">
              <Zap size={14} fill="currentColor" /> Хит продаж
            </div>
            
            <h3 className="text-2xl font-black mb-6 text-white uppercase tracking-wider flex items-center gap-2">
              ⚡ Профи
            </h3>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                ${isAnnual ? '159' : '199'}
              </span>
              <span className="text-slate-400 font-medium">/ мес</span>
            </div>
            <Link to="/order?plan=pro" className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white px-6 py-4 rounded-xl font-bold transition-all mb-8 shadow-lg shadow-blue-600/20 active:scale-95 text-lg">
              Начать Бесплатно
            </Link>
            <ul className="space-y-4">
              {['Все из Старта', 'Безлимит проектов', 'Приоритет 24/7', 'Полная аналитика'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 size={18} className="text-blue-500" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ТАРИФ: БИЗНЕС */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-slate-200 uppercase tracking-wider">Бизнес</h3>
            <div className="mb-8 flex items-baseline gap-2">
              <span className="text-4xl font-extrabold leading-tight">Индивидуально</span>
            </div>
            <Link to="/contact" className="block w-full text-center bg-slate-800 hover:bg-slate-700 text-white px-6 py-4 rounded-xl font-bold transition-all mb-8 border border-slate-700">
              Обсудить детали
            </Link>
            <ul className="space-y-4">
              {['Выделенные серверы', 'SLA 99.9%', 'Личный менеджер', 'Enterprise защита'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-slate-500" /> {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ================= SOCIAL PROOF ================= */}
        <div className="border-t border-slate-800 pt-10 text-center">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-widest mb-8">Нам доверяют лидеры</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 text-slate-600 hover:text-slate-400 transition-colors duration-500">
            <span className="text-2xl font-black font-serif">Acme Corp</span>
            <span className="text-2xl font-black italic">TechWave</span>
            <span className="text-2xl font-bold uppercase tracking-widest">Nexus</span>
            <span className="text-2xl font-black tracking-tighter">GLOBAL</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Pricing;