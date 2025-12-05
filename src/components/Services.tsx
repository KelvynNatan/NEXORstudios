import React from 'react';
import {Code, Palette, Box, Smartphone, ArrowUpRight} from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
  <div className="group p-8 rounded-2xl bg-nexor-card border border-white/5 hover:border-nexor-purple/50 transition-all duration-300 hover:-translate-y-2 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-nexor-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    
    <div className="relative z-10">
      <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-nexor-purple/20 transition-colors">
        <Icon className="w-6 h-6 text-nexor-green group-hover:text-white transition-colors" />
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-gray-400 leading-relaxed mb-6">{description}</p>
      
      <a href="#" className="inline-flex items-center gap-2 text-nexor-purple font-bold text-sm uppercase tracking-wider group-hover:text-white transition-colors">
        Saiba Mais <ArrowUpRight className="w-4 h-4" />
      </a>
    </div>
  </div>
);

export const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Jogos de Aventura",
      description: "Mundos épicos e imersivos com desafios emocionantes, missões únicas e narrativas envolventes."
    },
    {
      icon: Palette,
      title: "Jogos Competitivos",
      description: "Experiências multiplayer de alta intensidade com rankings, torneios e recompensas exclusivas."
    },
    {
      icon: Box,
      title: "Simuladores & RPG",
      description: "Simuladores criativos e RPGs profundos com sistemas de progressão, customização e economia."
    },
    {
      icon: Smartphone,
      title: "Jogos Casuais",
      description: "Experiências divertidas e acessíveis para jogadores de todas as idades e níveis de habilidade."
    }
  ];

  return (
    <section id="services" className="py-24 bg-nexor-bg relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-2 block">O Que Fazemos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Nossos Jogos</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};
