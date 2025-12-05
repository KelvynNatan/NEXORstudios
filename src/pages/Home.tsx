import React from 'react';
import { Hero } from '../components/Hero';

export const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* About Section */}
      <section className="py-32 bg-nexor-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-nexor-purple/5 to-transparent pointer-events-none"></div>
        
        {/* Partículas de fundo na seção About */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) =>
          <div
            key={i}
            className={`absolute w-1 h-1 rounded-full ${
            i % 2 === 0 ? 'bg-nexor-green/20' : 'bg-nexor-purple/20'} animate-particle-float`
            }
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`
            }} />

          )}
        </div>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-4 block">Sobre Nós</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Criadores de Mundos</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Somos um estúdio apaixonado por criar experiências únicas no Roblox. Desde jogos de aventura épicos até simuladores imersivos, 
              nossa missão é levar diversão e inovação para milhões de jogadores ao redor do mundo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-5xl font-bold text-nexor-purple mb-2">0+</div>
              <div className="text-gray-400 uppercase text-sm tracking-wider">Jogadores Ativos</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-nexor-green mb-2">0+</div>
              <div className="text-gray-400 uppercase text-sm tracking-wider">Jogos Publicados</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-nexor-purple mb-2">0+</div>
              <div className="text-gray-400 uppercase text-sm tracking-wider">Comunidade Discord</div>
            </div>
          </div>
        </div>
      </section>
    </div>);

};