import { TypeAnimation } from 'react-type-animation';
import { useState, useEffect } from 'react';
import { useAnimationContext } from '@/contexts/AnimationContext';

const heroImageMobile = 'https://res.cloudinary.com/dkzhenfos/image/upload/v1765088756/hero_tzx3hw.jpg';
const heroImageDesktop = 'https://res.cloudinary.com/dkzhenfos/image/upload/v1765088756/pre-debut_dyp5c8.jpg';

interface HeroSectionProps {
  audioRef: React.RefObject<HTMLAudioElement>;
}

const HeroSection = ({ audioRef }: HeroSectionProps) => {
  const [showElements, setShowElements] = useState(false);
  const [isLandscape, setIsLandscape] = useState(false);
  const { animationsEnabled } = useAnimationContext();

  useEffect(() => {
    const checkLandscape = () => {
      setIsLandscape(window.innerWidth >= 768);
    };

    checkLandscape();
    window.addEventListener('resize', checkLandscape);
    return () => window.removeEventListener('resize', checkLandscape);
  }, []);

  const heroImage = isLandscape ? heroImageDesktop : heroImageMobile;

  return (
    <section 
      className="hero-section bg-white relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={heroImage}
        alt="Kadisha Celestine 18th Birthday"
        className="absolute inset-0 w-full h-full object-cover"
        data-testid="hero-image"
      />
      
      {/* Content - Centered Names */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        {/* Tagline */}
        <div className={`transition-all duration-700 mb-4 ${(animationsEnabled && showElements) ? 'animate-fade-up opacity-100' : (!animationsEnabled ? 'opacity-100' : 'opacity-0')}`}>
          <p className="text-sm sm:text-base md:text-lg font-light tracking-[0.3em] uppercase" data-testid="text-tagline" style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 300, color: '#c084fc', textShadow: '0 0 20px rgba(192, 132, 252, 0.8), 0 0 40px rgba(192, 132, 252, 0.4)' }}>
            CELEBRATING A MAGICAL JOURNEY
          </p>
        </div>
        
        {/* Names */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl tracking-wide" data-testid="text-main-invitation" style={{ fontFamily: 'Boska, serif', fontWeight: 300, color: '#c084fc', textShadow: '0 0 30px rgba(192, 132, 252, 0.9), 0 0 60px rgba(192, 132, 252, 0.5)' }}>
          {animationsEnabled ? (
            <TypeAnimation
              sequence={[
                'KADISHA CELESTINE',
                () => {
                  setShowElements(true);
                }
              ]}
              wrapper="span"
              speed={{ type: 'keyStrokeDelayInMs', value: 273 }}
              style={{ 
                display: 'inline-block'
              }}
              cursor={true}
              repeat={0}
              className="typewriter-text"
            />
          ) : (
            <span 
              style={{ 
                display: 'inline-block'
              }}
              className="typewriter-text"
            >
              KADISHA CELESTINE
            </span>
          )}
        </h1>

        {/* Date */}
        <div className={`transition-all duration-700 mt-6 ${(animationsEnabled && showElements) ? 'animate-fade-up opacity-100' : (!animationsEnabled ? 'opacity-100' : 'opacity-0')}`}>
          <p className="text-sm sm:text-base md:text-lg font-light tracking-[0.3em] uppercase" data-testid="text-date" style={{ fontFamily: 'Satoshi, sans-serif', fontWeight: 300, color: '#c084fc', textShadow: '0 0 20px rgba(192, 132, 252, 0.8), 0 0 40px rgba(192, 132, 252, 0.4)' }}>
            December 26, 2025 Friday . Patio Luisa, Imus, Cavite
          </p>
        </div>
      </div>
      
      {/* Scroll Down Arrow - Bottom of screen */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 transition-all duration-700 ${(animationsEnabled && showElements) ? 'animate-fade-up opacity-100' : (!animationsEnabled ? 'opacity-100' : 'opacity-0')}`}>
        <div className="flex flex-col items-center justify-center space-y-2 text-center pl-[-21px] pr-[-21px] ml-[-27px] mr-[-27px]">
          <span className="text-xs sm:text-sm text-white/80">Scroll down</span>
          <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white animate-bounce" viewBox="0 0 24 24">
            <path fill="currentColor" d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/>
          </svg>
        </div>
      </div>
      
      {/* Styles */}
      <style>{`
        .hero-section {
          min-height: 100vh !important;
        }
        
        @media (min-width: 768px) {
          .hero-section {
            min-height: 100vh !important;
          }
        }
        
        @media (max-width: 767px) {
          .hero-section {
            background-attachment: scroll !important;
            background-size: cover !important;
            padding-top: 1rem;
            padding-bottom: 1rem;
            min-height: 100vh !important;
          }
          .hero-section h1 {
            font-size: 3rem !important;
            line-height: 1.1 !important;
          }
        }

        /* Custom underscore cursor for TypeAnimation */
        .typewriter-text .react-type-animation-cursor {
          color: #111827;
          animation: blink 1.2s infinite;
        }

        .typewriter-text .react-type-animation-cursor::after {
          content: '_';
          font-weight: bold;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
