import { ShoppingCart, User, Menu, Home, Utensils, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
// import { useNavigate } from "react-router-dom";

// Mock UI Components
const Button = ({ children, className = '', variant = 'default', size = 'default', onClick, ...props }) => {
  const baseStyles = 'rounded-lg font-medium transition-all inline-flex items-center justify-center';
  const variants = {
    default: 'bg-orange-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md',
    ghost: 'text-gray-700 hover:bg-gray-100',
    outline: 'border-2 border-orange-500 text-orange-600 hover:bg-orange-50'
  };
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    default: 'px-4 py-2'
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

// NavLink Component
function NavLink({ active, onClick, icon, children }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
        active
          ? 'bg-orange-500 text-white shadow-md'
          : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
      }`}
    >
      {icon}
      {children}
    </motion.button>
  );
}

export function Header({ currentPage = 'home', onNavigate, cartItemCount = 0, user = null }) {
    // const navigate = useNavigate();
  const handleNavigate = (page) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      console.log('Navigate to:', page);
    }
    // navigate("/menu");
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavigate('home')}
          >
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl text-gray-800 font-bold hidden sm:block">AtharFoo</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink
              active={currentPage === 'home'}  
              onClick={() => handleNavigate('home')}
              icon={<Home className="w-4 h-4" />}
            >
              Home
            </NavLink>
            <NavLink
              active={currentPage === 'menu'}
              onClick={() => handleNavigate('menu')}
              icon={<Menu className="w-4 h-4" />}
            >
              Menu
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={currentPage === 'cart' ? 'default' : 'ghost'}
                size="sm"
                className="relative"
                onClick={() => handleNavigate('cart')}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md"
                  >
                    {cartItemCount}
                  </motion.span>
                )}
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={currentPage === 'auth' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => handleNavigate('auth')}
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline ml-2">
                  {user ? user.name : 'Login'}
                </span>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={currentPage === 'admin' ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleNavigate('admin')}
                className="hidden lg:flex"
              >
                <Shield className="w-5 h-5" />
                <span className="ml-2">Admin</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
// import { ShoppingCart, User, Menu, Home, Utensils, Shield } from 'lucide-react';
// import { motion } from 'framer-motion';
// import { useNavigate } from "react-router-dom"; // ✅ import navigate

// // Button Component
// const Button = ({ children, className = '', variant = 'default', size = 'default', onClick, ...props }) => {
//   const baseStyles = 'rounded-lg font-medium transition-all inline-flex items-center justify-center';
//   const variants = {
//     default: 'bg-orange-500 text-white hover:bg-orange-600 shadow-md',
//     ghost: 'text-gray-700 hover:bg-gray-100',
//     outline: 'border-2 border-orange-500 text-orange-600 hover:bg-orange-50'
//   };
//   const sizes = {
//     sm: 'px-3 py-2 text-sm',
//     default: 'px-4 py-2'
//   };
  
//   return (
//     <button
//       onClick={onClick}
//       className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
//       {...props}
//     >
//       {children}
//     </button>
//   );
// };

// // NavLink Component
// function NavLink({ active, onClick, icon, children }) {
//   return (
//     <motion.button
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.95 }}
//       onClick={onClick}
//       className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
//         active
//           ? 'bg-orange-500 text-white shadow-md'
//           : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
//       }`}
//     >
//       {icon}
//       {children}
//     </motion.button>
//   );
// }

// export function Header({ currentPage = 'home', cartItemCount = 0, user = null }) {
//   const navigate = useNavigate(); // ✅ useNavigate hook

//   const handleNavigate = (path) => {
//     navigate(`/${path === 'home' ? '' : path}`); // ✅ navigate using routes
//   };

//   return (
//     <motion.header
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
          
//           {/* Logo */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="flex items-center gap-2 cursor-pointer"
//             onClick={() => handleNavigate('home')}
//           >
//             <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
//               <Utensils className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-xl text-gray-800 font-bold hidden sm:block">AtharFoo</span>
//           </motion.div>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-6">
//             <NavLink
//               active={currentPage === 'home'}
//               onClick={() => handleNavigate('home')}
//               icon={<Home className="w-4 h-4" />}
//             >
//               Home
//             </NavLink>
//             <NavLink
//               active={currentPage === 'menu'}
//               onClick={() => handleNavigate('menu')}
//               icon={<Menu className="w-4 h-4" />}
//             >
//               Menu
//             </NavLink>
//           </nav>

//           {/* Right Actions */}
//           <div className="flex items-center gap-4">
//             {/* Cart */}
//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <Button
//                 variant={currentPage === 'cart' ? 'default' : 'ghost'}
//                 size="sm"
//                 className="relative"
//                 onClick={() => handleNavigate('cart')}
//               >
//                 <ShoppingCart className="w-5 h-5" />
//                 {cartItemCount > 0 && (
//                   <motion.span
//                     initial={{ scale: 0 }}
//                     animate={{ scale: 1 }}
//                     className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md"
//                   >
//                     {cartItemCount}
//                   </motion.span>
//                 )}
//               </Button>
//             </motion.div>

//             {/* User */}
//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <Button
//                 variant={currentPage === 'auth' ? 'default' : 'ghost'}
//                 size="sm"
//                 onClick={() => handleNavigate('auth')}
//               >
//                 <User className="w-5 h-5" />
//                 <span className="hidden sm:inline ml-2">
//                   {user ? user.name : 'Login'}
//                 </span>
//               </Button>
//             </motion.div>

//             {/* Admin */}
//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <Button
//                 variant={currentPage === 'admin' ? 'default' : 'outline'}
//                 size="sm"
//                 onClick={() => handleNavigate('admin')}
//                 className="hidden lg:flex"
//               >
//                 <Shield className="w-5 h-5" />
//                 <span className="ml-2">Admin</span>
//               </Button>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </motion.header>
//   );
// }
