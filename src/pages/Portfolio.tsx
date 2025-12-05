import React, { useState } from 'react';
import {Github, Linkedin, Twitter} from 'lucide-react';

const TeamMember = ({ 
  name, 
  role, 
  image, 
  bio,
  social 
}: { 
  name: string;
  role: string;
  image: string;
  bio: string;
  social: { github?: string; linkedin?: string; twitter?: string };
}) => {
  // Estado para controlar a posição do mouse para efeito 3D
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  
  // Função para calcular inclinação 3D baseada no mouse
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    setTilt({
      x: (y - 0.5) * 10, // Rotação no eixo X
      y: (x - 0.5) * -10  // Rotação no eixo Y
    });
  };
  
  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };
  
  return (
  <div 
    className="group"
    onMouseMove={handleMouseMove}
    onMouseLeave={handleMouseLeave}
    style={{
      transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      transition: 'transform 0.3s ease-out'
    }}
  >
    <div className="relative overflow-hidden rounded-2xl aspect-square mb-6 shadow-lg group-hover:shadow-[0_0_40px_rgba(124,58,237,0.4)] transition-shadow duration-300">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110 group-hover:brightness-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-nexor-bg via-nexor-purple/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
      {/* Overlay com brilho animado */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-nexor-purple/30 via-transparent to-nexor-green/30 animate-pulse"></div>
      </div>
      
      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
        <p className="text-nexor-green text-sm font-bold uppercase tracking-wider">{role}</p>
      </div>
    </div>
    
    <p className="text-gray-400 text-sm leading-relaxed mb-4">{bio}</p>
    
    <div className="flex gap-3">
      {social.github && (
        <a href={social.github} className="w-10 h-10 rounded-full bg-white/5 hover:bg-nexor-purple flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]">
          <Github className="w-5 h-5 text-white" />
        </a>
      )}
      {social.linkedin && (
        <a href={social.linkedin} className="w-10 h-10 rounded-full bg-white/5 hover:bg-nexor-purple flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]">
          <Linkedin className="w-5 h-5 text-white" />
        </a>
      )}
      {social.twitter && (
        <a href={social.twitter} className="w-10 h-10 rounded-full bg-white/5 hover:bg-nexor-purple flex items-center justify-center transition-all hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]">
          <Twitter className="w-5 h-5 text-white" />
        </a>
      )}
    </div>
  </div>
  );
};

export const Portfolio = () => {
  const team = [
    {
      name: "Alex Silva",
      role: "Fundador & Lead Developer",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Desenvolvedor com 8 anos de experiência em Roblox. Especialista em Lua e design de gameplay.",
      social: {
        github: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Marina Costa",
      role: "Game Designer",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Designer criativa focada em experiências imersivas e balanceamento de jogos.",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Pedro Oliveira",
      role: "3D Artist & Animator",
      image: "https://images.pexels.com/photos/2726111/pexels-photo-2726111.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Artista 3D especializado em ambientes low-poly e animações fluidas para Roblox.",
      social: {
        github: "#",
        twitter: "#"
      }
    },
    {
      name: "Julia Santos",
      role: "Community Manager",
      image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Gerencia nossa comunidade Discord e organiza eventos semanais com os jogadores.",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Bruno Mendes",
      role: "Backend Developer",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Especialista em sistemas de servidor, datastores e APIs para jogos multiplayer.",
      social: {
        github: "#",
        linkedin: "#"
      }
    },
    {
      name: "Carla Ferreira",
      role: "UX/UI Designer",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Design de interfaces intuitivas e acessíveis para jogadores de todas as idades.",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    }
  ];

  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-b from-nexor-green/10 to-nexor-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-4 block">Nossa Equipe</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Conheça os Criadores</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Somos uma equipe apaixonada de desenvolvedores, designers e criativos dedicados a criar os melhores jogos do Roblox.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-nexor-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <TeamMember key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-24 bg-gradient-to-b from-nexor-bg to-nexor-purple/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Quer Fazer Parte?</h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Estamos sempre procurando talentos apaixonados para se juntar à nossa equipe. 
            Se você ama criar jogos incríveis, entre em contato!
          </p>
          <a 
            href="/contact"
            className="inline-block px-10 py-5 bg-nexor-green text-nexor-bg font-bold text-lg rounded-full hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(74,222,128,0.3)]"
          >
            Entre em Contato
          </a>
        </div>
      </section>
    </div>
  );
};
