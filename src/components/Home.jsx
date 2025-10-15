import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, AlignCenter } from 'lucide-react';
import { motion } from 'framer-motion';
import { foodItems } from '../data/foodData';
import foodImg from '../assets/food3.jpg';

// Mock UI Components
const Button = ({ children, className = '', variant = 'default', size = 'default', onClick, ...props }) => {
  const baseStyles = 'rounded-lg font-medium transition-all inline-flex items-center justify-center';
  const variants = {
    default: 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md',
    outline: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
  };
  const sizes = {
    default: 'px-4 py-2',
    lg: 'px-6 py-3',
    icon: 'p-2'
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Input = ({ className = '', ...props }) => (
  <input
    className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all ${className}`}
    {...props}
  />
);

const ImageWithFallback = ({ src, alt, className = '' }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop';
      }}
    />
  );
};

// Mock data
const categories = [
  { id: 1, name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=400&fit=crop' },
  { id: 2, name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop' },
  { id: 3, name: 'Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=400&fit=crop' },
  { id: 4, name: 'Pasta', image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop' },
  { id: 5, name: 'Salads', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=400&fit=crop' },
  { id: 6, name: 'Desserts', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop' }
];

// const foodItems = Array.from({ length: 8 }, (_, i) => ({
//   id: i + 1,
//   name: `Delicious Dish ${i + 1}`,
//   description: 'Fresh ingredients prepared with love and care for the perfect taste',
//   price: Math.floor(Math.random() * 20) + 10,
//   image: `https://images.unsplash.com/photo-${1546069901022 + i * 1000000}?w=400&h=400&fit=crop`
// }));
const simplifiedFoodItems = foodItems.map((food) => ({
  id: food.id,
  name: food.name,
  description: food.description,
  price: food.price,
  image: food.image
}));

export function Home({ onNavigate, addToCart }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryScrollPosition, setCategoryScrollPosition] = useState(0);

  const recommendedItems = simplifiedFoodItems.slice(0, 8);

  const handleAddToCart = (item) => {
    if (addToCart) {
      addToCart({ ...item, quantity: 1 });
    }
    // alert(`${item.name} added to cart!`);
  };

  const handleNavigate = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const scrollCategories = (direction) => {
    const container = document.getElementById('categories-container');
    if (container) {
      const scrollAmount = 300;
      const newPosition = direction === 'left'
        ? categoryScrollPosition - scrollAmount
        : categoryScrollPosition + scrollAmount;
      
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setCategoryScrollPosition(newPosition);
    }
  };

  return (
    <div className="min-h-screen">  
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden" style={{ backgroundImage: `url(${foodImg})` ,backgroundPosition: 'center',
    backgroundSize: 'cover', 
    backgroundRepeat: 'no-repeat',}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl lg:text-6xl text-white font-bolder"
            >
              Find Your Favorite Food
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white max-w-2xl mx-auto"
            >
              Order from the best restaurants and get it delivered to your door
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search for dishes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleNavigate('menu');
                    }
                  }}
                  className="pl-12 pr-32 py-6 rounded-2xl border-2 bg-white shadow-lg"
                />
                <Button
                  onClick={() => handleNavigate('menu')}
                  className="absolute bg-orange-500 right-2 top-1/2 -translate-y-1/2 rounded-xl"
                >
                  Search
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-red-500/20 rounded-full blur-3xl" />
      </section>

      {/* Featured Categories */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl text-gray-800 font-bold"
            >
              Browse by Category
            </motion.h2>

            <div className="hidden md:flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => scrollCategories('left')}
                className="rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => scrollCategories('right')}
                className="rounded-full"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div
            id="categories-container"
            className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="flex-shrink-0 cursor-pointer group"
                onClick={() => handleNavigate('menu')}
              >
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white text-center font-semibold">{category.name}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Meals */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl text-gray-800 font-bold mb-8"
          >
            Recommended for You
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl shadow-md overflow-hidden group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
                    <span className="text-orange-600 font-semibold">₹{item.price.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <h3 className="text-gray-800 font-semibold line-clamp-1">{item.name}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                      {item.description}
                    </p>
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      onClick={() => handleAddToCart(item)}
                      className="w-full rounded-xl bg-orange-500"
                    >
                      Add to Cart
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Button
              onClick={() => handleNavigate('menu')}
              size="lg"
              variant="outline"
              className="rounded-xl"
            >
              View Full Menu
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}