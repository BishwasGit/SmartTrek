import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Mountain } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { isAuthenticated, user } = useAuth();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-brand-500 p-2 rounded-xl text-white">
                            <Mountain size={24} />
                        </div>
                        <span className="font-display font-bold text-xl text-gray-900 tracking-tight">
                            Smart Trek
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/treks" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
                            Explore Treks
                        </Link>
                        <Link to="/about" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
                            About
                        </Link>

                        {isAuthenticated && user ? (
                            <Link to="/profile">
                                <div className="flex items-center space-x-2 bg-brand-50 hover:bg-brand-100 rounded-full pl-2 pr-4 py-1 transition-colors">
                                    <div className="h-8 w-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm">
                                        {user.full_name?.charAt(0) || 'U'}
                                    </div>
                                    <span className="text-sm font-medium text-brand-700">{user.full_name?.split(' ')[0]}</span>
                                </div>
                            </Link>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link to="/login" className="text-gray-600 hover:text-brand-600 font-medium">
                                    Log in
                                </Link>
                                <Link to="/register">
                                    <Button size="sm">Get Started</Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-brand-500 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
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
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            <Link
                                to="/treks"
                                className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                                onClick={() => setIsOpen(false)}
                            >
                                Explore Treks
                            </Link>
                            <Link
                                to="/about"
                                className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                                onClick={() => setIsOpen(false)}
                            >
                                About
                            </Link>
                            <div className="pt-4 space-y-2">
                                <Link to="/login" onClick={() => setIsOpen(false)}>
                                    <Button variant="ghost" className="w-full justify-start">Log in</Button>
                                </Link>
                                <Link to="/register" onClick={() => setIsOpen(false)}>
                                    <Button className="w-full">Sign Up</Button>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
