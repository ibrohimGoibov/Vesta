import React from 'react'
import { NavLink, Link, Outlet } from 'react-router-dom'
import { Home, Info, LogIn, Rocket, Github, DollarSign, Mail, ShoppingCart, MapPin, Phone } from 'lucide-react'
import '../App.css'
import img from '../assets/unnamed-removebg-preview.png'
import { ThemeProvider as NextThemesProvider } from "next-themes"
const Layout = () => {
  const navLinkClasses = ({ isActive }) => 
    `flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-300 font-medium text-sm
    ${isActive 
      ? 'text-blue-400' 
      : 'text-slate-300 hover:text-white'}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white font-sans antialiased selection:bg-blue-600/30 selection:text-white">
      
    
    
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/50">
        <nav className="max-w-[1500px] m-auto flex items-center justify-between p-4 px-6 gap-6">
          
        
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <img src={img} alt="Vesta Logo" className="w-[200px] transition-transform group-hover:scale-105" />
          </Link>

        
          <div className="hidden lg:flex items-center gap-2 bg-slate-900/50 p-1.5 rounded-xl border border-slate-800/60 shadow-inner">
            <NavLink to="/" className={navLinkClasses}>
              <Home size={16} />
              Home
            </NavLink>
            
            <NavLink to="/pricing" className={navLinkClasses}>
              <DollarSign size={16} />
              Pricing
            </NavLink>
            <NavLink to="/about" className={navLinkClasses}>
              <Info size={16} />
              About
            </NavLink>
            
            <NavLink to="/contact" className={navLinkClasses}>
              <Mail size={16} />
              Contact
            </NavLink>
          </div>

        
          <div className="flex items-center gap-3">
            
            <Link 
              to="/login" 
              className="hidden sm:flex items-center gap-2 text-slate-400 hover:text-white px-4 py-2 transition"
            >
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>

            
            <Link 
              to="/order" 
              className="flex items-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full font-bold transition active:scale-95 shadow-lg shadow-blue-600/10 text-sm whitespace-nowrap"
            >
              <ShoppingCart size={18} />
              Order Now
            </Link>
          </div>
        </nav>
      </header>

    
      <main className="flex-grow max-w-[1500px] w-full m-auto p-6 py-12">
        <Outlet />
      </main>

    
      <footer className="bg-slate-900 border-t border-slate-800 mt-auto selection:bg-blue-800">
        <div className="max-w-[1500px] m-auto p-6 px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
        
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
                <Rocket className="text-blue-500" size={24} />
                <span className="text-xl font-bold tracking-tight">Project Vesta</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Инновационная платформа для мониторинга и анализа данных. Быстро, надежно и красиво — специально для твоего MacBook M4.
            </p>
          </div>

        
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white mb-2">Platform</h4>
            <Link to="/" className="text-slate-400 hover:text-blue-400 text-sm transition">Home Page</Link>
            <Link to="/about" className="text-slate-400 hover:text-blue-400 text-sm transition">About Us</Link>
            <Link to="/pricing" className="text-slate-400 hover:text-blue-400 text-sm transition">Pricing & Plans</Link>
            <Link to="/login" className="text-slate-400 hover:text-blue-400 text-sm transition">Account Access</Link>
          </div>

        
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-white mb-2">Support & Buy</h4>
            <Link to="/contact" className="text-slate-400 hover:text-blue-400 text-sm transition flex items-center gap-2">
              <Mail size={14}/> Contact Support
            </Link>
             <Link to="/order" className="text-slate-400 hover:text-blue-400 text-sm transition flex items-center gap-2">
              <ShoppingCart size={14}/> Request a Demo
            </Link>
            <Link to="/pricing" className="text-slate-400 hover:text-blue-400 text-sm transition">Get a Custom Quote</Link>
          </div>

        
          <div className="flex flex-col gap-3 lg:items-end">
            <h4 className="font-semibold text-white mb-2 lg:items-end">Connect</h4>
            <a 
                href="https://github.com/yourusername/vesta" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2.5 text-slate-400 hover:text-white transition text-sm bg-slate-800 p-2.5 rounded-lg border border-slate-700 max-w-fit"
            >
                <Github size={18} />
                Vesta Repo
            </a>
            <div className="flex flex-col gap-2 mt-4 lg:items-end">
                 <div className="flex items-center gap-2 text-slate-500 text-xs">
                     <MapPin size={12}/>г. Душанбе, Таджикистан
                 </div>
                  <div className="flex items-center gap-2 text-slate-500 text-xs">
                     <Phone size={12}/>+992 00 000 00 00
                 </div>
                  <span className="text-xs text-slate-600 mt-2">v1.0.0 Alpha</span>
            </div>
          </div>

        </div>

    
        <div className="border-t border-slate-800/50 bg-slate-950/50">
          <div className="max-w-[1500px] m-auto px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-slate-600">
            <span>
              &copy; {new Date().getFullYear()} Vesta tj. All rights reserved. Команда из Душанбе.
            </span>
             <span className="text-slate-700">На чипе M4 всё летает!</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout