import { motion } from 'framer-motion';

const VideoSection = () => {
  return (
    <motion.section 
      className="w-full h-screen relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <video
        src="https://res.cloudinary.com/dqfdl4wrd/video/upload/v1765117160/KC_Reels_1_rpinsn.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
        data-testid="video-section"
      />
    </motion.section>
  );
};

export default VideoSection;
