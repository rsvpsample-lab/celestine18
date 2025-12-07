import { useEffect, useRef, useState } from 'react';

import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
// Cover media
const cover1Image = 'https://res.cloudinary.com/dkzhenfos/image/upload/v1765088755/cover1_zzhrqw.jpg';
const cover2Image = 'https://res.cloudinary.com/dkzhenfos/image/upload/v1765088755/cover2_lq0tu4.jpg';
const cover3Image = 'https://res.cloudinary.com/dkzhenfos/image/upload/v1765088759/cover3_i6vsmi.jpg';
import CountdownSection from '@/components/CountdownSection';
import StorySection from '@/components/StorySection';
import ScrollTriggeredTimeline from '@/components/ScrollTriggeredTimeline';
import VenueSection from '@/components/VenueSection';
import DressCodeSection from '@/components/DressCodeSection';
import EntourageSection from '@/components/EntourageSection';
import RSVPSection from '@/components/RSVPSection';
import Footer from '@/components/Footer';
import CoverSection from '@/components/CoverSection';
import InvitationRevealSection from '@/components/InvitationRevealSection';
import MusicConsentPopup from '@/components/MusicConsentPopup';
import VideoSection from '@/components/VideoSection';
import { AnimationContext } from '@/contexts/AnimationContext';

const Index = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [animationsEnabled, setAnimationsEnabled] = useState(false);
  const [showMusicConsent, setShowMusicConsent] = useState(true);

  const handleMusicConsent = async (consent: boolean) => {
    setShowMusicConsent(false);
    setAnimationsEnabled(true);
    
    if (consent && audioRef.current) {
      try {
        await audioRef.current.play();
      } catch (error) {
        console.error('Background music playback failed:', error);
      }
    }
  };

  return (
    <AnimationContext.Provider value={{ animationsEnabled }}>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        style={{ display: 'none' }}
        data-testid="background-audio"
        src="https://res.cloudinary.com/dkzhenfos/video/upload/v1765088770/Mandy_Moore_Zachary_Levi_-_I_See_the_Light_From__Tangled__Sing-Along_ILRs2r6lcHY_kkyhb2.mp3"
      />

      <MusicConsentPopup 
        onConsent={handleMusicConsent} 
        isVisible={showMusicConsent} 
      />

      <div className="min-h-screen relative">
        <Navigation />

        <main className="relative z-10 space-y-0">
          <HeroSection audioRef={audioRef} />
        <InvitationRevealSection />
        <CountdownSection />
        <StorySection />
        <ScrollTriggeredTimeline />
        <VideoSection />
        <VenueSection />
        <CoverSection
          imageUrl={cover1Image}
          alt="Jessa Mae Torreon 19th Birthday Cover 1"
        />
        <DressCodeSection />
        <CoverSection
          imageUrl={cover2Image}
          alt="Jessa Mae Torreon 19th Birthday Cover 2"
        />
        <RSVPSection />
        <CoverSection
          imageUrl={cover3Image}
          alt="Jessa Mae Torreon 19th Birthday Cover 3"
        />
        <EntourageSection />
        <Footer />
      </main>
    </div>
    </AnimationContext.Provider>
  );
};

export default Index;