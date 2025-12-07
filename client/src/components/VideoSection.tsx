import { motion } from 'framer-motion';

const VideoSection = () => {
  return (
    <motion.section 
      className="w-full py-12 px-4 bg-white flex justify-center items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="w-full max-w-4xl">
        <video
          src="https://res.cloudinary.com/dqfdl4wrd/video/upload/v1765117160/KC_Reels_1_rpinsn.mp4"
          autoPlay
          loop
          controls
          playsInline
          className="w-full h-auto object-contain"
          data-testid="video-section"
        />
      </div>
    </motion.section>
  );
};

export default VideoSection;
