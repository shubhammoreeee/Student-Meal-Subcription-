import { useState } from 'react';
import { Mail, Lock, User as UserIcon, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

// Mock UI Components
const Button = ({ children, className = '', variant = 'default', type = 'button', onClick, ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-medium transition-all';
  const variants = {
    default: 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 shadow-md hover:shadow-lg',
    outline: 'border-2 border-orange-500 text-orange-600 hover:bg-orange-50'
  };
  
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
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

const Label = ({ htmlFor, children, className = '' }) => (
  <label htmlFor={htmlFor} className={`block text-sm font-medium text-gray-700 ${className}`}>
    {children}
  </label>
);

const Tabs = ({ defaultValue, className = '', children }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);
  
  return (
    <div className={className}>
      {children.map(child => {
        if (child.type === TabsList) {
          return { ...child, props: { ...child.props, activeTab, setActiveTab } };
        }
        if (child.type === TabsContent) {
          return { ...child, props: { ...child.props, activeTab } };
        }
        return child;
      })}
    </div>
  );
};

const TabsList = ({ className = '', children, activeTab, setActiveTab }) => (
  <div className={`inline-flex bg-gray-100 rounded-lg p-1 ${className}`}>
    {children.map(child => ({
      ...child,
      props: { ...child.props, activeTab, setActiveTab }
    }))}
  </div>
);

const TabsTrigger = ({ value, children, activeTab, setActiveTab }) => {
  const isActive = activeTab === value;
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`px-6 py-2 rounded-md font-medium transition-all ${
        isActive 
          ? 'bg-white text-orange-600 shadow-sm' 
          : 'text-gray-600 hover:text-gray-800'
      }`}
    >
      {children}
    </button>
  );
};

const TabsContent = ({ value, children, activeTab }) => {
  if (value !== activeTab) return null;
  return <div>{children}</div>;
};

export function Auth({ onLogin }) {
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginData.email || !loginData.password) {
      alert('Please fill in all fields');
      return;
    }

    if (onLogin) {
      onLogin({
        email: loginData.email,
        name: loginData.email.split('@')[0],
        isGuest: false,
      });
    }

    // alert('Logged in successfully!');
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!signupData.name || !signupData.email || !signupData.password) {
      alert('Please fill in all fields');
      return;
    }

    if (onLogin) {
      onLogin({
        email: signupData.email,
        name: signupData.name,
        isGuest: false,
      });
    }

    // alert('Account created successfully!');
  };

  const handleGuestLogin = () => {
    if (onLogin) {
      onLogin({
        email: 'guest@example.com',
        name: 'Guest User',
        isGuest: true,
      });
    }

    // alert('Continuing as guest');
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-red-50 to-orange-100">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-20 h-20 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"
          >
            <UserIcon className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome to AtharFoo</h1>
          <p className="text-gray-600 mt-2">Sign in to continue</p>
        </div>

        <div className="w-full">
          <div className="grid w-full grid-cols-2 mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === 'login'
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                activeTab === 'signup'
                  ? 'bg-white text-orange-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Login Tab */}
          {activeTab === 'login' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
            >
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="login-email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      className="pl-10 rounded-xl"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="login-password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="login-password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      className="pl-10 rounded-xl"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full rounded-xl py-6 flex items-center justify-center bg-orange-500">
                    <LogIn className="w-5 h-5 mr-2" />
                    Login
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          )}

          {/* Signup Tab */}
          {activeTab === 'signup' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 md:p-8"
            >
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <Label htmlFor="signup-name">Full Name</Label>
                  <div className="relative mt-1">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="signup-name"
                      type="text"
                      value={signupData.name}
                      onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
                      className="pl-10 rounded-xl"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="signup-email">Email</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="signup-email"
                      type="email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                      className="pl-10 rounded-xl"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="signup-password"
                      type="password"
                      value={signupData.password}
                      onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                      className="pl-10 rounded-xl"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" className="w-full rounded-xl py-6 flex items-center justify-center bg-orange-500">
                    <UserIcon className="w-5 h-5 mr-2" />
                    Sign Up
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          )}
        </div>

        {/* Guest Option */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-gray-600">Or</span>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="mt-6">
            <Button
              onClick={handleGuestLogin}
              variant="outline"
              className="w-full rounded-xl py-6"
            >
              Continue as Guest
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}