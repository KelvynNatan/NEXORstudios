// Importações principais do React e React Router
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoadingScreen } from './components/LoadingScreen';
import { Home } from './pages/Home';
import { Games } from './pages/Games';
import { Contact } from './pages/Contact';

// Componente para animar transições de página
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <div key={location.pathname} className="animate-fade-in">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

function App() {
  // Estado para controlar a tela de carregamento inicial
  const [isLoading, setIsLoading] = useState(true);
  // Estado para rastrear a posição do cursor para efeito de glow
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  // Estado para controlar visibilidade do cursor customizado
  const [cursorVisible, setCursorVisible] = useState(false);

  // Efeito para simular tempo de carregamento inicial (2.5 segundos)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  // Efeito para rastrear movimento do mouse e criar cursor customizado
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      setCursorVisible(true);
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <div className="bg-nexor-bg min-h-screen text-white font-sans selection:bg-nexor-purple selection:text-white relative">
        {/* Cursor customizado com efeito de glow que segue o mouse */}
        <div
          className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${
            cursorVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            left: `${cursorPosition.x}px`,
            top: `${cursorPosition.y}px`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {/* Círculo interno do cursor */}
          <div className="w-3 h-3 bg-nexor-purple rounded-full animate-pulse" />
          {/* Glow externo do cursor */}
          <div className="absolute inset-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 bg-nexor-purple/20 rounded-full blur-xl" />
        </div>

        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
