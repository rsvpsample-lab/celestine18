import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Flame, FlowerIcon, Wine, Gift, Banknote, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface Category {
  title: string;
  icon: React.ReactNode;
  names: string[];
  color: string;
  description?: string;
}

const categories: Category[] = [
  {
    title: '18 Roses',
    icon: <FlowerIcon className="w-8 h-8" />,
    color: 'from-rose-400 to-pink-500',
    description: 'symbolizes cherished moments and offer heartfelt support as Kadisha embarks towards new journey',
    names: [
      'Ethan Herc Contante',
      'Marjon Placido',
      'John Mark Gonzales',
      'Luis Philip Merdegia',
      'Nathan Contante',
      'Ordnael Obane',
      'Lawrence Bellarmino',
      'Jay Del Rosario',
      'Stephen Rivera',
      'Gian Rodriguez',
      'Inigo Acosta',
      'Gabriel Guinto',
      'CJ Malubay',
      'Cyruss Era',
      'Christian Martin',
      'Xydrick Serrano',
      'Lolo Nymrod Placido Sr.',
      'Daddy Kenny Placido'
    ]
  },
  {
    title: '18 Blue Bills',
    icon: <Banknote className="w-8 h-8" />,
    color: 'from-sky-400 to-blue-500',
    names: [
      'Ninong Attorney Roque Merdegia Jr.',
      'Ninong Michael Enciso',
      'Ninang Cheryl Siccion',
      'Ninang Karen Cantonjos',
      'Ninang Madie Clemente- Garcia',
      'Ninang Jassiel Peregil',
      'Ninang Cathy Enciso',
      'Tito Bhoy Contante',
      'Tito Mark Anthony Placido',
      'Tito Je Placido',
      'Tito Julius Torregoza',
      'Tita Lorena Merdegia',
      'Tita Mitch Contante',
      'Tita Daisy Estrao',
      'Tita Clarisse Laher',
      'Ate Leandra Obane',
      'Tito Jeffrey Jalos',
      'Tito Jhay Ahr Fabroa'
    ]
  },
  {
    title: '18 Lanterns',
    icon: <Flame className="w-8 h-8" />,
    color: 'from-amber-400 to-orange-500',
    description: 'reflects guidance, love and cherished memories in lighting Kadisha\'s path to adulthood',
    names: [
      'Maxine Ingrid Merdegia',
      'Ethaniella Contante',
      'Saab Gabrielle Merdegia',
      'Yda Contante',
      'Elena Placido',
      'Sally Santander',
      'Andrea Obane',
      'Jade Sabino',
      'Irish De Guzman',
      'Jane Pena',
      'Althea Rosales',
      'Alexhia Cruz',
      'JM Guevarra',
      'Charlize Cortez',
      'Kem Placido',
      'Marian Obane',
      'Sister Ceanna Kenrine Placido',
      'Mommy Cathy Placido'
    ]
  },
  {
    title: '18 Treasures',
    icon: <Gift className="w-8 h-8" />,
    color: 'from-emerald-400 to-teal-500',
    description: 'symbolize gifts, each conveys a heartfelt wish and offering support as Kadisha steps into adulthood',
    names: [
      'Naomi Valenzona',
      'JB Balmadrid',
      'Irish So',
      'Angelo Lustestica',
      'Cassandra Reyes',
      'Hazel Murcia',
      'Ghaingel Tuazon',
      'Gelo Adgal',
      'Berna Giron',
      'Sofia Acosta',
      'Dreian Buluran',
      'Noah Castaneda',
      'Allyssae Corpuz',
      'Diana Acasio',
      'JC Baudin',
      'Jhoann Mae Santander',
      'Lealyn Obane',
      'Patrick Placido'
    ]
  }
];

const EntourageSection = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = categories.map(category => ({
    ...category,
    names: category.names.filter(name =>
      name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.names.length > 0);

  return (
    <section id="18things" className="bg-background relative py-20" data-testid="section-entourage">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-light italic text-gold mb-4" data-testid="text-19-things-title">
            18 Things
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-[#26293a]">
            Celebrating with the special people in my life
          </p>
          
          <div className="relative max-w-md mx-auto mt-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" data-testid="icon-search" />
            <Input
              type="text"
              placeholder="Search for your name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 bg-white border-primary/30 focus:border-primary text-black placeholder:text-gray-600"
              data-testid="input-search-names"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                data-testid="button-clear-search"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </motion.div>

        <div className="space-y-16">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category, categoryIndex) => (
              <CategoryCard key={category.title} category={category} index={categoryIndex} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-lg text-muted-foreground">No names found matching "{searchQuery}"</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const CategoryCard = ({ category, index }: { category: Category; index: number }) => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-green overflow-hidden"
      data-testid={`card-category-${index}`}
    >
      <div className={`bg-gradient-to-r ${category.color} p-6 text-white`}>
        <div className="flex items-center justify-center gap-3">
          {category.icon}
          <h3 className="text-2xl md:text-3xl font-display font-medium">
            {category.title}
          </h3>
        </div>
        {category.description && (
          <p className="text-sm text-white/90 text-center mt-3">
            {category.description}
          </p>
        )}
      </div>
      
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {category.names.map((name, nameIndex) => (
            <motion.div
              key={`${category.title}-${nameIndex}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + nameIndex * 0.03 }}
              className="text-center p-3 rounded-xl bg-sky-50 hover-elevate transition-all duration-300"
            >
              <span className="text-xs text-muted-foreground font-medium block mb-1">
                {nameIndex + 1}
              </span>
              <span className="text-sm md:text-base font-medium text-foreground block">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EntourageSection;
