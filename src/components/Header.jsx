import React from 'react'
import { useState } from 'react';
import { Droplets, Building } from 'lucide-react';
import Logo from '../assets/logotipo.jpg';
function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const clockTimer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img 
                src={Logo} 
                alt="" 
                className="w-23 h-23 border-2 rounded-full transition-transform duration-300 hover:scale-110" 
                />

              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                “City Lights”
              </h1>
              <p className="text-gray-300 text-sm">Administracion de Edificio inteligente</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="text-sm text-gray-300">Última actualización</div>
              <div className="text-blue-400 font-mono">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Header
