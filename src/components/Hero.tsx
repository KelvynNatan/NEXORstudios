import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Hero = () => {
  // Estado para controlar a posição do mouse para efeito parallax
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Efeito parallax baseado no movimento do mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calcula a posição do mouse em relação ao centro da tela
      const x = (e.clientX - window.innerWidth / 2) / 50;
      const y = (e.clientY - window.innerHeight / 2) / 50;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background with Particles - Com Parallax */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-nexor-bg">
          {/* Animated gradient orbs com efeito parallax */}
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-nexor-purple/30 rounded-full blur-3xl animate-float transition-transform duration-300 ease-out"
            style={{ transform: `translate(${mousePosition.x * 2}px, ${mousePosition.y * 2}px)` }}>
          </div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nexor-green/20 rounded-full blur-3xl animate-float-delayed transition-transform duration-300 ease-out"
            style={{ transform: `translate(${mousePosition.x * -1.5}px, ${mousePosition.y * -1.5}px)` }}>
          </div>
          <div
            className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/20 rounded-full blur-2xl animate-pulse transition-transform duration-300 ease-out"
            style={{ transform: `translate(${mousePosition.x * 3}px, ${mousePosition.y * 3}px)` }}>
          </div>
          
          {/* Animated grid */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(124, 58, 237, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(124, 58, 237, 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
              animation: 'grid-move 20s linear infinite'
            }}></div>
          </div>
          
          {/* Partículas flutuantes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) =>
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full ${
              i % 3 === 0 ? 'bg-nexor-purple/40' : i % 3 === 1 ? 'bg-nexor-green/30' : 'bg-white/20'} ${
              i % 2 === 0 ? 'animate-particle-float' : 'animate-particle-float-reverse'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`
              }} />

            )}
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-nexor-bg/80 via-nexor-bg/50 to-nexor-bg"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-nexor-green animate-pulse"></span>
          <span className="text-nexor-green text-xs font-bold tracking-widest uppercase">Jogos inovadores no Roblox</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight tracking-tight">
          CRIANDO <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexor-purple via-white to-nexor-green">
            EXPERIÊNCIAS ÉPICAS
          </span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Somos um estúdio de desenvolvimento de jogos no Roblox, criando experiências imersivas 
          e inovadoras que conectam jogadores do mundo inteiro.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            to="/games"
            className="group px-8 py-4 bg-white text-nexor-bg font-bold text-sm tracking-widest uppercase rounded-full hover:bg-gray-200 transition-all flex items-center gap-2 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105">
            Nossos Jogos
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            to="/contact"
            className="group px-8 py-4 border border-white/20 text-white font-bold text-sm tracking-widest uppercase rounded-full hover:bg-white/10 transition-all backdrop-blur-sm hover:border-nexor-purple hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] hover:scale-105">
            Entre em Contato
          </Link>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-nexor-bg to-transparent z-10"></div>
    </section>);

};
