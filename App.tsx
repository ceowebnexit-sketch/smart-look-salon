
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import NewSale from './pages/NewSale';
import SalesList from './pages/SalesList';
import Customers from './pages/Customers';
import Services from './pages/Services';
import Memberships from './pages/Memberships';
import Expenses from './pages/Expenses';
import Employees from './pages/Employees';
import Salary from './pages/Salary';
import Reports from './pages/Reports';
import { AppProvider } from './context/AppContext';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Global Scroll Fix: Ensures navigation always starts at the top
const ScrollToTop = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Also scroll the main container if it has independent scrolling
    const main = document.querySelector('main');
    if (main) main.scrollTop = 0;
  }, [pathname, search]);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ 
          duration: 0.24, 
          ease: [0.4, 0, 0.2, 1] 
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/new-sale" element={<NewSale />} />
          <Route path="/sales" element={<SalesList />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/services" element={<Services />} />
          <Route path="/memberships" element={<Memberships />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="flex min-h-screen bg-gray-50 overflow-hidden">
          <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
          
          <div className="flex-1 flex flex-col min-w-0">
            {/* Mobile Header */}
            <header className="lg:hidden bg-white/80 backdrop-blur-md border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30 no-print">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-600 rounded-md flex items-center justify-center font-bold text-white text-sm shadow-sm">
                  SL
                </div>
                <h1 className="font-bold text-slate-800 tracking-tight">Smart Look</h1>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg active:scale-95 transition-transform"
              >
                <Menu size={24} />
              </button>
            </header>

            <main className="flex-1 lg:ml-64 p-4 md:p-8 overflow-x-hidden">
              <div className="max-w-7xl mx-auto">
                <AnimatedRoutes />
              </div>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
