import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { Dialog, DialogContent, DialogOverlay, DialogPortal } from '@/components/ui/dialog';

interface MusicConsentPopupProps {
  onConsent: (consent: boolean) => void;
  isVisible: boolean;
}

const MusicConsentPopup = ({ onConsent, isVisible }: MusicConsentPopupProps) => {
  const handleConsent = (consent: boolean) => {
    onConsent(consent);
  };

  return (
    <Dialog open={isVisible} onOpenChange={() => {}}>
      <DialogPortal>
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100]"
            >
              {/* Background video overlay */}
              <video
                src="https://res.cloudinary.com/dkzhenfos/video/upload/v1765088781/Untitled_video_-_Made_with_Clipchamp_q8cpic.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="fixed inset-0 w-full h-full object-cover z-[100]"
                data-testid="background-video"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Centered dialog content */}
        <div className="fixed left-[50%] top-[50%] z-[102] translate-x-[-50%] translate-y-[-50%] w-full max-w-2xl px-4">
          <AnimatePresence>
            {isVisible && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="p-8 md:p-12"
                data-testid="invitation-dialog"
              >
                <div className="flex flex-col items-center justify-center space-y-8">
                  {/* Main Title */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h1 
                      className="text-6xl md:text-7xl text-white text-center tracking-wide"
                      style={{ 
                        fontFamily: 'Boska, serif',
                        fontWeight: 300,
                        fontStyle: 'normal'
                      }}
                      data-testid="text-jessa-title"
                    >
                      <span 
                        style={{ 
                          display: 'inline-block',
                          textShadow: '0 4px 20px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)',
                          fontStyle: 'normal'
                        }}
                      >
                        KADISHA CELESTINE @ 18
                      </span>
                    </h1>
                  </motion.div>

                  {/* Decorative divider */}
                  <motion.div 
                    className="flex items-center justify-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-white to-primary"></div>
                    <Heart className="w-5 h-5 text-white fill-white drop-shadow-lg" />
                    <div className="h-px w-12 bg-gradient-to-l from-transparent via-white to-primary"></div>
                  </motion.div>

                  {/* Invitation text */}
                  <motion.p 
                    className="text-white text-lg italic font-serif text-center"
                    style={{ 
                      textShadow: '0 3px 12px rgba(0, 0, 0, 0.4)'
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    You're invited to celebrate with us
                  </motion.p>

                  {/* Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <Button
                      onClick={() => handleConsent(true)}
                      className="py-6 px-12 text-lg font-bold shadow-xl hover:shadow-2xl transition-shadow"
                      data-testid="button-open-invitation"
                    >
                      Open Invitation
                    </Button>
                  </motion.div>

                  {/* Decorative hearts */}
                  <motion.div 
                    className="flex items-center justify-center gap-2 pt-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                  >
                    <Heart className="w-4 h-4 text-white fill-white opacity-80 drop-shadow-lg" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80 drop-shadow-lg"></div>
                    <Heart className="w-4 h-4 text-white fill-white opacity-80 drop-shadow-lg" />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogPortal>
    </Dialog>
  );
};

export default MusicConsentPopup;
