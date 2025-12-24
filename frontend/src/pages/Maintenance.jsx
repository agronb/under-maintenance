import React from 'react';

const Maintenance = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 relative overflow-hidden flex items-center justify-center">
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed"></div>
      <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl animate-float-slow"></div>
      
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      {/* Logo in Upper Left */}
      <div className="absolute top-8 left-8 z-20">
        <img 
          src="https://customer-assets.emergentagent.com/job_kesco-starter/artifacts/4ljo53dx_logo-color_4Ns2pLCrAB.svg" 
          alt="KESCO Logo" 
          className="h-16 w-auto drop-shadow-2xl animate-logo-glow"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4">
        {/* Glowing Container */}
        <div className="relative">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20 blur-3xl animate-pulse"></div>
          
          {/* Content */}
          <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-16 shadow-2xl">
            {/* Premium Text with Glow */}
            <div className="mb-8">
              <h1 className="text-8xl md:text-9xl font-bold text-white tracking-wider mb-4 animate-glow">
                PREMIUM
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-transparent via-blue-400 to-transparent mx-auto"></div>
            </div>
            
            {/* Under Maintenance Text */}
            <p className="text-2xl md:text-3xl text-white/90 font-light tracking-wide">
              Under Maintenance
            </p>
            
            {/* Animated Dots */}
            <div className="flex justify-center gap-2 mt-8">
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce-delayed"></div>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce-more-delayed"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/40 rounded-full animate-float-particle"></div>
        <div className="absolute top-3/4 left-2/3 w-2 h-2 bg-white/40 rounded-full animate-float-particle-delayed"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-white/40 rounded-full animate-float-particle-slow"></div>
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 bg-white/40 rounded-full animate-float-particle"></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-10px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(15px); }
        }
        
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3); }
          50% { text-shadow: 0 0 30px rgba(59, 130, 246, 0.8), 0 0 60px rgba(59, 130, 246, 0.5); }
        }
        
        @keyframes logo-glow {
          0%, 70%, 100% { 
            filter: drop-shadow(0 0 0px rgba(59, 130, 246, 0));
          }
          75%, 95% { 
            filter: drop-shadow(0 0 20px rgba(59, 130, 246, 0.8)) 
                    drop-shadow(0 0 40px rgba(59, 130, 246, 0.6))
                    drop-shadow(0 0 60px rgba(59, 130, 246, 0.4));
          }
        }
        
        @keyframes float-particle {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-100px); opacity: 0.8; }
        }
        
        @keyframes float-particle-delayed {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-80px); opacity: 0.8; }
        }
        
        @keyframes float-particle-slow {
          0%, 100% { transform: translateY(0px); opacity: 0.3; }
          50% { transform: translateY(-120px); opacity: 0.8; }
        }
        
        @keyframes bounce-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes bounce-more-delayed {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        
        .animate-logo-glow {
          animation: logo-glow 4s ease-in-out infinite;
        }
        
        .animate-float-particle {
          animation: float-particle 6s ease-in-out infinite;
        }
        
        .animate-float-particle-delayed {
          animation: float-particle-delayed 7s ease-in-out infinite 1s;
        }
        
        .animate-float-particle-slow {
          animation: float-particle-slow 8s ease-in-out infinite 2s;
        }
        
        .animate-bounce-delayed {
          animation: bounce-delayed 1s infinite 0.2s;
        }
        
        .animate-bounce-more-delayed {
          animation: bounce-more-delayed 1s infinite 0.4s;
        }
        
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
};

export default Maintenance;