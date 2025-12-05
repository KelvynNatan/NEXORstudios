import React from 'react';
import {ArrowRight} from 'lucide-react';

const ProjectCard = ({ image, title, category, link }: { image: string, title: string, category: string, link: string }) => (
  <a href={link} className="group relative block rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer">
    <img 
      src={image} 
      alt={title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-nexor-bg/90 via-nexor-bg/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>
    
    <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
      <span className="text-nexor-green text-xs font-bold tracking-widest uppercase mb-2 block">{category}</span>
      <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
      <div className="w-full h-px bg-white/20 mt-4 mb-4 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
      <span className="text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
        Ver Jogo <ArrowRight className="w-4 h-4" />
      </span>
    </div>
  </a>
);

export const Portfolio = () => {
  const projects = [
    {
      title: "Neon Horizon",
      category: "Aventura Futurista",
      image: "https://static.lumi.new/45/45347c817f6977297f0ce0bd797852ed.png",
      link: "#"
    },
    {
      title: "Cyber Core",
      category: "Shooter Competitivo",
      image: "https://static.lumi.new/f5/f5e39bff76c70b9f752d22587b7f826e.png",
      link: "#"
    },
    {
      title: "Flux System",
      category: "Simulador de Estratégia",
      image: "https://static.lumi.new/6e/6e2576ea97c40bf7924f9a95e7b4f80a.png",
      link: "#"
    },
    {
      title: "Quantum Leap",
      category: "Parkour & Corrida",
      image: "https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      link: "#"
    }
  ];

  return (
    <section id="work" className="py-24 bg-nexor-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-2 block">Portfólio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Jogos em Destaque</h2>
          </div>
          <a href="#" className="px-6 py-3 border border-white/10 rounded-full text-white text-sm font-bold uppercase tracking-wider hover:bg-white/5 transition-colors">
            Ver Todos os Jogos
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
