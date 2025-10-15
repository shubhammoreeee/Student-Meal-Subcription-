import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { OrderTracking } from './components/OrderTracking';
import { Auth } from './components/Auth';
import { AdminPanel } from './components/AdminPanel';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cartItems, setCartItems] = useState([]);
  const [user, setUser] = useState(null);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(i => i.id === item.id);
      if (existingItem) {
        return prevItems.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeOrder = (order) => {
    setOrders(prevOrders => [...prevOrders, order]);
    setCurrentOrder(order);
    clearCart();
    setCurrentPage('order-tracking');
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
    if (currentOrder?.id === orderId) {
      setCurrentOrder(prev => prev ? { ...prev, status } : null);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigate={setCurrentPage}
            addToCart={addToCart}
          />
        );
      case 'menu':
        return (
          <Menu
            addToCart={addToCart}
          />
        );
      case 'cart':
        return (
          <Cart
            cartItems={cartItems}
            updateQuantity={updateQuantity}
            onCheckout={() => {
              if (user || user?.isGuest) {
                setCurrentPage('checkout');
              } else {
                setCurrentPage('auth');
              }
            }}
          />
        );
      case 'checkout':
        return (
          <Checkout
            cartItems={cartItems}
            onPlaceOrder={placeOrder}
            onBack={() => setCurrentPage('cart')}
          />
        );
      case 'order-tracking':
        return (
          <OrderTracking
            order={currentOrder}
            onBackHome={() => setCurrentPage('home')}
          />
        );
      case 'auth':
        return (
          <Auth
            onLogin={(user) => {
              setUser(user);
              if (cartItems.length > 0) {
                setCurrentPage('checkout');
              } else {
                setCurrentPage('home');
              }
            }}
          />
        );
      case 'admin':
        return (
          <AdminPanel
            orders={orders}
            updateOrderStatus={updateOrderStatus}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        user={user}
      />
      
      <main className={isMobile ? 'pb-20' : ''}>
        {renderPage()}
      </main>

      {isMobile && (
        <MobileNav
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        />
      )}

      <Toaster position="top-center" />
    </div>
  );
}
// import { useState, useEffect } from 'react';
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Home } from './components/Home';
// import { Menu } from './components/Menu';
// import { Cart } from './components/Cart';
// import { Checkout } from './components/Checkout';
// import { OrderTracking } from './components/OrderTracking';
// import { Auth } from './components/Auth';
// import { AdminPanel } from './components/AdminPanel';
// import { Header } from './components/Header';
// import { MobileNav } from './components/MobileNav';

// export default function App() {
//   const [currentPage, setCurrentPage] = useState('home');
//   const [cartItems, setCartItems] = useState([]);
//   const [user, setUser] = useState(null);
//   const [currentOrder, setCurrentOrder] = useState(null);
//   const [orders, setOrders] = useState([]);
//   const [isMobile, setIsMobile] = useState(false);

//   // Detect mobile screen
//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   // Load cart from localStorage
//   useEffect(() => {
//     const savedCart = localStorage.getItem('cart');
//     if (savedCart) {
//       setCartItems(JSON.parse(savedCart));
//     }
//   }, []);

//   // Save cart to localStorage
//   useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(cartItems));
//   }, [cartItems]);

//   const addToCart = (item) => {
//     setCartItems(prevItems => {
//       const existingItem = prevItems.find(i => i.id === item.id);
//       if (existingItem) {
//         return prevItems.map(i =>
//           i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
//         );
//       }
//       return [...prevItems, { ...item, quantity: 1 }];
//     });
//   };

//   const updateQuantity = (id, quantity) => {
//     if (quantity === 0) {
//       setCartItems(prevItems => prevItems.filter(item => item.id !== id));
//     } else {
//       setCartItems(prevItems =>
//         prevItems.map(item =>
//           item.id === id ? { ...item, quantity } : item
//         )
//       );
//     }
//   };

//   const clearCart = () => {
//     setCartItems([]);
//   };

//   const placeOrder = (order) => {
//     setOrders(prevOrders => [...prevOrders, order]);
//     setCurrentOrder(order);
//     clearCart();
//     setCurrentPage('order-tracking');
//   };

//   const updateOrderStatus = (orderId, status) => {
//     setOrders(prevOrders =>
//       prevOrders.map(order =>
//         order.id === orderId ? { ...order, status } : order
//       )
//     );
//     if (currentOrder?.id === orderId) {
//       setCurrentOrder(prev => prev ? { ...prev, status } : null);
//     }
//   };
//   return (
//     <BrowserRouter>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/menu" element={<Menu />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/admin" element={<AdminPanel />} />
//         <Route path="/auth" element={<Auth />} />
//         <Route path="/checkOut" element={<Checkout />} />
//         <Route path="/tracking" element={<OrderTracking />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
