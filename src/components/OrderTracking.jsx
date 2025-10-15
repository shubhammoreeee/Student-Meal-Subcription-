import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, ChefHat, Truck, Home } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock UI Component
const Button = ({ children, className = '', size = 'default', onClick, ...props }) => {
  const baseStyles = 'rounded-lg font-medium transition-all inline-flex items-center justify-center';
  const sizes = {
    default: 'px-4 py-2',
    lg: 'px-6 py-3'
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${sizes[size]} bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const steps = [
  { id: 'pending', label: 'Order Placed', icon: Clock },
  { id: 'confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { id: 'preparing', label: 'Preparing', icon: ChefHat },
  { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck },
  { id: 'delivered', label: 'Delivered', icon: Home },
];

// Mock order data
const mockOrder = {
  id: '12345',
  status: 'preparing',
  items: [
    { id: 1, name: 'Margherita Pizza', quantity: 2, price: 12.99 },
    { id: 2, name: 'Caesar Salad', quantity: 1, price: 7.99 }
  ],
  total: 33.97,
  paymentMethod: 'cash',
  deliveryAddress: '123 Main Street, Apt 4B, New York, NY 10001'
};

export function OrderTracking({ order = mockOrder, onBackHome }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleBackHome = () => {
    if (onBackHome) onBackHome();
  };

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No order found</p>
          <Button onClick={handleBackHome} className="rounded-xl">
            Go to Home
          </Button>
        </div>
      </div>
    );
  }

  const currentStepIndex = Math.max(0, steps.findIndex((step) => step.id === order.status));

  return (
    <div className="min-h-screen py-8 md:py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <CheckCircle2 className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-4xl text-gray-800 font-bold mb-2">Order Placed!</h1>
          <p className="text-gray-600">Order ID: #{order.id}</p>
        </motion.div>

        {/* Order Status Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-8"
        >
          <h2 className="text-xl text-gray-800 font-semibold mb-8">Track Your Order</h2>

          {/* Desktop - Horizontal */}
          {!isMobile ? (
            <div className="relative">
              {/* Background Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2" />
              {/* Progress Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute top-1/2 left-0 h-1 bg-red-500 -translate-y-1/2"
              />

              {/* Steps */}
              <div className="relative flex justify-between">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = index < currentStepIndex;
                  const isCurrent = index === currentStepIndex;

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex flex-col items-center relative"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1, type: 'spring' }}
                        className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 shadow-lg ${
                          isCompleted || isCurrent ? 'bg-red-500' : 'bg-gray-200'
                        }`}
                      >
                        <Icon
                          className={`w-10 h-10 ${
                            isCompleted || isCurrent ? 'text-white' : 'text-gray-400'
                          }`}
                        />
                      </motion.div>
                      <p
                        className={`text-sm text-center max-w-[100px] font-medium ${
                          isCompleted || isCurrent ? 'text-gray-800' : 'text-gray-500'
                        }`}
                      >
                        {step.label}
                      </p>
                      {isCurrent && (
                        <p className="text-sm text-red-500 mt-1 font-medium">In Progress</p>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Mobile - Vertical */
            <div className="space-y-6 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index < currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 relative"
                  >
                    {/* Line */}
                    {index < steps.length - 1 && (
                      <div className="absolute left-8 top-16 w-0.5 h-12 bg-gray-200">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: isCompleted ? '100%' : 0 }}
                          transition={{ duration: 0.3, delay: 0.2 }}
                          className="w-full bg-red-500"
                        />
                      </div>
                    )}

                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                      className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg bg-green-500 ${
                        isCompleted || isCurrent ? 'bg-red-500' : 'bg-gray-200'
                      }`}
                    >
                      <Icon
                        className={`w-8 h-8 ${isCompleted || isCurrent ? 'text-white' : 'text-gray-400'}`}
                      />
                    </motion.div>

                    <div className="flex-1">
                      <p className={`font-medium ${isCompleted || isCurrent ? 'text-gray-800' : 'text-gray-500'}`}>
                        {step.label}
                      </p>
                      {isCurrent && <p className="text-sm text-red-500 mt-1 font-medium">In Progress</p>}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-8"
        >
          <h2 className="text-xl text-gray-800 font-semibold mb-6">Order Details</h2>

          <div className="space-y-4 mb-6">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-gray-600">
                  {item.name} x{item.quantity}
                </span>
                <span className="text-gray-800 font-medium">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Total</span>
              <span className="text-orange-600 font-semibold text-lg">₹{order.total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Payment Method</span>
              <span className="text-gray-800 capitalize font-medium">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Address</span>
              <span className="text-gray-800 text-right max-w-xs">{order.deliveryAddress}</span>
            </div>
          </div>
        </motion.div>

        {/* Mock Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-md p-6 md:p-8 mb-8"
        >
          <h2 className="text-xl text-gray-800 font-semibold mb-4">Delivery Location</h2>
          <div className="w-full h-64 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-200">
            <p className="text-gray-500 font-medium">Map Preview (Mock)</p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <Button onClick={handleBackHome} size="lg" className="rounded-xl bg-orange-500">
            Back to Home
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
// import { motion } from "framer-motion";
// import { Clock, Package, Truck, Home } from "lucide-react";

// const steps = [
//   { id: "placed", label: "Order Placed", desc: "We’ve received your order", icon: Clock },
//   { id: "packed", label: "Packed", desc: "Your order is being prepared", icon: Package },
//   { id: "shipped", label: "Shipped", desc: "Your order is on the way", icon: Truck },
//   { id: "delivered", label: "Delivered", desc: "Your order has arrived!", icon: Home },
// ];

// export function OrderTracking({ status = "placed" }) {
//   const currentIndex = steps.findIndex((s) => s.id === status);

//   return (
//     <div className="w-full max-w-md mx-auto px-5 py-10">
//       <h2 className="text-2xl font-semibold text-center mb-8 text-gray-800">
//         Order Progress
//       </h2>

//       <div className="flex flex-col gap-6">
//         {steps.map((step, i) => {
//           const Icon = step.icon;
//           const active = i <= currentIndex;

//           return (
//             <motion.div
//               key={step.id}
//               initial={{ opacity: 0, y: 15 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1 }}
//               className={`flex items-center gap-5 p-4 rounded-2xl shadow-md border transition-all duration-300 ${
//                 active
//                   ? "bg-orange-50 border-orange-300"
//                   : "bg-white border-gray-200"
//               }`}
//             >
//               <div
//                 className={`w-14 h-14 flex items-center justify-center rounded-full border-2 ${
//                   active
//                     ? "bg-orange-500 border-orange-500 text-white"
//                     : "bg-white border-gray-300 text-gray-400"
//                 }`}
//               >
//                 <Icon className="w-7 h-7" />
//               </div>

//               <div>
//                 <h3
//                   className={`font-semibold text-lg ${
//                     active ? "text-orange-600" : "text-gray-700"
//                   }`}
//                 >
//                   {step.label}
//                 </h3>
//                 <p
//                   className={`text-sm ${
//                     active ? "text-orange-500" : "text-gray-500"
//                   }`}
//                 >
//                   {step.desc}
//                 </p>
//               </div>
//             </motion.div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

