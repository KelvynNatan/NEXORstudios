import React from 'react';
import {Mail, MessageSquare, Users, Sparkles} from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="py-20 bg-gradient-to-b from-nexor-purple/10 to-nexor-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="text-nexor-green font-bold tracking-widest uppercase text-sm mb-4 block">Contato</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Vamos Conversar</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tem alguma dúvida, sugestão ou quer fazer parceria? Entre em contato conosco através do Discord ou email.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-24 bg-nexor-bg">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {/* Discord Card */}
            <div className="group relative bg-gradient-to-br from-nexor-purple/10 to-transparent border border-nexor-purple/20 rounded-3xl p-10 hover:border-nexor-purple/50 transition-all duration-300 overflow-hidden hover:scale-105 hover:shadow-[0_0_50px_rgba(124,58,237,0.3)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-nexor-purple/5 rounded-full blur-3xl group-hover:bg-nexor-purple/10 transition-all group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-nexor-purple/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-8 h-8 text-nexor-purple" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Discord Ticket</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Abra um ticket no nosso servidor Discord para suporte direto da equipe. Resposta em até 24h!
                </p>
                <a 
                  href="#"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-nexor-purple hover:bg-purple-700 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] hover:gap-3"
                >
                  <a href="https://discord.gg/fNJfx9yx9w">Abrir Ticket</a>
                  <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="group relative bg-gradient-to-br from-nexor-green/10 to-transparent border border-nexor-green/20 rounded-3xl p-10 hover:border-nexor-green/50 transition-all duration-300 overflow-hidden hover:scale-105 hover:shadow-[0_0_50px_rgba(74,222,128,0.3)]">
              <div className="absolute top-0 right-0 w-64 h-64 bg-nexor-green/5 rounded-full blur-3xl group-hover:bg-nexor-green/10 transition-all group-hover:scale-150"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-nexor-green/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-8 h-8 text-nexor-green" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">Email</h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Prefere email? Envie sua mensagem e retornaremos o mais rápido possível.
                </p>
                <a 
                  href="mailto:contato@nexorstudios.com"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-nexor-green hover:bg-green-500 text-nexor-bg font-bold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_40px_rgba(74,222,128,0.6)] hover:gap-3"
                >
                  Enviar Email
                  <Mail className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Discord Community Section */}
          <div className="relative bg-gradient-to-r from-nexor-purple/20 via-nexor-green/10 to-nexor-purple/20 border border-white/10 rounded-3xl p-12 overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-nexor-purple/30 rounded-3xl flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Junte-se à Nossa Comunidade
              </h2>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed">
                Mais de <span className="text-nexor-green font-bold">50.000 jogadores</span> já fazem parte do nosso Discord! 
                Participe de eventos exclusivos, acesso antecipado a novos jogos, torneios semanais e muito mais.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
                <div className="flex items-center gap-2 text-gray-300">
                  <Sparkles className="w-5 h-5 text-nexor-purple" />
                  <span>Eventos Semanais</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Sparkles className="w-5 h-5 text-nexor-green" />
                  <span>Acesso Antecipado</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Sparkles className="w-5 h-5 text-nexor-purple" />
                  <span>Prêmios & Torneios</span>
                </div>
              </div>
              
              <a 
                href="#"
                className="inline-flex items-center gap-3 px-12 py-5 bg-white text-nexor-bg font-bold text-lg rounded-full hover:bg-nexor-green transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(74,222,128,0.5)] hover:gap-4"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
                <a href="https://discord.gg/fNJfx9yx9w">Entrar no Discord</a>
              </a> 
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gradient-to-b from-nexor-bg to-nexor-purple/5">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Perguntas Frequentes</h2>
          <p className="text-gray-400 text-center mb-16">Tire suas dúvidas rapidamente</p>
          
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-nexor-purple/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]">
              <h3 className="text-xl font-bold text-white mb-3">Como posso reportar um bug?</h3>
              <p className="text-gray-400">Abra um ticket no Discord na categoria "Bugs & Suporte" ou envie um email detalhando o problema.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-nexor-purple/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]">
              <h3 className="text-xl font-bold text-white mb-3">Vocês aceitam sugestões de jogos?</h3>
              <p className="text-gray-400">Sim! Temos um canal específico no Discord para sugestões. Adoramos ouvir a comunidade!</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-nexor-purple/50 transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)]">
              <h3 className="text-xl font-bold text-white mb-3">Como posso fazer parceria?</h3>
              <p className="text-gray-400">Envie um email para contato@nexorstudios.com com detalhes da sua proposta de parceria.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
