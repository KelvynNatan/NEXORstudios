import React, { useEffect, useRef, useState } from 'react';
import { Services } from '../components/Services';
import {ArrowRight, Users, Star, Clock, X} from 'lucide-react';

const GameCard = ({ 
  image, 
  title, 
  category, 
  players, 
  rating, 
  lastUpdate,
  index,
  onClick,
}: { 
  image: string;
  title: string;
  category: string;
  players: string;
  rating: number;
  lastUpdate: string;
  index: number;
  onClick?: () => void;
}) => {
  // Estado para controlar se o card está visível (scroll reveal)
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);
  
  // Efeito de scroll reveal - card aparece quando entra na viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
  <button 
    ref={cardRef}
    type="button"
    onClick={onClick}
    className={`group relative block rounded-2xl overflow-hidden bg-nexor-bg border border-white/5 hover:border-nexor-purple/50 transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(124,58,237,0.3)] ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    }`}
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    <div className="aspect-video relative overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-nexor-bg via-nexor-bg/50 to-transparent group-hover:via-nexor-bg/30 transition-all duration-300"></div>
      {/* Brilho que segue o mouse */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-nexor-purple/20 via-transparent to-nexor-green/20"></div>
    </div>
    
    <div className="p-6">
      <span className="text-nexor-green text-xs font-bold tracking-widest uppercase mb-2 block">{category}</span>
      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-nexor-purple transition-colors">{title}</h3>
      
      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span>{players}</span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-400" />
          <span>{rating}/5</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>{lastUpdate}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 text-nexor-purple font-bold text-sm uppercase tracking-wider group-hover:gap-3 transition-all group-hover:text-nexor-green">
        Jogar Agora <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </button>
  );
};

export const Games = () => {
  // Estado para controlar qual jogo está selecionado para lightbox
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  // Estado para controlar categoria de filtro ativa
  const [activeFilter, setActiveFilter] = useState<string>('Todos');
  
  const games = [
    {
      title: "Neon Horizon",
      category: "Aventura Futurista",
      image: "/img/robloximages.png",
      players: "125K",
      rating: 4.8,
      lastUpdate: "2 dias atrás",
      link: "#"
    },
    {
      title: "Cyber Core",
      category: "Shooter Competitivo",
      image: "/img/robloximages.png",
      players: "89K",
      rating: 4.9,
      lastUpdate: "1 semana atrás",
      link: "#"
    },
    {
      title: "Flux System",
      category: "Simulador de Estratégia",
      image: "/img/robloximages.png",
      players: "210K",
      rating: 4.7,
      lastUpdate: "3 dias atrás",
      link: "#"
    },
    {
      title: "Quantum Leap",
      category: "Parkour & Corrida",
      image: "/img/robloximages.png",
      players: "156K",
      rating: 4.6,
      lastUpdate: "5 dias atrás",
      link: "#"
    },
    {
      title: "Shadow Realm",
      category: "RPG de Ação",
      image: "/img/robloximages.png",
      players: "432K",
      rating: 4.9,
      lastUpdate: "Hoje",
      link: "#"
    },
    {
      title: "Pixel Empire",
      category: "Simulador de Gestão",
      image: "/img/robloximages.png",
      players: "78K",
      rating: 4.5,
      lastUpdate: "1 semana atrás",
      link: "#",
      // Screenshots adicionais para galeria
      screenshots: [
        "/img/robloximages.png",
        "/img/robloximages.png",
        "/img/robloximages.png"
      ]
    }
  ];
  
  // Lista de categorias únicas para filtros
  const categories = ['Todos', ...Array.from(new Set(games.map(g => g.category)))];
  
  // Filtrar jogos baseado na categoria selecionada
  const filteredGames = activeFilter === 'Todos' 
    ? games 
    : games.filter(g => g.category === activeFilter);

  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-b from-nexor-purple/10 to-nexor-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-4 block">Nossos Jogos</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Explore Mundos Incríveis</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Descubra nossa coleção de jogos no Roblox. De aventuras épicas a simuladores realistas, temos algo para todos os jogadores.
          </p>
        </div>
      </section>

      {/* Game Types */}
      <Services />

      {/* All Games Grid */}
      <section className="py-24 bg-nexor-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Todos os Jogos</h2>
            <p className="text-gray-400 text-lg">Atualizados constantemente com novos conteúdos e eventos</p>
          </div>

          {/* Filtros de Categoria */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-nexor-purple to-nexor-green text-white shadow-lg shadow-nexor-purple/50 scale-105'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredGames.map((game, index) => (
              <GameCard
                key={index}
                {...game}
                index={index}
                onClick={() => setSelectedGame(index)}
              />
            ))}
          </div>
          
          {/* Lightbox Modal para Screenshots */}
          {selectedGame !== null && (
            <div 
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-in"
              onClick={() => setSelectedGame(null)}
            >
              <div 
                className="relative max-w-6xl w-full bg-nexor-dark rounded-2xl overflow-hidden border border-white/10 animate-scale-in"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Botão de Fechar */}
                <button
                  onClick={() => setSelectedGame(null)}
                  className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all hover:scale-110 hover:rotate-90"
                  aria-label="Fechar"
                >
                  <X className="w-6 h-6" />
                </button>
                
                {/* Conteúdo do Modal */}
                <div className="p-8">
                  <div className="mb-6">
                    <span className="text-nexor-green text-xs font-bold tracking-widest uppercase mb-2 block">
                      {games[selectedGame].category}
                    </span>
                    <h2 className="text-4xl font-bold text-white mb-4">{games[selectedGame].title}</h2>
                    <div className="flex items-center gap-6 text-gray-400">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5" />
                        <span>{games[selectedGame].players} jogadores</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-400" />
                        <span>{games[selectedGame].rating}/5</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        <span>{games[selectedGame].lastUpdate}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Grid de Screenshots */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Screenshot Principal (maior) */}
                    <div className="md:col-span-2 aspect-video rounded-xl overflow-hidden border border-white/10">
                      <img 
                        src={games[selectedGame].image} 
                        alt={`${games[selectedGame].title} - Principal`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    
                    {/* Screenshots Secundários */}
                    {games[selectedGame].screenshots?.map((screenshot, idx) => (
                      <div key={idx} className="aspect-video rounded-xl overflow-hidden border border-white/10">
                        <img 
                          src={screenshot} 
                          alt={`${games[selectedGame].title} - Screenshot ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                  
                  {/* Botão de Ação */}
                  <a
                    href={games[selectedGame].link}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-nexor-purple to-nexor-green rounded-full text-white font-bold uppercase tracking-wider hover:scale-105 hover:shadow-lg hover:shadow-nexor-purple/50 transition-all"
                  >
                    Jogar Agora <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
