import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Activity, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { user, login, logout, isAuthenticated } = useAuth();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Dashboard', path: '/' },
        { name: 'About', path: '/about' },
    ];

    const protectedLinks = [
        { name: 'Upload', path: '/upload' },
        { name: 'Analyze Report', path: '/upload' },
        { name: 'Results', path: '/results' },
        { name: 'System Logs', path: '/security' },
    ];

    const links = isAuthenticated ? [...navLinks, ...protectedLinks] : navLinks;

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-navy-950/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-hospital-500 p-2 rounded-xl">
                            <Activity className="text-white" size={24} />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-hospital-600 to-hospital-400 dark:from-hospital-400 dark:to-hospital-300">
                            DiagnoAI
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center space-x-1">
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path
                                    ? 'text-hospital-600 dark:text-hospital-400 bg-hospital-50 dark:bg-navy-900'
                                    : 'text-slate-600 dark:text-slate-400'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="h-6 w-px bg-slate-200 dark:bg-navy-800 mx-2" />

                        <ThemeToggle />

                        {!isAuthenticated ? (
                            <button
                                onClick={() => login('patient')}
                                className="ml-4 bg-hospital-500 hover:bg-hospital-600 text-white px-6 py-2 rounded-xl font-medium transition-all shadow-md hover:shadow-lg active:scale-95"
                            >
                                Patient Portal
                            </button>
                        ) : (
                            <div className="flex items-center ml-4 space-x-4">
                                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                                    <User size={18} />
                                    <span className="font-medium">{user.name}</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="text-slate-500 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 dark:text-slate-300 p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-navy-950 border-t border-slate-100 dark:border-navy-900 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {links.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-3 rounded-xl font-medium transition-all ${location.pathname === link.path
                                        ? 'bg-hospital-50 text-hospital-600 dark:bg-navy-900 dark:text-hospital-400'
                                        : 'text-slate-600 dark:text-slate-400'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 border-t border-slate-100 dark:border-navy-900 mt-4">
                                {!isAuthenticated ? (
                                    <button
                                        onClick={() => { login('patient'); setIsOpen(false); }}
                                        className="w-full bg-hospital-500 text-white py-3 rounded-xl font-medium"
                                    >
                                        Patient Portal
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => { logout(); setIsOpen(false); }}
                                        className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-medium"
                                    >
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
