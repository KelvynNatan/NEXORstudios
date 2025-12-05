import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
  { name: 'Início', href: '/' },
  { name: 'Jogos', href: '/games' },
  { name: 'Contato', href: '/contact' }];


  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-nexor-bg/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`
      }>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/img/nexor sem fundo.png"
            alt="Nexor Studios"
            className="h-10 w-auto" />

          <span className="text-white font-bold text-xl tracking-wider hidden sm:block">NEXOR</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
          <Link
            key={link.name}
            to={link.href}
            className="text-gray-300 hover:text-nexor-green transition-colors text-sm font-medium uppercase tracking-widest">

              {link.name}
            </Link>
          )}
          <Link
            to="/contact"
            className="px-6 py-2 bg-nexor-purple hover:bg-purple-700 text-white text-sm font-bold rounded-full transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]">

            FALE CONOSCO
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 right-0 bg-nexor-bg border-b border-white/10 p-6 flex flex-col gap-4">
          {navLinks.map((link) =>
        <Link
          key={link.name}
          to={link.href}
          className="text-white text-lg font-medium"
          onClick={() => setIsMobileMenuOpen(false)}>

              {link.name}
            </Link>
        )}
          <Link
          to="/contact"
          className="px-6 py-3 bg-nexor-purple text-white text-center font-bold rounded-lg"
          onClick={() => setIsMobileMenuOpen(false)}>

            FALE CONOSCO
          </Link>
        </div>
      }
    </nav>);

};
