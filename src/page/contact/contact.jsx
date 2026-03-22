import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-slate-950 min-h-screen text-white pt-16 pb-24 px-4 font-sans selection:bg-blue-600/30">
      <div className="max-w-[1200px] m-auto">
        
        {/* Заголовок */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 uppercase">
            Останемся на связи
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl m-auto">
            Готовы обсудить детали? Заполни форму или используй контакты ниже.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Контактная информация */}
          <div className="flex flex-col gap-8">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-xl">
              <h3 className="text-2xl font-bold mb-8 text-white uppercase tracking-wider">Наши контакты</h3>
              
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="bg-blue-600/10 p-4 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mb-1">Офис</p>
                    <p className="text-lg font-bold text-slate-200">г. Душанбе, Таджикистан</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-blue-600/10 p-4 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Phone size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mb-1">Телефон</p>
                    <p className="text-lg font-bold text-slate-200">+992 00 000 00 00</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-blue-600/10 p-4 rounded-2xl text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Mail size={28} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-medium uppercase tracking-widest mb-1">Email</p>
                    <p className="text-lg font-bold text-slate-200">hello@vesta.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Форма */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-[0_0_40px_rgba(37,99,235,0.05)]">
            <h3 className="text-2xl font-bold mb-8 text-white flex items-center gap-3 uppercase tracking-wider">
              <MessageSquare size={28} className="text-blue-500" /> Написать нам
            </h3>
            
            <form className="flex flex-col gap-6">
              <div>
                <input 
                  type="text" 
                  placeholder="Твоё имя" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Рабочий Email" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
                />
              </div>
              <div>
                <textarea 
                  placeholder="Как мы можем помочь?" 
                  rows="5" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                ></textarea>
              </div>
              <button 
                type="button" 
                className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl flex justify-center items-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-600/20 text-lg"
              >
                <Send size={20} /> Отправить сообщение
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;