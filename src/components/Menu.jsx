import { useState, useMemo } from 'react';
import { Filter, SortAsc } from 'lucide-react';
import { motion } from 'framer-motion';
import { foodItems } from '../data/foodData';

// Mock UI Components
const Button = ({ children, className = '', variant = 'default', onClick, ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-all inline-flex items-center justify-center';
  const variants = {
    default: 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md',
    outline: 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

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
  { id: 1, name: 'Pizza' },
  { id: 2, name: 'Burger' },
  { id: 3, name: 'Sushi' },
  { id: 4, name: 'Pasta' },
  { id: 5, name: 'Salad' },
  { id: 6, name: 'Desserts' }
];

const simplifiedFoodItems = foodItems.map((food) => ({
  id: food.id,
  name: food.name,
  description: food.description,
  price: food.price,
  image: food.image,
  category: food.category
}));

export function Menu({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [openSelect, setOpenSelect] = useState(null);

  const filteredAndSortedItems = useMemo(() => {
    let items = [...simplifiedFoodItems];

    // Filter by category
    if (selectedCategory !== 'all') {
      items = items.filter(item => item.category === selectedCategory);
    }

    // Sort items
    items.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        default:
          return 0;
      }
    });

    return items;
  }, [selectedCategory, sortBy]);

  const handleAddToCart = (item) => {
    if (addToCart) {
      addToCart({ ...item, quantity: 1 });
    }
    // alert(`${item.name} added to cart!`);
  };

  const getSortLabel = () => {
    switch (sortBy) {
      case 'name': return 'Name (A-Z)';
      case 'price-low': return 'Price (Low to High)';
      case 'price-high': return 'Price (High to Low)';
      default: return 'Sort by';
    }
  };

  return (
    <div className="min-h-screen py-8 md:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl text-gray-800 font-bold mb-2">Our Menu</h1>
          <p className="text-gray-600">
            Discover our delicious selection of meals
          </p>
        </motion.div>

        {/* Filters and Sort */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-md p-4 md:p-6 mb-8 space-y-4"
        >
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex items-center gap-2 text-gray-600">
              <Filter className="w-5 h-5" />
              <span>Filter & Sort</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              {/* Category Filter */}
              <div className="relative w-full sm:w-[200px]">
                <button
                  onClick={() => setOpenSelect(openSelect === 'category' ? null : 'category')}
                  className="w-full flex items-center justify-between bg-white border border-gray-300 px-3 py-2 rounded-xl hover:border-orange-500 transition-colors"
                >
                  <span className="text-sm">
                    {selectedCategory === 'all' ? 'All Categories' : selectedCategory}
                  </span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openSelect === 'category' && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto">
                    <div
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      onClick={() => {
                        setSelectedCategory('all');
                        setOpenSelect(null);
                      }}
                    >
                      All Categories
                    </div>
                    {categories.map(category => (
                      <div
                        key={category.id}
                        className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                        onClick={() => {
                          setSelectedCategory(category.name);
                          setOpenSelect(null);
                        }}
                      >
                        {category.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort */}
              <div className="relative w-full sm:w-[200px]">
                <button
                  onClick={() => setOpenSelect(openSelect === 'sort' ? null : 'sort')}
                  className="w-full flex items-center justify-between bg-white border border-gray-300 px-3 py-2 rounded-xl hover:border-orange-500 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <SortAsc className="w-4 h-4" />
                    <span className="text-sm">{getSortLabel()}</span>
                  </div>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openSelect === 'sort' && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <div
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      onClick={() => {
                        setSortBy('name');
                        setOpenSelect(null);
                      }}
                    >
                      Name (A-Z)
                    </div>
                    <div
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      onClick={() => {
                        setSortBy('price-low');
                        setOpenSelect(null);
                      }}
                    >
                      Price (Low to High)
                    </div>
                    <div
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                      onClick={() => {
                        setSortBy('price-high');
                        setOpenSelect(null);
                      }}
                    >
                      Price (High to Low)
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Showing {filteredAndSortedItems.length} items</span>
          </div>
        </motion.div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSortedItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl shadow-md overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3 backdrop-blur-sm bg-green-500 px-3 py-1 rounded-full">
                  <span className="text-sm text-white font-medium">{item.category}</span>
                </div>
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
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
                    className="w-full rounded-xl bg-orange-500 "
                  >
                    Add to Cart
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAndSortedItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-600 text-lg">No items found</p>
            <Button
              onClick={() => {
                setSelectedCategory('all');
                setSortBy('name');
              }}
              variant="outline"
              className="mt-4 rounded-xl"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}