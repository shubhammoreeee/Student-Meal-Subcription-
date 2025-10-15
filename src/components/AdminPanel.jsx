import { useState } from 'react';
import { Package, TrendingUp, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock UI components
const Button = ({ children, className = '', ...props }) => (
  <button
    className={`px-4 py-2 rounded-lg font-medium transition-colors ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
    {children}
  </span>
);

const Select = ({ value, onValueChange, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      {children}
    </div>
  );
};

const SelectTrigger = ({ children, className = '' }) => (
  <button className={`flex items-center justify-between bg-white border border-gray-300 px-3 py-2 ${className}`}>
    {children}
  </button>
);

const SelectValue = ({ placeholder }) => <span>{placeholder}</span>;

const SelectContent = ({ children }) => (
  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
    {children}
  </div>
);

const SelectItem = ({ value, children, onClick }) => (
  <div
    className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
    onClick={() => onClick && onClick(value)}
  >
    {children}
  </div>
);

// Status configurations
const statusColors = {
  pending: 'bg-yellow-500',
  confirmed: 'bg-blue-500',
  preparing: 'bg-purple-500',
  'out-for-delivery': 'bg-orange-500',
  delivered: 'bg-green-500',
};

const statusLabels = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  'out-for-delivery': 'Out for Delivery',
  delivered: 'Delivered',
};

// StatCard Component
function StatCard({ icon, label, value, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-md p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-500 text-sm mb-1">{label}</p>
          <p className="text-2xl text-gray-800 font-semibold">{value}</p>
        </div>
        <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

// Mock data for demonstration
const mockOrders = [
  {
    id: '1001',
    customerName: 'John Doe',
    customerPhone: '+1 234-567-8900',
    items: [{ name: 'Pizza', quantity: 2 }],
    total: 45.99,
    status: 'pending'
  },
  {
    id: '1002',
    customerName: 'Jane Smith',
    customerPhone: '+1 234-567-8901',
    items: [{ name: 'Burger', quantity: 1 }, { name: 'Fries', quantity: 1 }],
    total: 28.50,
    status: 'preparing'
  },
  {
    id: '1003',
    customerName: 'Bob Johnson',
    customerPhone: '+1 234-567-8902',
    items: [{ name: 'Sushi', quantity: 3 }],
    total: 67.80,
    status: 'out-for-delivery'
  },
  {
    id: '1004',
    customerName: 'Alice Williams',
    customerPhone: '+1 234-567-8903',
    items: [{ name: 'Pasta', quantity: 2 }],
    total: 34.99,
    status: 'delivered'
  }
];

export function AdminPanel({ orders = mockOrders, updateOrderStatus }) {
  const [filter, setFilter] = useState('all');
  const [openSelect, setOpenSelect] = useState(null);

  const filteredOrders = filter === 'all'
    ? orders
    : orders.filter((order) => order.status === filter);

  const stats = {
    totalOrders: orders.length,
    activeOrders: orders.filter((o) => o.status !== 'delivered').length,
    totalRevenue: orders.reduce((sum, order) => sum + order.total, 0),
    deliveredOrders: orders.filter((o) => o.status === 'delivered').length,
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    if (updateOrderStatus) {
      updateOrderStatus(orderId, newStatus);
    }
    // alert('Order status updated');
    setOpenSelect(null);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    setOpenSelect(null);
  };

  return (
    <div className="min-h-screen py-8 md:py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl text-gray-800 font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage orders and track performance</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<Package className="w-6 h-6" />}
            label="Total Orders"
            value={stats.totalOrders}
            color="bg-orange-500"
            delay={0.1}
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Active Orders"
            value={stats.activeOrders}
            color="bg-blue-500"
            delay={0.2}
          />
          <StatCard
            icon={<DollarSign className="w-6 h-6" />}
            label="Total Revenue"
            value={`₹${stats.totalRevenue.toFixed(2)}`}
            color="bg-purple-500"
            delay={0.3}
          />
          <StatCard
            icon={<Users className="w-6 h-6" />}
            label="Delivered"
            value={stats.deliveredOrders}
            color="bg-green-500"
            delay={0.4}
          />
        </div>

        {/* Orders Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-md overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-xl text-gray-800 font-semibold">All Orders</h2>
              
              <div className="relative w-full sm:w-[200px]">
                <button
                  onClick={() => setOpenSelect(openSelect === 'filter' ? null : 'filter')}
                  className="w-full flex items-center justify-between bg-white border border-gray-300 px-3 py-2 rounded-xl hover:border-orange-500 transition-colors"
                >
                  <span className="text-sm">
                    {filter === 'all' ? 'All Orders' : statusLabels[filter] || 'Filter by status'}
                  </span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {openSelect === 'filter' && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('all')}>
                      All Orders
                    </div>
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('pending')}>
                      Pending
                    </div>
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('confirmed')}>
                      Confirmed
                    </div>
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('preparing')}>
                      Preparing
                    </div>
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('out-for-delivery')}>
                      Out for Delivery
                    </div>
                    <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleFilterChange('delivered')}>
                      Delivered
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredOrders.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                No orders found
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Order ID</th>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Customer</th>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Items</th>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Total</th>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Status</th>
                    <th className="px-6 py-4 text-left text-gray-800 font-semibold text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, index) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-gray-800">#{order.id}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{order.customerName}</p>
                          <p className="text-xs text-gray-500">{order.customerPhone}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-700">{order.items.length} items</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-orange-600 font-semibold">₹{order.total.toFixed(2)}</p>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`${statusColors[order.status]} text-white border-0`}>
                          {statusLabels[order.status]}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <div className="relative">
                          <button
                            onClick={() => setOpenSelect(openSelect === order.id ? null : order.id)}
                            className="w-[180px] flex items-center justify-between bg-white border border-gray-300 px-3 py-2 rounded-lg hover:border-orange-500 transition-colors text-sm"
                          >
                            <span>{statusLabels[order.status]}</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          
                          {openSelect === order.id && (
                            <div className="absolute z-10 mt-1 w-[180px] bg-white border border-gray-300 rounded-lg shadow-lg">
                              <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleStatusUpdate(order.id, 'pending')}>
                                Pending
                              </div>
                              <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleStatusUpdate(order.id, 'confirmed')}>
                                Confirmed
                              </div>
                              <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleStatusUpdate(order.id, 'preparing')}>
                                Preparing
                              </div>
                              <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleStatusUpdate(order.id, 'out-for-delivery')}>
                                Out for Delivery
                              </div>
                              <div className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => handleStatusUpdate(order.id, 'delivered')}>
                                Delivered
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}