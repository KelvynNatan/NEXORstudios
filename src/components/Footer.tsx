import React from 'react';
import {Mail, MapPin, Phone} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-nexor-dark pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="/img/nexor sem fundo.png" 
                alt="Nexor Studios" 
                className="h-8 w-auto"
              />
              <span className="text-white font-bold text-xl tracking-wider">NEXOR</span>
            </div>
            <p className="text-gray-400 max-w-md mb-8">
              Somos um estúdio de desenvolvimento de jogos no Roblox, criando experiências épicas 
              que conectam jogadores do mundo inteiro.
            </p>
            <div className="flex gap-4">
              {/* Social Icons com animações de hover */}
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-nexor-purple transition-all cursor-pointer hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:-translate-y-1">
                <span className="font-bold">In</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-nexor-purple transition-all cursor-pointer hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:-translate-y-1">
                <span className="font-bold">Tw</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-nexor-purple transition-all cursor-pointer hover:scale-110 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] hover:-translate-y-1">
                <span className="font-bold">Ig</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Navegação</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-nexor-green transition-all hover:translate-x-1 inline-block">Início</Link></li>
              <li><Link to="/games" className="text-gray-400 hover:text-nexor-green transition-all hover:translate-x-1 inline-block">Jogos</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-nexor-green transition-all hover:translate-x-1 inline-block">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-nexor-purple shrink-0" />
                <span>hello@nexorstudios.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-nexor-purple shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-nexor-purple shrink-0" />
                <span>123 Innovation Dr, Tech City, TC 90210</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© 2024 Nexor Studios. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-all hover:translate-y-[-2px] inline-block">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-all hover:translate-y-[-2px] inline-block">Termos de Serviço</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
