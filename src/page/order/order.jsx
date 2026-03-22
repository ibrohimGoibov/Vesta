import React, { useState } from 'react';
import { CreditCard, ShieldCheck, CheckCircle2, ShoppingCart, ArrowRight, Lock } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';

const Order = () => {
  // Получаем выбранный тариф из URL (например, /order?plan=pro)
  const [searchParams] = useSearchParams();
  const planParam = searchParams.get('plan') || 'pro';
  
  const [selectedPlan, setSelectedPlan] = useState(planParam);

  return (
    <div className="bg-slate-950 min-h-screen text-white pt-12 pb-24 px-4 font-sans selection:bg-blue-600/30">
      <div className="max-w-[1200px] m-auto">
        
        {/* ================= ЗАГОЛОВОК ================= */}
        <div className="mb-12">
          <Link to="/pricing" className="text-slate-500 hover:text-blue-400 text-sm font-medium transition-colors mb-4 inline-block">
            ← Вернуться к тарифам
          </Link>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase flex items-center gap-4">
            <ShoppingCart className="text-blue-500" size={40} />
            Оформление заказа
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ================= ЛЕВАЯ КОЛОНКА: ФОРМА (8 колонок) ================= */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            
            {/* Блок 1: Контактные данные */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-wider flex items-center gap-2">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                Контактные данные
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">Имя</label>
                  <input type="text" placeholder="Иван" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                </div>
                <div>
                  <label className="block text-slate-400 text-sm font-medium mb-2">Фамилия</label>
                  <input type="text" placeholder="Иванов" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-slate-400 text-sm font-medium mb-2">Рабочий Email</label>
                  <input type="email" placeholder="ivan@company.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-slate-400 text-sm font-medium mb-2">Название компании</label>
                  <input type="text" placeholder="Acme Corp" className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" />
                </div>
              </div>
            </div>

            {/* Блок 2: Оплата */}
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Оплата
                </h3>
                <div className="flex gap-2 opacity-50">
                  {/* Иконки платежных систем (заглушки) */}
                  <div className="w-10 h-6 bg-slate-800 rounded"></div>
                  <div className="w-10 h-6 bg-slate-800 rounded"></div>
                </div>
              </div>
              
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <CreditCard size={100} />
                </div>
                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 text-sm font-medium mb-2">Номер карты</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                        <CreditCard size={18} />
                      </div>
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3.5 pl-10 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-all font-mono" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm font-medium mb-2">Срок действия</label>
                    <input type="text" placeholder="ММ/ГГ" className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-all font-mono" />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-sm font-medium mb-2">CVC</label>
                    <input type="text" placeholder="123" className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3.5 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-all font-mono" />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ================= ПРАВАЯ КОЛОНКА: ИТОГ (5 колонок) ================= */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sticky top-24 shadow-[0_0_40px_rgba(37,99,235,0.05)]">
              <h3 className="text-xl font-bold mb-6 text-white uppercase tracking-wider">Ваш заказ</h3>
              
              {/* Переключатель тарифа прямо в корзине */}
              <div className="flex flex-col gap-3 mb-8">
                <label className={`cursor-pointer border ${selectedPlan === 'start' ? 'border-blue-500 bg-blue-600/10' : 'border-slate-800 bg-slate-950'} rounded-xl p-4 flex items-center justify-between transition-all hover:border-blue-500/50`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="plan" checked={selectedPlan === 'start'} onChange={() => setSelectedPlan('start')} className="w-4 h-4 text-blue-600 bg-slate-900 border-slate-700 focus:ring-blue-600 focus:ring-offset-slate-900" />
                    <span className="font-bold">Тариф «Старт»</span>
                  </div>
                  <span className="font-medium text-slate-300">$49/мес</span>
                </label>
                
                <label className={`cursor-pointer border ${selectedPlan === 'pro' ? 'border-blue-500 bg-blue-600/10' : 'border-slate-800 bg-slate-950'} rounded-xl p-4 flex items-center justify-between transition-all hover:border-blue-500/50`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="plan" checked={selectedPlan === 'pro'} onChange={() => setSelectedPlan('pro')} className="w-4 h-4 text-blue-600 bg-slate-900 border-slate-700 focus:ring-blue-600 focus:ring-offset-slate-900" />
                    <div>
                      <span className="font-bold flex items-center gap-2">Тариф «Профи» <span className="bg-blue-600 text-white text-[10px] px-2 py-0.5 rounded uppercase font-black">Хит</span></span>
                    </div>
                  </div>
                  <span className="font-medium text-slate-300">$199/мес</span>
                </label>
              </div>

              {/* Расчет стоимости */}
              <div className="border-t border-slate-800 pt-6 mb-6 space-y-4 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Подытог</span>
                  <span>{selectedPlan === 'pro' ? '$199.00' : '$49.00'}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Налоги (НДС)</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-white text-xl font-black pt-4 border-t border-slate-800 mt-4">
                  <span>К оплате</span>
                  <span className="text-blue-400">{selectedPlan === 'pro' ? '$199.00' : '$49.00'}</span>
                </div>
              </div>

              {/* Кнопка оплаты */}
              <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-600/20 text-lg mb-6">
                Оплатить подписку <ArrowRight size={20} />
              </button>

              {/* Гарантии */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex items-start gap-3">
                <Lock className="text-green-500 shrink-0 mt-0.5" size={20} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Ваши платежные данные надежно зашифрованы. Мы не храним номера кредитных карт на наших серверах. Отмена подписки возможна в любой момент.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Order;