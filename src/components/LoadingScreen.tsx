import React from 'react';

export const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-nexor-bg">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-nexor-purple/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-nexor-green/20 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/20 rounded-full blur-2xl animate-pulse"></div>
      </div>

      {/* Logo and Loading Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo with Animation */}
        <div className="relative">
          <img 
            src="/img/nexor sem fundo.png" 
            alt="Nexor Studios Logo" 
            className="w-32 h-32 object-contain animate-pulse"
          />
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-nexor-purple/20 blur-2xl animate-pulse"></div>
        </div>

        {/* Loading Text */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">NEXOR STUDIOS</h2>
          
          {/* Loading Bar */}
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-nexor-purple to-nexor-green animate-loading-bar"></div>
          </div>
          
          <p className="text-gray-400 text-sm mt-4 animate-pulse">Carregando experiências épicas...</p>
        </div>
      </div>
    </div>
  );
};
