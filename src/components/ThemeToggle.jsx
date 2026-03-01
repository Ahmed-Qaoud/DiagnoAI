import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const ThemeToggle = () => {
    const { darkMode, toggleTheme } = useTheme();

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-600 dark:text-slate-300 transition-colors border border-transparent hover:border-hospital-200 dark:hover:border-hospital-800"
            aria-label="Toggle dark mode"
        >
            {darkMode ? (
                <motion.div
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                >
                    <Sun size={20} />
                </motion.div>
            ) : (
                <motion.div
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                >
                    <Moon size={20} />
                </motion.div>
            )}
        </motion.button>
    );
};

export default ThemeToggle;
