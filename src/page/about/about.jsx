import React from 'react';
import { Target, Users, Zap, ShieldCheck, ChevronRight, Globe, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="text-white pb-20">
      
      {/* 1. HERO СЕКЦИЯ (Главный экран) */}
      <section className="text-center pt-12 pb-20 px-4 max-w-[1000px] m-auto">
        <div className="bg-blue-600/10 text-blue-400 inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border border-blue-500/20">
          О ПРОЕКТЕ VESTA
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent">
          Мы создаем будущее <br className="hidden md:block" />
          <span className="text-blue-500">управления данными.</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl m-auto leading-relaxed">
          Project Vesta — это не просто инструмент. Это философия элегантного дизайна и бескомпромиссной скорости для твоего бизнеса.
        </p>
      </section>

      {/* 2. СЕКЦИЯ С ФОТО И ИСТОРИЕЙ */}
      <section className="max-w-[1200px] m-auto px-4 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            {/* Декоративный фон-свечение */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            {/* Главное фото */}
            <img 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop" 
              alt="Команда за работой" 
              className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full border border-slate-800"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold tracking-tight text-white">Наша миссия — упрощать сложное.</h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              Мы начали Project Vesta с одной простой идеей: современные системы перегружены лишними функциями. Мы решили создать чистый, быстрый и интуитивно понятный продукт.
            </p>
            <p className="text-slate-400 leading-relaxed text-lg mb-4">
              Сегодня Vesta помогает компаниям по всему миру автоматизировать процессы, экономить время и принимать решения на основе точных данных, а не догадок.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-800">
              <div>
                <h4 className="text-4xl font-extrabold text-white mb-2">99.9%</h4>
                <p className="text-slate-500 text-sm">Аптайм серверов</p>
              </div>
              <div>
                <h4 className="text-4xl font-extrabold text-blue-500 mb-2">24/7</h4>
                <p className="text-slate-500 text-sm">Глобальная поддержка</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. СЕКЦИЯ ЦЕННОСТЕЙ (Карточки) */}
      <section className="bg-slate-900 border-y border-slate-800 py-24 mb-32">
        <div className="max-w-[1200px] m-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Почему выбирают нас</h2>
            <p className="text-slate-400 max-w-xl m-auto">Наши принципы заложены в каждой строчке кода Project Vesta.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Карточка 1 */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition duration-300">
              <Zap className="text-yellow-400 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Сверхскорость</h3>
              <p className="text-slate-400 leading-relaxed">Мгновенный отклик интерфейса. Мы ценим твое время, поэтому оптимизировали каждый процесс.</p>
            </div>
            {/* Карточка 2 */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition duration-300">
              <ShieldCheck className="text-green-400 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Безопасность</h3>
              <p className="text-slate-400 leading-relaxed">Ваши данные под надежной защитой. Мы используем современные протоколы шифрования.</p>
            </div>
            {/* Карточка 3 */}
            <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition duration-300">
              <Globe className="text-blue-400 mb-6" size={40} />
              <h3 className="text-xl font-bold mb-3">Масштабируемость</h3>
              <p className="text-slate-400 leading-relaxed">Project Vesta растет вместе с вашим бизнесом. От одного пользователя до тысяч.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. СЕКЦИЯ КОМАНДЫ */}
      <section className="max-w-[1200px] m-auto px-4 mb-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">Люди за кодом</h2>
            <p className="text-slate-400 max-w-xl">Мы гордимся нашей командой. Это профессионалы, которые горят своим делом.</p>
          </div>
          <Link to="/contact" className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition">
            Присоединиться к команде <ChevronRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Участник 1 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-4 border border-slate-800">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop" alt="CEO" className="w-full h-[350px] object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <h4 className="text-xl font-bold text-white">Алексей Смирнов</h4>
            <p className="text-blue-500 text-sm font-medium mb-2">Founder & CEO</p>
          </div>
          {/* Участник 2 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-4 border border-slate-800">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" alt="CTO" className="w-full h-[350px] object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <h4 className="text-xl font-bold text-white">Елена Иванова</h4>
            <p className="text-blue-500 text-sm font-medium mb-2">Chief Technology Officer</p>
          </div>
          {/* Участник 3 */}
          <div className="group cursor-pointer">
            <div className="overflow-hidden rounded-2xl mb-4 border border-slate-800">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop" alt="Lead Designer" className="w-full h-[350px] object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <h4 className="text-xl font-bold text-white">Давид Марк</h4>
            <p className="text-blue-500 text-sm font-medium mb-2">Lead Product Designer</p>
          </div>
        </div>
      </section>

      {/* 5. CTA СЕКЦИЯ (Призыв к действию) */}
      <section className="max-w-[1000px] m-auto px-4 text-center">
        <div className="bg-gradient-to-br from-blue-900/40 to-slate-900 border border-blue-500/20 p-12 md:p-20 rounded-3xl relative overflow-hidden">
          <TrendingUp className="absolute -top-10 -right-10 text-blue-500/10" size={250} />
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6 relative z-10">Готов вывести бизнес на новый уровень?</h2>
          <p className="text-slate-300 mb-10 text-lg max-w-xl m-auto relative z-10">
            Оставь заявку на демо-доступ прямо сейчас. Мы покажем, как Vesta решит именно твои задачи.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/order" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95">
              Заказать демо
            </Link>
            <Link to="/contact" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-bold transition-all border border-slate-700">
              Связаться с нами
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;