'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const AnimatedBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const wavesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const particles: HTMLDivElement[] = [];
    
    // Crea particelle dinamiche
    const createParticles = () => {
      const container = containerRef.current;
      if (!container) return;

      // Rimuovi particelle esistenti
      container.innerHTML = '';
      particles.length = 0;

      // Crea 80 particelle per un effetto più ricco
      for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        particle.className = 'absolute rounded-full';
        
        // Dimensioni casuali
        const size = Math.random() * 6 + 1;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Posizione casuale
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        
        // Colori gradienti casuali
        const colors = [
          'bg-gradient-to-r from-purple-400 to-purple-600',
          'bg-gradient-to-r from-blue-400 to-blue-600',
          'bg-gradient-to-r from-pink-400 to-pink-600',
          'bg-gradient-to-r from-cyan-400 to-cyan-600',
          'bg-gradient-to-r from-indigo-400 to-indigo-600',
          'bg-gradient-to-r from-violet-400 to-violet-600',
        ];
        particle.className += ` ${colors[Math.floor(Math.random() * colors.length)]}`;
        
        container.appendChild(particle);
        particles.push(particle);
      }
    };

    createParticles();

    // Animazioni GSAP per particelle
    particles.forEach((particle, index) => {
      if (particle) {
        // Posizione iniziale casuale
        gsap.set(particle, {
          x: Math.random() * 400 - 200,
          y: Math.random() * 400 - 200,
          scale: Math.random() * 0.8 + 0.2,
          opacity: Math.random() * 0.8 + 0.2,
        });

        // Movimento fluido in figure-8
        const duration = Math.random() * 15 + 10;
        gsap.to(particle, {
          x: `+=${Math.random() * 600 - 300}`,
          y: `+=${Math.random() * 600 - 300}`,
          rotation: 720,
          duration: duration,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });

        // Pulsazione ritmica
        gsap.to(particle, {
          scale: Math.random() * 1.2 + 0.8,
          duration: Math.random() * 4 + 2,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });

        // Fade in/out
        gsap.to(particle, {
          opacity: Math.random() * 0.9 + 0.1,
          duration: Math.random() * 5 + 3,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    // Animazione onde di energia concentriche
    const createEnergyWaves = () => {
      const wave = document.createElement('div');
      wave.className = 'absolute rounded-full border-2';
      wave.style.left = '50%';
      wave.style.top = '50%';
      wave.style.transform = 'translate(-50%, -50%)';
      wave.style.width = '0px';
      wave.style.height = '0px';
      wave.style.borderColor = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 50}, 255, 0.3)`;
      
      containerRef.current?.appendChild(wave);

      gsap.fromTo(wave, 
        { 
          width: '0px', 
          height: '0px', 
          opacity: 0.8,
          scale: 0
        },
        { 
          width: '1200px', 
          height: '1200px', 
          opacity: 0,
          scale: 1,
          duration: 4,
          ease: "power2.out",
          onComplete: () => wave.remove()
        }
      );
    };

    // Crea onde ogni 3 secondi
    const waveInterval = setInterval(createEnergyWaves, 3000);

    // Animazione linee di energia
    const animateEnergyLines = () => {
      const lines = document.querySelectorAll('.energy-line');
      lines.forEach((line, index) => {
        gsap.fromTo(line, 
          { 
            x: '-100%',
            opacity: 0
          },
          { 
            x: '100%',
            opacity: 1,
            duration: 2 + Math.random() * 2,
            ease: "power2.out",
            delay: index * 0.5,
            repeat: -1,
            repeatDelay: 3
          }
        );
      });
    };

    // Avvia animazione linee dopo un breve delay
    setTimeout(animateEnergyLines, 1000);

    // Cleanup
    return () => {
      clearInterval(waveInterval);
      gsap.killTweensOf(particles);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Background base con gradiente animato */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      
      
      {/* Particelle animate */}
      <div 
        ref={containerRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      
      {/* Overlay con effetto glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-blue-500/10 backdrop-blur-[2px] pointer-events-none" />
      
      {/* Linee di energia animate */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="energy-line absolute w-full h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
            style={{
              top: `${15 + i * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Effetti di luce radiali */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-500/5 rounded-full filter blur-3xl animate-pulse" />
      </div>
    </div>
  );
};

export default AnimatedBackground;
