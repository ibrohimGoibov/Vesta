import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';

const Login = () => {
  return (
    // Убираем лишние отступы, чтобы карточка была ровно по центру экрана
    <div className="min-h-[80vh] flex items-center justify-center px-4 font-sans selection:bg-blue-600/30">
      
      {/* Фоновое свечение для красоты */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="w-full max-w-md relative z-10">
        
        {/* ================= ЗАГОЛОВОК ================= */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block mb-6 group">
            <span className="text-4xl font-black tracking-tighter text-white group-hover:scale-105 transition-transform block">
              Vesta<span className="text-blue-500">.</span>
            </span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">С возвращением</h1>
          <p className="text-slate-400">Войди в свою панель управления</p>
        </div>

        {/* ================= КАРТОЧКА ЛОГИНА ================= */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/50">
          <form className="flex flex-col gap-5">
            
            {/* Инпут Email */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                <Mail size={20} />
              </div>
              <input
                type="email"
                placeholder="name@company.com"
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Инпут Пароль */}
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-blue-500 transition-colors">
                <Lock size={20} />
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-950/50 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
              />
            </div>

            {/* Дополнительные опции */}
            <div className="flex items-center justify-between text-sm mt-1 mb-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5 rounded border border-slate-700 bg-slate-950 group-hover:border-blue-500 transition-colors">
                  <input type="checkbox" className="peer opacity-0 absolute inset-0 cursor-pointer" />
                  <svg className="w-3 h-3 text-blue-500 opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-slate-400 group-hover:text-slate-300 transition-colors">Запомнить меня</span>
              </label>
              <a href="#" className="text-blue-500 hover:text-blue-400 transition-colors font-medium">
                Забыл пароль?
              </a>
            </div>

            {/* Кнопка входа */}
            <button
              type="button"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl flex justify-center items-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-600/20 text-lg"
            >
              Войти в систему <ArrowRight size={20} />
            </button>
          </form>

          {/* Разделитель */}
          <div className="my-6 flex items-center gap-4 opacity-60">
            <div className="h-px bg-slate-700 flex-1"></div>
            <span className="text-slate-400 text-xs font-medium uppercase tracking-widest">или через</span>
            <div className="h-px bg-slate-700 flex-1"></div>
          </div>

          {/* Социальные сети (Кнопки) */}
          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-white py-3 rounded-xl transition-all text-sm font-medium">
              <Github size={18} /> GitHub
            </button>
            <button type="button" className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 hover:border-slate-700 text-white py-3 rounded-xl transition-all text-sm font-medium">
              {/* Иконка Google SVG */}
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
          </div>
        </div>

        {/* Ссылка на регистрацию */}
        <p className="text-center text-slate-400 mt-8 text-sm">
          Ещё нет аккаунта? <a href="#" className="text-blue-500 hover:text-blue-400 font-bold transition-colors">Создать аккаунт</a>
        </p>
      </div>
    </div>
  );
};

export default Login;