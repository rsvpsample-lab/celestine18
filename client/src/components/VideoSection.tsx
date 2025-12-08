const VideoSection = () => {
  return (
    <section className="bg-white relative w-full overflow-hidden">
      {/* Full Width Media Container */}
      <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden">
        <video
          src="https://res.cloudinary.com/dfwgaxnfx/video/upload/v1765164186/IMG_1080_kj0h2q.mp4"
          autoPlay
          muted
          loop
          playsInline
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            objectFit: 'contain',
            objectPosition: 'center',
            margin: 0,
            padding: 0
          }}
          data-testid="video-section"
        />
      </div>
    </section>
  );
};

export default VideoSection;
