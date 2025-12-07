import { motion } from 'framer-motion';

const DressCodeSection = () => {
  const unifiedColorPalette = [
    { name: 'Navy Blue', color: '#000080', hex: '#000080' },
    { name: 'Pastel Green', color: '#B2E0A8', hex: '#B2E0A8' },
    { name: 'Light Blue', color: '#ADD8E6', hex: '#ADD8E6' },
    { name: 'Brown', color: '#8B6F47', hex: '#8B6F47' },
    { name: 'Cream', color: '#FFFDD0', hex: '#FFFDD0' },
    { name: 'Pastel Yellow', color: '#FFFFE0', hex: '#FFFFE0' },
  ];

  return (
    <motion.section 
      id="dresscode" 
      className="section-pastel-blue bg-white relative overflow-hidden mt-[10px] py-20 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 7.5 }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 border border-primary/30 rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 border border-primary/30 rounded-full"></div>
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-12 relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 7.8 }}
        >
          <h2 className="font-display font-light italic text-gold mb-8 text-[48px]" data-testid="text-dresscode-title">
            Attire Guide
          </h2>
          
          {/* Dress Code Info */}
          <motion.div
            className="space-y-3 max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 8.1 }}
          >
            <div>
              <p className="text-base md:text-lg font-body text-foreground leading-relaxed font-semibold">
                Semi-Formal/COCKTAIL DRESS
              </p>
              <p className="text-base md:text-lg font-body text-foreground leading-relaxed">
                Preferably matching the colour palette below
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Unified Color Palette */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 8.3 }}
        >
          <div className="bg-white shadow-green rounded-xl p-8 max-w-3xl mx-auto">
            <h4 className="text-xl font-display font-medium text-foreground mb-6 text-center">
              Color Palette
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 max-w-2xl mx-auto">
              {unifiedColorPalette.map((colorItem, index) => (
                <div key={index} className="text-center group">
                  <div 
                    className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-xl border-2 border-border shadow-soft group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundColor: colorItem.color }}
                  ></div>
                  <p className="text-xs sm:text-sm font-semibold text-foreground mt-3">{colorItem.name}</p>
                  <p className="text-xs text-foreground/60 mt-1">{colorItem.hex}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Color Restriction Warning */}
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 8.4 }}
        >
          <div className="space-y-4">
            <p className="text-base md:text-lg font-body text-foreground leading-relaxed font-semibold">
              KINDLY AVOID WEARING ANY SHADES OF PURPLE/VIOLET OR PINK
            </p>
            <p className="text-base md:text-lg font-body text-foreground leading-relaxed font-semibold">
              THESE COLORS ARE RESERVED FOR THE DEBUTANTE.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default DressCodeSection;
